"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

/**
 * Global Motion configuration that honors the user's OS-level
 * prefers-reduced-motion setting across all Motion components.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
