import type { Metadata } from "next";
import { SITE_METADATA, STORE_INFO } from "@/lib/constants/store";

interface PageMetadataOptions {
  /** Page-specific title (used with layout template unless `absoluteTitle` is true). */
  title: string;
  /** When true, bypasses the `%s | Jay Ranjeet Electronics` layout template. */
  absoluteTitle?: boolean;
  description: string;
  /** Trailing-slash path (e.g. "/", "/products/", "/categories/helmets/"). */
  path: string;
  keywords?: readonly string[];
}

export const DEFAULT_SOCIAL_IMAGE = {
  url: SITE_METADATA.socialImagePath,
  width: SITE_METADATA.socialImageWidth,
  height: SITE_METADATA.socialImageHeight,
  alt: SITE_METADATA.socialImageAlt,
  type: "image/png",
} as const;

/**
 * Builds consistent canonical, Open Graph, and Twitter metadata for static pages.
 * Uses the static 1200x630 PNG placeholder at `public/images/og-default.png`
 * (replacement point for future raster storefront/product photography).
 */
export function buildPageMetadata({
  title,
  absoluteTitle = false,
  description,
  path,
  keywords,
}: PageMetadataOptions): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${STORE_INFO.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords: [...keywords] } : {}),
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: STORE_INFO.name,
      locale: "en_IN",
      type: "website",
      images: [DEFAULT_SOCIAL_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [DEFAULT_SOCIAL_IMAGE],
    },
  };
}

export const NOINDEX_ROBOTS: Metadata["robots"] = {
  index: false,
  follow: false,
};
