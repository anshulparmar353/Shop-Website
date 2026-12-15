"use client";

import { useState } from "react";
import Link from "next/link";
import type { CategoryItem } from "@/types/catalogue";
import { ProductVisual } from "@/components/catalogue/product-visual";
import { InteractiveCardSurface } from "@/components/motion/interactive-surface";
import {
  AnimatedArrowIcon,
  AnimatedCategoryIcon,
} from "@/components/icons/animated-icons";

interface CategoryCardProps {
  category: CategoryItem;
  tone?: "light" | "dark";
}

export function CategoryCard({ category, tone = "light" }: CategoryCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const isDark = tone === "dark";

  return (
    <InteractiveCardSurface
      maxTiltDeg={3.5}
      onHoverChange={setIsHovered}
      className="rounded-lg"
    >
      <article
        className={
          isDark
            ? "group flex h-full flex-col overflow-hidden rounded-xl border border-white/14 bg-[#121216]/82 text-white backdrop-blur-md transition-colors duration-200 hover:border-white/35 hover:bg-[#17171c]/90"
            : "group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background transition-colors duration-200 hover:border-foreground/35 hover:bg-secondary/10"
        }
      >
        <Link
          href={category.href}
          className={
            isDark
              ? "block overflow-hidden border-b border-white/10 bg-[#f5f5f5]"
              : "block overflow-hidden border-b border-border bg-secondary"
          }
          aria-label={`Explore ${category.name}`}
        >
          <ProductVisual
            kind={category.visualKind}
            src={category.image}
            alt={`${category.name} category visual`}
            className="aspect-square w-full"
          />
        </Link>

        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3
                className={
                  isDark
                    ? "text-base font-semibold tracking-tight text-white"
                    : "text-base font-semibold tracking-tight text-foreground"
                }
              >
                <Link
                  href={category.href}
                  className={
                    isDark
                      ? "transition-colors hover:text-[#d6b08a]"
                      : "transition-colors hover:text-muted-foreground"
                  }
                >
                  {category.name}
                </Link>
              </h3>
              <AnimatedCategoryIcon
                kind={category.visualKind}
                active={isHovered}
                className={
                  isDark
                    ? "size-4 shrink-0 text-white/60 transition-colors group-hover:text-white"
                    : "size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
                }
              />
            </div>
            <p
              className={
                isDark
                  ? "mt-2 text-xs leading-relaxed text-white/65 sm:text-sm"
                  : "mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm"
              }
            >
              {category.description}
            </p>
          </div>

          <div
            className={
              isDark
                ? "mt-4 border-t border-white/10 pt-3.5 sm:mt-5"
                : "mt-4 border-t border-border pt-3.5 sm:mt-5"
            }
          >
            <Link
              href={category.href}
              className={
                isDark
                  ? "inline-flex items-center gap-1.5 text-xs font-medium text-white transition-colors hover:text-[#d6b08a] sm:text-sm"
                  : "inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition-colors hover:text-muted-foreground sm:text-sm"
              }
            >
              <span>
                Explore Collection
                <span className="sr-only"> — {category.name}</span>
              </span>
              <AnimatedArrowIcon
                direction="right"
                active={isHovered}
                className="size-3.5"
              />
            </Link>
          </div>
        </div>
      </article>
    </InteractiveCardSurface>
  );
}
