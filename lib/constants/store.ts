export const SITE_URL = "https://jay-ranjeet-electronics.pages.dev";

export const SITE_METADATA = {
  defaultTitle: "Jay Ranjeet Electronics | Turbo Speakers & Vehicle Accessories",
  defaultDescription:
    "Explore flagship Turbo tower and wireless bass speakers, riding helmets, and bike, car, and tractor accessories at Jay Ranjeet Electronics, Ashta, Madhya Pradesh.",
  /**
   * Default social-sharing image dimensions and path.
   * Replace public/images/og-default.png with an official 1200x630 JPG/PNG
   * storefront or brand image once verified visual assets are provided.
   */
  socialImagePath: "/images/og-default.png",
  socialImageWidth: 1200,
  socialImageHeight: 630,
  socialImageAlt:
    "Jay Ranjeet Electronics — Turbo Speakers, Helmets & Bike, Car and Tractor Accessories in Ashta, MP",
} as const;

export const STORE_INFO = {
  name: "Jay Ranjeet Electronics",
  wordmark: "JAY RANJEET ELECTRONICS",
  address: "Manas Bhavan, Ashta, District Sehore, Madhya Pradesh 466116, India",
  shortLocation: "Manas Bhavan, Ashta, Dist. Sehore, MP 466116",
  announcement: "Turbo Speakers & Audio at Jay Ranjeet Electronics",
  hero: {
    eyebrow: "JAY RANJEET ELECTRONICS · TURBO AUDIO",
    heading: "SOUND THAT COMMANDS ATTENTION.",
    subheading:
      "Explore speakers and audio equipment selected for powerful sound and everyday listening.",
    primaryCta: {
      label: "Explore Audio",
      href: "/categories/speakers-audio/",
    },
    secondaryCta: {
      label: "Discover Products",
      href: "/products/",
    },
  },
  contact: {
    phoneNumber: "+91 7024204214" as string | null,
    whatsappNumber: "917024204214" as string | null,
    displayPhone: "+91 7024204214",
    numbers: [
      {
        id: "primary",
        name: "Ayush Parmar",
        display: "+91 7024204214",
        phoneNumber: "+91 7024204214",
        whatsappNumber: "917024204214",
      },
      {
        id: "secondary",
        name: "Chander Singh Parmar",
        display: "+91 9893069941",
        phoneNumber: "+91 9893069941",
        whatsappNumber: "919893069941",
      },
    ],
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
