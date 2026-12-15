"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "motion/react";
import { SPRING_GENTLE, SPRING_SNAPPY, useInteractiveMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface InteractiveCardSurfaceProps {
  children: ReactNode;
  className?: string;
  maxTiltDeg?: number;
  enableSpotlight?: boolean;
  onHoverChange?: (hovered: boolean) => void;
}

/**
 * GPU-accelerated 3D perspective tilt + cursor spotlight surface.
 * Updates MotionValues directly without triggering React re-renders.
 * Disabled automatically on touch screens and under prefers-reduced-motion.
 */
export function InteractiveCardSurface({
  children,
  className,
  maxTiltDeg = 4,
  enableSpotlight = true,
  onHoverChange,
}: InteractiveCardSurfaceProps) {
  const { canHoverPointer, prefersReducedMotion } = useInteractiveMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const spotOpacityRaw = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, SPRING_GENTLE);
  const rotateY = useSpring(rotateYRaw, SPRING_GENTLE);
  const spotOpacity = useSpring(spotOpacityRaw, SPRING_SNAPPY);

  const spotlightBg = useMotionTemplate`radial-gradient(240px circle at ${spotX}% ${spotY}%, rgba(23, 23, 23, 0.055), transparent 70%)`;

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!canHoverPointer || event.pointerType !== "mouse") return;
    const node = containerRef.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rotateXRaw.set((0.5 - py) * (maxTiltDeg * 2));
    rotateYRaw.set((px - 0.5) * (maxTiltDeg * 2));
    spotX.set(px * 100);
    spotY.set(py * 100);
  };

  const handlePointerEnter = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") {
      onHoverChange?.(true);
    }
    if (!canHoverPointer || event.pointerType !== "mouse") return;
    spotOpacityRaw.set(1);
  };

  const handlePointerLeave = () => {
    onHoverChange?.(false);
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    spotOpacityRaw.set(0);
  };

  return (
    <div style={{ perspective: canHoverPointer ? "900px" : undefined }} className="h-full">
      <motion.div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
        style={
          canHoverPointer
            ? {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        className={cn("relative h-full will-change-transform", className)}
      >
        {children}

        {canHoverPointer && enableSpotlight ? (
          <motion.div
            aria-hidden="true"
            style={{
              opacity: spotOpacity,
              background: spotlightBg,
            }}
            className="pointer-events-none absolute inset-0 z-30 rounded-[inherit]"
          />
        ) : null}
      </motion.div>
    </div>
  );
}
