"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { TowerSpeakerModel } from "@/components/home/hero-3d/tower-speaker-model";
import { PortableSpeakerModel } from "@/components/home/hero-3d/portable-speaker-model";
import { createContactShadowTexture } from "@/components/home/hero-3d/speaker-materials";

export const HERO_REEL_DURATION = 16;

export interface HeroActSpec {
  id: string;
  code: string;
  label: string;
  detail: string;
  targetPhase: number;
}

export const HERO_ACTS: HeroActSpec[] = [
  {
    id: "stage",
    code: "01",
    label: "Dual System Stage",
    detail: "Turbo DJ Tower & Portable Party Box",
    targetPhase: 0.04,
  },
  {
    id: "tower",
    code: "02",
    label: "3-Way Acoustic Tower",
    detail: "Horn Waveguide, Dual Mid & Copper Woofer",
    targetPhase: 0.31,
  },
  {
    id: "portable",
    code: "03",
    label: "Portable Bass Engine",
    detail: "Twin Lit Woofers & Bronze Passive Radiator",
    targetPhase: 0.56,
  },
  {
    id: "orbit",
    code: "04",
    label: "Soundwave Orbit",
    detail: "360° Studio Dispersion Showcase",
    targetPhase: 0.81,
  },
];

interface SpeakerStageSceneProps {
  scrollProgressRef: React.RefObject<number>;
  pointerRef: React.RefObject<{ x: number; y: number }>;
  seekPhaseRef: React.RefObject<number | null>;
  canHoverPointer: boolean;
  isSmallPhone: boolean;
  isPaused: boolean;
  prefersReducedMotion: boolean;
  onActChange?: (actIndex: number) => void;
  onProgressUpdate?: (phase: number) => void;
  onReady?: () => void;
}

const FLOOR_GRADIENT_COLOR = "#08080a";
const TEMP_CAM_POS = new THREE.Vector3();
const TEMP_LOOK_AT = new THREE.Vector3();

// Closed Catmull-Rom cinema dolly curves tuned so speakers frame cleanly in the open central hero window
const CAMERA_CURVE = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(0.0, 0.28, 5.45),   // Act 0: Symmetric full-bleed wide reveal
    new THREE.Vector3(0.48, 0.38, 5.25),  // Act 0 drift: right studio arc
    new THREE.Vector3(-0.82, 0.45, 3.65), // Act 1: Tower upper horn & LED showcase
    new THREE.Vector3(-0.24, -0.05, 3.55),// Act 1 sweep: Tower copper subwoofer & badge
    new THREE.Vector3(1.36, 0.14, 3.62),  // Act 2: Portable dual cyan drivers + side radiator
    new THREE.Vector3(0.45, 0.32, 3.72),  // Act 2 orbit: Top rotary dial & grille sheen
    new THREE.Vector3(0.04, 1.08, 5.65),  // Act 3: Elevated orbital soundwave panorama
    new THREE.Vector3(-0.62, 0.5, 5.45),  // Act 3 return arc smoothly back to Act 0
  ],
  true,
  "catmullrom",
  0.5
);

const LOOKAT_CURVE = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(0.06, 0.05, 0.08),
    new THREE.Vector3(0.05, 0.06, 0.06),
    new THREE.Vector3(-0.44, 0.34, 0.18),
    new THREE.Vector3(-0.44, -0.18, 0.2),
    new THREE.Vector3(0.84, -0.22, 0.52),
    new THREE.Vector3(0.82, -0.18, 0.52),
    new THREE.Vector3(0.06, 0.02, 0.12),
    new THREE.Vector3(0.06, 0.04, 0.08),
  ],
  true,
  "catmullrom",
  0.5
);

