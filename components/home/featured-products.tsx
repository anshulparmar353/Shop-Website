import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FEATURED_PRODUCTS } from "@/lib/data/products";
import { ProductCard } from "@/components/catalogue/product-card";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/reveal";

export function FeaturedProducts() {
  const featuredItems = FEATURED_PRODUCTS.slice(0, 4);

  return (
    <section
      id="featured-products"
      aria-labelledby="featured-products-heading"
      className="border-b border-border bg-secondary/40 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              Catalogue Highlights
            </p>
            <h2
              id="featured-products-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              Featured Products
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Demo listings shown for catalogue preview. Contact the store for
              verified stock, brands, and pricing.
            </p>
          </div>

          <Link
            href="/products/"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground"
          >
            <span>Explore full catalogue</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Reveal>

        <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredItems.map((product) => (
            <StaggerItem key={product.id} className="h-full">
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
