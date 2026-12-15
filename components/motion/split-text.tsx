"use client";

import { motion } from "motion/react";
import {
  EMPHASIS_TRANSITION,
  VIEWPORT_ONCE,
  maskWordVariants,
  useInteractiveMotion,
} from "@/lib/motion";

interface SplitTextProps {
  text: string;
  className?: string;
  trigger?: "mount" | "inView";
  staggerDelay?: number;
  initialDelay?: number;
}

/**
 * Masked word-by-word text reveal with GPU transform only.
 * Hydration-safe and automatically bypassed under prefers-reduced-motion.
 */
export function SplitText({
  text,
  className,
  trigger = "mount",
  staggerDelay = 0.042,
  initialDelay = 0.04,
}: SplitTextProps) {
  const { prefersReducedMotion } = useInteractiveMotion();
  const words = text.trim().split(/\s+/);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : staggerDelay,
        delayChildren: prefersReducedMotion ? 0 : initialDelay,
      },
    },
  };

  return (
    <motion.span
      aria-label={text}
      variants={containerVariants}
      initial="hidden"
      animate={
        prefersReducedMotion || trigger === "mount" ? "visible" : undefined
      }
      whileInView={
        !prefersReducedMotion && trigger === "inView" ? "visible" : undefined
      }
      viewport={trigger === "inView" ? VIEWPORT_ONCE : undefined}
      className={className}
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="-my-[0.06em] inline-block overflow-hidden py-[0.06em] align-bottom"
        >
          <motion.span
            data-motion-word=""
            aria-hidden="true"
            variants={maskWordVariants}
            animate={prefersReducedMotion ? { opacity: 1, y: "0%" } : undefined}
            transition={
              prefersReducedMotion ? { duration: 0 } : EMPHASIS_TRANSITION
            }
            className="inline-block will-change-transform"
          >
            {word}
          </motion.span>
          {index < words.length - 1 ? "\u00A0" : null}
        </span>
      ))}
    </motion.span>
  );
}
