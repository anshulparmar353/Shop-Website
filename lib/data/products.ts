import type { Product } from "@/types/catalogue";

/**
 * Centralized static product catalogue for Jay Ranjeet Electronics.
 * Entries below are clearly labelled demo listings until actual shop
 * inventory, prices, brands, and photographs are provided.
 */
export const PRODUCTS: readonly Product[] = [
  {
    id: "demo-speaker-01",
    name: "Demo Product — Portable Wireless Speaker",
    slug: "demo-portable-wireless-speaker",
    category: "Speakers & Audio",
    categorySlug: "speakers-audio",
    brand: "Demo Audio Line",
    brandSlug: "demo-audio-line",
    shortDescription:
      "Compact portable speaker with wireless playback and AUX support (demo listing).",
    description:
      "Clearly labelled demo listing representing a portable wireless speaker unit. Actual speaker models, wattage ratings, and in-store prices are confirmed at Jay Ranjeet Electronics.",
    images: [
      {
        id: "img-speaker-01-front",
        src: "/images/products/speaker-portable-front.svg",
        alt: "Demo visual of a portable wireless speaker front view",
        label: "Front View",
        width: 800,
        height: 800,
        visualKind: "speakers",
      },
      {
        id: "img-speaker-01-detail",
        src: "/images/products/speaker-portable-detail.svg",
        alt: "Demo visual of a portable wireless speaker driver and controls",
        label: "Driver Detail",
        width: 800,
        height: 800,
        visualKind: "speakers",
      },
    ],
    pricingType: "fixed",
    price: 2499,
    discountedPrice: 2199,
    availability: "in_stock",
    warranty: "Demo warranty note — confirmed at store purchase",
    specifications: [
      { label: "Category", value: "Speakers & Audio (Demo)" },
      { label: "Connectivity", value: "Wireless & AUX (Demo spec)" },
      { label: "Power Source", value: "Rechargeable battery (Demo spec)" },
      { label: "Catalogue Note", value: "Placeholder demo product" },
    ],
    variants: [
      {
        id: "var-sp01-blk",
        variantName: "Colour",
        variantValue: "Matte Black",
        priceAdjustment: null,
      },
      {
        id: "var-sp01-gry",
        variantName: "Colour",
        variantValue: "Slate Grey",
        priceAdjustment: null,
      },
    ],
    featured: true,
    isDemo: true,
  },
  {
    id: "demo-speaker-02",
    name: "Demo Product — Home Tower Speaker System",
    slug: "demo-home-tower-speaker-system",
    category: "Speakers & Audio",
    categorySlug: "speakers-audio",
    brand: "Demo Audio Line",
    brandSlug: "demo-audio-line",
    shortDescription:
      "Floor-standing home audio tower system for living spaces (demo listing).",
    description:
      "Clearly labelled demo listing representing a multi-driver home tower speaker system. Contact the shop to check available models and pricing.",
    images: [
      {
        id: "img-speaker-02-main",
        src: "/images/products/speaker-tower-main.svg",
        alt: "Demo visual of a home tower speaker system",
        label: "Primary View",
        width: 800,
        height: 800,
        visualKind: "speakers",
      },
      {
        id: "img-speaker-02-detail",
        src: "/images/products/speaker-portable-detail.svg",
        alt: "Demo visual of tower speaker driver detail",
        label: "Driver Detail",
        width: 800,
        height: 800,
        visualKind: "speakers",
      },
    ],
    pricingType: "contact",
    price: null,
    discountedPrice: null,
    availability: "contact_for_availability",
    warranty: "Demo warranty note — confirmed at store purchase",
    specifications: [
      { label: "Category", value: "Speakers & Audio (Demo)" },
      { label: "Configuration", value: "Tower enclosure (Demo spec)" },
      { label: "Inputs", value: "USB / AUX / Wireless (Demo spec)" },
      { label: "Pricing", value: "Contact shop for price" },
    ],
    variants: [
      {
        id: "var-sp02-std",
        variantName: "Model",
        variantValue: "Single Tower Unit",
        priceAdjustment: null,
      },
      {
        id: "var-sp02-pair",
        variantName: "Model",
        variantValue: "Dual Tower Pair",
        priceAdjustment: null,
      },
    ],
    featured: false,
    isDemo: true,
  },
  {
    id: "demo-helmet-01",
    name: "Demo Product — Full-Face Riding Helmet",
    slug: "demo-full-face-riding-helmet",
    category: "Helmets",
    categorySlug: "helmets",
    brand: "Demo Riding Gear",
    brandSlug: "demo-riding-gear",
    shortDescription:
      "Full-face riding helmet with clear visor and padded liner (demo listing).",
    description:
      "Clearly labelled demo listing representing a protective full-face two-wheeler helmet. Visit Jay Ranjeet Electronics for size fitting and available finishes.",
    images: [
      {
        id: "img-helmet-01-side",
        src: "/images/products/helmet-fullface-side.svg",
        alt: "Demo visual of a full-face riding helmet",
        label: "Side Profile",
        width: 800,
        height: 800,
        visualKind: "helmets",
      },
      {
        id: "img-helmet-01-visor",
        src: "/images/products/helmet-openface-side.svg",
        alt: "Demo visual of riding helmet visor angle",
        label: "Shell Detail",
        width: 800,
        height: 800,
        visualKind: "helmets",
      },
    ],
    pricingType: "fixed",
    price: 1899,
    discountedPrice: null,
    availability: "in_stock",
    warranty: "Demo warranty note — confirmed at store purchase",
    specifications: [
      { label: "Category", value: "Helmets (Demo)" },
      { label: "Shell Style", value: "Full-Face (Demo spec)" },
      { label: "Visor", value: "Clear visor (Demo spec)" },
      { label: "Catalogue Note", value: "Placeholder demo product" },
    ],
    variants: [
      {
        id: "var-hm01-m",
        variantName: "Size",
        variantValue: "M (Medium)",
        priceAdjustment: null,
      },
      {
        id: "var-hm01-l",
        variantName: "Size",
        variantValue: "L (Large)",
        priceAdjustment: null,
      },
      {
        id: "var-hm01-xl",
        variantName: "Size",
        variantValue: "XL (Extra Large)",
        priceAdjustment: null,
      },
    ],
    featured: true,
    isDemo: true,
  },
  {
    id: "demo-helmet-02",
    name: "Demo Product — Open-Face Commuter Helmet",
    slug: "demo-open-face-commuter-helmet",
    category: "Helmets",
    categorySlug: "helmets",
    brand: "Demo Riding Gear",
    brandSlug: "demo-riding-gear",
    shortDescription:
      "Lightweight open-face commuter helmet for city rides (demo listing).",
    description:
      "Clearly labelled demo listing representing an open-face daily commuter helmet. Check availability and sizing options directly at the shop.",
    images: [
      {
        id: "img-helmet-02-main",
        src: "/images/products/helmet-openface-side.svg",
        alt: "Demo visual of an open-face commuter helmet",
        label: "Side Profile",
        width: 800,
        height: 800,
        visualKind: "helmets",
      },
    ],
    pricingType: "fixed",
    price: 1199,
    discountedPrice: 999,
    availability: "out_of_stock",
    warranty: "Demo warranty note — confirmed at store purchase",
    specifications: [
      { label: "Category", value: "Helmets (Demo)" },
      { label: "Shell Style", value: "Open-Face (Demo spec)" },
      { label: "Ventilation", value: "Top vents (Demo spec)" },
      { label: "Catalogue Note", value: "Placeholder demo product" },
    ],
    variants: [
      {
        id: "var-hm02-blk",
        variantName: "Colour",
        variantValue: "Gloss Black",
        priceAdjustment: null,
      },
      {
        id: "var-hm02-wht",
        variantName: "Colour",
        variantValue: "Pearl White",
        priceAdjustment: null,
      },
    ],
    featured: false,
    isDemo: true,
  },
  {
    id: "demo-bike-01",
    name: "Demo Product — Two-Wheeler Auxiliary Light Kit",
    slug: "demo-two-wheeler-auxiliary-light-kit",
    category: "Bike Accessories",
    categorySlug: "bike-accessories",
    brand: "Demo Two-Wheeler",
    brandSlug: "demo-two-wheeler",
    shortDescription:
      "Handlebar auxiliary light pods with universal mounting brackets (demo listing).",
    description:
      "Clearly labelled demo listing representing motorcycle and scooter auxiliary lighting kits. Contact the store to verify compatibility with your two-wheeler.",
    images: [
      {
        id: "img-bike-01-main",
        src: "/images/products/bike-aux-light.svg",
        alt: "Demo visual of a two-wheeler auxiliary light kit",
        label: "Kit View",
        width: 800,
        height: 800,
        visualKind: "bike",
      },
      {
        id: "img-bike-01-mount",
        src: "/images/products/bike-phone-mount.svg",
        alt: "Demo visual of two-wheeler handlebar mount hardware",
        label: "Mount Hardware",
        width: 800,
        height: 800,
        visualKind: "bike",
      },
    ],
    pricingType: "contact",
    price: null,
    discountedPrice: null,
    availability: "contact_for_availability",
    warranty: "Demo warranty note — confirmed at store purchase",
    specifications: [
      { label: "Category", value: "Bike Accessories (Demo)" },
      { label: "Mounting", value: "Universal handlebar clamp (Demo)" },
      { label: "Voltage", value: "12V DC system (Demo spec)" },
      { label: "Pricing", value: "Contact shop for price" },
    ],
    variants: [
      {
        id: "var-bk01-pair",
        variantName: "Model",
        variantValue: "Dual Light Set",
        priceAdjustment: null,
      },
      {
        id: "var-bk01-single",
        variantName: "Model",
        variantValue: "Single Pod",
        priceAdjustment: null,
      },
    ],
    featured: true,
    isDemo: true,
  },
  {
    id: "demo-bike-02",
    name: "Demo Product — Handlebar Mobile Holder & USB Charger",
    slug: "demo-handlebar-mobile-holder-charger",
    category: "Bike Accessories",
    categorySlug: "bike-accessories",
    brand: "Demo Two-Wheeler",
    brandSlug: "demo-two-wheeler",
    shortDescription:
      "Handlebar phone mount with weather-capped USB port (demo listing).",
    description:
      "Clearly labelled demo listing representing a two-wheeler handlebar phone mount and charger accessory for daily commuting and navigation.",
    images: [
      {
        id: "img-bike-02-main",
        src: "/images/products/bike-phone-mount.svg",
        alt: "Demo visual of a bike handlebar phone holder",
        label: "Mount View",
        width: 800,
        height: 800,
        visualKind: "bike",
      },
    ],
    pricingType: "fixed",
    price: 799,
    discountedPrice: null,
    availability: "in_stock",
    warranty: "Demo warranty note — confirmed at store purchase",
    specifications: [
      { label: "Category", value: "Bike Accessories (Demo)" },
      { label: "Clamp Type", value: "Handlebar / mirror mount (Demo)" },
      { label: "Material", value: "Alloy & ABS (Demo spec)" },
      { label: "Catalogue Note", value: "Placeholder demo product" },
    ],
    variants: [
      {
        id: "var-bk02-hb",
        variantName: "Model",
        variantValue: "Handlebar Clamp",
        priceAdjustment: null,
      },
      {
        id: "var-bk02-mr",
        variantName: "Model",
        variantValue: "Mirror Stem Mount",
        priceAdjustment: null,
      },
    ],
    featured: false,
    isDemo: true,
  },
  {
    id: "demo-auto-01",
    name: "Demo Product — Tractor & Car Cabin Audio Unit",
    slug: "demo-tractor-car-cabin-audio-unit",
    category: "Car & Tractor Accessories",
    categorySlug: "car-tractor-accessories",
    brand: "Demo Auto & Tractor",
    brandSlug: "demo-auto-tractor",
    shortDescription:
      "12V cabin stereo and speaker-ready receiver for tractors and cars (demo listing).",
    description:
      "Clearly labelled demo listing representing a rugged 12V cabin audio unit suited for tractors, utility vehicles, and cars.",
    images: [
      {
        id: "img-auto-01-main",
        src: "/images/products/tractor-cabin-audio.svg",
        alt: "Demo visual of a tractor and car cabin audio unit",
        label: "Front Panel",
        width: 800,
        height: 800,
        visualKind: "car-tractor",
      },
      {
        id: "img-auto-01-lamp",
        src: "/images/products/tractor-led-lamp.svg",
        alt: "Demo visual of complementary tractor accessory hardware",
        label: "Cabin Setup",
        width: 800,
        height: 800,
        visualKind: "car-tractor",
      },
    ],
    pricingType: "fixed",
    price: 3499,
    discountedPrice: 3199,
    availability: "in_stock",
    warranty: "Demo warranty note — confirmed at store purchase",
    specifications: [
      { label: "Category", value: "Car & Tractor Accessories (Demo)" },
      { label: "Power Input", value: "12V DC battery (Demo spec)" },
      { label: "Playback", value: "USB / FM / Wireless (Demo spec)" },
      { label: "Catalogue Note", value: "Placeholder demo product" },
    ],
    variants: [
      {
        id: "var-at01-unit",
        variantName: "Model",
        variantValue: "Head Unit Only",
        priceAdjustment: null,
      },
      {
        id: "var-at01-bundle",
        variantName: "Model",
        variantValue: "With Dual Speakers",
        priceAdjustment: 800,
      },
    ],
    featured: true,
    isDemo: true,
  },
  {
    id: "demo-auto-02",
    name: "Demo Product — Heavy-Duty Tractor LED Work Lamp",
    slug: "demo-heavy-duty-tractor-led-work-lamp",
    category: "Car & Tractor Accessories",
    categorySlug: "car-tractor-accessories",
    brand: "Demo Auto & Tractor",
    brandSlug: "demo-auto-tractor",
    shortDescription:
      "Weather-sealed LED work lamp for tractor fenders and cabins (demo listing).",
    description:
      "Clearly labelled demo listing representing a heavy-duty auxiliary work lamp for tractors and utility vehicles.",
    images: [
      {
        id: "img-auto-02-main",
        src: "/images/products/tractor-led-lamp.svg",
        alt: "Demo visual of a tractor LED work lamp",
        label: "Lamp Housing",
        width: 800,
        height: 800,
        visualKind: "car-tractor",
      },
    ],
    pricingType: "contact",
    price: null,
    discountedPrice: null,
    availability: "contact_for_availability",
    warranty: "Demo warranty note — confirmed at store purchase",
    specifications: [
      { label: "Category", value: "Car & Tractor Accessories (Demo)" },
      { label: "Voltage Range", value: "12V-24V DC (Demo spec)" },
      { label: "Housing", value: "Sealed utility casing (Demo spec)" },
      { label: "Pricing", value: "Contact shop for price" },
    ],
    variants: [
      {
        id: "var-at02-sq",
        variantName: "Model",
        variantValue: "Square Flood Beam",
        priceAdjustment: null,
      },
      {
        id: "var-at02-rd",
        variantName: "Model",
        variantValue: "Round Spot Beam",
        priceAdjustment: null,
      },
    ],
    featured: false,
    isDemo: true,
  },
] as const;

export const FEATURED_PRODUCTS: readonly Product[] = PRODUCTS.filter(
  (product) => product.featured
);

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getProductsByCategorySlug(categorySlug: string): Product[] {
  return PRODUCTS.filter((product) => product.categorySlug === categorySlug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (item) => item.id !== product.id && item.categorySlug === product.categorySlug
  );
  const others = PRODUCTS.filter(
    (item) => item.id !== product.id && item.categorySlug !== product.categorySlug
  );

  return [...sameCategory, ...others].slice(0, limit);
}

export function getAllProductSlugs(): string[] {
  return PRODUCTS.map((product) => product.slug);
}
