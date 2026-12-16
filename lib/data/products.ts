import type { Product } from "@/types/catalogue";

/**
 * Centralized static demonstration catalogue for Jay Ranjeet Electronics.
 * Entries below are clearly marked sample listings and do not represent
 * verified live shop stock, manufacturer model numbers, or final prices.
 */
export const PRODUCTS: readonly Product[] = [
  {
    id: "demo-speaker-01",
    name: "Turbo Dual-Woofer Party Box Trolley Speaker",
    slug: "demo-portable-wireless-speaker",
    category: "Speakers & Audio",
    categorySlug: "speakers-audio",
    brand: "Turbo",
    brandSlug: "turbo",
    shortDescription:
      "Matte-black Turbo party box with twin woofers, full mesh grille, top DJ dials, and rolling trolley wheel.",
    description:
      "Showcase listing representing Turbo portable dual-woofer party box speakers sold at Jay Ranjeet Electronics. Confirm exact in-store models, microphone bundles, wattage, and current counter rates directly with our shop in Ashta.",
    features: [
      "Full-front perforated black steel grille with dual ring-lit woofers",
      "Top DJ control deck with dual rotary volume/echo knobs & buttons",
      "Integrated top carry handle and rear trolley wheels for easy transport",
      "Molded rugged corner bumpers and metallic Turbo front badge",
    ],
    images: [
      {
        id: "img-speaker-01-front",
        src: "/images/products/turbo-portable-studio.jpg",
        alt: "Turbo dual-woofer party box trolley speaker with steel grille, top dials, and carry handle",
        label: "Front Profile",
        width: 1024,
        height: 1024,
        visualKind: "speakers",
      },
      {
        id: "img-speaker-01-detail",
        src: "/images/products/turbo-hero-stage.jpg",
        alt: "Pair of matte-black Turbo dual-woofer party box speakers on dark stage",
        label: "Dual Set Stage View",
        width: 1024,
        height: 1024,
        visualKind: "speakers",
      },
    ],
    video: {
      src: "/videos/products/__test-fixture.mp4",
      poster: "/images/products/turbo-portable-studio.jpg",
      type: "video/mp4",
      label: "Product Video",
    },
    pricingType: "fixed",
    price: 2499,
    discountedPrice: 2199,
    availability: "contact_for_availability",
    warranty: "Demonstration entry — Turbo store warranty terms confirmed at purchase",
    specifications: [
      { label: "Brand", value: "Turbo" },
      { label: "Category", value: "Speakers & Audio" },
      { label: "Form Factor", value: "Dual-woofer trolley party box" },
      { label: "Controls", value: "Top dual rotary knobs & panel buttons" },
      { label: "Cabinet Finish", value: "Matte black molded cabinet with mesh grille" },
      { label: "Catalogue Status", value: "Showcase demo listing — confirm model in store" },
    ],
    variants: [
      {
        id: "var-sp01-blk",
        variantName: "Finish",
        variantValue: "Matte Black",
        priceAdjustment: null,
      },
      {
        id: "var-sp01-gry",
        variantName: "Finish",
        variantValue: "Brushed Slate",
        priceAdjustment: null,
      },
    ],
    featured: true,
    isDemo: true,
  },
  {
    id: "demo-speaker-02",
    name: "Turbo Heavy-Duty 3-Way DJ Tower Speaker",
    slug: "demo-home-tower-speaker-system",
    category: "Speakers & Audio",
    categorySlug: "speakers-audio",
    brand: "Turbo",
    brandSlug: "turbo",
    shortDescription:
      "Tall matte-black Turbo DJ tower with upper horn & mid drivers, front display strip, and large subwoofer.",
    description:
      "Showcase listing representing heavy-duty Turbo floorstanding DJ tower speakers for halls, celebrations, and home setups. Contact or visit Jay Ranjeet Electronics in Ashta to audition available Turbo tower systems and confirm counter pricing.",
    features: [
      "Tall stacked Turbo cabinet with weighted floor plinth base",
      "Upper acoustic horn tweeter and twin midrange drivers",
      "Central front LED equalizer display bar and top mixer rotary dials",
      "Large lower bass woofer protected by perforated black steel grille",
    ],
    images: [
      {
        id: "img-speaker-02-main",
        src: "/images/products/turbo-tower-studio.jpg",
        alt: "Tall matte-black Turbo 3-way DJ tower speaker with horn tweeter and lower woofer",
        label: "Tower Profile",
        width: 1024,
        height: 1024,
        visualKind: "speakers",
      },
      {
        id: "img-speaker-02-detail",
        src: "/images/products/turbo-bass-dark.jpg",
        alt: "Turbo heavy-duty 3-way DJ tower speaker in dark studio lighting",
        label: "Dark Stage View",
        width: 1024,
        height: 1024,
        visualKind: "speakers",
      },
    ],
    pricingType: "contact",
    price: null,
    discountedPrice: null,
    availability: "contact_for_availability",
    warranty: "Demonstration entry — Turbo store warranty terms confirmed at purchase",
    specifications: [
      { label: "Brand", value: "Turbo" },
      { label: "Category", value: "Speakers & Audio" },
      { label: "Enclosure Style", value: "Floorstanding 3-way DJ tower" },
      { label: "Driver Layout", value: "Upper horn + mid drivers + bottom woofer" },
      { label: "Catalogue Status", value: "Showcase demo listing — confirm model in store" },
    ],
    variants: [
      {
        id: "var-sp02-std",
        variantName: "Configuration",
        variantValue: "Single Tower Unit",
        priceAdjustment: null,
      },
      {
        id: "var-sp02-pair",
        variantName: "Configuration",
        variantValue: "Dual Tower Stereo Pair",
        priceAdjustment: null,
      },
    ],
    featured: true,
    isDemo: true,
  },
  {
    id: "demo-helmet-01",
    name: "Full-Face Touring Riding Helmet",
    slug: "demo-full-face-riding-helmet",
    category: "Helmets",
    categorySlug: "helmets",
    brand: "Sample Moto Gear",
    brandSlug: "sample-moto-gear",
    shortDescription:
      "Full-coverage riding helmet with flip-up clear visor, chin vents, and padded liner.",
    description:
      "Demonstration listing representing a full-face motorcycle helmet for highway and daily riding. Visit Jay Ranjeet Electronics in Ashta to check actual helmet brands, safety ratings, and size availability in person.",
    features: [
      "Full-coverage shell with integrated chin guard and neck roll",
      "Wide clear flip-up visor for unobstructed road visibility",
      "Top and chin intake vents with contoured inner comfort padding",
      "Gloss shell finish with clean black trim",
    ],
    images: [
      {
        id: "img-helmet-01-side",
        src: "/images/products/helmet-fullface-main.webp",
        alt: "Gloss white full-face riding helmet with raised clear visor",
        label: "Three-Quarter View",
        width: 900,
        height: 900,
        visualKind: "helmets",
      },
    ],
    pricingType: "fixed",
    price: 1899,
    discountedPrice: null,
    availability: "contact_for_availability",
    warranty: "Demonstration entry — store warranty terms confirmed at purchase",
    specifications: [
      { label: "Category", value: "Helmets" },
      { label: "Shell Coverage", value: "Full-face" },
      { label: "Visor", value: "Clear flip-up shield" },
      { label: "Ventilation", value: "Top and chin vent openings" },
      { label: "Shell Finish", value: "Gloss shell with black trim (sample)" },
      { label: "Catalogue Status", value: "Demonstration listing (not live stock)" },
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
    name: "Open-Face City Commuter Helmet",
    slug: "demo-open-face-commuter-helmet",
    category: "Helmets",
    categorySlug: "helmets",
    brand: "Sample Moto Gear",
    brandSlug: "sample-moto-gear",
    shortDescription:
      "Open-face jet-style scooter and bike helmet with full-length clear face shield.",
    description:
      "Demonstration listing representing an open-face commuter helmet suited for scooters and short city rides. Confirm actual brands, sizes, and stock at Jay Ranjeet Electronics.",
    features: [
      "Open-face jet profile for easy airflow and quick on/off wear",
      "Extended clear hinged visor for wind and dust protection",
      "Side pivot plates with secure dual-bolt visor mounts",
      "Padded inner cheek cushions and beaded bottom trim",
    ],
    images: [
      {
        id: "img-helmet-02-side",
        src: "/images/products/helmet-openface-side.webp",
        alt: "Metallic silver open-face commuter helmet side profile with clear visor",
        label: "Side Profile",
        width: 900,
        height: 900,
        visualKind: "helmets",
      },
      {
        id: "img-helmet-02-front",
        src: "/images/products/helmet-openface-front.webp",
        alt: "Metallic silver open-face commuter helmet three-quarter front angle",
        label: "Front Angle",
        width: 900,
        height: 900,
        visualKind: "helmets",
      },
    ],
    pricingType: "fixed",
    price: 1199,
    discountedPrice: 999,
    availability: "contact_for_availability",
    warranty: "Demonstration entry — store warranty terms confirmed at purchase",
    specifications: [
      { label: "Category", value: "Helmets" },
      { label: "Shell Coverage", value: "Open-face (jet style)" },
      { label: "Visor", value: "Extended clear hinged shield" },
      { label: "Shell Finish", value: "Metallic silver (sample)" },
      { label: "Catalogue Status", value: "Demonstration listing (not live stock)" },
    ],
    variants: [
      {
        id: "var-hm02-slv",
        variantName: "Finish",
        variantValue: "Metallic Silver",
        priceAdjustment: null,
      },
      {
        id: "var-hm02-blk",
        variantName: "Finish",
        variantValue: "Gloss Black",
        priceAdjustment: null,
      },
    ],
    featured: false,
    isDemo: true,
  },
  {
    id: "demo-bike-01",
    name: "Dual-Pod Auxiliary LED Light Kit",
    slug: "demo-two-wheeler-auxiliary-light-kit",
    category: "Bike Accessories",
    categorySlug: "bike-accessories",
    brand: "Sample Ride Optics",
    brandSlug: "sample-ride-optics",
    shortDescription:
      "Finned metal LED auxiliary light pods with handlebar clamps and snap-on amber lenses.",
    description:
      "Demonstration listing illustrating two-wheeler auxiliary fog and spotlight kits with handlebar mounting brackets and removable yellow lens covers. Contact the shop to confirm vehicle fitment and current kits in stock.",
    features: [
      "Finned black metal housings designed for auxiliary bar mounting",
      "Includes machined handlebar clamps and pre-sleeved wiring leads",
      "Removable amber lens covers for foggy or dusty riding conditions",
      "Compact pod dimensions suited for commuter and touring motorcycles",
    ],
    images: [
      {
        id: "img-bike-01-main",
        src: "/images/products/bike-aux-light.webp",
        alt: "Two-wheeler auxiliary LED light pods displayed with amber covers and handlebar clamps",
        label: "Complete Kit",
        width: 900,
        height: 900,
        visualKind: "bike",
      },
      {
        id: "img-bike-01-detail",
        src: "/images/products/bike-aux-detail.webp",
        alt: "Close-up of LED auxiliary lamp reflectors, yellow filters, and metal clamps",
        label: "Mounts & Filters",
        width: 900,
        height: 900,
        visualKind: "bike",
      },
    ],
    pricingType: "contact",
    price: null,
    discountedPrice: null,
    availability: "contact_for_availability",
    warranty: "Demonstration entry — store warranty terms confirmed at purchase",
    specifications: [
      { label: "Category", value: "Bike Accessories" },
      { label: "Mount Style", value: "Tubular bar / crash-guard clamp" },
      { label: "Included Extras", value: "Snap-on amber fog covers (sample)" },
      { label: "Wiring", value: "Sheathed 12V DC lead connectors" },
      { label: "Catalogue Status", value: "Demonstration listing (not live stock)" },
    ],
    variants: [
      {
        id: "var-bk01-pair",
        variantName: "Set",
        variantValue: "Dual Pod Kit",
        priceAdjustment: null,
      },
      {
        id: "var-bk01-single",
        variantName: "Set",
        variantValue: "Single Pod",
        priceAdjustment: null,
      },
    ],
    featured: true,
    isDemo: true,
  },
  {
    id: "demo-bike-02",
    name: "Handlebar Smartphone Clamp Mount",
    slug: "demo-handlebar-mobile-holder-charger",
    category: "Bike Accessories",
    categorySlug: "bike-accessories",
    brand: "Sample Ride Optics",
    brandSlug: "sample-ride-optics",
    shortDescription:
      "Adjustable screw-grip phone cradle with dual-ball arm and quick-release bar clamp.",
    description:
      "Demonstration listing showing an articulated handlebar smartphone mount with a padded screw-lock clamp and tool-free angle adjustment knob for two-wheeler navigation.",
    features: [
      "Screw-tension phone cradle with ribbed rubber grip pads",
      "Dual-ball articulated joint arm with central locking wing-knob",
      "Quick-release handlebar clamp with inner grip insert",
      "Supports portrait or landscape navigation orientation",
    ],
    images: [
      {
        id: "img-bike-02-main",
        src: "/images/products/bike-phone-mount.webp",
        alt: "Black articulated handlebar smartphone clamp mount on neutral studio backdrop",
        label: "Mount Assembly",
        width: 900,
        height: 900,
        visualKind: "bike",
      },
    ],
    pricingType: "fixed",
    price: 799,
    discountedPrice: null,
    availability: "contact_for_availability",
    warranty: "Demonstration entry — store warranty terms confirmed at purchase",
    specifications: [
      { label: "Category", value: "Bike Accessories" },
      { label: "Clamp Design", value: "Quick-release bar clamp" },
      { label: "Adjustment", value: "Dual-ball articulated wing-knob" },
      { label: "Phone Retention", value: "Threaded side-jaw cradle" },
      { label: "Orientation", value: "Portrait or landscape swivel" },
      { label: "Catalogue Status", value: "Demonstration listing (not live stock)" },
    ],
    variants: [
      {
        id: "var-bk02-hb",
        variantName: "Mount Type",
        variantValue: "Handlebar Clamp",
        priceAdjustment: null,
      },
      {
        id: "var-bk02-mr",
        variantName: "Mount Type",
        variantValue: "Mirror Stem Adapter",
        priceAdjustment: null,
      },
    ],
    featured: false,
    isDemo: true,
  },
  {
    id: "demo-auto-01",
    name: "12V Single-DIN Cabin Stereo Receiver",
    slug: "demo-tractor-car-cabin-audio-unit",
    category: "Car & Tractor Accessories",
    categorySlug: "car-tractor-accessories",
    brand: "Sample Utility Auto",
    brandSlug: "sample-utility-auto",
    shortDescription:
      "Single-DIN 12V dashboard stereo deck with rotary dial, front AUX jack, and preset buttons.",
    description:
      "Demonstration listing illustrating a single-DIN cabin audio head unit suitable for cars, utility vehicles, and tractor enclosures. Visit Jay Ranjeet Electronics for current stereo decks, speaker bundles, and wiring kits.",
    features: [
      "Standard single-DIN dashboard faceplate with tactile preset keys",
      "Large central rotary volume and navigation control dial",
      "Front-panel 3.5mm AUX jack and USB media badge layout",
      "Clear multi-segment display for station and track readout",
    ],
    images: [
      {
        id: "img-auto-01-main",
        src: "/images/products/tractor-cabin-audio.webp",
        alt: "Single-DIN automotive stereo receiver faceplate with rotary knob, preset buttons, and front AUX input",
        label: "Front Faceplate",
        width: 900,
        height: 900,
        visualKind: "car-tractor",
      },
    ],
    pricingType: "fixed",
    price: 3499,
    discountedPrice: 3199,
    availability: "contact_for_availability",
    warranty: "Demonstration entry — store warranty terms confirmed at purchase",
    specifications: [
      { label: "Category", value: "Car & Tractor Accessories" },
      { label: "Chassis Format", value: "Single-DIN dash head unit" },
      { label: "Front Inputs", value: "Front 3.5mm AUX & USB (sample)" },
      { label: "System Voltage", value: "12V DC vehicle electrical" },
      { label: "Catalogue Status", value: "Demonstration listing (not live stock)" },
    ],
    variants: [
      {
        id: "var-at01-unit",
        variantName: "Package",
        variantValue: "Head Unit Only",
        priceAdjustment: null,
      },
      {
        id: "var-at01-bundle",
        variantName: "Package",
        variantValue: "With Speaker Pair",
        priceAdjustment: 800,
      },
    ],
    featured: true,
    isDemo: true,
  },
  {
    id: "demo-auto-02",
    name: "Heavy-Duty Twin LED Flood Work Lamp",
    slug: "demo-heavy-duty-tractor-led-work-lamp",
    category: "Car & Tractor Accessories",
    categorySlug: "car-tractor-accessories",
    brand: "Sample Utility Auto",
    brandSlug: "sample-utility-auto",
    shortDescription:
      "Square die-cast LED floodlight heads on U-shaped tilt brackets for tractors and utility rigs.",
    description:
      "Demonstration listing illustrating rugged square LED floodlight housings with adjustable U-brackets for tractor roofs, fenders, and utility vehicles. Enquire at the store for available beam patterns and sizes.",
    features: [
      "Square matte-black die-cast style housing with deep wide reflector",
      "Adjustable U-shaped mounting yoke for vertical beam aiming",
      "Twin high-output emitter layout behind clear flat glass lens",
      "Suitable for agricultural tractors, trailers, and utility vehicles",
    ],
    images: [
      {
        id: "img-auto-02-main",
        src: "/images/products/tractor-led-lamp.webp",
        alt: "Pair of black square LED flood work lamps mounted on adjustable metal tilt brackets",
        label: "Lamp Housing",
        width: 900,
        height: 900,
        visualKind: "car-tractor",
      },
    ],
    pricingType: "contact",
    price: null,
    discountedPrice: null,
    availability: "contact_for_availability",
    warranty: "Demonstration entry — store warranty terms confirmed at purchase",
    specifications: [
      { label: "Category", value: "Car & Tractor Accessories" },
      { label: "Housing Shape", value: "Square flood reflector" },
      { label: "Mounting", value: "Swivel U-bracket yoke" },
      { label: "Application", value: "Tractor & utility work lighting" },
      { label: "Catalogue Status", value: "Demonstration listing (not live stock)" },
    ],
    variants: [
      {
        id: "var-at02-sq",
        variantName: "Beam Style",
        variantValue: "Wide Flood Beam",
        priceAdjustment: null,
      },
      {
        id: "var-at02-rd",
        variantName: "Beam Style",
        variantValue: "Twin Lamp Set",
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
