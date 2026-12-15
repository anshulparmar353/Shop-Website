"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { useInView, useScroll } from "motion/react";
import { Hero3DFallback } from "@/components/home/hero-3d/hero-3d-fallback";
import { useInteractiveMotion } from "@/lib/motion";

const Hero3DCanvas = dynamic(
  () =>
    import("@/components/home/hero-3d/hero-3d-canvas").then(
      (mod) => mod.Hero3DCanvas
    ),
  {
    ssr: false,
    loading: () => <Hero3DFallback />,
  }
);

/**
 * Unified full-page dark studio 3D canvas shared seamlessly across the entire
 * Jay Ranjeet Electronics homepage. Runs continuously even with zero scrolling
 * and choreographs camera & soundwave fields as the visitor explores down.
 */
export function HomePageStage({ children }: { children: ReactNode }) {
  const pageRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const seekPhaseRef = useRef<number | null>(null);

  const { canHoverPointer } = useInteractiveMotion();
  const isInView = useInView(pageRef, { amount: 0.01 });
  const [sceneReady, setSceneReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ["start start", "end end"],
  });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!canHoverPointer || event.pointerType !== "mouse") return;
    const width = window.innerWidth || 1;
    const height = window.innerHeight || 1;
    pointerRef.current.x = (event.clientX / width - 0.5) * 2;
    pointerRef.current.y = (event.clientY / height - 0.5) * 2;
  };

  const handlePointerLeave = () => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  };

  const handleReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  return (
    <div
      ref={pageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-screen overflow-x-clip bg-[#08080a] text-white"
    >
      {/* Fixed full-bleed 3D world spanning the entire homepage */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[#08080a]"
      >
        <Hero3DCanvas
          scrollProgress={scrollYProgress}
          pointerRef={pointerRef}
          seekPhaseRef={seekPhaseRef}
          isInView={isInView}
          onReady={handleReady}
          sceneReady={sceneReady}
        />
        {/* Subtle radial vignette and top/bottom scrims preserving legible foreground contrast */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_38%,rgba(8,8,10,0.68)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#08080a]/75 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#08080a]/85 to-transparent" />
      </div>

      {/* All scrolling & animated homepage sections layered cleanly above */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
