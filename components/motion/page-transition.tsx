"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { MOTION_DURATION, MOTION_EASE, useInteractiveMotion } from "@/lib/motion";

/**
 * Static-export-safe main-content entrance fade.
 * Uses opacity only (never translates or switches keys across hydration) so
 * child components stay mounted, sticky galleries remain unbroken, and browser
 * Back/Forward scroll restoration works naturally.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const { prefersReducedMotion } = useInteractiveMotion();

  return (
    <motion.div
      data-motion-reveal=""
      initial={{ opacity: 0.96 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: prefersReducedMotion ? 0 : MOTION_DURATION.fast,
        ease: MOTION_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}
