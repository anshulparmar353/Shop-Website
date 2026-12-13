import Link from "next/link";
import { MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import type { AvailabilityStatus, Product } from "@/types/catalogue";
import {
  STORE_INFO,
  getPhoneHref,
  getWhatsAppHref,
} from "@/lib/constants/store";
import {
  formatPriceINR,
  getAvailabilityLabel,
  getDisplayPriceLabel,
  hasDiscountedPrice,
} from "@/lib/catalogue/filters";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import { Breadcrumb } from "@/components/catalogue/breadcrumb";
import { ProductGallery } from "@/components/catalogue/product-gallery";
import { ProductVariantSelector } from "@/components/catalogue/product-variant-selector";
import { ProductCard } from "@/components/catalogue/product-card";

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: readonly Product[];
}

const AVAILABILITY_STYLES: Record<AvailabilityStatus, string> = {
  in_stock: "border-border bg-secondary text-foreground",
  out_of_stock: "border-border bg-background text-muted-foreground",
  contact_for_availability: "border-border bg-accent text-foreground",
};

export function ProductDetailView({
  product,
  relatedProducts,
}: ProductDetailViewProps) {
  const priceLabel = getDisplayPriceLabel(product);
  const showDiscount = hasDiscountedPrice(product);
  const whatsappHref = getWhatsAppHref(
    STORE_INFO.contact.whatsappNumber,
    product.name
  );
  const phoneHref = getPhoneHref(STORE_INFO.contact.phoneNumber);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products/" },
          {
            label: product.category,
            href: `/categories/${product.categorySlug}/`,
          },
          { label: product.name },
        ]}
      />

      {product.isDemo ? (
        <div className="mt-6 rounded-xl border border-border bg-secondary/50 px-4 py-3 text-xs text-muted-foreground sm:text-sm">
          <span className="font-medium text-foreground">Demo Listing:</span>{" "}
          Details, brands, prices, and warranty notes shown here are clearly
          labelled placeholders until actual store inventory is provided.
        </div>
      ) : null}

      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <ProductGallery
            images={product.images}
            productName={product.name}
            isDemo={product.isDemo}
          />
        </div>

        <div className="flex flex-col lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
              {product.brand ?? product.category}
            </span>
            <span
              className={cn(
                "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
                AVAILABILITY_STYLES[product.availability]
              )}
            >
              {getAvailabilityLabel(product.availability)}
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            {product.name}
          </h1>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-2xl font-semibold tracking-tight text-foreground">
              {priceLabel}
            </span>
            {showDiscount && product.price !== null ? (
              <span className="text-base text-muted-foreground line-through">
                {formatPriceINR(product.price)}
              </span>
            ) : null}
          </div>

          {product.shortDescription ? (
            <p className="mt-4 text-sm font-medium text-foreground/90 sm:text-base">
              {product.shortDescription}
            </p>
          ) : null}

          {product.description ? (
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {product.description}
            </p>
          ) : null}

          <ProductVariantSelector
            variants={product.variants}
            pricingType={product.pricingType}
          />

          <div className="mt-6 flex items-start gap-3 rounded-xl border border-border bg-secondary/45 p-4">
            <ShieldCheck
              className="mt-0.5 size-5 shrink-0 text-foreground"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-semibold tracking-wider text-foreground uppercase">
                Warranty Information
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {product.warranty ||
                  "Warranty details are confirmed at the store at the time of purchase."}
              </p>
            </div>
          </div>

          <div className="mt-7 space-y-3 border-t border-border pt-6">
            <h2 className="text-xs font-semibold tracking-wider text-foreground uppercase">
              Enquire for Availability
            </h2>

            <div className="grid gap-3 sm:grid-cols-2">
              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-11 rounded-lg px-4 text-sm font-medium"
                  )}
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  <span>{STORE_INFO.contactPlaceholders.whatsappLabel}</span>
                </a>
              ) : (
                <Button
                  type="button"
                  disabled
                  size="lg"
                  className="h-11 w-full justify-between rounded-lg px-4 text-sm font-medium"
                  aria-label="WhatsApp enquiry placeholder — store number pending"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="size-4" aria-hidden="true" />
                    <span>{STORE_INFO.contactPlaceholders.whatsappLabel}</span>
                  </span>
                  <span className="text-xs font-normal opacity-80">
                    Number Pending
                  </span>
                </Button>
              )}

              {phoneHref ? (
                <a
                  href={phoneHref}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-11 rounded-lg px-4 text-sm font-medium"
                  )}
                >
                  <Phone className="size-4" aria-hidden="true" />
                  <span>{STORE_INFO.contactPlaceholders.phoneLabel}</span>
                </a>
              ) : (
                <Button
                  type="button"
                  variant="outline"
                  disabled
                  size="lg"
                  className="h-11 w-full justify-between rounded-lg px-4 text-sm font-medium"
                  aria-label="Call Shop placeholder — store number pending"
                >
                  <span className="inline-flex items-center gap-2">
                    <Phone className="size-4" aria-hidden="true" />
                    <span>{STORE_INFO.contactPlaceholders.phoneLabel}</span>
                  </span>
                  <span className="text-xs font-normal text-muted-foreground">
                    Number Pending
                  </span>
                </Button>
              )}
            </div>

            <div className="flex items-start gap-2 pt-1 text-xs text-muted-foreground">
              <MapPin
                className="mt-0.5 size-3.5 shrink-0 text-foreground"
                aria-hidden="true"
              />
              <span>Visit us at {STORE_INFO.address}</span>
            </div>
          </div>
        </div>
      </div>

      <section
        aria-labelledby="specifications-heading"
        className="mt-14 border-t border-border pt-12"
      >
        <h2
          id="specifications-heading"
          className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
        >
          Specifications
        </h2>

        {product.specifications.length > 0 ? (
          <dl className="mt-6 grid grid-cols-1 divide-y divide-border overflow-hidden rounded-xl border border-border bg-background sm:grid-cols-2 sm:divide-y-0">
            {product.specifications.map((spec) => (
              <div
                key={spec.label}
                className="flex flex-col justify-between gap-1 border-border p-4 sm:border-b sm:odd:border-r"
              >
                <dt className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                  {spec.label}
                </dt>
                <dd className="text-sm font-medium text-foreground">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="mt-4 text-sm text-muted-foreground">
            Detailed specifications are available on enquiry at the store.
          </p>
        )}
      </section>

      {relatedProducts.length > 0 ? (
        <section
          aria-labelledby="related-products-heading"
          className="mt-16 border-t border-border pt-12"
        >
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                More from Catalogue
              </p>
              <h2
                id="related-products-heading"
                className="mt-2 text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
              >
                Related Products
              </h2>
            </div>
            <Link
              href={`/categories/${product.categorySlug}/`}
              className="text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground"
            >
              View {product.category}
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((related) => (
              <ProductCard key={related.id} product={related} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
