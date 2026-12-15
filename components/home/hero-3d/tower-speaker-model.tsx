"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  createLedDisplayTexture,
  createNameplateTexture,
  createPerforatedGrilleTexture,
} from "@/components/home/hero-3d/speaker-materials";

interface WooferDriverProps {
  position: [number, number, number];
  radius: number;
  coneDepth?: number;
  withBronzeRing?: boolean;
  coneRef?: React.RefObject<THREE.Group | null>;
}

/**
 * Lathed acoustic cone driver with rubber roll surround, metal trim ring,
 * mounting screws, and central dome dust cap.
 */
function WooferDriver({
  position,
  radius,
  coneDepth = 0.08,
  withBronzeRing = true,
  coneRef,
}: WooferDriverProps) {
  const coneGeom = useMemo(() => {
    const pts = [
      new THREE.Vector2(radius * 0.28, -coneDepth * 0.88),
      new THREE.Vector2(radius * 0.62, -coneDepth * 0.45),
      new THREE.Vector2(radius * 0.88, -coneDepth * 0.08),
      new THREE.Vector2(radius * 0.94, 0),
    ];
    const g = new THREE.LatheGeometry(pts, 40);
    g.rotateX(Math.PI / 2);
    return g;
  }, [radius, coneDepth]);

  useEffect(() => {
    return () => coneGeom.dispose();
  }, [coneGeom]);

  const screwAngles = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2];

  return (
    <group position={position}>
      {/* Outer anodized frame / trim ring */}
      <mesh>
        <torusGeometry args={[radius * 1.02, radius * 0.042, 16, 48]} />
        <meshStandardMaterial
          color={withBronzeRing ? "#c4986d" : "#3f3f46"}
          metalness={0.82}
          roughness={0.26}
        />
      </mesh>

      {/* Dark steel mounting basket rim */}
      <mesh position={[0, 0, -0.008]}>
        <ringGeometry args={[radius * 0.93, radius * 1.05, 48]} />
        <meshStandardMaterial
          color="#18181b"
          metalness={0.5}
          roughness={0.45}
        />
      </mesh>

      {/* Acoustic rubber surround roll */}
      <mesh position={[0, 0, 0.005]}>
        <torusGeometry args={[radius * 0.89, radius * 0.078, 16, 48]} />
        <meshStandardMaterial color="#141416" roughness={0.62} metalness={0.05} />
      </mesh>

      {/* Movable cone + dust cap sub-assembly */}
      <group ref={coneRef}>
        <mesh geometry={coneGeom}>
          <meshStandardMaterial
            color="#202024"
            roughness={0.55}
            metalness={0.14}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Satin central dust cap */}
        <mesh position={[0, 0, -coneDepth * 0.84]} scale={[1, 1, 0.42]}>
          <sphereGeometry args={[radius * 0.29, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial
            color="#27272a"
            roughness={0.28}
            metalness={0.35}
          />
        </mesh>
      </group>

      {/* Perimeter hex bolts */}
      {screwAngles.map((angle, idx) => (
        <mesh
          key={idx}
          position={[
            Math.cos(angle + Math.PI / 4) * radius * 1.01,
            Math.sin(angle + Math.PI / 4) * radius * 1.01,
            0.012,
          ]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry args={[0.011, 0.011, 0.012, 10]} />
          <meshStandardMaterial color="#71717a" metalness={0.85} roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
}

interface TowerSpeakerModelProps {
  groupRef: React.RefObject<THREE.Group | null>;
  subConeRef?: React.RefObject<THREE.Group | null>;
  castShadow?: boolean;
}

/**
 * Procedural 3D Heavy-Duty 3-Way Floorstanding DJ Tower Speaker.
 * Dimensions roughly 0.92w x 2.38h x 0.86d in world units.
 */
export function TowerSpeakerModel({
  groupRef,
  subConeRef,
  castShadow = true,
}: TowerSpeakerModelProps) {
  const internalConeRef = useRef<THREE.Group>(null);
  const activeConeRef = subConeRef ?? internalConeRef;

  const { cabinetGeom, plinthGeom, bezelGeom, hornGeom, grilleTex, badgeTex, ledTex } =
    useMemo(() => {
      const cabinet = new RoundedBoxGeometry(0.92, 2.26, 0.84, 4, 0.045);
      const plinth = new RoundedBoxGeometry(1.02, 0.09, 0.94, 3, 0.025);
      const bezel = new RoundedBoxGeometry(0.84, 1.04, 0.03, 3, 0.02);

      // Concave upper horn waveguide profile
      const hornPts = [
        new THREE.Vector2(0.055, -0.055),
        new THREE.Vector2(0.085, -0.042),
        new THREE.Vector2(0.145, -0.012),
        new THREE.Vector2(0.17, 0.005),
      ];
      const horn = new THREE.LatheGeometry(hornPts, 36);
      horn.rotateX(Math.PI / 2);

      return {
        cabinetGeom: cabinet,
        plinthGeom: plinth,
        bezelGeom: bezel,
        hornGeom: horn,
        grilleTex: createPerforatedGrilleTexture(),
        badgeTex: createNameplateTexture("TURBO"),
        ledTex: createLedDisplayTexture(),
      };
    }, []);

  useEffect(() => {
    return () => {
      cabinetGeom.dispose();
      plinthGeom.dispose();
      bezelGeom.dispose();
      hornGeom.dispose();
      grilleTex.dispose();
      badgeTex.dispose();
      ledTex.dispose();
    };
  }, [
    cabinetGeom,
    plinthGeom,
    bezelGeom,
    hornGeom,
    grilleTex,
    badgeTex,
    ledTex,
  ]);

  return (
    <group ref={groupRef}>
      {/* Main matte charcoal acoustic cabinet */}
      <mesh geometry={cabinetGeom} castShadow={castShadow} receiveShadow>
        <meshStandardMaterial
          color="#1b1b1e"
          roughness={0.62}
          metalness={0.1}
        />
      </mesh>

      {/* Weighted lower plinth base */}
      <mesh
        geometry={plinthGeom}
        position={[0, -1.16, 0]}
        castShadow={castShadow}
        receiveShadow
      >
        <meshStandardMaterial
          color="#121214"
          roughness={0.48}
          metalness={0.22}
        />
      </mesh>

      {/* Four brushed metal isolation feet */}
      {[
        [-0.4, -1.22, 0.36],
        [0.4, -1.22, 0.36],
        [-0.4, -1.22, -0.36],
        [0.4, -1.22, -0.36],
      ].map((pos, idx) => (
        <mesh key={idx} position={pos as [number, number, number]}>
          <cylinderGeometry args={[0.048, 0.056, 0.04, 16]} />
          <meshStandardMaterial
            color="#a1a1aa"
            metalness={0.88}
            roughness={0.22}
          />
        </mesh>
      ))}

      {/* Upper acoustic horn tweeter */}
      <group position={[0, 0.84, 0.422]}>
        <mesh geometry={hornGeom}>
          <meshStandardMaterial
            color="#151517"
            roughness={0.32}
            metalness={0.3}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh position={[0, 0, -0.052]}>
          <sphereGeometry args={[0.052, 24, 16]} />
          <meshStandardMaterial
            color="#3f3f46"
            roughness={0.24}
            metalness={0.65}
          />
        </mesh>
      </group>

      {/* Twin midrange acoustic drivers */}
      <WooferDriver
        position={[-0.195, 0.44, 0.422]}
        radius={0.145}
        coneDepth={0.042}
        withBronzeRing={false}
      />
      <WooferDriver
        position={[0.195, 0.44, 0.422]}
        radius={0.145}
        coneDepth={0.042}
        withBronzeRing={false}
      />

      {/* Sleek recessed LED level display bar */}
      <mesh position={[0, 0.14, 0.424]}>
        <boxGeometry args={[0.74, 0.115, 0.016]} />
        <meshStandardMaterial
          map={ledTex}
          emissive="#d6b08a"
          emissiveMap={ledTex}
          emissiveIntensity={0.42}
          roughness={0.16}
          metalness={0.2}
        />
      </mesh>

      {/* Lower subwoofer chamber + protective steel honeycomb grille */}
      <WooferDriver
        position={[0, -0.46, 0.415]}
        radius={0.315}
        coneDepth={0.095}
        withBronzeRing
        coneRef={activeConeRef}
      />

      {/* Lower cabinet acoustic grille frame + perforated steel face */}
      <mesh geometry={bezelGeom} position={[0, -0.46, 0.442]}>
        <meshStandardMaterial
          color="#161618"
          map={grilleTex}
          alphaMap={grilleTex}
          transparent
          alphaTest={0.2}
          metalness={0.58}
          roughness={0.38}
        />
      </mesh>

      {/* Brushed metallic TURBO plinth badge */}
      <mesh position={[0, -1.03, 0.428]}>
        <boxGeometry args={[0.24, 0.06, 0.012]} />
        <meshStandardMaterial
          map={badgeTex}
          metalness={0.82}
          roughness={0.22}
        />
      </mesh>

      {/* Top DJ rotary control deck */}
      <group position={[0, 1.135, 0.04]}>
        <mesh>
          <boxGeometry args={[0.74, 0.018, 0.52]} />
          <meshStandardMaterial
            color="#111113"
            roughness={0.45}
            metalness={0.25}
          />
        </mesh>
        {[-0.22, 0.22].map((x, idx) => (
          <mesh key={idx} position={[x, 0.032, 0.08]}>
            <cylinderGeometry args={[0.062, 0.066, 0.046, 28]} />
            <meshStandardMaterial
              color="#d4d4d8"
              metalness={0.88}
              roughness={0.22}
            />
          </mesh>
        ))}
        {[-0.08, 0, 0.08].map((x, idx) => (
          <mesh key={idx} position={[x, 0.018, -0.1]}>
            <boxGeometry args={[0.048, 0.018, 0.032]} />
            <meshStandardMaterial
              color="#3f3f46"
              roughness={0.4}
              metalness={0.4}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
