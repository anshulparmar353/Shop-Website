import type { BrandItem } from "@/types/catalogue";

/**
 * Brand directory for Jay Ranjeet Electronics.
 * Turbo leads the storefront speaker lineup; non-audio categories use
 * labelled sample placeholders until full stock lists are added.
 */
export const BRANDS: readonly BrandItem[] = [
  {
    id: "brand-turbo",
    name: "Turbo",
    slug: "turbo",
  },
  {
    id: "brand-sample-moto",
    name: "Sample Moto Gear",
    slug: "sample-moto-gear",
  },
  {
    id: "brand-sample-ride",
    name: "Sample Ride Optics",
    slug: "sample-ride-optics",
  },
  {
    id: "brand-sample-utility",
    name: "Sample Utility Auto",
    slug: "sample-utility-auto",
  },
] as const;
