import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { AvailabilityStatus, Product } from "@/types/catalogue";
import { ProductVisual } from "@/components/catalogue/product-visual";
import {
  formatPriceINR,
  getAvailabilityLabel,
  getDisplayPriceLabel,
  hasDiscountedPrice,
} from "@/lib/catalogue/filters";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

const AVAILABILITY_STYLES: Record<AvailabilityStatus, string> = {
  in_stock: "border-border bg-secondary text-foreground",
  out_of_stock: "border-border bg-background text-muted-foreground",
  contact_for_availability: "border-border bg-accent text-foreground",
};

export function ProductCard({ product }: ProductCardProps) {
  const primaryImage = product.images[0];
  const priceLabel = getDisplayPriceLabel(product);
  const showDiscount = hasDiscountedPrice(product);
  const productHref = `/products/${product.slug}/`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-background transition-all duration-300 hover:border-foreground/25 hover:shadow-sm">
      <Link
        href={productHref}
        className="block overflow-hidden border-b border-border"
        aria-label={`View details for ${product.name}`}
      >
        <ProductVisual
          kind={primaryImage?.visualKind ?? "speakers"}
          src={primaryImage?.src}
          alt={primaryImage?.alt ?? product.name}
          badge={product.isDemo ? "Demo" : undefined}
          className="aspect-square w-full"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {product.brand ?? product.category}
            </span>
            <span
              className={cn(
                "inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
                AVAILABILITY_STYLES[product.availability]
              )}
            >
              {getAvailabilityLabel(product.availability)}
            </span>
          </div>

          <h3 className="mt-2.5 line-clamp-2 text-base font-semibold tracking-tight text-foreground">
            <Link
              href={productHref}
              className="transition-colors hover:text-muted-foreground"
            >
              {product.name}
            </Link>
          </h3>

          <p className="mt-1 text-xs text-muted-foreground">
            {product.category}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-semibold text-foreground">
              {priceLabel}
            </span>
            {showDiscount && product.price !== null ? (
              <span className="text-xs text-muted-foreground line-through">
                {formatPriceINR(product.price)}
              </span>
            ) : null}
          </div>

          <Link
            href={productHref}
            className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground"
          >
            <span>
              View Details
              <span className="sr-only"> for {product.name}</span>
            </span>
            <ArrowUpRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
