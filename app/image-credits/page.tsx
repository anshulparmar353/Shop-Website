import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { StoreShell } from "@/components/layout/store-shell";
import { Breadcrumb } from "@/components/catalogue/breadcrumb";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Image Credits & Licensing",
  description:
    "Creator attributions, original source links, and Creative Commons license details for demonstration product imagery used on the Jay Ranjeet Electronics catalogue.",
  path: "/image-credits/",
  keywords: [
    "Image Credits",
    "Creative Commons Attribution",
    "Jay Ranjeet Electronics",
  ],
});

interface CreditEntry {
  readonly assetPaths: readonly string[];
  readonly catalogueUsage: string;
  readonly originalTitle: string;
  readonly sourcePlatform: string;
  readonly sourceUrl: string;
  readonly creator: string;
  readonly licenseLabel: string;
  readonly licenseUrl: string;
  readonly adaptationNote: string;
}

const CREATIVE_COMMONS_CREDITS: readonly CreditEntry[] = [
  {
    assetPaths: ["/images/products/helmet-fullface-main.webp"],
    catalogueUsage: "Full-Face Touring Riding Helmet (Demo Listing) & Helmets Category",
    originalTitle: "File:Full-Face_Helmet_9274.jpg",
    sourcePlatform: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Full-Face_Helmet_9274.jpg",
    creator: "Ashley Pomeroy",
    licenseLabel: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    adaptationNote:
      "Resized and converted to 900x900 WebP on a white studio background. Under ShareAlike terms, this adapted display asset is licensed under CC BY-SA 4.0.",
  },
  {
    assetPaths: [
      "/images/products/helmet-openface-side.webp",
      "/images/products/helmet-openface-front.webp",
    ],
    catalogueUsage: "Open-Face City Commuter Helmet (Demo Listing)",
    originalTitle: "File:Open-face_helmet.JPG & File:Open-face_helmet_kallerna.JPG",
    sourcePlatform: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Open-face_helmet.JPG",
    creator: "kallerna",
    licenseLabel: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    adaptationNote:
      "Square-cropped and converted to 900x900 WebP for demonstration gallery views (companion front view: Open-face_helmet_kallerna.JPG). Under ShareAlike terms, these adapted files are licensed under CC BY-SA 3.0.",
  },
  {
    assetPaths: [
      "/images/products/bike-aux-light.webp",
      "/images/products/bike-aux-detail.webp",
    ],
    catalogueUsage: "Dual-Pod Auxiliary LED Light Kit (Demo Listing) & Bike Accessories Category",
    originalTitle: "File:LED_auxiliary_light_kits.jpg",
    sourcePlatform: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:LED_auxiliary_light_kits.jpg",
    creator: "Jcrispin64",
    licenseLabel: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    adaptationNote:
      "Primary view padded onto #F5F5F5 studio canvas; detail view cropped closely around the lamp housing and converted to 900x900 WebP. Under ShareAlike terms, both adapted files are licensed under CC BY-SA 4.0.",
  },
  {
    assetPaths: ["/images/products/bike-phone-mount.webp"],
    catalogueUsage: "Handlebar Smartphone Clamp Mount (Demo Listing)",
    originalTitle: "File:Bicycle_mount_and_smartphone_holder.png",
    sourcePlatform: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Bicycle_mount_and_smartphone_holder.png",
    creator: "Tiia Monto",
    licenseLabel: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    adaptationNote:
      "Transparent PNG flattened onto #F5F5F5 studio background, resized, and converted to 900x900 WebP.",
  },
  {
    assetPaths: ["/images/products/tractor-cabin-audio.webp"],
    catalogueUsage:
      "12V Single-DIN Cabin Stereo Receiver (Demo Listing) & Car & Tractor Accessories Category",
    originalTitle: "File:Car_stereo_receiver_Blaupunkt_Hamburg_MP57.jpg",
    sourcePlatform: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Car_stereo_receiver_Blaupunkt_Hamburg_MP57.jpg",
    creator: "Zuzu",
    licenseLabel: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    adaptationNote:
      "Resized and padded onto #F5F5F5 studio canvas as 900x900 WebP. Under ShareAlike terms, this adapted file is licensed under CC BY-SA 3.0.",
  },
  {
    assetPaths: ["/images/products/tractor-led-lamp.webp"],
    catalogueUsage: "Heavy-Duty Twin LED Flood Work Lamp (Demo Listing)",
    originalTitle: "File:LED_floodlights.jpg",
    sourcePlatform: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:LED_floodlights.jpg",
    creator: "Santeri Viinamäki",
    licenseLabel: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    adaptationNote:
      "Cropped to focus on the twin black lamp housings and converted to 900x900 WebP. Under ShareAlike terms, this adapted file is licensed under CC BY-SA 4.0.",
  },
];

