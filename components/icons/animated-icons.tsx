"use client";

import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowUpDown,
  Bike,
  Car,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  HardHat,
  MapPin,
  Phone,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Speaker,
  X,
} from "lucide-react";
import { SPRING_SNAPPY, SPRING_TACTILE, useInteractiveMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { VisualKind } from "@/types/catalogue";

interface IconBaseProps {
  className?: string;
}

export function AnimatedSearchIcon({
  open = false,
  className,
}: IconBaseProps & { open?: boolean }) {
  const { prefersReducedMotion } = useInteractiveMotion();

  return (
    <motion.span
      aria-hidden="true"
      animate={
        prefersReducedMotion
          ? undefined
          : open
            ? { rotate: 90, scale: 0.96 }
            : { rotate: 0, scale: 1 }
      }
      transition={SPRING_SNAPPY}
      className={cn("pointer-events-none inline-flex items-center justify-center", className)}
    >
      {open ? <X className="size-4" /> : <Search className="size-4" />}
    </motion.span>
  );
}

/**
 * Three-bar menu icon that smoothly morphs into an X close icon.
 */
export function AnimatedMenuIcon({
  open,
  className,
}: IconBaseProps & { open: boolean }) {
  const { prefersReducedMotion } = useInteractiveMotion();
  const transition = prefersReducedMotion ? { duration: 0 } : SPRING_SNAPPY;

  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none size-5", className)}
    >
      <motion.line
        x1="3"
        y1="6"
        x2="17"
        y2="6"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        animate={open ? { y1: 10, y2: 10, rotate: 45 } : { y1: 6, y2: 6, rotate: 0 }}
        style={{ originX: "10px", originY: "10px" }}
        transition={transition}
      />
      <motion.line
        x1="3"
        y1="10"
        x2="17"
        y2="10"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        animate={open ? { opacity: 0, scaleX: 0.4 } : { opacity: 1, scaleX: 1 }}
        style={{ originX: "10px", originY: "10px" }}
        transition={transition}
      />
      <motion.line
        x1="3"
        y1="14"
        x2="17"
        y2="14"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        animate={open ? { y1: 10, y2: 10, rotate: -45 } : { y1: 14, y2: 14, rotate: 0 }}
        style={{ originX: "10px", originY: "10px" }}
        transition={transition}
      />
    </svg>
  );
}

export function AnimatedArrowIcon({
  direction = "right",
  active,
  className,
}: IconBaseProps & {
  direction?: "right" | "up-right";
  active?: boolean;
}) {
  const { prefersReducedMotion } = useInteractiveMotion();
  const offset =
    direction === "up-right" ? { x: 2, y: -2 } : { x: 3.5, y: 0 };

  const Icon = direction === "up-right" ? ArrowUpRight : ArrowRight;
  const usesParentCssHover = active === undefined;

  return (
    <motion.span
      aria-hidden="true"
      animate={prefersReducedMotion || !active ? { x: 0, y: 0 } : offset}
      transition={SPRING_SNAPPY}
      className={cn(
        "pointer-events-none inline-flex items-center justify-center",
        usesParentCssHover &&
          (direction === "up-right"
            ? "transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
            : "transition-transform duration-150 ease-out group-hover:translate-x-0.5 motion-reduce:transform-none"),
        className
      )}
    >
      <Icon className="size-full" />
    </motion.span>
  );
}

export function AnimatedFilterIcon({
  activeCount = 0,
  className,
}: IconBaseProps & { activeCount?: number }) {
  const { prefersReducedMotion } = useInteractiveMotion();
  const hasActive = activeCount > 0;

  return (
    <motion.span
      aria-hidden="true"
      animate={
        prefersReducedMotion
          ? undefined
          : { scale: hasActive ? 1.06 : 1 }
      }
      transition={SPRING_TACTILE}
      className={cn("pointer-events-none inline-flex items-center justify-center", className)}
    >
      <SlidersHorizontal className="size-4" />
    </motion.span>
  );
}

export function AnimatedSortIcon({
  sortKey,
  className,
}: IconBaseProps & { sortKey?: string }) {
  const { prefersReducedMotion } = useInteractiveMotion();
  const isCustomSort = Boolean(sortKey && sortKey !== "featured");

  return (
    <motion.span
      aria-hidden="true"
      animate={
        prefersReducedMotion
          ? undefined
          : { scale: isCustomSort ? 1.05 : 1 }
      }
      transition={SPRING_SNAPPY}
      className={cn("pointer-events-none inline-flex items-center justify-center", className)}
    >
      <ArrowUpDown className="size-3.5" />
    </motion.span>
  );
}

export function AnimatedPhoneIcon({
  className,
}: IconBaseProps & { disabled?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn("pointer-events-none inline-flex items-center justify-center", className)}
    >
      <Phone className="size-4" />
    </span>
  );
}

export function AnimatedWhatsAppIcon({
  className,
}: IconBaseProps & { disabled?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none inline-flex size-4 items-center justify-center",
        className
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-full"
      >
        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
      </svg>
    </span>
  );
}

export function AnimatedLocationIcon({ className }: IconBaseProps) {
  return (
    <span
      aria-hidden="true"
      className={cn("pointer-events-none inline-flex items-center justify-center", className)}
    >
      <MapPin className="size-4" />
    </span>
  );
}

export function AnimatedCategoryIcon({
  kind,
  active = false,
  className,
}: IconBaseProps & { kind: VisualKind; active?: boolean }) {
  const { prefersReducedMotion } = useInteractiveMotion();

  const Icon =
    kind === "speakers"
      ? Speaker
      : kind === "helmets"
        ? HardHat
        : kind === "bike"
          ? Bike
          : Car;

  return (
    <motion.span
      aria-hidden="true"
      animate={
        prefersReducedMotion || !active
          ? { scale: 1, rotate: 0 }
          : { scale: 1.08, rotate: -4 }
      }
      transition={SPRING_SNAPPY}
      className={cn("pointer-events-none inline-flex items-center justify-center", className)}
    >
      <Icon className="size-4" />
    </motion.span>
  );
}

export function AnimatedGalleryArrowIcon({
  direction,
  className,
}: IconBaseProps & { direction: "prev" | "next" }) {
  const Icon = direction === "prev" ? ChevronLeft : ChevronRight;

  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none inline-flex items-center justify-center transition-transform duration-150 ease-out motion-reduce:transform-none",
        direction === "prev"
          ? "group-hover/gal:-translate-x-0.5"
          : "group-hover/gal:translate-x-0.5",
        className
      )}
    >
      <Icon className="size-4" />
    </span>
  );
}

export function AnimatedChevronIcon({
  expanded,
  className,
}: IconBaseProps & { expanded: boolean }) {
  const { prefersReducedMotion } = useInteractiveMotion();

  return (
    <motion.span
      aria-hidden="true"
      animate={prefersReducedMotion ? undefined : { rotate: expanded ? 180 : 0 }}
      transition={SPRING_SNAPPY}
      className={cn("pointer-events-none inline-flex items-center justify-center", className)}
    >
      <ChevronDown className="size-4" />
    </motion.span>
  );
}

export function AnimatedClearFilterIcon({
  spinKey = 0,
  className,
}: IconBaseProps & { spinKey?: number }) {
  const { prefersReducedMotion } = useInteractiveMotion();

  return (
    <motion.span
      aria-hidden="true"
      animate={{ rotate: prefersReducedMotion ? 0 : spinKey * -180 }}
      transition={SPRING_SNAPPY}
      className={cn("pointer-events-none inline-flex items-center justify-center", className)}
    >
      <RotateCcw className="size-3.5" />
    </motion.span>
  );
}
