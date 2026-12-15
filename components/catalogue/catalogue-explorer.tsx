"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname, useSearchParams } from "next/navigation";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { Check, Search, X } from "lucide-react";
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
import {
  MOTION_DURATION,
  MOTION_EASE,
  SPRING_SNAPPY,
  SPRING_TACTILE,
  useInteractiveMotion,
} from "@/lib/motion";
import { useModalDrawer } from "@/lib/use-drawer";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/catalogue/product-card";
import { ProductQuickViewModal } from "@/components/catalogue/product-quick-view";
import {
  AnimatedClearFilterIcon,
  AnimatedFilterIcon,
  AnimatedSortIcon,
} from "@/components/icons/animated-icons";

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
  categoryCounts: Record<string, number>;
  brandCounts: Record<string, number>;
  availabilityCounts: Record<string, number>;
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
  categoryCounts,
  brandCounts,
  availabilityCounts,
  selectedCategories,
  selectedBrands,
  selectedAvailability,
  lockedCategorySlug,
  onToggleCategory,
  onToggleBrand,
  onToggleAvailability,
}: FilterGroupsProps) {
  return (
    <div className="space-y-6">
      {!lockedCategorySlug ? (
        <fieldset>
          <legend className="text-[11px] font-semibold tracking-[0.14em] text-foreground uppercase">
            Category
          </legend>
          <div className="mt-3 space-y-2.5">
            {categories.map((category) => {
              const checked = selectedCategories.includes(category.slug);
              return (
                <label
                  key={category.id}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-2 rounded-md px-2 py-1.5 text-sm transition-colors",
                    checked
                      ? "bg-secondary font-medium text-foreground"
                      : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      name="category"
                      checked={checked}
                      onChange={() => onToggleCategory(category.slug)}
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex size-4 shrink-0 items-center justify-center rounded border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-1",
                        checked
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background"
                      )}
                    >
                      {checked ? <Check className="size-3 stroke-[2.5]" /> : null}
                    </span>
                    <span>{category.name}</span>
                  </span>
                  <span className="text-xs text-muted-foreground/80 tabular-nums">
                    {categoryCounts[category.slug] ?? 0}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : null}

      <fieldset className={!lockedCategorySlug ? "border-t border-border pt-6" : undefined}>
        <legend className="text-[11px] font-semibold tracking-[0.14em] text-foreground uppercase">
          Brand
        </legend>
        {brands.length > 0 ? (
          <div className="mt-3 space-y-2.5">
            {brands.map((brand) => {
              const checked = selectedBrands.includes(brand);
              return (
                <label
                  key={brand}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-2 rounded-md px-2 py-1.5 text-sm transition-colors",
                    checked
                      ? "bg-secondary font-medium text-foreground"
                      : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      name="brand"
                      checked={checked}
                      onChange={() => onToggleBrand(brand)}
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex size-4 shrink-0 items-center justify-center rounded border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-1",
                        checked
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background"
                      )}
                    >
                      {checked ? <Check className="size-3 stroke-[2.5]" /> : null}
                    </span>
                    <span>{brand}</span>
                  </span>
                  <span className="text-xs text-muted-foreground/80 tabular-nums">
                    {brandCounts[brand] ?? 0}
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
        <legend className="text-[11px] font-semibold tracking-[0.14em] text-foreground uppercase">
          Availability
        </legend>
        {availabilities.length > 0 ? (
          <div className="mt-3 space-y-2.5">
            {availabilities.map((status) => {
              const checked = selectedAvailability.includes(status);
              return (
                <label
                  key={status}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-2 rounded-md px-2 py-1.5 text-sm transition-colors",
                    checked
                      ? "bg-secondary font-medium text-foreground"
                      : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      name="availability"
                      checked={checked}
                      onChange={() => onToggleAvailability(status)}
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex size-4 shrink-0 items-center justify-center rounded border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-1",
                        checked
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background"
                      )}
                    >
                      {checked ? <Check className="size-3 stroke-[2.5]" /> : null}
                    </span>
                    <span>{getAvailabilityLabel(status)}</span>
                  </span>
                  <span className="text-xs text-muted-foreground/80 tabular-nums">
                    {availabilityCounts[status] ?? 0}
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

const VALID_AVAILABILITIES = new Set<AvailabilityStatus>([
  "in_stock",
  "out_of_stock",
  "contact_for_availability",
]);

function parseCsvList(param: string | null): string[] {
  if (!param) return [];
  return param
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function CatalogueExplorer(props: CatalogueExplorerProps) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const initialCategories = props.lockedCategorySlug
    ? []
    : parseCsvList(searchParams.get("category"));
  const initialBrands = parseCsvList(searchParams.get("brand"));
  const initialAvailability = parseCsvList(searchParams.get("availability")).filter(
    (s): s is AvailabilityStatus =>
      VALID_AVAILABILITIES.has(s as AvailabilityStatus)
  );
  const rawSort = searchParams.get("sort");
  const initialSort: CatalogueSortOption = SORT_OPTIONS.some(
    (o) => o.value === rawSort
  )
    ? (rawSort as CatalogueSortOption)
    : "featured";

  return (
    <CatalogueExplorerInner
      initialQuery={initialQuery}
      initialCategories={initialCategories}
      initialBrands={initialBrands}
      initialAvailability={initialAvailability}
      initialSort={initialSort}
      {...props}
    />
  );
}

function CatalogueExplorerInner({
  products,
  categories,
  lockedCategorySlug,
  initialQuery,
  initialCategories,
  initialBrands,
  initialAvailability,
  initialSort,
}: CatalogueExplorerProps & {
  initialQuery: string;
  initialCategories: string[];
  initialBrands: string[];
  initialAvailability: AvailabilityStatus[];
  initialSort: CatalogueSortOption;
}) {
  const pathname = usePathname();
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategories, setSelectedCategories] =
    useState<string[]>(initialCategories);
  const [selectedBrands, setSelectedBrands] = useState<string[]>(initialBrands);
  const [selectedAvailability, setSelectedAvailability] = useState<
    AvailabilityStatus[]
  >(initialAvailability);
  const [sortBy, setSortBy] = useState<CatalogueSortOption>(initialSort);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [clearSpinKey, setClearSpinKey] = useState(0);
  const { mounted, prefersReducedMotion } = useInteractiveMotion();
  const filterDrawerPanelRef = useRef<HTMLDivElement>(null);
  const closeFiltersButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      setQuery(params.get("q") ?? "");
      if (!lockedCategorySlug) {
        setSelectedCategories(parseCsvList(params.get("category")));
      }
      setSelectedBrands(parseCsvList(params.get("brand")));
      setSelectedAvailability(
        parseCsvList(params.get("availability")).filter(
          (s): s is AvailabilityStatus =>
            VALID_AVAILABILITIES.has(s as AvailabilityStatus)
        )
      );
      const poppedSort = params.get("sort");
      setSortBy(
        SORT_OPTIONS.some((o) => o.value === poppedSort)
          ? (poppedSort as CatalogueSortOption)
          : "featured"
      );
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [lockedCategorySlug]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams();
    const trimmed = query.trim();
    if (trimmed) params.set("q", trimmed);
    if (!lockedCategorySlug && selectedCategories.length > 0) {
      params.set("category", selectedCategories.join(","));
    }
    if (selectedBrands.length > 0) {
      params.set("brand", selectedBrands.join(","));
    }
    if (selectedAvailability.length > 0) {
      params.set("availability", selectedAvailability.join(","));
    }
    if (sortBy !== "featured") {
      params.set("sort", sortBy);
    }

    const nextSearch = params.toString();
    const nextUrl = nextSearch ? `${pathname}?${nextSearch}` : pathname;
    const currentUrl = `${window.location.pathname}${window.location.search}`;
    if (nextUrl !== currentUrl) {
      window.history.replaceState(null, "", nextUrl);
    }
  }, [
    pathname,
    query,
    lockedCategorySlug,
    selectedCategories,
    selectedBrands,
    selectedAvailability,
    sortBy,
  ]);

  useModalDrawer({
    open: mobileFiltersOpen,
    onClose: () => setMobileFiltersOpen(false),
    containerRef: filterDrawerPanelRef,
    initialFocusRef: closeFiltersButtonRef,
  });

  const { brands, availabilities } = useMemo(
    () => getAvailableFacets(products),
    [products]
  );

  const { categoryCounts, brandCounts, availabilityCounts } = useMemo(() => {
    const catMap: Record<string, number> = {};
    const brandMap: Record<string, number> = {};
    const availMap: Record<string, number> = {};

    for (const product of products) {
      catMap[product.categorySlug] = (catMap[product.categorySlug] ?? 0) + 1;
      if (product.brand) {
        brandMap[product.brand] = (brandMap[product.brand] ?? 0) + 1;
      }
      availMap[product.availability] = (availMap[product.availability] ?? 0) + 1;
    }

    return {
      categoryCounts: catMap,
      brandCounts: brandMap,
      availabilityCounts: availMap,
    };
  }, [products]);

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
    setClearSpinKey((prev) => prev + 1);
  };

  return (
    <div className="mt-3.5 sm:mt-8">
      {/* Toolbar: search + mobile filter/sort row + count */}
      <div className="flex flex-col gap-2 border-b border-border pb-3 sm:gap-3 sm:pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-md">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            id="catalogue-search"
            name="q"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products, brands, categories..."
            aria-label="Search products"
            className="h-10 w-full rounded-lg border border-border bg-secondary/45 pr-9 pl-10 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-foreground focus:bg-background focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3 lg:justify-end">
          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:gap-3">
            <Button
              type="button"
              variant="outline"
              aria-expanded={mobileFiltersOpen}
              aria-controls="mobile-filters-drawer"
              onClick={() => setMobileFiltersOpen(true)}
              className="h-10 w-full justify-center gap-2 rounded-lg px-3.5 text-sm sm:w-auto lg:hidden"
            >
              <AnimatedFilterIcon activeCount={activeFilterCount} />
              <span>Filters</span>
              <AnimatePresence>
                {activeFilterCount > 0 ? (
                  <motion.span
                    key={activeFilterCount}
                    initial={prefersReducedMotion ? false : { scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={prefersReducedMotion ? undefined : { scale: 0.7, opacity: 0 }}
                    transition={SPRING_TACTILE}
                    className="inline-flex size-5 items-center justify-center rounded-full bg-primary text-[11px] font-medium text-primary-foreground"
                  >
                    {activeFilterCount}
                  </motion.span>
                ) : null}
              </AnimatePresence>
            </Button>

            <div className="flex items-center gap-2">
              <label
                htmlFor="catalogue-sort"
                className="sr-only sm:not-sr-only sm:inline-flex sm:items-center sm:gap-1.5 sm:text-xs sm:font-medium sm:text-muted-foreground"
              >
                <AnimatedSortIcon sortKey={sortBy} />
                <span>Sort by</span>
              </label>
              <select
                id="catalogue-sort"
                name="sort"
                value={sortBy}
                onChange={(event) =>
                  setSortBy(event.target.value as CatalogueSortOption)
                }
                className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground transition-colors hover:border-foreground/30 focus:border-foreground focus:outline-none sm:w-auto"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="text-xs text-muted-foreground sm:order-first sm:text-sm">
            Showing{" "}
            <span className="font-semibold text-foreground tabular-nums">
              {filteredProducts.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-foreground tabular-nums">
              {products.length}
            </span>{" "}
            {products.length === 1 ? "product" : "products"}
          </p>
        </div>
      </div>

      {/* Active filter pills */}
      <AnimatePresence>
        {hasAnyActiveFilter ? (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{
              duration: prefersReducedMotion ? 0 : MOTION_DURATION.fast,
              ease: MOTION_EASE,
            }}
            className="mt-4 flex flex-wrap items-center gap-2"
          >
            <AnimatePresence mode="popLayout">
              {query.trim() ? (
                <motion.button
                  key="filter-query"
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.85 }}
                  transition={SPRING_SNAPPY}
                  type="button"
                  aria-label="Clear search query"
                  onClick={() => setQuery("")}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-accent"
                >
                  <span>&ldquo;{query.trim()}&rdquo;</span>
                  <X className="size-3" aria-hidden="true" />
                </motion.button>
              ) : null}

              {!lockedCategorySlug
                ? selectedCategories.map((slug) => {
                    const cat = categories.find((c) => c.slug === slug);
                    return (
                      <motion.button
                        key={`cat-${slug}`}
                        layout={!prefersReducedMotion}
                        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.85 }}
                        transition={SPRING_SNAPPY}
                        type="button"
                        aria-label={`Remove ${cat?.name ?? slug} filter`}
                        onClick={() =>
                          setSelectedCategories((prev) => toggleValue(prev, slug))
                        }
                        className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-accent"
                      >
                        <span>{cat?.name ?? slug}</span>
                        <X className="size-3" aria-hidden="true" />
                      </motion.button>
                    );
                  })
                : null}

              {selectedBrands.map((brand) => (
                <motion.button
                  key={`brand-${brand}`}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.85 }}
                  transition={SPRING_SNAPPY}
                  type="button"
                  aria-label={`Remove ${brand} filter`}
                  onClick={() =>
                    setSelectedBrands((prev) => toggleValue(prev, brand))
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-accent"
                >
                  <span>{brand}</span>
                  <X className="size-3" aria-hidden="true" />
                </motion.button>
              ))}

              {selectedAvailability.map((status) => (
                <motion.button
                  key={`avail-${status}`}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.85 }}
                  transition={SPRING_SNAPPY}
                  type="button"
                  aria-label={`Remove ${getAvailabilityLabel(status)} filter`}
                  onClick={() =>
                    setSelectedAvailability((prev) => toggleValue(prev, status))
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-accent"
                >
                  <span>{getAvailabilityLabel(status)}</span>
                  <X className="size-3" aria-hidden="true" />
                </motion.button>
              ))}
            </AnimatePresence>

            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1.5 px-2 py-1 text-xs font-medium text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground active:scale-[0.97]"
            >
              <AnimatedClearFilterIcon spinKey={clearSpinKey} />
              <span>Clear all filters</span>
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Main layout: desktop sidebar + product grid */}
      <div className="mt-3.5 grid gap-5 sm:mt-8 sm:gap-8 lg:grid-cols-12 lg:gap-10">
        <aside
          aria-label="Product filters"
          className="hidden lg:col-span-3 lg:block"
        >
          <div className="sticky top-24 rounded-lg border border-border bg-background p-5">
            <div className="mb-5 flex items-center justify-between border-b border-border pb-3.5">
              <h2 className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-foreground uppercase">
                <AnimatedFilterIcon
                  activeCount={activeFilterCount}
                  className="size-3.5 text-muted-foreground"
                />
                <span>Filters</span>
              </h2>
              {hasAnyActiveFilter ? (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground active:scale-[0.97]"
                >
                  <AnimatedClearFilterIcon
                    spinKey={clearSpinKey}
                    className="size-3"
                  />
                  <span>Clear all</span>
                </button>
              ) : null}
            </div>

            <FilterGroups
              categories={categories}
              brands={brands}
              availabilities={availabilities}
              categoryCounts={categoryCounts}
              brandCounts={brandCounts}
              availabilityCounts={availabilityCounts}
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
            <LayoutGroup id="catalogue-product-grid">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product) => (
                    <motion.div
                      key={product.id}
                      layout={!prefersReducedMotion}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, scale: 0.97, y: 8 }
                      }
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { opacity: 0, scale: 0.96 }
                      }
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : {
                              opacity: {
                                duration: MOTION_DURATION.fast,
                                ease: MOTION_EASE,
                              },
                              layout: SPRING_SNAPPY,
                            }
                      }
                      className="h-full"
                    >
                      <ProductCard
                        product={product}
                        onQuickView={setQuickViewProduct}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </LayoutGroup>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-lg border border-border bg-secondary/40 px-6 py-16 text-center">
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

      {/* Mobile Filter Drawer portaled to body */}
      {mounted
        ? createPortal(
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
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : MOTION_DURATION.fast,
                      ease: MOTION_EASE,
                    }}
                    className="fixed inset-0 bg-foreground/20 backdrop-blur-[2px]"
                    onClick={() => setMobileFiltersOpen(false)}
                    aria-hidden="true"
                  />

                  <motion.div
                    ref={filterDrawerPanelRef}
                    initial={prefersReducedMotion ? false : { x: "-100%" }}
                    animate={{ x: 0 }}
                    exit={prefersReducedMotion ? undefined : { x: "-100%" }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.24,
                      ease: MOTION_EASE,
                    }}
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
                        categoryCounts={categoryCounts}
                        brandCounts={brandCounts}
                        availabilityCounts={availabilityCounts}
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
            </AnimatePresence>,
            document.body
          )
        : null}

      {/* Accessible Product Quick-View Dialog */}
      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
