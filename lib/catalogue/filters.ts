import type {
  AvailabilityStatus,
  CatalogueFilterState,
  CatalogueSortOption,
  Product,
  VisualKind,
} from "@/types/catalogue";

export const AVAILABILITY_LABELS: Record<AvailabilityStatus, string> = {
  in_stock: "In Stock",
  out_of_stock: "Out of Stock",
  contact_for_availability: "Contact for Availability",
};

const AVAILABILITY_ORDER: readonly AvailabilityStatus[] = [
  "in_stock",
  "contact_for_availability",
  "out_of_stock",
];

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function getAvailabilityLabel(status: AvailabilityStatus): string {
  return AVAILABILITY_LABELS[status];
}

export function inferVisualKindFromSlug(slug: string): VisualKind {
  const normalized = slug.toLowerCase();
  if (normalized.includes("helmet")) return "helmets";
  if (normalized.includes("bike")) return "bike";
  if (normalized.includes("car") || normalized.includes("tractor")) {
    return "car-tractor";
  }
  return "speakers";
}

export function formatPriceINR(amount: number): string {
  return inrFormatter.format(amount);
}

export function hasDiscountedPrice(product: Product): boolean {
  return (
    product.pricingType === "fixed" &&
    product.price !== null &&
    product.discountedPrice !== null &&
    product.discountedPrice >= 0 &&
    product.discountedPrice < product.price
  );
}

export function getEffectivePrice(product: Product): number | null {
  if (product.pricingType === "contact" || product.price === null) {
    return null;
  }
  if (hasDiscountedPrice(product)) {
    return product.discountedPrice;
  }
  return product.price;
}

export function getDisplayPriceLabel(product: Product): string {
  const effective = getEffectivePrice(product);
  if (effective === null) {
    return "Contact for Price";
  }
  return formatPriceINR(effective);
}

export function filterProducts(
  products: readonly Product[],
  filters: CatalogueFilterState
): Product[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  return products.filter((product) => {
    if (normalizedQuery) {
      const matchesQuery =
        product.name.toLowerCase().includes(normalizedQuery) ||
        (product.brand?.toLowerCase().includes(normalizedQuery) ?? false) ||
        product.category.toLowerCase().includes(normalizedQuery);
      if (!matchesQuery) return false;
    }

    if (
      filters.categories.length > 0 &&
      !filters.categories.includes(product.categorySlug)
    ) {
      return false;
    }

    if (
      filters.brands.length > 0 &&
      (!product.brand || !filters.brands.includes(product.brand))
    ) {
      return false;
    }

    if (
      filters.availability.length > 0 &&
      !filters.availability.includes(product.availability)
    ) {
      return false;
    }

    return true;
  });
}

export function sortProducts(
  products: readonly Product[],
  sortBy: CatalogueSortOption
): Product[] {
  const list = [...products];

  switch (sortBy) {
    case "featured":
      return list.sort((a, b) => Number(b.featured) - Number(a.featured));

    case "price-asc":
      return list.sort((a, b) => {
        const priceA = getEffectivePrice(a);
        const priceB = getEffectivePrice(b);
        if (priceA === null && priceB === null) return 0;
        if (priceA === null) return 1;
        if (priceB === null) return -1;
        return priceA - priceB;
      });

    case "price-desc":
      return list.sort((a, b) => {
        const priceA = getEffectivePrice(a);
        const priceB = getEffectivePrice(b);
        if (priceA === null && priceB === null) return 0;
        if (priceA === null) return 1;
        if (priceB === null) return -1;
        return priceB - priceA;
      });

    case "name-asc":
      return list.sort((a, b) => a.name.localeCompare(b.name));
  }
}

export function getAvailableFacets(products: readonly Product[]) {
  const brands = Array.from(
    new Set(
      products
        .map((p) => p.brand)
        .filter((brand): brand is string => Boolean(brand))
    )
  ).sort((a, b) => a.localeCompare(b));

  const availabilities = AVAILABILITY_ORDER.filter((status) =>
    products.some((p) => p.availability === status)
  );

  return {
    brands,
    availabilities,
  };
}
