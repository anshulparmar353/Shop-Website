export type PricingType = "fixed" | "contact";

export type AvailabilityStatus =
  | "in_stock"
  | "out_of_stock"
  | "contact_for_availability";

export type VisualKind =
  | "speakers"
  | "helmets"
  | "bike"
  | "car-tractor";

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  href: string;
  image: string;
  visualKind: VisualKind;
}

export interface BrandItem {
  id: string;
  name: string;
  slug: string;
}

export interface ProductImage {
  id: string;
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
  visualKind: VisualKind;
}

export interface ProductVideo {
  src: string;
  poster?: string;
  type?: string;
  label?: string;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface ProductVariant {
  id: string;
  variantName: string;
  variantValue: string;
  priceAdjustment: number | null;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  brand: string | null;
  brandSlug: string | null;
  shortDescription: string;
  description: string;
  features?: readonly string[];
  images: readonly ProductImage[];
  video?: ProductVideo;
  pricingType: PricingType;
  price: number | null;
  discountedPrice: number | null;
  availability: AvailabilityStatus;
  warranty: string | null;
  specifications: readonly ProductSpecification[];
  variants: readonly ProductVariant[];
  featured: boolean;
  isDemo?: boolean;
}

export type CatalogueSortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "name-asc";

export interface CatalogueFilterState {
  query: string;
  categories: string[];
  brands: string[];
  availability: AvailabilityStatus[];
}
