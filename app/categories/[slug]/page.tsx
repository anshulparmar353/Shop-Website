import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoreShell } from "@/components/layout/store-shell";
import { Breadcrumb } from "@/components/catalogue/breadcrumb";
import { CategoryHeroBanner } from "@/components/catalogue/category-hero-banner";
import { CatalogueExplorer } from "@/components/catalogue/catalogue-explorer";
import {
  CATEGORIES,
  getAllCategorySlugs,
  getCategoryBySlug,
} from "@/lib/data/categories";
import { getProductsByCategorySlug } from "@/lib/data/products";
import { NOINDEX_ROBOTS, buildPageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCategorySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return {
      title: "Category Not Found",
      description:
        "The requested product category could not be found at Jay Ranjeet Electronics.",
      robots: NOINDEX_ROBOTS,
    };
  }

  return buildPageMetadata({
    title: category.name,
    description: `${category.description} Explore ${category.name.toLowerCase()} listings at Jay Ranjeet Electronics in Ashta, Madhya Pradesh.`,
    path: `/categories/${category.slug}/`,
    keywords: [
      category.name,
      `${category.name} Ashta`,
      "Jay Ranjeet Electronics",
    ],
  });
}

function CategoryCatalogueFallback() {
  return (
    <div className="mt-8 grid gap-10 lg:grid-cols-12">
      <div className="hidden h-80 rounded-xl border border-border bg-secondary/40 lg:col-span-3 lg:block" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-9 xl:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="h-80 rounded-xl border border-border bg-secondary/40"
          />
        ))}
      </div>
    </div>
  );
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = getProductsByCategorySlug(category.slug);

  return (
    <StoreShell>
      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Products", href: "/products/" },
            { label: category.name },
          ]}
        />

        <CategoryHeroBanner
          category={category}
          allCategories={CATEGORIES}
          products={categoryProducts}
        />

        <Suspense fallback={<CategoryCatalogueFallback />}>
          <CatalogueExplorer
            products={categoryProducts}
            categories={CATEGORIES}
            lockedCategorySlug={category.slug}
          />
        </Suspense>
      </section>
    </StoreShell>
  );
}
