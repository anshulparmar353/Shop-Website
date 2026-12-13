"use client";

import { useState } from "react";
import type { PricingType, ProductVariant } from "@/types/catalogue";
import { formatPriceINR } from "@/lib/catalogue/filters";
import { cn } from "@/lib/utils";

interface ProductVariantSelectorProps {
  variants: readonly ProductVariant[];
  pricingType: PricingType;
}

export function ProductVariantSelector({
  variants,
  pricingType,
}: ProductVariantSelectorProps) {
  const [selectedId, setSelectedId] = useState(variants[0]?.id ?? "");

  if (variants.length === 0) return null;

  const variantType = variants[0]?.variantName ?? "Option";

  return (
    <div className="border-t border-border pt-6">
      <div className="flex items-center justify-between text-xs font-semibold tracking-wider text-foreground uppercase">
        <span>Available {variantType} Options</span>
        <span className="font-normal text-muted-foreground normal-case">
          Confirm selection in store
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
            <button
              key={variant.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedId(variant.id)}
              className={cn(
                "rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm",
                isSelected
                  ? "border-foreground bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:bg-secondary"
              )}
            >
              <span>{variant.variantValue}</span>
              {adjustment ? (
                <span className="ml-1.5 opacity-80">({adjustment})</span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
