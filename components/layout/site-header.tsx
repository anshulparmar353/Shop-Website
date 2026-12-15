"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { NAV_LINKS, STORE_INFO } from "@/lib/constants/store";
import {
  MOTION_DURATION,
  MOTION_EASE,
  SPRING_SNAPPY,
  SPRING_TACTILE,
  createStaggerVariants,
  fadeUpVariants,
  useInteractiveMotion,
} from "@/lib/motion";
import { useModalDrawer } from "@/lib/use-drawer";
import { cn } from "@/lib/utils";
import type { CategoryItem } from "@/types/catalogue";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import {
  AnimatedArrowIcon,
  AnimatedMenuIcon,
  AnimatedSearchIcon,
} from "@/components/icons/animated-icons";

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

const searchResultsStagger = createStaggerVariants(0.035, 0.04);

function HighlightMatch({ text, query }: { text: string; query: string }) {
  const needle = query.trim();
  if (!needle) return <>{text}</>;

  const lowerText = text.toLowerCase();
  const lowerNeedle = needle.toLowerCase();
  const matchIndex = lowerText.indexOf(lowerNeedle);
  if (matchIndex === -1) return <>{text}</>;

  const before = text.slice(0, matchIndex);
  const match = text.slice(matchIndex, matchIndex + needle.length);
  const after = text.slice(matchIndex + needle.length);

  return (
    <>
      {before}
      <mark className="rounded-xs bg-foreground/12 px-0.5 font-semibold text-foreground">
        {match}
      </mark>
      {after}
    </>
  );
}

