"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, Search, X } from "lucide-react";
import { NAV_LINKS, STORE_INFO } from "@/lib/constants/store";
import { MOTION_EASE } from "@/lib/motion";
import type { CategoryItem } from "@/types/catalogue";
import { MobileNavigation } from "@/components/layout/mobile-navigation";

export interface SearchableProductSummary {
  id: string;
  name: string;
  slug: string;
  brand: string | null;
  category: string;
}

interface SiteHeaderProps {
  categories: readonly CategoryItem[];
  products: readonly SearchableProductSummary[];
}

export function SiteHeader({ categories, products }: SiteHeaderProps) {
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!searchOpen) return;

    const timer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 60);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        searchButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [searchOpen]);

  const normalizedQuery = query.trim().toLowerCase();

  const matchingCategories = useMemo(() => {
    if (!normalizedQuery) return categories.slice(0, 6);
    return categories
      .filter(
        (cat) =>
          cat.name.toLowerCase().includes(normalizedQuery) ||
          cat.description.toLowerCase().includes(normalizedQuery)
      )
      .slice(0, 6);
  }, [categories, normalizedQuery]);

  const matchingProducts = useMemo(() => {
    if (!normalizedQuery) return products.slice(0, 4);
    return products
      .filter(
        (product) =>
          product.name.toLowerCase().includes(normalizedQuery) ||
          product.category.toLowerCase().includes(normalizedQuery) ||
          (product.brand?.toLowerCase().includes(normalizedQuery) ?? false)
      )
      .slice(0, 5);
  }, [products, normalizedQuery]);

  const handleCloseSearch = () => {
    setSearchOpen(false);
    setQuery("");
  };

  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    handleCloseSearch();
    router.push(
      trimmed ? `/products/?q=${encodeURIComponent(trimmed)}` : "/products/"
    );
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="shrink-0 text-xs font-semibold tracking-[0.16em] text-foreground uppercase transition-opacity hover:opacity-75 sm:text-sm"
          >
            {STORE_INFO.wordmark}
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 md:flex lg:gap-9"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              ref={searchButtonRef}
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-expanded={searchOpen}
              aria-controls="header-search-panel"
              aria-label={searchOpen ? "Close search" : "Search products and categories"}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-border bg-secondary/70 px-3 text-xs font-medium text-foreground transition-colors duration-200 hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring sm:px-3.5"
            >
              {searchOpen ? (
                <X className="size-4" aria-hidden="true" />
              ) : (
                <Search className="size-4" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {searchOpen ? "Close" : "Search"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setMobileMenuOpen(true);
              }}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open navigation menu"
              className="inline-flex size-9 items-center justify-center rounded-md text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring md:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {searchOpen ? (
            <motion.div
              id="header-search-panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: MOTION_EASE }}
              className="overflow-hidden border-t border-border bg-background"
            >
              <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
                <form
                  onSubmit={handleSearchSubmit}
                  className="relative flex items-center"
                >
                  <Search
                    className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search categories or products (e.g. speakers, helmets, bike, tractor)..."
                    aria-label="Search categories and products"
                    className="h-11 w-full rounded-lg border border-border bg-secondary/60 pr-24 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground focus:bg-background focus:outline-none"
                  />
                  {query ? (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Clear search query"
                      className="absolute right-20 inline-flex size-6 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    >
                      <X className="size-3.5" aria-hidden="true" />
                    </button>
                  ) : null}
                  <button
                    type="submit"
                    className="absolute right-2 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    Search
                  </button>
                </form>

                <div className="mt-4 grid gap-6 md:grid-cols-2">
                  <div>
                    <p className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                      Categories
                    </p>
                    {matchingCategories.length > 0 ? (
                      <ul className="space-y-1">
                        {matchingCategories.map((category) => (
                          <li key={category.id}>
                            <Link
                              href={category.href}
                              onClick={handleCloseSearch}
                              className="flex items-center justify-between rounded-md px-2.5 py-2 text-sm text-foreground transition-colors hover:bg-secondary"
                            >
                              <span>{category.name}</span>
                              <ArrowRight
                                className="size-3.5 text-muted-foreground"
                                aria-hidden="true"
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        No matching categories.
                      </p>
                    )}
                  </div>

                  <div>
                    <p className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                      Products
                    </p>
                    {matchingProducts.length > 0 ? (
                      <ul className="space-y-1">
                        {matchingProducts.map((product) => (
                          <li key={product.id}>
                            <Link
                              href={`/products/${product.slug}/`}
                              onClick={handleCloseSearch}
                              className="flex items-center justify-between rounded-md px-2.5 py-2 text-sm text-foreground transition-colors hover:bg-secondary"
                            >
                              <span className="truncate pr-3">
                                {product.name}
                              </span>
                              <span className="shrink-0 text-xs text-muted-foreground">
                                {product.category}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        {products.length === 0
                          ? "No products are listed yet."
                          : "No matching products found."}{" "}
                        <Link
                          href="/#contact"
                          onClick={handleCloseSearch}
                          className="font-medium text-foreground underline underline-offset-4"
                        >
                          Contact store for availability
                        </Link>
                        .
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <MobileNavigation
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
