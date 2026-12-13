import type { ReactNode } from "react";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import {
  SiteHeader,
  type SearchableProductSummary,
} from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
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
      <AnnouncementBar />
      <SiteHeader categories={CATEGORIES} products={searchableProducts} />
      <main className="flex-1">{children}</main>
      <SiteFooter categories={CATEGORIES} />
    </div>
  );
}
