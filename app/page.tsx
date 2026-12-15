import type { Metadata } from "next";
import { StoreShell } from "@/components/layout/store-shell";
import { HomePageStage } from "@/components/home/home-page-stage";
import { HeroSection } from "@/components/home/hero-section";
import { TurboSpotlightSection } from "@/components/home/turbo-spotlight-section";
import { CategorySection } from "@/components/home/category-section";
import { FeaturedProducts } from "@/components/home/featured-products";
import { StoreSection } from "@/components/home/store-section";
import { ContactSection } from "@/components/home/contact-section";
import { SITE_METADATA } from "@/lib/constants/store";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: SITE_METADATA.defaultTitle,
  absoluteTitle: true,
  description: SITE_METADATA.defaultDescription,
  path: "/",
  keywords: [
    "Turbo Speakers",
    "Turbo Tower Speakers Ashta",
    "Jay Ranjeet Electronics",
    "Electronics Shop Ashta",
    "Speakers & Audio Ashta",
    "Riding Helmets Ashta",
    "Bike Car Tractor Accessories Sehore",
  ],
});

export default function HomePage() {
  return (
    <StoreShell>
      <HomePageStage>
        <HeroSection />
        <TurboSpotlightSection />
        <CategorySection />
        <FeaturedProducts />
        <StoreSection />
        <ContactSection />
      </HomePageStage>
    </StoreShell>
  );
}