export function SiteHeader({ categories, products }: SiteHeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const navLayoutId = useId();
  const { mounted, prefersReducedMotion } = useInteractiveMotion();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleCloseSearch = () => {
    setSearchOpen(false);
    setQuery("");
  };

  useModalDrawer({
    open: searchOpen,
    onClose: handleCloseSearch,
    containerRef: searchPanelRef,
    initialFocusRef: searchInputRef,
  });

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

  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    const targetUrl = trimmed
      ? `/products/?q=${encodeURIComponent(trimmed)}`
      : "/products/";
    handleCloseSearch();

    if (
      typeof window !== "undefined" &&
      (pathname === "/products" || pathname === "/products/")
    ) {
      window.history.pushState(null, "", targetUrl);
      window.dispatchEvent(new PopStateEvent("popstate"));
    } else {
      router.push(targetUrl);
    }
  };

  const handleOverlayKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const panel = searchPanelRef.current;
    if (!panel) return;

    const results = Array.from(
      panel.querySelectorAll<HTMLElement>("[data-search-result='true']")
    );
    if (results.length === 0) return;

    const active = document.activeElement as HTMLElement | null;
    const currentIdx = results.indexOf(active as HTMLElement);

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (currentIdx === -1) {
        results[0]?.focus();
      } else {
        results[(currentIdx + 1) % results.length]?.focus();
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (currentIdx <= 0) {
        searchInputRef.current?.focus();
      } else {
        results[currentIdx - 1]?.focus();
      }
    }
  };

  const isNavItemActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/products/") return pathname.startsWith("/products");
    if (href === "/#categories") return pathname.startsWith("/categories");
    return false;
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 border-b border-border transition-all duration-200",
          scrolled
            ? "bg-background/95 shadow-[0_1px_0_0_rgba(23,23,23,0.06)] backdrop-blur-md"
            : "bg-background"
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-[height] duration-200 sm:px-6 lg:px-8",
            scrolled ? "h-14 sm:h-15" : "h-15 sm:h-16"
          )}
        >
          <Link
            href="/"
            className="shrink-0 text-xs font-semibold tracking-[0.16em] text-foreground uppercase transition-opacity duration-150 hover:opacity-75 sm:text-sm"
          >
            {STORE_INFO.wordmark}
          </Link>

          <LayoutGroup id={navLayoutId}>
            <nav
              aria-label="Primary"
              className="hidden items-center gap-7 md:flex lg:gap-9"
            >
              {NAV_LINKS.map((item) => {
                const active = isNavItemActive(item.href);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative py-1 text-sm font-medium transition-colors duration-150",
                      active
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <span>{item.label}</span>
                    {active ? (
                      <motion.span
                        layoutId="header-active-nav"
                        aria-hidden="true"
                        transition={
                          prefersReducedMotion ? { duration: 0 } : SPRING_SNAPPY
                        }
                        className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-foreground"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-foreground/35 transition-transform duration-200 ease-out group-hover:scale-x-100"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>
          </LayoutGroup>

          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-expanded={searchOpen}
              aria-controls="header-search-overlay"
              aria-label={
                searchOpen ? "Close search" : "Search products and categories"
              }
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
              transition={SPRING_TACTILE}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 text-xs font-medium text-foreground transition-colors duration-150 hover:border-foreground/25 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring sm:px-3.5"
            >
              <AnimatedSearchIcon open={searchOpen} />
              <span className="hidden sm:inline">
                {searchOpen ? "Close" : "Search"}
              </span>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setMobileMenuOpen((prev) => !prev);
              }}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={
                mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              transition={SPRING_TACTILE}
              className="inline-flex size-9 items-center justify-center rounded-md border border-transparent text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring md:hidden"
            >
              <AnimatedMenuIcon open={mobileMenuOpen} />
            </motion.button>
          </div>
        </div>
      </header>

      {/* Polished Backdrop Search Overlay portaled to body */}
      {mounted
        ? createPortal(
            <AnimatePresence>
              {searchOpen ? (
          <div
            id="header-search-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Search categories and products"
            onKeyDown={handleOverlayKeyDown}
            className="fixed inset-0 z-50 flex flex-col items-center px-4 pt-16 sm:px-6 sm:pt-24"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : MOTION_DURATION.fast,
                ease: MOTION_EASE,
              }}
              onClick={handleCloseSearch}
              aria-hidden="true"
              className="fixed inset-0 bg-foreground/25 backdrop-blur-[3px]"
            />

            <motion.div
              ref={searchPanelRef}
              initial={
                prefersReducedMotion ? false : { opacity: 0, y: -12, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion ? undefined : { opacity: 0, y: -10, scale: 0.98 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : MOTION_DURATION.base,
                ease: MOTION_EASE,
              }}
              className="relative z-10 max-h-[80vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-border bg-background p-5 shadow-2xl sm:p-6"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                  Search Store Catalogue
                </p>
                <button
                  type="button"
                  onClick={handleCloseSearch}
                  aria-label="Close search overlay"
                  className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>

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
                  id="header-search-input"
                  name="q"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search categories or products (e.g. Turbo, helmet, LED, tractor)..."
                  aria-label="Search categories and products"
                  className="h-11 w-full rounded-xl border border-border bg-secondary/50 pr-24 pl-10 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-foreground focus:bg-background focus:outline-none"
                />
                <AnimatePresence>
                  {query ? (
                    <motion.button
                      type="button"
                      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.85 }}
                      transition={SPRING_TACTILE}
                      onClick={() => {
                        setQuery("");
                        searchInputRef.current?.focus();
                      }}
                      aria-label="Clear search query"
                      className="absolute right-20 inline-flex size-6 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    >
                      <X className="size-3.5" aria-hidden="true" />
                    </motion.button>
                  ) : null}
                </AnimatePresence>
                <motion.button
                  type="submit"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  transition={SPRING_TACTILE}
                  className="absolute right-2 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Search
                </motion.button>
              </form>

              <motion.div
                variants={prefersReducedMotion ? undefined : searchResultsStagger}
                initial={prefersReducedMotion ? false : "hidden"}
                animate="visible"
                className="mt-5 grid gap-6 md:grid-cols-2"
              >
                <div>
                  <p className="mb-2 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                    Categories
                  </p>
                  {matchingCategories.length > 0 ? (
                    <ul className="space-y-1">
                      {matchingCategories.map((category) => (
                        <motion.li
                          key={category.id}
                          variants={prefersReducedMotion ? undefined : fadeUpVariants}
                        >
                          <Link
                            data-search-result="true"
                            href={category.href}
                            onClick={handleCloseSearch}
                            className="group flex items-center justify-between rounded-lg px-2.5 py-2 text-sm text-foreground transition-colors hover:bg-secondary focus-visible:bg-secondary focus-visible:outline-2 focus-visible:outline-ring"
                          >
                            <span>
                              <HighlightMatch text={category.name} query={query} />
                            </span>
                            <AnimatedArrowIcon
                              direction="right"
                              className="size-3.5 text-muted-foreground group-hover:text-foreground"
                            />
                          </Link>
                        </motion.li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      No matching categories.
                    </p>
                  )}
                </div>

                <div>
                  <p className="mb-2 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                    Products
                  </p>
                  {matchingProducts.length > 0 ? (
                    <ul className="space-y-1">
                      {matchingProducts.map((product) => (
                        <motion.li
                          key={product.id}
                          variants={prefersReducedMotion ? undefined : fadeUpVariants}
                        >
                          <Link
                            data-search-result="true"
                            href={`/products/${product.slug}/`}
                            onClick={handleCloseSearch}
                            className="flex items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-sm text-foreground transition-colors hover:bg-secondary focus-visible:bg-secondary focus-visible:outline-2 focus-visible:outline-ring"
                          >
                            <span className="truncate">
                              <HighlightMatch text={product.name} query={query} />
                            </span>
                            <span className="shrink-0 text-xs text-muted-foreground">
                              {product.brand ?? product.category}
                            </span>
                          </Link>
                        </motion.li>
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
              </motion.div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3.5 text-xs text-muted-foreground">
                <span>Use &uarr; &darr; to navigate results, Esc to close</span>
                <Link
                  data-search-result="true"
                  href={
                    query.trim()
                      ? `/products/?q=${encodeURIComponent(query.trim())}`
                      : "/products/"
                  }
                  onClick={handleCloseSearch}
                  className="inline-flex items-center gap-1 font-medium text-foreground underline underline-offset-4 hover:text-muted-foreground"
                >
                  <span>Browse all in catalogue</span>
                  <AnimatedArrowIcon direction="right" className="size-3.5" />
                </Link>
              </div>
              </motion.div>
            </div>
          ) : null}
        </AnimatePresence>,
        document.body
      )
      : null}

      <MobileNavigation
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
