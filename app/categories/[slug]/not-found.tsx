import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { StoreShell } from "@/components/layout/store-shell";
import { buttonVariants } from "@/components/ui/button";
import { NOINDEX_ROBOTS } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Category Not Found",
  description:
    "The requested product category could not be found at Jay Ranjeet Electronics.",
  robots: NOINDEX_ROBOTS,
};

export default function CategoryNotFound() {
  return (
    <StoreShell>
      <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
        <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
          404 &middot; Category Not Found
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          We couldn&apos;t find that category
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          The category you requested does not exist or may have been moved.
          Browse our full product catalogue instead.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/products/"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 rounded-full px-6 text-sm"
            )}
          >
            Browse All Products
          </Link>
          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 rounded-full px-6 text-sm"
            )}
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </section>
    </StoreShell>
  );
}