export function SpeakerStageScene({
  scrollProgressRef,
  pointerRef,
  seekPhaseRef,
  canHoverPointer,
  isSmallPhone,
  isPaused,
  prefersReducedMotion,
  onActChange,
  onProgressUpdate,
  onReady,
}: SpeakerStageSceneProps) {
  const towerGroupRef = useRef<THREE.Group>(null);
  const towerSubConeRef = useRef<THREE.Group>(null);
  const portableGroupRef = useRef<THREE.Group>(null);
  const portableConeRef = useRef<THREE.Group>(null);
  const towerShadowRef = useRef<THREE.Mesh>(null);
  const portableShadowRef = useRef<THREE.Mesh>(null);
  const rimLightRef = useRef<THREE.SpotLight>(null);
  const fogRef = useRef<THREE.Fog>(null);

  const readySignaledRef = useRef(false);
  const reelTimeRef = useRef(0);
  const entranceClockRef = useRef(0);
  const lastActRef = useRef(0);

  const envRef = useRef<{
    pmrem: THREE.PMREMGenerator;
    roomEnv: RoomEnvironment;
    envRT: THREE.WebGLRenderTarget;
    scene: THREE.Scene;
  } | null>(null);

  const contactShadowTex = useMemo(() => createContactShadowTexture(), []);

  useEffect(() => {
    return () => {
      contactShadowTex.dispose();
      const env = envRef.current;
      if (!env) return;
      env.scene.environment = null;
      env.envRT.dispose();
      env.roomEnv.dispose();
      env.pmrem.dispose();
      envRef.current = null;
    };
  }, [contactShadowTex]);

  useFrame((state, rawDelta) => {
    if (!envRef.current) {
      const pmrem = new THREE.PMREMGenerator(state.gl);
      const roomEnv = new RoomEnvironment();
      const envRT = pmrem.fromScene(roomEnv, 0.04);
      state.scene.environment = envRT.texture;
      state.scene.environmentIntensity = 0.65;
      envRef.current = { pmrem, roomEnv, envRT, scene: state.scene };
    }

    if (!readySignaledRef.current) {
      readySignaledRef.current = true;
      onReady?.();
    }

    const delta = Math.min(rawDelta, 0.05);
    entranceClockRef.current += delta;

    if (seekPhaseRef.current !== null) {
      reelTimeRef.current = seekPhaseRef.current * HERO_REEL_DURATION;
      seekPhaseRef.current = null;
    } else if (!prefersReducedMotion && !isPaused) {
      reelTimeRef.current += delta;
    }

    const phase = prefersReducedMotion
      ? 0
      : (reelTimeRef.current % HERO_REEL_DURATION) / HERO_REEL_DURATION;
    onProgressUpdate?.(phase);

    const activeAct = Math.min(HERO_ACTS.length - 1, Math.floor(phase * HERO_ACTS.length));
    if (activeAct !== lastActRef.current) {
      lastActRef.current = activeAct;
      onActChange?.(activeAct);
    }

    const animClock = prefersReducedMotion ? 0 : entranceClockRef.current;
    const enterElapsed = entranceClockRef.current;

    const towerEnter = prefersReducedMotion
      ? 1
      : THREE.MathUtils.smoothstep(enterElapsed, 0.02, 1.05);
    const portableEnter = prefersReducedMotion
      ? 1
      : THREE.MathUtils.smoothstep(enterElapsed, 0.22, 1.25);

    const scroll = THREE.MathUtils.clamp(scrollProgressRef.current ?? 0, 0, 1);
    const pointer =
      canHoverPointer && !isSmallPhone ? pointerRef.current : { x: 0, y: 0 };

    // Dynamic viewport framing across Desktop (1.6), Tablet Portrait (0.75), Mobile (0.46)
    const aspect = state.size.width / Math.max(state.size.height, 1);
    const isPortrait = aspect < 0.92;
    const portraitZoom = isPortrait
      ? THREE.MathUtils.clamp(1.16 / Math.max(aspect, 0.44), 1.15, 1.85)
      : 1;

    // Dynamically scale fog with camera pull so portrait phones never fall into dark fog cutoff!
    if (fogRef.current) {
      fogRef.current.near = 6.5 * portraitZoom;
      fogRef.current.far = 12.2 * portraitZoom;
    }

    // 1. Continuous Hero Reel pose (runs seamlessly even at scroll === 0)
    CAMERA_CURVE.getPointAt(phase, TEMP_CAM_POS);
    LOOKAT_CURVE.getPointAt(phase, TEMP_LOOK_AT);

    // 2. Whole-page scroll transitions
    const scrollBlend = THREE.MathUtils.smoothstep(scroll, 0.04, 0.16);
    const splitWeight = THREE.MathUtils.smoothstep(scroll, 0.06, 0.24);
    const orbitalWeight = THREE.MathUtils.smoothstep(scroll, 0.3, 0.5);
    const tailWeight = THREE.MathUtils.smoothstep(scroll, 0.56, 0.95);

    const scrollCamX = pointer.x * 0.26 + Math.sin(animClock * 0.28) * 0.24;
    const scrollCamY =
      0.24 +
      orbitalWeight * 0.92 -
      tailWeight * 0.35 +
      pointer.y * 0.16;
    const scrollCamZ =
      5.5 * portraitZoom +
      splitWeight * 0.35 +
      orbitalWeight * 0.55 +
      tailWeight * 0.7;

    const targetCamX =
      THREE.MathUtils.lerp(
        TEMP_CAM_POS.x * (isPortrait ? 0.68 : 1) + pointer.x * 0.22,
        scrollCamX,
        scrollBlend
      ) +
      (1 - towerEnter) * 0.35;
    const targetCamY =
      THREE.MathUtils.lerp(
        TEMP_CAM_POS.y + pointer.y * 0.14,
        scrollCamY,
        scrollBlend
      ) +
      (1 - towerEnter) * 0.2;
    const targetCamZ =
      THREE.MathUtils.lerp(
        TEMP_CAM_POS.z * portraitZoom,
        scrollCamZ,
        scrollBlend
      ) +
      (1 - towerEnter) * 0.95;

    const dampSpeed = prefersReducedMotion ? 100 : 4.2;
    const activeCam = state.camera;
    activeCam.position.x = THREE.MathUtils.damp(
      activeCam.position.x,
      targetCamX,
      dampSpeed,
      delta
    );
    activeCam.position.y = THREE.MathUtils.damp(
      activeCam.position.y,
      targetCamY,
      dampSpeed,
      delta
    );
    activeCam.position.z = THREE.MathUtils.damp(
      activeCam.position.z,
      targetCamZ,
      dampSpeed,
      delta
    );

    const lookX = THREE.MathUtils.lerp(
      TEMP_LOOK_AT.x * (isPortrait ? 0.6 : 1),
      0,
      scrollBlend
    );
    const lookY = THREE.MathUtils.lerp(
      TEMP_LOOK_AT.y,
      -0.1 - tailWeight * 0.15,
      scrollBlend
    );
    const lookZ = THREE.MathUtils.lerp(TEMP_LOOK_AT.z, 0, scrollBlend);
    activeCam.lookAt(lookX, lookY, lookZ);

    const theta = phase * Math.PI * 2;
    const towerFocus =
      Math.max(0, Math.sin(theta - Math.PI * 0.18)) * (1 - scrollBlend);
    const portableFocus =
      Math.max(0, Math.sin(theta - Math.PI * 0.85)) * (1 - scrollBlend);

    // --- Floorstanding Tower Speaker ---
    const tower = towerGroupRef.current;
    if (tower) {
      const floatY = prefersReducedMotion ? 0 : Math.sin(animClock * 1.1) * 0.045;
      const slowYaw = prefersReducedMotion ? 0 : Math.sin(animClock * 0.45) * 0.07;

      // On portrait phones, gently pull inactive tower inward during portable focus to prevent half-slicing
      const heroBaseX = isPortrait ? -0.46 : -0.72;
      const splitX = isPortrait ? -1.48 : -2.45;
      const targetX =
        THREE.MathUtils.lerp(heroBaseX, splitX - tailWeight * 0.2, splitWeight) -
        towerFocus * 0.06 -
        (isPortrait ? portableFocus * 0.45 : 0);
      const targetY =
        (isPortrait ? 0.12 : 0.02) +
        floatY -
        orbitalWeight * 0.25 -
        (1 - towerEnter) * 0.28;
      const targetZ =
        -0.06 +
        towerFocus * 0.22 -
        (isPortrait ? portableFocus * 0.4 : 0) +
        splitWeight * 0.35 -
        tailWeight * 0.4 -
        (1 - towerEnter) * 0.7;
      const targetScale =
        THREE.MathUtils.lerp(0.88, 1, towerEnter) *
        (isPortrait ? 0.88 : 0.94) *
        (1 - tailWeight * 0.12);

      const rotY =
        0.38 -
        towerFocus * 0.48 +
        splitWeight * 0.32 +
        slowYaw +
        (1 - towerEnter) * -0.4 +
        pointer.x * 0.1;
      const rotX = 0.02 + towerFocus * 0.06 - pointer.y * 0.05;

      tower.position.x = THREE.MathUtils.damp(tower.position.x, targetX, dampSpeed, delta);
      tower.position.y = THREE.MathUtils.damp(tower.position.y, targetY, dampSpeed, delta);
      tower.position.z = THREE.MathUtils.damp(tower.position.z, targetZ, dampSpeed, delta);
      tower.rotation.y = THREE.MathUtils.damp(tower.rotation.y, rotY, dampSpeed, delta);
      tower.rotation.x = THREE.MathUtils.damp(tower.rotation.x, rotX, dampSpeed, delta);
      const s = THREE.MathUtils.damp(tower.scale.x, targetScale, dampSpeed, delta);
      tower.scale.setScalar(s);

      if (towerShadowRef.current) {
        towerShadowRef.current.position.x = tower.position.x;
        towerShadowRef.current.position.z = tower.position.z;
        const shMat = towerShadowRef.current.material as THREE.MeshBasicMaterial;
        shMat.opacity = 0.72 * (1 - orbitalWeight * 0.55);
      }
    }

    // --- Portable Dual-Woofer Speaker ---
    const portable = portableGroupRef.current;
    if (portable) {
      const floatY = prefersReducedMotion
        ? 0
        : Math.sin(animClock * 1.28 + 1.4) * 0.05;
      const slowYaw = prefersReducedMotion
        ? 0
        : Math.cos(animClock * 0.52) * 0.09;

      const heroBaseX = isPortrait ? 0.56 : 0.88;
      const splitX = isPortrait ? 1.45 : 2.42;
      const targetX =
        THREE.MathUtils.lerp(heroBaseX, splitX + tailWeight * 0.2, splitWeight) -
        (isPortrait ? portableFocus * 0.15 : 0) +
        (1 - portableEnter) * 0.45;
      const targetY =
        -0.46 +
        floatY +
        orbitalWeight * 0.18 -
        (1 - portableEnter) * 0.22;
      const targetZ =
        0.5 +
        portableFocus * 0.16 -
        splitWeight * 0.1 -
        tailWeight * 0.35 +
        (1 - portableEnter) * 0.3;
      const targetScale =
        THREE.MathUtils.lerp(0.85, 1, portableEnter) *
        (isPortrait ? 0.88 : 0.94) *
        (1 - tailWeight * 0.1);

      const rotY =
        -0.46 -
        portableFocus * 0.4 -
        splitWeight * 0.38 +
        slowYaw +
        (1 - portableEnter) * 0.45 +
        pointer.x * 0.12;
      const rotX = 0.04 + portableFocus * 0.08 - pointer.y * 0.05;

      portable.position.x = THREE.MathUtils.damp(
        portable.position.x,
        targetX,
        dampSpeed,
        delta
      );
      portable.position.y = THREE.MathUtils.damp(
        portable.position.y,
        targetY,
        dampSpeed,
        delta
      );
      portable.position.z = THREE.MathUtils.damp(
        portable.position.z,
        targetZ,
        dampSpeed,
        delta
      );
      portable.rotation.y = THREE.MathUtils.damp(portable.rotation.y, rotY, dampSpeed, delta);
      portable.rotation.x = THREE.MathUtils.damp(portable.rotation.x, rotX, dampSpeed, delta);
      const s = THREE.MathUtils.damp(portable.scale.x, targetScale, dampSpeed, delta);
      portable.scale.setScalar(s);

      if (portableShadowRef.current) {
        portableShadowRef.current.position.x = portable.position.x;
        portableShadowRef.current.position.z = portable.position.z;
        const shMat = portableShadowRef.current.material as THREE.MeshBasicMaterial;
        shMat.opacity = 0.68 * (1 - orbitalWeight * 0.55);
      }
    }

    if (!prefersReducedMotion && !isPaused) {
      const bassBeat = Math.pow(Math.max(0, Math.sin(animClock * 2.9)), 4) * 0.015;
      if (towerSubConeRef.current) {
        towerSubConeRef.current.position.z = bassBeat;
      }
      if (portableConeRef.current) {
        portableConeRef.current.position.z = bassBeat * 0.8;
      }
    }

    if (rimLightRef.current) {
      rimLightRef.current.intensity = THREE.MathUtils.damp(
        rimLightRef.current.intensity,
        24 * towerEnter,
        4,
        delta
      );
      if (!prefersReducedMotion) {
        rimLightRef.current.position.x =
          2.2 + Math.sin(animClock * 0.45 + scroll * Math.PI) * 1.4;
      }
    }
  });

  return (
    <>
      <color attach="background" args={[FLOOR_GRADIENT_COLOR]} />
      <fog ref={fogRef} attach="fog" args={[FLOOR_GRADIENT_COLOR, 7.5, 14.5]} />

      {/* Studio 3-Point Lighting */}
      <ambientLight intensity={0.34} />
      <directionalLight
        position={[-3.2, 4.8, 3.8]}
        intensity={1.75}
        color="#f5f5f5"
        castShadow={!isSmallPhone}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
      <spotLight
        ref={rimLightRef}
        position={[2.8, 3.2, -2.4]}
        angle={0.55}
        penumbra={0.85}
        intensity={0}
        color="#e6c39c"
      />
      <pointLight
        position={[-2.4, -0.4, -2.2]}
        intensity={6}
        distance={8}
        color="#c8d6df"
      />

      {/* Main 3D Speaker Hardware */}
      <group>
        <TowerSpeakerModel
          groupRef={towerGroupRef}
          subConeRef={towerSubConeRef}
          castShadow={!isSmallPhone}
        />
        <PortableSpeakerModel
          groupRef={portableGroupRef}
          coneRef={portableConeRef}
          castShadow={!isSmallPhone}
        />
      </group>

      {/* Grounded studio contact shadows */}
      <mesh
        ref={towerShadowRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[-0.72, -1.24, -0.06]}
      >
        <planeGeometry args={[1.65, 1.45]} />
        <meshBasicMaterial
          map={contactShadowTex}
          transparent
          opacity={0.72}
          depthWrite={false}
        />
      </mesh>
      <mesh
        ref={portableShadowRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0.88, -1.24, 0.5]}
      >
        <planeGeometry args={[1.25, 1.1]} />
        <meshBasicMaterial
          map={contactShadowTex}
          transparent
          opacity={0.68}
          depthWrite={false}
        />
      </mesh>

      {/* Matte studio floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.25, 0]}
        receiveShadow={!isSmallPhone}
      >
        <circleGeometry args={[10, 48]} />
        <meshStandardMaterial
          color="#0b0b0d"
          roughness={0.86}
          metalness={0.14}
        />
      </mesh>
    </>
  );
}
