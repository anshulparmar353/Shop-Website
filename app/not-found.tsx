import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { StoreShell } from "@/components/layout/store-shell";
import { buttonVariants } from "@/components/ui/button";
import { NOINDEX_ROBOTS } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you requested could not be found on the Jay Ranjeet Electronics website.",
  robots: NOINDEX_ROBOTS,
  openGraph: {
    title: "Page Not Found | Jay Ranjeet Electronics",
    description:
      "The page you requested could not be found on the Jay Ranjeet Electronics website.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Page Not Found | Jay Ranjeet Electronics",
    description:
      "The page you requested could not be found on the Jay Ranjeet Electronics website.",
  },
};

export default function NotFoundPage() {
  return (
    <StoreShell>
      <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
        <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
          404 &middot; Page Not Found
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          The page or product listing you requested does not exist. Explore our
          catalogue or return to the homepage.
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
