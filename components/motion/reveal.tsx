"use client";

import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import {
  BASE_TRANSITION,
  EMPHASIS_TRANSITION,
  VIEWPORT_ONCE,
  fadeUpVariants,
  staggerContainerVariants,
  useInteractiveMotion,
} from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 10,
}: RevealProps) {
  const { prefersReducedMotion } = useInteractiveMotion();
  const [hasEntered, setHasEntered] = useState(false);

  return (
    <motion.div
      data-motion-reveal=""
      initial={{ opacity: 0, y }}
      animate={
        prefersReducedMotion || hasEntered ? { opacity: 1, y: 0 } : undefined
      }
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      onViewportEnter={() => setHasEntered(true)}
      transition={
        prefersReducedMotion ? { duration: 0 } : { ...BASE_TRANSITION, delay }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function MediaReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { prefersReducedMotion } = useInteractiveMotion();
  const [hasEntered, setHasEntered] = useState(false);

  return (
    <motion.div
      data-motion-reveal=""
      initial={{ opacity: 0, scale: 0.985, y: 10 }}
      animate={
        prefersReducedMotion || hasEntered
          ? { opacity: 1, scale: 1, y: 0 }
          : undefined
      }
      whileInView={
        prefersReducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }
      }
      viewport={VIEWPORT_ONCE}
      onViewportEnter={() => setHasEntered(true)}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { ...EMPHASIS_TRANSITION, delay }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul";
}) {
  const { prefersReducedMotion } = useInteractiveMotion();
  const [hasEntered, setHasEntered] = useState(false);
  const Component = as === "ul" ? motion.ul : motion.div;

  return (
    <Component
      variants={staggerContainerVariants}
      initial="hidden"
      animate={prefersReducedMotion || hasEntered ? "visible" : undefined}
      whileInView={prefersReducedMotion ? undefined : "visible"}
      viewport={VIEWPORT_ONCE}
      onViewportEnter={() => setHasEntered(true)}
      transition={prefersReducedMotion ? { duration: 0 } : undefined}
      className={className}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  const { prefersReducedMotion } = useInteractiveMotion();
  const Component = as === "li" ? motion.li : motion.div;

  return (
    <Component
      data-motion-reveal=""
      variants={fadeUpVariants}
      animate={prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
      transition={prefersReducedMotion ? { duration: 0 } : undefined}
      className={className}
    >
      {children}
    </Component>
  );
}
