"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Eye } from "lucide-react";
import type { Product } from "@/types/catalogue";
import { ProductVisual } from "@/components/catalogue/product-visual";
import { InteractiveCardSurface } from "@/components/motion/interactive-surface";
import { AnimatedArrowIcon } from "@/components/icons/animated-icons";
import { SPRING_TACTILE, useInteractiveMotion } from "@/lib/motion";
import {
  formatPriceINR,
  getAvailabilityLabel,
  getDisplayPriceLabel,
  hasDiscountedPrice,
} from "@/lib/catalogue/filters";

interface ProductCardProps {
  product: Product;
  tone?: "light" | "dark";
  onQuickView?: (product: Product) => void;
}

export function ProductCard({
  product,
  tone = "light",
  onQuickView,
}: ProductCardProps) {
  const { canHoverPointer, prefersReducedMotion } = useInteractiveMotion();
  const [isHovered, setIsHovered] = useState(false);
  const isDark = tone === "dark";

  const primaryImage = product.images[0];
  const secondaryImage = product.images[1];
  const priceLabel = getDisplayPriceLabel(product);
  const showDiscount = hasDiscountedPrice(product);
  const productHref = `/products/${product.slug}/`;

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
        <div
          className={
            isDark
              ? "relative overflow-hidden border-b border-white/10 bg-[#f5f5f5]"
              : "relative overflow-hidden border-b border-border bg-secondary"
          }
        >
          <Link
            href={productHref}
            className="block"
            aria-label={`View details for ${product.name}`}
          >
            <ProductVisual
              kind={primaryImage?.visualKind ?? "speakers"}
              src={primaryImage?.src}
              alt={primaryImage?.alt ?? product.name}
              secondarySrc={canHoverPointer ? secondaryImage?.src : undefined}
              secondaryAlt={secondaryImage?.alt ?? product.name}
              showSecondary={canHoverPointer && isHovered && Boolean(secondaryImage)}
              badge={product.isDemo ? "Demo" : undefined}
              className="aspect-square w-full"
            />
          </Link>

          {onQuickView ? (
            <motion.button
              type="button"
              onClick={() => onQuickView(product)}
              aria-label={`Quick view for ${product.name}`}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              transition={SPRING_TACTILE}
              className="absolute top-2.5 right-2.5 z-20 inline-flex items-center gap-1 rounded-full border border-border bg-background/95 px-2.5 py-1 text-[11px] font-medium text-foreground shadow-2xs backdrop-blur-xs transition-colors hover:border-foreground/40 hover:bg-background focus-visible:outline-2 focus-visible:outline-ring"
            >
              <Eye className="size-3" aria-hidden="true" />
              <span>Quick view</span>
            </motion.button>
          ) : null}
        </div>

        <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span
                className={
                  isDark
                    ? "truncate text-[11px] font-semibold tracking-[0.14em] text-[#d6b08a] uppercase"
                    : "truncate text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase"
                }
              >
                {product.brand ?? product.category}
              </span>
              {!product.isDemo ? (
                <span
                  className={
                    isDark
                      ? "shrink-0 text-[11px] font-medium text-white/65"
                      : "shrink-0 text-[11px] font-medium text-muted-foreground"
                  }
                >
                  {getAvailabilityLabel(product.availability)}
                </span>
              ) : null}
            </div>

            <h3
              className={
                isDark
                  ? "mt-1 line-clamp-2 text-[15px] leading-snug font-semibold tracking-tight text-white sm:mt-2 sm:text-base"
                  : "mt-1 line-clamp-2 text-[15px] leading-snug font-semibold tracking-tight text-foreground sm:mt-2 sm:text-base"
              }
            >
              <Link
                href={productHref}
                className={
                  isDark
                    ? "transition-colors hover:text-[#d6b08a]"
                    : "transition-colors hover:text-muted-foreground"
                }
              >
                {product.name}
              </Link>
            </h3>

            <p
              className={
                isDark
                  ? "mt-0.5 text-xs text-white/60 sm:mt-1"
                  : "mt-0.5 text-xs text-muted-foreground sm:mt-1"
              }
            >
              {product.category}
            </p>

            {product.shortDescription ? (
              <p
                className={
                  isDark
                    ? "mt-1.5 line-clamp-1 text-xs leading-relaxed text-white/65 sm:mt-2.5 sm:line-clamp-2"
                    : "mt-1.5 line-clamp-1 text-xs leading-relaxed text-muted-foreground sm:mt-2.5 sm:line-clamp-2"
                }
              >
                {product.shortDescription}
              </p>
            ) : null}
          </div>

          <div
            className={
              isDark
                ? "mt-3 flex items-center justify-between gap-3 border-t border-white/10 pt-2.5 sm:mt-5 sm:pt-3.5"
                : "mt-3 flex items-center justify-between gap-3 border-t border-border pt-2.5 sm:mt-5 sm:pt-3.5"
            }
          >
            <div className="flex items-baseline gap-2 tabular-nums">
              <span
                className={
                  isDark
                    ? "text-base font-semibold tracking-tight text-white"
                    : "text-base font-semibold tracking-tight text-foreground"
                }
              >
                {priceLabel}
              </span>
              {showDiscount && product.price !== null ? (
                <span
                  className={
                    isDark
                      ? "text-xs text-white/50 line-through"
                      : "text-xs text-muted-foreground line-through"
                  }
                >
                  {formatPriceINR(product.price)}
                </span>
              ) : null}
            </div>

            <Link
              href={productHref}
              className={
                isDark
                  ? "inline-flex shrink-0 items-center gap-1 text-xs font-medium text-white transition-colors hover:text-[#d6b08a]"
                  : "inline-flex shrink-0 items-center gap-1 text-xs font-medium text-foreground transition-colors hover:text-muted-foreground"
              }
            >
              <span>
                View Details
                <span className="sr-only"> for {product.name}</span>
              </span>
              <AnimatedArrowIcon
                direction="up-right"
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
