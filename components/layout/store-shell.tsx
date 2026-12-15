import type { ReactNode } from "react";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import {
  SiteHeader,
  type SearchableProductSummary,
} from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { PageTransition } from "@/components/motion/page-transition";
import { CATEGORIES } from "@/lib/data/categories";
import { PRODUCTS } from "@/lib/data/products";

export function StoreShell({ children }: { children: ReactNode }) {
  const searchableProducts: SearchableProductSummary[] = PRODUCTS.map(
    (product) => ({
      id: product.id,
      name: product.name,
      slug: product.slug,
      brand: product.brand,
      category: product.category,
    })
  );

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:shadow-md"
      >
        Skip to main content
      </a>
      <AnnouncementBar />
      <SiteHeader categories={CATEGORIES} products={searchableProducts} />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <PageTransition>{children}</PageTransition>
      </main>
      <SiteFooter categories={CATEGORIES} />
    </div>
  );
}
