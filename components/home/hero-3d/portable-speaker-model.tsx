"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  createNameplateTexture,
  createPerforatedGrilleTexture,
} from "@/components/home/hero-3d/speaker-materials";

interface PortableSpeakerModelProps {
  groupRef: React.RefObject<THREE.Group | null>;
  coneRef?: React.RefObject<THREE.Group | null>;
  castShadow?: boolean;
}

/**
 * Procedural 3D Portable Wireless High-Bass Speaker / Compact Party Box.
 * Positioned forward-right in Hero staging with top brushed rotary dial,
 * side bronze passive radiator, dual front woofers, and perforated mesh grille.
 */
export function PortableSpeakerModel({
  groupRef,
  coneRef,
  castShadow = true,
}: PortableSpeakerModelProps) {
  const {
    bodyGeom,
    grilleFaceGeom,
    coneGeom,
    grilleTex,
    badgeTex,
  } = useMemo(() => {
    const body = new RoundedBoxGeometry(0.68, 1.06, 0.6, 4, 0.09);
    const face = new RoundedBoxGeometry(0.58, 0.92, 0.025, 3, 0.05);

    const conePts = [
      new THREE.Vector2(0.052, -0.045),
      new THREE.Vector2(0.115, -0.022),
      new THREE.Vector2(0.165, -0.004),
      new THREE.Vector2(0.18, 0),
    ];
    const cone = new THREE.LatheGeometry(conePts, 36);
    cone.rotateX(Math.PI / 2);

    return {
      bodyGeom: body,
      grilleFaceGeom: face,
      coneGeom: cone,
      grilleTex: createPerforatedGrilleTexture(),
      badgeTex: createNameplateTexture("TURBO"),
    };
  }, []);

  useEffect(() => {
    return () => {
      bodyGeom.dispose();
      grilleFaceGeom.dispose();
      coneGeom.dispose();
      grilleTex.dispose();
      badgeTex.dispose();
    };
  }, [bodyGeom, grilleFaceGeom, coneGeom, grilleTex, badgeTex]);

  return (
    <group ref={groupRef}>
      {/* Molded rounded rugged acoustic enclosure */}
      <mesh geometry={bodyGeom} castShadow={castShadow} receiveShadow>
        <meshStandardMaterial
          color="#1e1e22"
          roughness={0.56}
          metalness={0.14}
        />
      </mesh>

      {/* Dual front bass drivers recessed behind steel mesh */}
      {[0.19, -0.2].map((yPos, idx) => (
        <group key={idx} position={[0, yPos, 0.292]}>
          {/* Teal-slate subtle acoustic ring trim */}
          <mesh>
            <torusGeometry args={[0.185, 0.011, 14, 42]} />
            <meshStandardMaterial
              color="#78b7b2"
              emissive="#5ea8a2"
              emissiveIntensity={0.35}
              metalness={0.5}
              roughness={0.3}
            />
          </mesh>

          <mesh position={[0, 0, 0.003]}>
            <torusGeometry args={[0.168, 0.016, 14, 42]} />
            <meshStandardMaterial color="#141416" roughness={0.6} metalness={0.05} />
          </mesh>

          <group ref={idx === 0 ? coneRef : undefined}>
            <mesh geometry={coneGeom}>
              <meshStandardMaterial
                color="#232327"
                roughness={0.5}
                metalness={0.15}
                side={THREE.DoubleSide}
              />
            </mesh>
            <mesh position={[0, 0, -0.042]} scale={[1, 1, 0.45]}>
              <sphereGeometry args={[0.055, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <meshStandardMaterial
                color="#2f2f35"
                roughness={0.28}
                metalness={0.36}
              />
            </mesh>
          </group>
        </group>
      ))}

      {/* Perforated black steel front grille */}
      <mesh geometry={grilleFaceGeom} position={[0, -0.01, 0.308]}>
        <meshStandardMaterial
          color="#161618"
          map={grilleTex}
          alphaMap={grilleTex}
          transparent
          alphaTest={0.2}
          metalness={0.62}
          roughness={0.35}
        />
      </mesh>

      {/* Side passive bass radiator with warm bronze ring */}
      {[-0.344, 0.344].map((xPos, idx) => (
        <group
          key={idx}
          position={[xPos, 0, 0]}
          rotation={[0, idx === 0 ? -Math.PI / 2 : Math.PI / 2, 0]}
        >
          <mesh>
            <torusGeometry args={[0.17, 0.012, 14, 36]} />
            <meshStandardMaterial
              color="#c4986d"
              metalness={0.82}
              roughness={0.25}
            />
          </mesh>
          <mesh position={[0, 0, -0.005]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.16, 0.16, 0.012, 32]} />
            <meshStandardMaterial
              color="#252529"
              roughness={0.42}
              metalness={0.3}
            />
          </mesh>
        </group>
      ))}

      {/* Top central brushed aluminum rotary volume dial + carry ridge */}
      <group position={[0, 0.538, 0]}>
        <mesh position={[0, 0.028, 0.04]}>
          <cylinderGeometry args={[0.072, 0.076, 0.052, 32]} />
          <meshStandardMaterial
            color="#e4e4e7"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
        {[-0.17, 0.17].map((x, idx) => (
          <mesh key={idx} position={[x, 0.012, 0.05]}>
            <cylinderGeometry args={[0.028, 0.028, 0.018, 16]} />
            <meshStandardMaterial
              color="#52525b"
              metalness={0.75}
              roughness={0.3}
            />
          </mesh>
        ))}
        {/* Molded rear top handle arch */}
        <mesh position={[0, 0.022, -0.17]}>
          <boxGeometry args={[0.38, 0.036, 0.07]} />
          <meshStandardMaterial
            color="#27272a"
            roughness={0.5}
            metalness={0.2}
          />
        </mesh>
      </group>

      {/* Brushed silver TURBO badge centered at bottom front */}
      <mesh position={[0, -0.41, 0.322]}>
        <boxGeometry args={[0.18, 0.045, 0.01]} />
        <meshStandardMaterial
          map={badgeTex}
          metalness={0.84}
          roughness={0.22}
        />
      </mesh>
    </group>
  );
}
