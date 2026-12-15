"use client";

import { useState } from "react";
import type { ProductSpecification } from "@/types/catalogue";
import { ExpandableContent } from "@/components/motion/expandable";
import { AnimatedChevronIcon } from "@/components/icons/animated-icons";
import { STORE_INFO } from "@/lib/constants/store";
import { cn } from "@/lib/utils";

interface ProductSpecificationsProps {
  specifications: readonly ProductSpecification[];
  isDemo: boolean;
  warranty?: string | null;
}

export function ProductSpecifications({
  specifications,
  isDemo,
  warranty,
}: ProductSpecificationsProps) {
  const [specsExpanded, setSpecsExpanded] = useState(true);
  const [storeNotesExpanded, setStoreNotesExpanded] = useState(false);

  return (
    <section
      aria-labelledby="specifications-heading"
      className="mt-14 border-t border-border pt-12"
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
            Technical Overview
          </p>
          <h2
            id="specifications-heading"
            className="mt-2 text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
          >
            Specifications
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
          {isDemo ? (
            <p className="text-xs text-muted-foreground">
              Sample specification table for demonstration layout
            </p>
          ) : null}

          {specifications.length > 0 ? (
            <button
              type="button"
              aria-expanded={specsExpanded}
              aria-controls="product-specifications-grid"
              onClick={() => setSpecsExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring active:scale-[0.98]"
            >
              <span>{specsExpanded ? "Hide table" : "Show table"}</span>
              <AnimatedChevronIcon expanded={specsExpanded} className="size-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      {specifications.length > 0 ? (
        <ExpandableContent
          open={specsExpanded}
          id="product-specifications-grid"
          className="mt-6"
        >
          <dl className="grid grid-cols-1 divide-y divide-border overflow-hidden rounded-lg border border-border bg-background sm:grid-cols-2 sm:divide-y-0">
            {specifications.map((spec, index) => {
              const total = specifications.length;
              const isLastOdd = total % 2 === 1 && index === total - 1;
              const isLastRow =
                total % 2 === 1 ? index === total - 1 : index >= total - 2;

              return (
                <div
                  key={spec.label}
                  className={cn(
                    "flex flex-col justify-between gap-1 border-border p-4",
                    !isLastRow && "sm:border-b",
                    !isLastOdd && index % 2 === 0 && "sm:border-r",
                    isLastOdd && "sm:col-span-2",
                    Math.floor(index / 2) % 2 === 1
                      ? "sm:bg-secondary/25"
                      : undefined
                  )}
                >
                  <dt className="text-[11px] font-medium tracking-[0.12em] text-muted-foreground uppercase">
                    {spec.label}
                  </dt>
                  <dd className="text-sm font-medium text-foreground">
                    {spec.value}
                  </dd>
                </div>
              );
            })}
          </dl>
        </ExpandableContent>
      ) : (
        <p className="mt-4 text-sm text-muted-foreground">
          Detailed specifications are available on enquiry at the store.
        </p>
      )}

      <div className="mt-5 overflow-hidden rounded-lg border border-border bg-secondary/25">
        <button
          type="button"
          aria-expanded={storeNotesExpanded}
          aria-controls="store-verification-notes"
          onClick={() => setStoreNotesExpanded((prev) => !prev)}
          className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors hover:bg-secondary/50 focus-visible:outline-2 focus-visible:outline-ring"
        >
          <div>
            <p className="text-xs font-semibold tracking-wider text-foreground uppercase">
              In-Store Verification &amp; Availability Notes
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              How product stock, sizing, and warranty terms are confirmed at{" "}
              {STORE_INFO.name}
            </p>
          </div>
          <AnimatedChevronIcon
            expanded={storeNotesExpanded}
            className="size-4 shrink-0 text-foreground"
          />
        </button>

        <ExpandableContent open={storeNotesExpanded} id="store-verification-notes">
          <div className="grid gap-4 border-t border-border bg-background px-4 py-4 sm:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-foreground uppercase">
                Stock &amp; Model Confirmation
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {isDemo
                  ? "This entry illustrates category layout and sample details. Actual brands, compatible fittings, and in-store rates are verified directly at the counter."
                  : "Confirm exact model compatibility, colour options, and current counter availability directly with the shop before visiting."}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-foreground uppercase">
                Warranty &amp; Store Visit
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {warranty ||
                  "Manufacturer or shop warranty coverage is confirmed in person at the time of billing."}{" "}
                Visit us at {STORE_INFO.address}.
              </p>
            </div>
          </div>
        </ExpandableContent>
      </div>
    </section>
  );
}
