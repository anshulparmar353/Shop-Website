export const SITE_URL = "https://jay-ranjeet-electronics.pages.dev";

export const SITE_METADATA = {
  defaultTitle: "Jay Ranjeet Electronics | Electronics & Accessories",
  defaultDescription:
    "Explore speakers, helmets, and accessories for bikes, cars, and tractors at Jay Ranjeet Electronics, Ashta, Madhya Pradesh.",
  /**
   * Default social-sharing image dimensions and path.
   * Replace public/images/og-default.png with an official 1200x630 JPG/PNG
   * storefront or brand image once verified visual assets are provided.
   */
  socialImagePath: "/images/og-default.png",
  socialImageWidth: 1200,
  socialImageHeight: 630,
  socialImageAlt:
    "Jay Ranjeet Electronics — Speakers, Helmets & Bike, Car and Tractor Accessories in Ashta, MP",
} as const;

export const STORE_INFO = {
  name: "Jay Ranjeet Electronics",
  wordmark: "JAY RANJEET ELECTRONICS",
  address: "Manas Bhavan, Ashta, District Sehore, Madhya Pradesh, India",
  shortLocation: "Manas Bhavan, Ashta, Dist. Sehore, MP",
  announcement: "Explore Electronics & Accessories at Jay Ranjeet Electronics",
  hero: {
    eyebrow: "JAY RANJEET ELECTRONICS",
    heading: "Everything You Need. All in One Place.",
    subheading:
      "Explore speakers, helmets, and accessories for your bike, car, and tractor.",
    primaryCta: {
      label: "Explore Products",
      href: "/products/",
    },
    secondaryCta: {
      label: "Contact Us",
      href: "/#contact",
    },
  },
  contact: {
    // Keep null until verified shop numbers are provided.
    // Example format when ready: phoneNumber: "+9198XXXXXXXX", whatsappNumber: "9198XXXXXXXX"
    phoneNumber: null as string | null,
    whatsappNumber: null as string | null,
  },
  contactPlaceholders: {
    whatsappLabel: "WhatsApp Enquiry",
    whatsappNote: "WhatsApp number will be added once confirmed.",
    phoneLabel: "Call Shop",
    phoneNote: "Store phone number will be added once confirmed.",
  },
} as const;

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: readonly NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/products/" },
  { label: "Categories", href: "/#categories" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

export function getPhoneHref(phoneNumber: string | null): string | null {
  if (!phoneNumber) return null;
  const cleaned = phoneNumber.replace(/[^\d+]/g, "");
  return cleaned ? `tel:${cleaned}` : null;
}

export function getWhatsAppHref(
  whatsappNumber: string | null,
  productName?: string
): string | null {
  if (!whatsappNumber) return null;
  const digits = whatsappNumber.replace(/\D/g, "");
  if (!digits) return null;

  const message = productName
    ? `Hello ${STORE_INFO.name}, I would like to enquire about: ${productName}`
    : `Hello ${STORE_INFO.name}, I would like to enquire about product availability.`;

  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