const DEMONSTRATION_VISUALS = [
  "/images/products/turbo-hero-stage.jpg",
  "/images/products/turbo-portable-studio.jpg",
  "/images/products/turbo-tower-studio.jpg",
  "/images/products/turbo-bass-dark.jpg",
] as const;

export default function ImageCreditsPage() {
  return (
    <StoreShell>
      <section className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-12 lg:px-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Image Credits" },
          ]}
        />

        <div className="mt-4 border-b border-border pb-6 sm:mt-6 sm:pb-8">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-muted-foreground uppercase sm:text-xs">
            Attribution &amp; Licensing
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground sm:mt-2 sm:text-4xl">
            Image Credits
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Jay Ranjeet Electronics does not claim ownership of third-party
            photographs used for demonstration listings in this catalogue. Every
            Creative Commons asset is credited below with its creator, source
            record, license terms, and adaptation notes.
          </p>
        </div>

        <div className="mt-8 space-y-5">
          <h2 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
            Third-Party Creative Commons Photographs
          </h2>

          <div className="grid gap-4">
            {CREATIVE_COMMONS_CREDITS.map((entry) => (
              <article
                key={entry.sourceUrl}
                className="rounded-xl border border-border bg-card p-5 sm:p-6"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                      {entry.sourcePlatform}
                    </p>
                    <h3 className="mt-1 text-base font-semibold text-foreground sm:text-lg">
                      {entry.originalTitle}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Used on: <span className="text-foreground">{entry.catalogueUsage}</span>
                    </p>
                  </div>

                  <a
                    href={entry.licenseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit shrink-0 items-center gap-1 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold text-foreground transition-colors hover:border-foreground/40"
                  >
                    {entry.licenseLabel}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </div>

                <dl className="mt-4 grid gap-3 border-t border-border/70 pt-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-medium text-muted-foreground uppercase">
                      Creator
                    </dt>
                    <dd className="mt-0.5 font-medium text-foreground">
                      {entry.creator}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-medium text-muted-foreground uppercase">
                      Original Source
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={entry.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 break-all font-medium text-foreground underline underline-offset-4 hover:text-muted-foreground"
                      >
                        View source on {entry.sourcePlatform}
                        <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </dd>
                  </div>

                  <div className="sm:col-span-2">
                    <dt className="text-xs font-medium text-muted-foreground uppercase">
                      Local Catalogue File(s) &amp; Adaptation Note
                    </dt>
                    <dd className="mt-1 text-muted-foreground">
                      <span className="font-mono text-xs text-foreground">
                        {entry.assetPaths.join(", ")}
                      </span>
                      {" — "}
                      {entry.adaptationNote}
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-10 rounded-xl border border-border bg-secondary/40 p-5 sm:p-6">
          <h2 className="text-base font-semibold text-foreground sm:text-lg">
            Generated Speaker Demonstration Visuals
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            The Turbo speaker studio renders listed below are temporary
            AI-generated demonstration illustrations prepared strictly for layout
            and product showcase purposes until original shop-floor photographs
            are supplied. They do not depict verified third-party manufacturer
            SKUs or confirmed shop stock.
          </p>
          <p className="mt-3 font-mono text-xs text-muted-foreground">
            {DEMONSTRATION_VISUALS.join(" · ")}
          </p>

          <div className="mt-5">
            <Link
              href="/products/"
              className="inline-flex items-center justify-center rounded-full border border-foreground bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
            >
              Back to Product Catalogue
            </Link>
          </div>
        </div>
      </section>
    </StoreShell>
  );
}
