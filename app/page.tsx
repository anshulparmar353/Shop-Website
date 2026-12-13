import { StoreShell } from "@/components/layout/store-shell";
import { HeroSection } from "@/components/home/hero-section";
import { CategorySection } from "@/components/home/category-section";
import { FeaturedProducts } from "@/components/home/featured-products";
import { StoreSection } from "@/components/home/store-section";
import { ContactSection } from "@/components/home/contact-section";

export default function HomePage() {
  return (
    <StoreShell>
      <HeroSection />
      <CategorySection />
      <FeaturedProducts />
      <StoreSection />
      <ContactSection />
    </StoreShell>
  );
}
