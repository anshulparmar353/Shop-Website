import Link from "next/link";
import { MapPin } from "lucide-react";
import { NAV_LINKS, STORE_INFO } from "@/lib/constants/store";
import type { CategoryItem } from "@/types/catalogue";

export function SiteFooter({
  categories,
}: {
  categories: readonly CategoryItem[];
}) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border bg-secondary/50 text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-block text-xs font-semibold tracking-[0.16em] text-foreground uppercase sm:text-sm"
            >
              {STORE_INFO.wordmark}
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {STORE_INFO.hero.subheading}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-wider text-foreground uppercase">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-wider text-foreground uppercase">
              Categories
            </h2>
            <ul className="mt-4 space-y-2.5">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link
                    href={category.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-wider text-foreground uppercase">
              Store Location
            </h2>
            <div className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
              <MapPin
                className="mt-0.5 size-4 shrink-0 text-foreground"
                aria-hidden="true"
              />
              <address className="not-italic">{STORE_INFO.address}</address>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {STORE_INFO.name}. All rights reserved.
          </p>
          <p>Physical Retail Showcase &mdash; {STORE_INFO.shortLocation}</p>
        </div>
      </div>
    </footer>
  );
}
