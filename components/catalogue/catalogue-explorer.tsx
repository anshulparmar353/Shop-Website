"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import type {
  AvailabilityStatus,
  CatalogueSortOption,
  CategoryItem,
  Product,
} from "@/types/catalogue";
import {
  filterProducts,
  getAvailabilityLabel,
  getAvailableFacets,
  sortProducts,
} from "@/lib/catalogue/filters";
import { MOTION_EASE } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/catalogue/product-card";

interface CatalogueExplorerProps {
  products: readonly Product[];
  categories: readonly CategoryItem[];
  lockedCategorySlug?: string;
}

const SORT_OPTIONS: readonly { value: CatalogueSortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Name: A to Z" },
];

function toggleValue<T extends string>(list: readonly T[], value: T): T[] {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];
}

interface FilterGroupsProps {
  categories: readonly CategoryItem[];
  brands: readonly string[];
  availabilities: readonly AvailabilityStatus[];
  selectedCategories: readonly string[];
  selectedBrands: readonly string[];
  selectedAvailability: readonly AvailabilityStatus[];
  lockedCategorySlug?: string;
  onToggleCategory: (slug: string) => void;
  onToggleBrand: (brand: string) => void;
  onToggleAvailability: (status: AvailabilityStatus) => void;
}

function FilterGroups({
  categories,
  brands,
  availabilities,
  selectedCategories,
  selectedBrands,
  selectedAvailability,
  lockedCategorySlug,
  onToggleCategory,
  onToggleBrand,
  onToggleAvailability,
}: FilterGroupsProps) {
  return (
    <div className="space-y-7">
      {!lockedCategorySlug ? (
        <fieldset>
          <legend className="text-xs font-semibold tracking-wider text-foreground uppercase">
            Category
          </legend>
          <div className="mt-3 space-y-2.5">
            {categories.map((category) => {
              const checked = selectedCategories.includes(category.slug);
              return (
                <label
                  key={category.id}
                  className="flex cursor-pointer items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleCategory(category.slug)}
                    className="size-4 rounded border-border accent-primary"
                  />
                  <span className={checked ? "font-medium text-foreground" : undefined}>
                    {category.name}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : null}

      <fieldset className={!lockedCategorySlug ? "border-t border-border pt-6" : undefined}>
        <legend className="text-xs font-semibold tracking-wider text-foreground uppercase">
          Brand
        </legend>
        {brands.length > 0 ? (
          <div className="mt-3 space-y-2.5">
            {brands.map((brand) => {
              const checked = selectedBrands.includes(brand);
              return (
                <label
                  key={brand}
                  className="flex cursor-pointer items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleBrand(brand)}
                    className="size-4 rounded border-border accent-primary"
                  />
                  <span className={checked ? "font-medium text-foreground" : undefined}>
                    {brand}
                  </span>
                </label>
              );
            })}
          </div>
        ) : (
          <p className="mt-3 text-xs text-muted-foreground">
            No brands listed yet.
          </p>
        )}
      </fieldset>

      <fieldset className="border-t border-border pt-6">
        <legend className="text-xs font-semibold tracking-wider text-foreground uppercase">
          Availability
        </legend>
        {availabilities.length > 0 ? (
          <div className="mt-3 space-y-2.5">
            {availabilities.map((status) => {
              const checked = selectedAvailability.includes(status);
              return (
                <label
                  key={status}
                  className="flex cursor-pointer items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleAvailability(status)}
                    className="size-4 rounded border-border accent-primary"
                  />
                  <span className={checked ? "font-medium text-foreground" : undefined}>
                    {getAvailabilityLabel(status)}
                  </span>
                </label>
              );
            })}
          </div>
        ) : (
          <p className="mt-3 text-xs text-muted-foreground">
            No availability options yet.
          </p>
        )}
      </fieldset>
    </div>
  );
}

export function CatalogueExplorer(props: CatalogueExplorerProps) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  return (
    <CatalogueExplorerInner
      key={initialQuery}
      initialQuery={initialQuery}
      {...props}
    />
  );
}

function CatalogueExplorerInner({
  products,
  categories,
  lockedCategorySlug,
  initialQuery,
}: CatalogueExplorerProps & { initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedAvailability, setSelectedAvailability] = useState<
    AvailabilityStatus[]
  >([]);
  const [sortBy, setSortBy] = useState<CatalogueSortOption>("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const closeFiltersButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!mobileFiltersOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const focusTimer = window.setTimeout(() => {
      closeFiltersButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileFiltersOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [mobileFiltersOpen]);

  const { brands, availabilities } = useMemo(
    () => getAvailableFacets(products),
    [products]
  );

  const effectiveCategories = useMemo(
    () => (lockedCategorySlug ? [lockedCategorySlug] : selectedCategories),
    [lockedCategorySlug, selectedCategories]
  );

  const filteredProducts = useMemo(() => {
    const filtered = filterProducts(products, {
      query,
      categories: effectiveCategories,
      brands: selectedBrands,
      availability: selectedAvailability,
    });
    return sortProducts(filtered, sortBy);
  }, [
    products,
    query,
    effectiveCategories,
    selectedBrands,
    selectedAvailability,
    sortBy,
  ]);

  const activeFilterCount =
    (lockedCategorySlug ? 0 : selectedCategories.length) +
    selectedBrands.length +
    selectedAvailability.length;

  const hasAnyActiveFilter =
    query.trim().length > 0 || activeFilterCount > 0 || sortBy !== "featured";

  const clearAllFilters = () => {
    setQuery("");
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSelectedAvailability([]);
    setSortBy("featured");
  };

  return (
    <div className="mt-8">
      {/* Top toolbar: mobile search + mobile filter trigger + sort + count */}
      <div className="flex flex-col gap-3 border-b border-border pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-md">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by product name, brand, or category..."
            aria-label="Search products"
            className="h-10 w-full rounded-lg border border-border bg-secondary/50 pr-9 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground focus:bg-background focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 lg:hidden">
            <Button
              type="button"
              variant="outline"
              aria-expanded={mobileFiltersOpen}
              aria-controls="mobile-filters-drawer"
              onClick={() => setMobileFiltersOpen(true)}
              className="h-10 gap-2 rounded-lg px-3.5 text-sm"
            >
              <SlidersHorizontal className="size-4" aria-hidden="true" />
              <span>Filters</span>
              {activeFilterCount > 0 ? (
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-primary text-[11px] font-medium text-primary-foreground">
                  {activeFilterCount}
                </span>
              ) : null}
            </Button>
          </div>

          <div className="flex items-center gap-4">
            <p className="text-sm text-muted-foreground">
              Showing{" "}
              <span className="font-medium text-foreground">
                {filteredProducts.length}
              </span>{" "}
              of{" "}
              <span className="font-medium text-foreground">
                {products.length}
              </span>{" "}
              {products.length === 1 ? "product" : "products"}
            </p>

            <div className="flex items-center gap-2">
              <label
                htmlFor="catalogue-sort"
                className="sr-only sm:not-sr-only sm:text-xs sm:font-medium sm:text-muted-foreground"
              >
                Sort by
              </label>
              <select
                id="catalogue-sort"
                value={sortBy}
                onChange={(event) =>
                  setSortBy(event.target.value as CatalogueSortOption)
                }
                className="h-10 rounded-lg border border-border bg-background px-3 text-sm text-foreground focus:border-foreground focus:outline-none"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Active filter pills */}
      {hasAnyActiveFilter ? (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {!lockedCategorySlug
            ? selectedCategories.map((slug) => {
                const cat = categories.find((c) => c.slug === slug);
                return (
                  <button
                    key={slug}
                    type="button"
                    aria-label={`Remove ${cat?.name ?? slug} filter`}
                    onClick={() =>
                      setSelectedCategories((prev) => toggleValue(prev, slug))
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-foreground transition-colors hover:bg-accent"
                  >
                    <span>{cat?.name ?? slug}</span>
                    <X className="size-3" aria-hidden="true" />
                  </button>
                );
              })
            : null}

          {selectedBrands.map((brand) => (
            <button
              key={brand}
              type="button"
              aria-label={`Remove ${brand} filter`}
              onClick={() =>
                setSelectedBrands((prev) => toggleValue(prev, brand))
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-foreground transition-colors hover:bg-accent"
            >
              <span>{brand}</span>
              <X className="size-3" aria-hidden="true" />
            </button>
          ))}

          {selectedAvailability.map((status) => (
            <button
              key={status}
              type="button"
              aria-label={`Remove ${getAvailabilityLabel(status)} filter`}
              onClick={() =>
                setSelectedAvailability((prev) => toggleValue(prev, status))
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-foreground transition-colors hover:bg-accent"
            >
              <span>{getAvailabilityLabel(status)}</span>
              <X className="size-3" aria-hidden="true" />
            </button>
          ))}

          <button
            type="button"
            onClick={clearAllFilters}
            className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
          >
            <RotateCcw className="size-3" aria-hidden="true" />
            <span>Clear all filters</span>
          </button>
        </div>
      ) : null}

      {/* Main layout: desktop sidebar + product grid */}
      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        <aside
          aria-label="Product filters"
          className="hidden lg:col-span-3 lg:block"
        >
          <div className="sticky top-24 rounded-xl border border-border bg-background p-5">
            <div className="mb-5 flex items-center justify-between border-b border-border pb-3.5">
              <h2 className="text-sm font-semibold text-foreground">Filters</h2>
              {hasAnyActiveFilter ? (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  Clear all
                </button>
              ) : null}
            </div>

            <FilterGroups
              categories={categories}
              brands={brands}
              availabilities={availabilities}
              selectedCategories={selectedCategories}
              selectedBrands={selectedBrands}
              selectedAvailability={selectedAvailability}
              lockedCategorySlug={lockedCategorySlug}
              onToggleCategory={(slug) =>
                setSelectedCategories((prev) => toggleValue(prev, slug))
              }
              onToggleBrand={(brand) =>
                setSelectedBrands((prev) => toggleValue(prev, brand))
              }
              onToggleAvailability={(status) =>
                setSelectedAvailability((prev) => toggleValue(prev, status))
              }
            />
          </div>
        </aside>

        <div className="lg:col-span-9">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-secondary/40 px-6 py-16 text-center">
              <Search
                className="size-8 text-muted-foreground"
                aria-hidden="true"
              />
              <h2 className="mt-4 text-lg font-semibold text-foreground">
                No matching products found
              </h2>
              <p className="mt-2 max-w-md text-sm text-muted-foreground">
                {products.length === 0
                  ? "No active products are published in this view yet. Please check back soon or contact the store directly."
                  : "No catalogue listings match your current search or filter selection. Try clearing filters or contact the store directly."}
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={clearAllFilters}
                className="mt-6 h-10 rounded-full px-5 text-sm"
              >
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen ? (
          <div
            id="mobile-filters-drawer"
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Product filters"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: MOTION_EASE }}
              className="fixed inset-0 bg-foreground/20 backdrop-blur-[2px]"
              onClick={() => setMobileFiltersOpen(false)}
              aria-hidden="true"
            />

            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.26, ease: MOTION_EASE }}
              className="fixed inset-y-0 left-0 flex w-full max-w-xs flex-col border-r border-border bg-background shadow-lg"
            >
              <div className="flex h-16 items-center justify-between border-b border-border px-5">
                <span className="text-sm font-semibold text-foreground">
                  Filter Products
                </span>
                <button
                  ref={closeFiltersButtonRef}
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="inline-flex size-9 items-center justify-center rounded-md text-foreground hover:bg-secondary"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-6">
                <FilterGroups
                  categories={categories}
                  brands={brands}
                  availabilities={availabilities}
                  selectedCategories={selectedCategories}
                  selectedBrands={selectedBrands}
                  selectedAvailability={selectedAvailability}
                  lockedCategorySlug={lockedCategorySlug}
                  onToggleCategory={(slug) =>
                    setSelectedCategories((prev) => toggleValue(prev, slug))
                  }
                  onToggleBrand={(brand) =>
                    setSelectedBrands((prev) => toggleValue(prev, brand))
                  }
                  onToggleAvailability={(status) =>
                    setSelectedAvailability((prev) => toggleValue(prev, status))
                  }
                />
              </div>

              <div className="flex items-center gap-3 border-t border-border bg-secondary/40 px-5 py-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={clearAllFilters}
                  className="h-10 flex-1 rounded-lg text-sm"
                >
                  Clear all
                </Button>
                <Button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="h-10 flex-1 rounded-lg text-sm"
                >
                  Show {filteredProducts.length}
                </Button>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
