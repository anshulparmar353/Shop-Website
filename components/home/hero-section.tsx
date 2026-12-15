"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { buttonVariants } from "@/components/ui/button";
import { SplitText } from "@/components/motion/split-text";
import {
  AnimatedArrowIcon,
  AnimatedCategoryIcon,
  AnimatedLocationIcon,
  AnimatedPhoneIcon,
} from "@/components/icons/animated-icons";
import { STORE_INFO, getPhoneHref } from "@/lib/constants/store";
import { CATEGORIES } from "@/lib/data/categories";
import {
  BASE_TRANSITION,
  SPRING_TACTILE,
  useInteractiveMotion,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const { prefersReducedMotion } = useInteractiveMotion();

  return (
    <section
      aria-label="Jay Ranjeet Electronics Audio Showcase"
      className="relative flex min-h-[calc(100vh-5.8rem)] flex-col justify-between overflow-x-clip px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-6"
    >
      {/* Massive behind-the-speakers studio watermark inspired by flagship audio launches */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
      >
        <span className="text-[4.75rem] font-bold tracking-[-0.05em] text-white/[0.045] sm:text-[9.5rem] lg:text-[14rem]">
          TURBO
        </span>
      </div>

      {/* Top Editorial Lockup */}
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.p
          data-motion-reveal=""
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion ? { duration: 0 } : BASE_TRANSITION
          }
          className="text-[10px] font-semibold tracking-[0.22em] text-[#d6b08a] uppercase sm:text-[11px]"
        >
          {STORE_INFO.hero.eyebrow}
        </motion.p>

        <h1 className="mt-1.5 text-[1.72rem] leading-[1.06] font-semibold tracking-[-0.035em] text-white sm:mt-2.5 sm:text-4xl lg:text-[2.95rem] lg:leading-[1.04]">
          <SplitText
            text={STORE_INFO.hero.heading}
            trigger="mount"
            staggerDelay={0.03}
            initialDelay={0.02}
          />
        </h1>

        <motion.p
          data-motion-reveal=""
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { ...BASE_TRANSITION, delay: 0.14 }
          }
          className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-white/75 sm:mt-2.5 sm:text-sm"
        >
          {STORE_INFO.hero.subheading}
        </motion.p>
      </div>

      {/* Unobstructed Open Center Stage Window framing live floating 3D speakers */}
      <div
        aria-hidden="true"
        className="pointer-events-none min-h-[200px] flex-1 sm:min-h-[240px] md:min-h-[280px] lg:min-h-[240px]"
      />

      {/* Bottom Interactive Dock (Store CTAs + Contacts) */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center gap-3">
        {/* Primary & Secondary CTAs */}
        <motion.div
          data-motion-reveal=""
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { ...BASE_TRANSITION, delay: 0.18 }
          }
          className="grid w-full max-w-md grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:justify-center sm:gap-3"
        >
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { scale: 1.015 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.975 }}
            transition={SPRING_TACTILE}
          >
            <Link
              href={STORE_INFO.hero.primaryCta.href}
              className={cn(
                buttonVariants({ size: "lg" }),
                "group h-10 w-full rounded-full bg-white px-4 text-[13px] font-medium whitespace-nowrap text-[#171717] transition-opacity duration-150 hover:bg-white/90 sm:h-11 sm:w-auto sm:px-6 sm:text-sm"
              )}
            >
              <span>{STORE_INFO.hero.primaryCta.label}</span>
              <AnimatedArrowIcon direction="right" className="size-4" />
            </Link>
          </motion.div>

          <motion.div
            whileHover={prefersReducedMotion ? undefined : { scale: 1.015 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.975 }}
            transition={SPRING_TACTILE}
          >
            <Link
              href={STORE_INFO.hero.secondaryCta.href}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-10 w-full rounded-full border-white/25 bg-black/35 px-4 text-[13px] font-medium whitespace-nowrap text-white backdrop-blur-sm transition-colors duration-150 hover:border-white/50 hover:bg-white/10 hover:text-white sm:h-11 sm:w-auto sm:px-6 sm:text-sm"
              )}
            >
              {STORE_INFO.hero.secondaryCta.label}
            </Link>
          </motion.div>
        </motion.div>

        {/* Category Pills & Store Contact Bar */}
        <motion.div
          data-motion-reveal=""
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { ...BASE_TRANSITION, delay: 0.24 }
          }
          className="flex w-full flex-col items-center gap-2.5 border-t border-white/12 pt-3.5"
        >
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={cat.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/14 bg-black/40 px-2.5 py-1 text-[11px] font-medium text-white/80 backdrop-blur-sm transition-colors hover:border-white/35 hover:bg-white/12 hover:text-white focus-visible:outline-2 focus-visible:outline-white sm:px-3 sm:text-xs"
              >
                <AnimatedCategoryIcon
                  kind={cat.visualKind}
                  className="size-3.5 text-white/70"
                />
                <span>{cat.name}</span>
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-white/65 sm:text-xs">
            <span className="inline-flex items-center gap-1.5">
              <AnimatedLocationIcon className="size-3.5 shrink-0 text-white/80" />
              <span>{STORE_INFO.address}</span>
            </span>
            <span className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 tabular-nums">
              {STORE_INFO.contact.numbers.map((item) => {
                const tel = getPhoneHref(item.phoneNumber);
                if (!tel) return null;
                return (
                  <a
                    key={item.id}
                    href={tel}
                    className="inline-flex items-center gap-1 text-white/80 transition-colors hover:text-white"
                  >
                    <AnimatedPhoneIcon className="size-3" />
                    <span>
                      {item.name} &middot; {item.display}
                    </span>
                  </a>
                );
              })}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
