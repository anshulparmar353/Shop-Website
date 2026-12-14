import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants/store";

export const dynamic = "force-static";

/**
 * Generates /robots.txt allowing public indexing of the catalogue and pointing to /sitemap.xml.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
