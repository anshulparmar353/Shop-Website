"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LayoutGroup, motion, useScroll, useTransform } from "motion/react";
import { buttonVariants } from "@/components/ui/button";
import { SplitText } from "@/components/motion/split-text";
import { Reveal } from "@/components/motion/reveal";
import { AnimatedArrowIcon } from "@/components/icons/animated-icons";
import {
  MOTION_DURATION,
  MOTION_EASE,
  SPRING_SNAPPY,
  useInteractiveMotion,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

interface TurboHighlight {
  id: string;
  index: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  href: string;
}

const TURBO_HIGHLIGHTS: readonly TurboHighlight[] = [
  {
    id: "tower",
    index: "01",
    title: "Heavy-Duty DJ Tower Systems",
    description:
      "Multi-driver matte-black Turbo DJ towers combining upper twin horns, front level display, and a deep-bass lower woofer.",
    image: "/images/products/turbo-tower-studio.jpg",
    alt: "Matte-black Turbo 3-way DJ tower speaker with horn tweeter and lower subwoofer",
    href: "/products/demo-home-tower-speaker-system/",
  },
  {
    id: "portable",
    index: "02",
    title: "Dual-Woofer Party Box Trolleys",
    description:
      "Portable Turbo party speakers with full steel mesh grilles, twin lit woofers, top mixer knobs, and rolling rear wheels.",
    image: "/images/products/turbo-portable-studio.jpg",
    alt: "Matte-black Turbo dual-woofer party box trolley speaker on clean light studio backdrop",
    href: "/products/demo-portable-wireless-speaker/",
  },
  {
    id: "audition",
    index: "03",
    title: "Live Counter Audition in Ashta",
    description:
      "Visit Jay Ranjeet Electronics at Manas Bhavan to hear Turbo Party Box and Tower systems in person before you choose.",
    image: "/images/products/turbo-tower-studio.jpg",
    alt: "Turbo floorstanding DJ speaker showcased at Jay Ranjeet Electronics",
    href: "/#contact",
  },
] as const;

export function TurboSpotlightSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useInteractiveMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const leftCardY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [18, -14]
  );
  const rightCardY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-12, 16]
  );

  const activeHighlight = TURBO_HIGHLIGHTS[activeIndex] ?? TURBO_HIGHLIGHTS[0];

  return (
    <section
      ref={sectionRef}
      id="turbo-spotlight"
      aria-labelledby="turbo-spotlight-heading"
      className="relative overflow-hidden border-t border-white/10 bg-black/25 py-16 text-white backdrop-blur-[1px] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Dora-style Full-Stage Editorial Statement */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#d6b08a] uppercase">
            Flagship Audio Focus &middot; Built Around Turbo Sound
          </p>
          <h2
            id="turbo-spotlight-heading"
            className="mt-3 text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.4rem]"
          >
            <SplitText text="Unheard-of power. On every level." trigger="inView" />
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            Speakers are the heart of Jay Ranjeet Electronics. As the 3D stage
            opens across the acoustic wavefield, compare tall Turbo home towers
            and portable party box builds ready to audition in Ashta.
          </p>
        </Reveal>

        <div className="mt-10 grid items-center gap-8 sm:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Dark-Glass Dual Turbo Hardware Cards */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 sm:gap-5">
              <motion.div
                style={{ y: leftCardY }}
                className="col-span-7 overflow-hidden rounded-2xl border border-white/15 bg-[#121216]/85 backdrop-blur-md"
              >
                <Link
                  href="/products/demo-home-tower-speaker-system/"
                  className="group relative block aspect-[4/5] w-full bg-[#f5f5f5]"
                  aria-label="Inspect Turbo Heavy-Duty 3-Way DJ Tower Speaker"
                >
                  <Image
                    src="/images/products/turbo-tower-studio.jpg"
                    alt="Turbo Heavy-Duty 3-Way DJ Tower Speaker in matte black"
                    fill
                    sizes="(max-width: 1024px) 58vw, 340px"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 rounded-full border border-black/10 bg-white/95 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#171717] uppercase">
                    DJ Tower
                  </span>
                </Link>
              </motion.div>

              <motion.div
                style={{ y: rightCardY }}
                className="col-span-5 flex flex-col justify-between gap-4"
              >
                <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#121216]/85 backdrop-blur-md">
                  <Link
                    href="/products/demo-portable-wireless-speaker/"
                    className="group relative block aspect-square w-full bg-[#f5f5f5]"
                    aria-label="Inspect Turbo Dual-Woofer Party Box Trolley Speaker"
                  >
                    <Image
                      src="/images/products/turbo-portable-studio.jpg"
                      alt="Turbo Dual-Woofer Party Box Trolley Speaker"
                      fill
                      sizes="(max-width: 1024px) 40vw, 240px"
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-2.5 left-2.5 rounded-full border border-black/10 bg-white/95 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#171717] uppercase">
                      Party Box
                    </span>
                  </Link>
                </div>

                <div className="rounded-2xl border border-white/14 bg-[#121216]/85 p-4 backdrop-blur-md">
                  <p className="text-[10px] font-semibold tracking-[0.16em] text-[#d6b08a] uppercase">
                    Primary Brand
                  </p>
                  <p className="mt-1 text-lg font-semibold tracking-tight text-white sm:text-xl">
                    TURBO
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-white/65">
                    Sample models shown — full lineup verified at our counter.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Interactive Dark-Glass Pillar Selector */}
          <div className="lg:col-span-6">
            <LayoutGroup id="turbo-pillar-list">
              <div className="space-y-3">
                {TURBO_HIGHLIGHTS.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      aria-expanded={isActive}
                      className={cn(
                        "relative w-full rounded-2xl border p-4 text-left backdrop-blur-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-white sm:p-5",
                        isActive
                          ? "border-white/30 bg-white/[0.1]"
                          : "border-white/12 bg-black/45 hover:border-white/25 hover:bg-white/[0.06]"
                      )}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="turbo-pillar-accent"
                          aria-hidden="true"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : SPRING_SNAPPY
                          }
                          className="absolute top-3.5 bottom-3.5 left-1.5 w-[2.5px] rounded-full bg-[#d6b08a]"
                        />
                      ) : null}

                      <div className="pl-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-white sm:text-base">
                            <span className="mr-2 font-mono text-xs text-[#d6b08a]">
                              {item.index}
                            </span>
                            {item.title}
                          </span>
                        </div>
                        <motion.p
                          initial={false}
                          animate={{
                            opacity: isActive ? 1 : 0.72,
                          }}
                          transition={{
                            duration: prefersReducedMotion
                              ? 0
                              : MOTION_DURATION.fast,
                            ease: MOTION_EASE,
                          }}
                          className="mt-1.5 text-xs leading-relaxed text-white/70 sm:text-sm"
                        >
                          {item.description}
                        </motion.p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href={activeHighlight.href}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "group h-11 rounded-full bg-white px-6 text-sm font-medium text-[#171717] transition-transform duration-150 hover:bg-white/90 active:scale-[0.98]"
                )}
              >
                <span>Explore Turbo Audio</span>
                <AnimatedArrowIcon direction="right" className="size-4" />
              </Link>
              <Link
                href="/categories/speakers-audio/"
                className="text-sm font-medium text-white underline underline-offset-4 transition-colors hover:text-[#d6b08a]"
              >
                View Speakers &amp; Audio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
