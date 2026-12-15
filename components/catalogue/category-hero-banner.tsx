"use client";

import { useRef } from "react";
import Link from "next/link";
import { LayoutGroup, motion, useScroll, useTransform } from "motion/react";
import type { CategoryItem, Product } from "@/types/catalogue";
import { ProductVisual } from "@/components/catalogue/product-visual";
import { SplitText } from "@/components/motion/split-text";
import { Reveal } from "@/components/motion/reveal";
import {
  AnimatedArrowIcon,
  AnimatedCategoryIcon,
} from "@/components/icons/animated-icons";
import {
  BASE_TRANSITION,
  SPRING_SNAPPY,
  useInteractiveMotion,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

interface CategoryHeroBannerProps {
  category: CategoryItem;
  allCategories: readonly CategoryItem[];
  products: readonly Product[];
}

/**
 * Editorial introduction for /categories/[slug]:
 * - Animated typography & category collection count
 * - Subtle scroll-driven vertical parallax on large category imagery
 * - Smooth spring-indicated category-to-category switcher bar
 */
export function CategoryHeroBanner({
  category,
  allCategories,
  products,
}: CategoryHeroBannerProps) {
  const bannerRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useInteractiveMotion();

  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ["start start", "end start"],
  });

  const primaryImageY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 26]
  );
  const secondaryImageY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -18]
  );

  // Pull a second distinct local image from existing category products when available
  const secondaryImage = products
    .flatMap((item) => item.images)
    .find((img) => img.src && img.src !== category.image);

  return (
    <div
      ref={bannerRef}
      className="mt-4 overflow-hidden rounded-2xl border border-border bg-secondary/40 sm:mt-6"
    >
      <div className="grid items-center gap-6 p-5 sm:gap-8 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
        {/* Editorial Heading & Supporting Content */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
            <AnimatedCategoryIcon
              kind={category.visualKind}
              className="size-3.5 text-foreground"
            />
            <span>Category Showcase</span>
          </div>

          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:mt-4 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.06]">
            <SplitText
              text={category.name}
              trigger="mount"
              staggerDelay={0.035}
            />
          </h1>

          <Reveal delay={0.06}>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {category.description}
            </p>
          </Reveal>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { ...BASE_TRANSITION, delay: 0.14 }
            }
            className="mt-5 flex flex-wrap items-center gap-4 border-t border-border/80 pt-4 text-xs text-muted-foreground sm:text-sm"
          >
            <span>
              <strong className="font-semibold text-foreground tabular-nums">
                {products.length}
              </strong>{" "}
              {products.length === 1 ? "demo listing" : "demo listings"} in
              collection
            </span>
            <span aria-hidden="true" className="text-border">
              &bull;
            </span>
            <Link
              href="/products/"
              className="group inline-flex items-center gap-1 font-medium text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground"
            >
              <span>All store categories</span>
              <AnimatedArrowIcon direction="right" className="size-3.5" />
            </Link>
          </motion.div>
        </div>

        {/* Large Editorial Studio Imagery with Subtle Parallax */}
        <div className="lg:col-span-5">
          <div className="grid grid-cols-12 items-end gap-3 sm:gap-4">
            <motion.div
              style={{ y: primaryImageY }}
              className={cn(
                "overflow-hidden rounded-xl border border-border bg-background shadow-2xs",
                secondaryImage ? "col-span-8" : "col-span-12"
              )}
            >
              <ProductVisual
                kind={category.visualKind}
                src={category.image}
                alt={`${category.name} collection visual`}
                preload
                className="aspect-square w-full"
              />
            </motion.div>

            {secondaryImage ? (
              <motion.div
                style={{ y: secondaryImageY }}
                className="col-span-4 overflow-hidden rounded-xl border border-border bg-background shadow-2xs"
              >
                <ProductVisual
                  kind={secondaryImage.visualKind}
                  src={secondaryImage.src}
                  alt={secondaryImage.alt}
                  className="aspect-square w-full"
                />
              </motion.div>
            ) : null}
          </div>
        </div>
      </div>

      {/* Interactive Category-to-Category Navigation Strip */}
      <LayoutGroup id="category-editorial-nav">
        <nav
          aria-label="Browse categories"
          className="border-t border-border bg-background/85 px-4 py-3 sm:px-8"
        >
          <div className="flex flex-wrap items-center gap-2">
            {allCategories.map((item) => {
              const active = item.slug === category.slug;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring sm:text-[13px]",
                    active
                      ? "border-transparent text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="category-nav-pill"
                      aria-hidden="true"
                      transition={
                        prefersReducedMotion ? { duration: 0 } : SPRING_SNAPPY
                      }
                      className="absolute inset-0 rounded-full bg-primary"
                    />
                  ) : null}
                  <AnimatedCategoryIcon
                    kind={item.visualKind}
                    active={active}
                    className={cn(
                      "relative z-10 size-3.5",
                      active ? "text-primary-foreground" : "text-muted-foreground"
                    )}
                  />
                  <span className="relative z-10">{item.name}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </LayoutGroup>
    </div>
  );
}
