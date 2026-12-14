import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoreShell } from "@/components/layout/store-shell";
import { ProductDetailView } from "@/components/catalogue/product-detail-view";
import {
  getAllProductSlugs,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/data/products";
import { NOINDEX_ROBOTS, buildPageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProductSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
      description:
        "The requested product listing could not be found at Jay Ranjeet Electronics.",
      robots: NOINDEX_ROBOTS,
    };
  }

  const baseDescription = product.shortDescription || product.description;

  return buildPageMetadata({
    title: product.name,
    description: `${baseDescription} Available to enquire at Jay Ranjeet Electronics, Ashta.`,
    path: `/products/${product.slug}/`,
    keywords: [
      product.name,
      product.category,
      ...(product.brand ? [product.brand] : []),
      "Jay Ranjeet Electronics",
    ],
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product, 4);

  return (
    <StoreShell>
      <ProductDetailView
        product={product}
        relatedProducts={relatedProducts}
      />
    </StoreShell>
  );
}
