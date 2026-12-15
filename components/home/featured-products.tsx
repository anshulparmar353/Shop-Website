import Link from "next/link";
import { FEATURED_PRODUCTS } from "@/lib/data/products";
import { ProductCard } from "@/components/catalogue/product-card";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import { AnimatedArrowIcon } from "@/components/icons/animated-icons";

export function FeaturedProducts() {
  const featuredItems = FEATURED_PRODUCTS.slice(0, 4);

  return (
    <section
      id="featured-products"
      aria-labelledby="featured-products-heading"
      className="border-t border-white/10 bg-black/40 py-14 text-white backdrop-blur-[2px] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#d6b08a] uppercase">
              Catalogue Highlights
            </p>
            <h2
              id="featured-products-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl"
            >
              <SplitText text="Featured Products" trigger="inView" />
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/70">
              Sample listings shown for catalogue preview. Contact the store for
              verified stock, brands, and pricing.
            </p>
          </div>

          <Link
            href="/products/"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-[#d6b08a]"
          >
            <span>Explore full catalogue</span>
            <AnimatedArrowIcon direction="right" className="size-4" />
          </Link>
        </Reveal>

        <StaggerGrid className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {featuredItems.map((product) => (
            <StaggerItem key={product.id} className="h-full">
              <ProductCard product={product} tone="dark" />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
