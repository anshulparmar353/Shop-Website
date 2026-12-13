import type { CategoryItem } from "@/types/catalogue";

export const CATEGORIES: readonly CategoryItem[] = [
  {
    id: "cat-speakers-audio",
    name: "Speakers & Audio",
    slug: "speakers-audio",
    description:
      "Home audio systems, portable speakers, and sound accessories.",
    href: "/categories/speakers-audio/",
    image: "/images/products/speaker-portable-front.svg",
    visualKind: "speakers",
  },
  {
    id: "cat-helmets",
    name: "Helmets",
    slug: "helmets",
    description:
      "Protective riding helmets suited for daily commutes and highway travel.",
    href: "/categories/helmets/",
    image: "/images/products/helmet-fullface-side.svg",
    visualKind: "helmets",
  },
  {
    id: "cat-bike-accessories",
    name: "Bike Accessories",
    slug: "bike-accessories",
    description:
      "Practical two-wheeler lighting, mounts, locks, and riding essentials.",
    href: "/categories/bike-accessories/",
    image: "/images/products/bike-aux-light.svg",
    visualKind: "bike",
  },
  {
    id: "cat-car-tractor-accessories",
    name: "Car & Tractor Accessories",
    slug: "car-tractor-accessories",
    description:
      "Cabin audio, auxiliary lighting, and utility fittings for cars and tractors.",
    href: "/categories/car-tractor-accessories/",
    image: "/images/products/tractor-cabin-audio.svg",
    visualKind: "car-tractor",
  },
] as const;

export const HOME_CATEGORIES = CATEGORIES;

export function getCategoryBySlug(slug: string): CategoryItem | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}

export function getAllCategorySlugs(): string[] {
  return CATEGORIES.map((category) => category.slug);
}
