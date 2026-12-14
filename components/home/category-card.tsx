import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CategoryItem } from "@/types/catalogue";
import { ProductVisual } from "@/components/catalogue/product-visual";

interface CategoryCardProps {
  category: CategoryItem;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-background transition-all duration-300 hover:border-foreground/25 hover:shadow-sm">
      <Link
        href={category.href}
        className="block overflow-hidden border-b border-border"
        aria-label={`Explore ${category.name}`}
      >
        <ProductVisual
          kind={category.visualKind}
          src={category.image}
          alt={`${category.name} category visual`}
          className="aspect-[4/3] w-full"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
            {category.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {category.description}
          </p>
        </div>

        <div className="mt-5 pt-2">
          <Link
            href={category.href}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground"
          >
            <span>
              Explore
              <span className="sr-only"> {category.name}</span>
            </span>
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
