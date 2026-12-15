"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { createParticleGlowTexture } from "@/components/home/hero-3d/speaker-materials";

interface AudioParticlesProps {
  reelPhaseRef: React.RefObject<number>;
  scrollProgressRef: React.RefObject<number>;
  isMobile: boolean;
  prefersReducedMotion: boolean;
}

/**
 * Dual-layer soundwave particle field combining:
 * 1) Orbital acoustic rings surrounding the speakers.
 * 2) A sweeping 3D dot-matrix soundwave wavefront ribbon spanning the dark studio stage.
 */
export function AudioParticles({
  reelPhaseRef,
  scrollProgressRef,
  isMobile,
  prefersReducedMotion,
}: AudioParticlesProps) {
  const orbitMatRef = useRef<THREE.PointsMaterial>(null);
  const waveMatRef = useRef<THREE.PointsMaterial>(null);

  const orbitCount = isMobile ? 64 : 136;
  const waveCols = isMobile ? 22 : 38;
  const waveRows = isMobile ? 4 : 6;
  const waveCount = waveCols * waveRows;

  const { orbitGeom, waveGeom, spriteTex, orbitMeta, waveMeta } = useMemo(() => {
    // --- Layer 1: Orbital Rings ---
    const oGeom = new THREE.BufferGeometry();
    const oPos = new Float32Array(orbitCount * 3);
    const oMeta: { radius: number; angle: number; y: number; speed: number }[] = [];

    for (let i = 0; i < orbitCount; i++) {
      const ring = i % 4;
      const radius = 1.65 + ring * 0.48 + ((i * 17) % 10) * 0.035;
      const angle = (i / orbitCount) * Math.PI * 2 * (ring + 1);
      const y = ((i % 7) - 3) * 0.26;
      const speed = (ring % 2 === 0 ? 1 : -0.75) * (0.16 + (i % 4) * 0.035);

      oPos[i * 3] = Math.cos(angle) * radius;
      oPos[i * 3 + 1] = y;
      oPos[i * 3 + 2] = Math.sin(angle) * radius - 0.15;
      oMeta.push({ radius, angle, y, speed });
    }
    oGeom.setAttribute("position", new THREE.BufferAttribute(oPos, 3));

    // --- Layer 2: Flowing Soundwave Ribbon ---
    const wGeom = new THREE.BufferGeometry();
    const wPos = new Float32Array(waveCount * 3);
    const wMeta: { x: number; z: number; normX: number; row: number }[] = [];

    let idx = 0;
    for (let r = 0; r < waveRows; r++) {
      const z = -1.1 + r * 0.52;
      for (let c = 0; c < waveCols; c++) {
        const normX = c / Math.max(1, waveCols - 1);
        const x = (normX - 0.5) * 9.5;
        const y = -0.95 + Math.sin(normX * Math.PI * 3 + r * 0.55) * 0.22;

        wPos[idx * 3] = x;
        wPos[idx * 3 + 1] = y;
        wPos[idx * 3 + 2] = z;
        wMeta.push({ x, z, normX, row: r });
        idx++;
      }
    }
    wGeom.setAttribute("position", new THREE.BufferAttribute(wPos, 3));

    return {
      orbitGeom: oGeom,
      waveGeom: wGeom,
      spriteTex: createParticleGlowTexture(),
      orbitMeta: oMeta,
      waveMeta: wMeta,
    };
  }, [orbitCount, waveCols, waveRows, waveCount]);

  useEffect(() => {
    return () => {
      orbitGeom.dispose();
      waveGeom.dispose();
      spriteTex.dispose();
    };
  }, [orbitGeom, waveGeom, spriteTex]);

  useFrame((state, delta) => {
    const orbitMat = orbitMatRef.current;
    const waveMat = waveMatRef.current;
    if (!orbitMat || !waveMat) return;

    const phase = reelPhaseRef.current ?? 0;
    const scroll = scrollProgressRef.current ?? 0;

    // Swell orbital rings during Act 3 OR mid-page Category/Orbital scroll (~0.32..0.6)
    const reelOrbitBoost = Math.max(0, Math.sin(phase * Math.PI * 2 - Math.PI * 1.15));
    const scrollOrbitBoost = Math.exp(-Math.pow((scroll - 0.42) / 0.18, 2));
    const orbitEnergy = Math.max(reelOrbitBoost, scrollOrbitBoost);

    // Swell wavefront ribbon during Spotlight / Transition bands (~0.16..0.38 & rest of scroll)
    const scrollWaveBoost =
      scroll > 0.08 ? 0.35 + Math.exp(-Math.pow((scroll - 0.24) / 0.16, 2)) * 0.45 : 0.25;

    orbitMat.opacity = THREE.MathUtils.damp(
      orbitMat.opacity,
      prefersReducedMotion ? 0.32 : 0.28 + orbitEnergy * 0.36,
      4,
      delta
    );
    waveMat.opacity = THREE.MathUtils.damp(
      waveMat.opacity,
      prefersReducedMotion ? 0.22 : scrollWaveBoost,
      4,
      delta
    );

    if (prefersReducedMotion) return;

    const elapsed = state.clock.elapsedTime;
    const orbitPos = orbitGeom.getAttribute("position") as THREE.BufferAttribute;
    const radialBoost = 1 + orbitEnergy * 0.28;

    for (let i = 0; i < orbitCount; i++) {
      const m = orbitMeta[i];
      const theta = m.angle + elapsed * m.speed;
      const pulse = Math.sin(elapsed * 1.4 + i * 0.35) * 0.045;
      const r = m.radius * radialBoost + pulse;

      orbitPos.setXYZ(
        i,
        Math.cos(theta) * r,
        m.y + Math.sin(elapsed * 0.9 + i * 0.5) * 0.06,
        Math.sin(theta) * r - 0.15
      );
    }
    orbitPos.needsUpdate = true;

    const wavePos = waveGeom.getAttribute("position") as THREE.BufferAttribute;
    const waveHeight = 0.2 + scrollWaveBoost * 0.28;
    for (let i = 0; i < waveCount; i++) {
      const m = waveMeta[i];
      const waveA = Math.sin(m.normX * Math.PI * 3.2 - elapsed * 1.35 + m.row * 0.55);
      const waveB = Math.cos(m.normX * Math.PI * 5.0 + elapsed * 0.85 - m.row * 0.3);
      const y = -0.92 + (waveA * 0.65 + waveB * 0.35) * waveHeight;
      wavePos.setY(i, y);
    }
    wavePos.needsUpdate = true;
  });

  return (
    <group>
      <points geometry={orbitGeom}>
        <pointsMaterial
          ref={orbitMatRef}
          map={spriteTex}
          color="#e5d5c3"
          size={isMobile ? 0.078 : 0.068}
          sizeAttenuation
          transparent
          opacity={0.32}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <points geometry={waveGeom}>
        <pointsMaterial
          ref={waveMatRef}
          map={spriteTex}
          color="#ffffff"
          size={isMobile ? 0.068 : 0.056}
          sizeAttenuation
          transparent
          opacity={0.28}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
