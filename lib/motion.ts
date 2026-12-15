import { useSyncExternalStore } from "react";
import { useReducedMotion, type Transition, type Variants } from "motion/react";

/**
 * Shared Motion curves, springs, variants, and accessibility helpers
 * for Jay Ranjeet Electronics. Pair with <MotionProvider> (reducedMotion="user").
 */
export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;
export const MOTION_EASE_EMPHASIS = [0.16, 1, 0.3, 1] as const;
export const MOTION_EASE_EXIT = [0.4, 0, 1, 1] as const;

export const MOTION_DURATION = {
  instant: 0.12,
  fast: 0.18,
  base: 0.32,
  slow: 0.48,
  hero: 0.62,
} as const;

export const SPRING_SNAPPY: Transition = {
  type: "spring",
  stiffness: 460,
  damping: 32,
  mass: 0.7,
};

export const SPRING_GENTLE: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 26,
  mass: 0.9,
};

export const SPRING_TACTILE: Transition = {
  type: "spring",
  stiffness: 520,
  damping: 26,
  mass: 0.6,
};

export const BASE_TRANSITION: Transition = {
  duration: MOTION_DURATION.base,
  ease: MOTION_EASE,
};

export const EMPHASIS_TRANSITION: Transition = {
  duration: MOTION_DURATION.slow,
  ease: MOTION_EASE_EMPHASIS,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.05,
} as const;

export const VIEWPORT_SECTION = {
  once: true,
  amount: 0.08,
} as const;

export const HOVER_TAP_BUTTON = {
  whileHover: { scale: 1.015 },
  whileTap: { scale: 0.975 },
  transition: SPRING_TACTILE,
} as const;

export const HOVER_TAP_SUBTLE = {
  whileTap: { scale: 0.985 },
  transition: SPRING_SNAPPY,
} as const;

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: BASE_TRANSITION,
  },
};

export const maskWordVariants: Variants = {
  hidden: { opacity: 0, y: "105%" },
  visible: {
    opacity: 1,
    y: "0%",
    transition: EMPHASIS_TRANSITION,
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.055,
    },
  },
};

export function createStaggerVariants(
  staggerChildren = 0.05,
  delayChildren = 0
): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  };
}

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const noopSubscribe = () => () => {};
const getTrueSnapshot = () => true;
const getFalseSnapshot = () => false;

function subscribeFinePointer(callback: () => void) {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};
  const media = window.matchMedia(FINE_POINTER_QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getFinePointerSnapshot() {
  return (
    typeof window !== "undefined" &&
    Boolean(window.matchMedia?.(FINE_POINTER_QUERY).matches)
  );
}

/**
 * Hydration-safe hook indicating whether pointer-driven hover effects
 * (3D tilt, spotlight sheen, parallax mouse offset) should be enabled.
 * Always returns false on SSR and on touch/reduced-motion devices.
 */
export function useInteractiveMotion(): {
  canHoverPointer: boolean;
  prefersReducedMotion: boolean;
  mounted: boolean;
} {
  const reduced = useReducedMotion();
  const mounted = useSyncExternalStore(
    noopSubscribe,
    getTrueSnapshot,
    getFalseSnapshot
  );
  const finePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFalseSnapshot
  );

  const prefersReducedMotion = mounted && Boolean(reduced);

  return {
    canHoverPointer: mounted && finePointer && !prefersReducedMotion,
    prefersReducedMotion,
    mounted,
  };
}
