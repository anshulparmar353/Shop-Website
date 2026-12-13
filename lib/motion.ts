import type { Transition, Variants } from "motion/react";

/**
 * Shared Motion presets for restrained, minimal retail transitions.
 * Pair with <MotionProvider> (reducedMotion="user") in the root layout.
 */
export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const MOTION_DURATION = {
  fast: 0.2,
  base: 0.35,
  slow: 0.5,
} as const;

export const BASE_TRANSITION: Transition = {
  duration: MOTION_DURATION.base,
  ease: MOTION_EASE,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
} as const;

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: BASE_TRANSITION,
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};
