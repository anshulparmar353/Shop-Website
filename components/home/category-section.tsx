import { CATEGORIES } from "@/lib/data/categories";
import { CategoryCard } from "@/components/home/category-card";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";

export function CategorySection() {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="border-t border-white/10 bg-black/30 py-14 text-white backdrop-blur-[2px] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#d6b08a] uppercase">
              Browse Range &middot; Acoustic Orbit
            </p>
            <h2
              id="categories-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl"
            >
              <SplitText text="Shop by Category" trigger="inView" />
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/70">
            Core electronics and vehicle accessory categories available at our
            Ashta storefront.
          </p>
        </Reveal>

        <StaggerGrid className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {CATEGORIES.map((category) => (
            <StaggerItem key={category.id} className="h-full">
              <CategoryCard category={category} tone="dark" />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
