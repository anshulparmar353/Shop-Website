import { CATEGORIES } from "@/lib/data/categories";
import { CategoryCard } from "@/components/home/category-card";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/reveal";

export function CategorySection() {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="border-b border-border bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              Browse Range
            </p>
            <h2
              id="categories-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              Shop by Category
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Core electronics and vehicle accessory categories available at our
            Ashta storefront.
          </p>
        </Reveal>

        <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => (
            <StaggerItem key={category.id} className="h-full">
              <CategoryCard category={category} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
