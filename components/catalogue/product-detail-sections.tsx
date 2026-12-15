"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";
import type { AvailabilityStatus, Product } from "@/types/catalogue";
import { ExpandableContent } from "@/components/motion/expandable";
import { StaggerGrid, StaggerItem } from "@/components/motion/reveal";
import { ProductCard } from "@/components/catalogue/product-card";
import { ProductQuickViewModal } from "@/components/catalogue/product-quick-view";
import {
  AnimatedArrowIcon,
  AnimatedChevronIcon,
} from "@/components/icons/animated-icons";
import { getAvailabilityLabel } from "@/lib/catalogue/filters";

interface ProductInfoAccordionsProps {
  shortDescription?: string;
  description?: string;
  features?: readonly string[];
  warranty: string | null;
  availability: AvailabilityStatus;
  isDemo: boolean;
}

/**
 * Interactive expandable sections for product overview, key features, and
 * verified warranty/availability details. Expanded sections stay readable at load.
 */
export function ProductInfoAccordions({
  shortDescription,
  description,
  features,
  warranty,
  availability,
  isDemo,
}: ProductInfoAccordionsProps) {
  const [descriptionOpen, setDescriptionOpen] = useState(true);
  const [featuresOpen, setFeaturesOpen] = useState(true);
  const [warrantyOpen, setWarrantyOpen] = useState(Boolean(warranty));

  const hasDescription = Boolean(shortDescription || description);
  const hasFeatures = Boolean(features && features.length > 0);
  const availabilityText = isDemo
    ? "Demo listing — confirm live counter availability at the shop"
    : getAvailabilityLabel(availability);

  return (
    <div className="mt-5 divide-y divide-border border-y border-border">
      {hasDescription ? (
        <div className="py-4">
          <button
            type="button"
            aria-expanded={descriptionOpen}
            aria-controls="product-description-panel"
            onClick={() => setDescriptionOpen((prev) => !prev)}
            className="flex w-full items-center justify-between gap-3 text-left text-xs font-semibold tracking-wider text-foreground uppercase transition-colors hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
          >
            <span>Description</span>
            <AnimatedChevronIcon
              expanded={descriptionOpen}
              className="size-4 shrink-0 text-foreground"
            />
          </button>

          <ExpandableContent open={descriptionOpen} id="product-description-panel">
            <div className="space-y-2.5 pt-3">
              {shortDescription ? (
                <p className="text-sm font-medium leading-relaxed text-foreground sm:text-base">
                  {shortDescription}
                </p>
              ) : null}
              {description ? (
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {description}
                </p>
              ) : null}
            </div>
          </ExpandableContent>
        </div>
      ) : null}

      {hasFeatures && features ? (
        <div className="py-4">
          <button
            type="button"
            aria-expanded={featuresOpen}
            aria-controls="product-features-panel"
            onClick={() => setFeaturesOpen((prev) => !prev)}
            className="flex w-full items-center justify-between gap-3 text-left text-xs font-semibold tracking-wider text-foreground uppercase transition-colors hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
          >
            <span>Key Features</span>
            <AnimatedChevronIcon
              expanded={featuresOpen}
              className="size-4 shrink-0 text-foreground"
            />
          </button>

          <ExpandableContent open={featuresOpen} id="product-features-panel">
            <StaggerGrid as="ul" className="mt-3 space-y-2.5">
              {features.map((feature) => (
                <StaggerItem
                  key={feature}
                  as="li"
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                >
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-foreground"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </ExpandableContent>
        </div>
      ) : null}

      {warranty || availabilityText ? (
        <div className="py-4">
          <button
            type="button"
            aria-expanded={warrantyOpen}
            aria-controls="product-warranty-panel"
            onClick={() => setWarrantyOpen((prev) => !prev)}
            className="flex w-full items-center justify-between gap-3 text-left text-xs font-semibold tracking-wider text-foreground uppercase transition-colors hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
          >
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="size-4 text-foreground" aria-hidden="true" />
              <span>Warranty &amp; Availability</span>
            </span>
            <AnimatedChevronIcon
              expanded={warrantyOpen}
              className="size-4 shrink-0 text-foreground"
            />
          </button>

          <ExpandableContent open={warrantyOpen} id="product-warranty-panel">
            <div className="mt-3 space-y-2 rounded-lg border border-border bg-secondary/40 p-4 text-sm text-muted-foreground">
              <p>
                <strong className="font-medium text-foreground">
                  Availability:
                </strong>{" "}
                {availabilityText}
              </p>
              {warranty ? (
                <p>
                  <strong className="font-medium text-foreground">
                    Warranty:
                  </strong>{" "}
                  {warranty}
                </p>
              ) : null}
            </div>
          </ExpandableContent>
        </div>
      ) : null}
    </div>
  );
}

interface RelatedProductsSectionProps {
  relatedProducts: readonly Product[];
  categoryName: string;
  categorySlug: string;
}

export function RelatedProductsSection({
  relatedProducts,
  categoryName,
  categorySlug,
}: RelatedProductsSectionProps) {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  if (relatedProducts.length === 0) return null;

  return (
    <section
      aria-labelledby="related-products-heading"
      className="mt-16 border-t border-border pt-12"
    >
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
            More from Catalogue
          </p>
          <h2
            id="related-products-heading"
            className="mt-2 text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
          >
            Related Products
          </h2>
        </div>
        <Link
          href={`/categories/${categorySlug}/`}
          className="group inline-flex items-center gap-1 text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground"
        >
          <span>View {categoryName}</span>
          <AnimatedArrowIcon direction="right" className="size-3.5" />
        </Link>
      </div>

      <StaggerGrid className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
        {relatedProducts.map((related) => (
          <StaggerItem key={related.id} className="h-full">
            <ProductCard product={related} onQuickView={setQuickViewProduct} />
          </StaggerItem>
        ))}
      </StaggerGrid>

      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </section>
  );
}
