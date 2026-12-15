import { Suspense } from "react";
import type { Metadata } from "next";
import { StoreShell } from "@/components/layout/store-shell";
import { Breadcrumb } from "@/components/catalogue/breadcrumb";
import { CatalogueExplorer } from "@/components/catalogue/catalogue-explorer";
import { CATEGORIES } from "@/lib/data/categories";
import { PRODUCTS } from "@/lib/data/products";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Product Catalogue",
  description:
    "Browse speakers, helmets, bike accessories, and car and tractor accessories in the Jay Ranjeet Electronics catalogue, Ashta, Madhya Pradesh.",
  path: "/products/",
  keywords: [
    "Jay Ranjeet Electronics Products",
    "Electronics Catalogue Ashta",
    "Speakers and Audio",
    "Riding Helmets",
    "Two-Wheeler and Tractor Accessories",
  ],
});

function CatalogueSkeleton() {
  return (
    <div className="mt-8 grid gap-10 lg:grid-cols-12">
      <div className="hidden h-80 rounded-xl border border-border bg-secondary/40 lg:col-span-3 lg:block" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-9 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-96 rounded-xl border border-border bg-secondary/40"
          />
        ))}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <StoreShell>
      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Products" },
          ]}
        />

        <div className="mt-3 border-b border-border pb-3.5 sm:mt-6 sm:pb-6">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-muted-foreground uppercase sm:text-xs">
            Product Catalogue
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:mt-2 sm:text-4xl">
            All Products
          </h1>
          <p className="mt-1.5 max-w-2xl text-[13px] leading-snug text-muted-foreground sm:mt-3 sm:text-base sm:leading-relaxed">
            Explore our range across audio systems, riding helmets, and bike,
            car, and tractor accessories. Current listings display clearly
            labelled demo items until verified shop inventory is provided.
          </p>
        </div>

        <Suspense fallback={<CatalogueSkeleton />}>
          <CatalogueExplorer products={PRODUCTS} categories={CATEGORIES} />
        </Suspense>
      </section>
    </StoreShell>
  );
}
