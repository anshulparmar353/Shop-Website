"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MOTION_DURATION, MOTION_EASE, useInteractiveMotion } from "@/lib/motion";

interface ExpandableContentProps {
  open: boolean;
  children: ReactNode;
  className?: string;
  id?: string;
}

/**
 * Accessible accordion / disclosure panel with GPU opacity + smooth height reveal.
 */
export function ExpandableContent({
  open,
  children,
  className,
  id,
}: ExpandableContentProps) {
  const { prefersReducedMotion } = useInteractiveMotion();

  if (prefersReducedMotion) {
    return open ? (
      <div id={id} className={className}>
        {children}
      </div>
    ) : null;
  }

  return (
    <AnimatePresence initial={false}>
      {open ? (
        <motion.div
          id={id}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{
            height: { duration: MOTION_DURATION.base, ease: MOTION_EASE },
            opacity: { duration: MOTION_DURATION.fast, ease: MOTION_EASE },
          }}
          className={className}
          style={{ overflow: "hidden" }}
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
