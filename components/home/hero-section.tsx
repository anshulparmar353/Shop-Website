"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, MapPin } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ProductVisual } from "@/components/catalogue/product-visual";
import { STORE_INFO } from "@/lib/constants/store";
import { BASE_TRANSITION, MOTION_DURATION } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { VisualKind } from "@/types/catalogue";

const HERO_SHOWCASE_TILES: readonly {
  kind: VisualKind;
  src: string;
  label: string;
  href: string;
  alt: string;
}[] = [
  {
    kind: "speakers",
    src: "/images/products/speaker-portable-front.svg",
    label: "Speakers & Audio",
    href: "/categories/speakers-audio/",
    alt: "Illustration representing speakers and audio equipment",
  },
  {
    kind: "helmets",
    src: "/images/products/helmet-fullface-side.svg",
    label: "Helmets",
    href: "/categories/helmets/",
    alt: "Illustration representing protective riding helmets",
  },
  {
    kind: "bike",
    src: "/images/products/bike-aux-light.svg",
    label: "Bike Accessories",
    href: "/categories/bike-accessories/",
    alt: "Illustration representing bike accessories",
  },
  {
    kind: "car-tractor",
    src: "/images/products/tractor-cabin-audio.svg",
    label: "Car & Tractor",
    href: "/categories/car-tractor-accessories/",
    alt: "Illustration representing car and tractor accessories",
  },
] as const;

export function HeroSection() {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={BASE_TRANSITION}
          className="lg:col-span-6"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
            {STORE_INFO.hero.eyebrow}
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
            {STORE_INFO.hero.heading}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {STORE_INFO.hero.subheading}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={STORE_INFO.hero.primaryCta.href}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-11 rounded-full px-6 text-sm font-medium transition-transform duration-200 hover:-translate-y-0.5"
              )}
            >
              <span>{STORE_INFO.hero.primaryCta.label}</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>

            <Link
              href={STORE_INFO.hero.secondaryCta.href}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 rounded-full px-6 text-sm font-medium transition-colors duration-200"
              )}
            >
              {STORE_INFO.hero.secondaryCta.label}
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:text-sm">
            <MapPin
              className="size-4 shrink-0 text-foreground"
              aria-hidden="true"
            />
            <span>{STORE_INFO.address}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            ...BASE_TRANSITION,
            delay: 0.08,
            duration: MOTION_DURATION.slow,
          }}
          className="lg:col-span-6"
        >
          <div className="rounded-2xl border border-border bg-secondary/45 p-3 sm:p-4">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {HERO_SHOWCASE_TILES.map((tile) => (
                <Link
                  key={tile.kind}
                  href={tile.href}
                  className="group relative overflow-hidden rounded-xl border border-border bg-background transition-colors duration-300 hover:border-foreground/25"
                >
                  <ProductVisual
                    kind={tile.kind}
                    src={tile.src}
                    alt={tile.alt}
                    preload
                    className="aspect-[4/3] w-full"
                  />
                  <div className="flex items-center justify-between border-t border-border bg-background px-3.5 py-2.5">
                    <span className="truncate text-xs font-medium text-foreground sm:text-sm">
                      {tile.label}
                    </span>
                    <ArrowRight
                      className="size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-foreground"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
