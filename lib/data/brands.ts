import type { BrandItem } from "@/types/catalogue";

/**
 * Demo brand labels used solely for clearly marked placeholder products.
 * Replace with verified shop brands when final inventory is supplied.
 */
export const BRANDS: readonly BrandItem[] = [
  {
    id: "brand-demo-audio",
    name: "Demo Audio Line",
    slug: "demo-audio-line",
  },
  {
    id: "brand-demo-gear",
    name: "Demo Riding Gear",
    slug: "demo-riding-gear",
  },
  {
    id: "brand-demo-moto",
    name: "Demo Two-Wheeler",
    slug: "demo-two-wheeler",
  },
  {
    id: "brand-demo-auto",
    name: "Demo Auto & Tractor",
    slug: "demo-auto-tractor",
  },
] as const;

export function getBrandBySlug(slug: string): BrandItem | undefined {
  return BRANDS.find((brand) => brand.slug === slug);
}
