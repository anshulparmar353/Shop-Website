"use client";

import { useId, useState } from "react";
import { LayoutGroup, motion } from "motion/react";
import type { PricingType, ProductVariant } from "@/types/catalogue";
import { formatPriceINR } from "@/lib/catalogue/filters";
import { SPRING_SNAPPY, SPRING_TACTILE, useInteractiveMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ProductVariantSelectorProps {
  variants: readonly ProductVariant[];
  pricingType: PricingType;
}

export function ProductVariantSelector({
  variants,
  pricingType,
}: ProductVariantSelectorProps) {
  const groupId = useId();
  const [selectedId, setSelectedId] = useState(variants[0]?.id ?? "");
  const { prefersReducedMotion } = useInteractiveMotion();

  if (variants.length === 0) return null;

  const variantType = variants[0]?.variantName ?? "Option";
  const selectedVariant =
    variants.find((variant) => variant.id === selectedId) ?? variants[0];

  return (
    <LayoutGroup id={groupId}>
      <div className="mt-6 border-t border-border pt-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold tracking-wider text-foreground uppercase">
          <span>
            {variantType}:{" "}
            <motion.span
              key={selectedVariant?.id}
              initial={prefersReducedMotion ? false : { opacity: 0.4, y: 2 }}
              animate={{ opacity: 1, y: 0 }}
              transition={SPRING_SNAPPY}
              className="inline-block font-medium text-muted-foreground normal-case"
            >
              {selectedVariant?.variantValue}
            </motion.span>
          </span>
          <span className="font-normal text-muted-foreground normal-case">
            Confirm option in store
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2.5">
          {variants.map((variant) => {
            const isSelected = variant.id === selectedId;
            const adjustment =
              pricingType === "fixed" &&
              variant.priceAdjustment !== null &&
              variant.priceAdjustment !== 0
                ? `${variant.priceAdjustment > 0 ? "+" : ""}${formatPriceINR(variant.priceAdjustment)}`
                : null;

            return (
              <motion.button
                key={variant.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(variant.id)}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                transition={SPRING_TACTILE}
                className={cn(
                  "relative overflow-hidden rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-ring sm:text-sm",
                  isSelected
                    ? "border-foreground text-primary-foreground"
                    : "border-border bg-background text-foreground hover:border-foreground/30 hover:bg-secondary"
                )}
              >
                {isSelected ? (
                  <motion.span
                    layoutId="variant-active-pill"
                    aria-hidden="true"
                    transition={
                      prefersReducedMotion ? { duration: 0 } : SPRING_SNAPPY
                    }
                    className="absolute inset-0 bg-primary"
                  />
                ) : null}
                <span className="relative z-10">
                  <span>{variant.variantValue}</span>
                  {adjustment ? (
                    <span className="ml-1.5 tabular-nums opacity-80">
                      ({adjustment})
                    </span>
                  ) : null}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </LayoutGroup>
  );
}
