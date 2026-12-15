"use client";

import * as THREE from "three";
import {
  Component,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { Canvas, useThree } from "@react-three/fiber";
import type { MotionValue } from "motion/react";
import { SpeakerStageScene } from "@/components/home/hero-3d/speaker-stage-scene";
import { Hero3DFallback } from "@/components/home/hero-3d/hero-3d-fallback";
import { useInteractiveMotion } from "@/lib/motion";

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const SMALL_PHONE_QUERY = "(max-width: 767px)";
const noopSubscribe = () => () => {};
const getFalse = () => false;

function subscribeSmallPhone(cb: () => void) {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};
  const media = window.matchMedia(SMALL_PHONE_QUERY);
  media.addEventListener("change", cb);
  return () => media.removeEventListener("change", cb);
}

function getSmallPhoneSnapshot() {
  return (
    typeof window !== "undefined" &&
    Boolean(window.matchMedia?.(SMALL_PHONE_QUERY).matches)
  );
}

function subscribeWebGL(): () => void {
  return noopSubscribe();
}

function getWebGLSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function DemandScrollInvalidator({
  scrollProgress,
  active,
}: {
  scrollProgress: MotionValue<number>;
  active: boolean;
}) {
  const { invalidate } = useThree();

  useEffect(() => {
    if (!active) return;
    invalidate();
    return scrollProgress.on("change", () => invalidate());
  }, [active, invalidate, scrollProgress]);

  return null;
}

interface Hero3DCanvasProps {
  scrollProgress: MotionValue<number>;
  pointerRef: React.RefObject<{ x: number; y: number }>;
  seekPhaseRef: React.RefObject<number | null>;
  isInView: boolean;
  isPaused?: boolean;
  onActChange?: (actIndex: number) => void;
  onProgressUpdate?: (phase: number) => void;
  onReady: () => void;
  sceneReady: boolean;
}

export function Hero3DCanvas({
  scrollProgress,
  pointerRef,
  seekPhaseRef,
  isInView,
  isPaused = false,
  onActChange,
  onProgressUpdate,
  onReady,
  sceneReady,
}: Hero3DCanvasProps) {
  const { canHoverPointer, prefersReducedMotion, mounted } =
    useInteractiveMotion();

  const isSmallPhone = useSyncExternalStore(
    subscribeSmallPhone,
    getSmallPhoneSnapshot,
    getFalse
  );
  const webglSupported = useSyncExternalStore(
    subscribeWebGL,
    getWebGLSnapshot,
    getFalse
  );

  const [contextLost, setContextLost] = useState(false);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    scrollProgressRef.current = scrollProgress.get();
    return scrollProgress.on("change", (latest) => {
      scrollProgressRef.current = latest;
    });
  }, [scrollProgress]);

  const frameloop = useMemo<"always" | "demand" | "never">(() => {
    if (!isInView) return "never";
    return prefersReducedMotion ? "demand" : "always";
  }, [isInView, prefersReducedMotion]);

  if (!mounted || !webglSupported || contextLost) {
    return <Hero3DFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<Hero3DFallback />}>
      <div className="relative h-full w-full">
        <Canvas
          shadows={isSmallPhone ? false : { type: THREE.PCFShadowMap }}
          dpr={isSmallPhone ? [1, 1.35] : [1, 1.8]}
          frameloop={frameloop}
          camera={{
            position: [0, 0.22, 5.15],
            fov: 38,
            near: 0.1,
            far: 45,
          }}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            alpha: false,
          }}
          onCreated={({ gl }) => {
            const onLost = (event: Event) => {
              event.preventDefault();
              setContextLost(true);
            };
            gl.domElement.addEventListener("webglcontextlost", onLost, {
              once: true,
            });
          }}
          className="h-full w-full"
        >
          <DemandScrollInvalidator
            scrollProgress={scrollProgress}
            active={prefersReducedMotion && isInView}
          />
          <SpeakerStageScene
            scrollProgressRef={scrollProgressRef}
            pointerRef={pointerRef}
            seekPhaseRef={seekPhaseRef}
            canHoverPointer={canHoverPointer}
            isSmallPhone={isSmallPhone}
            isPaused={isPaused}
            prefersReducedMotion={prefersReducedMotion}
            onActChange={onActChange}
            onProgressUpdate={onProgressUpdate}
            onReady={onReady}
          />
        </Canvas>

        {/* Smooth crossfade from SSR studio preview into WebGL */}
        <Hero3DFallback isOverlay readyToHide={sceneReady} />
      </div>
    </WebGLErrorBoundary>
  );
}
