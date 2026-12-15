import Link from "next/link";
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
import { ProductSpecifications } from "@/components/catalogue/product-specifications";
import {
  ProductInfoAccordions,
  RelatedProductsSection,
} from "@/components/catalogue/product-detail-sections";
import { Reveal } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import {
  AnimatedLocationIcon,
  AnimatedPhoneIcon,
  AnimatedWhatsAppIcon,
} from "@/components/icons/animated-icons";

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: readonly Product[];
}

const AVAILABILITY_STYLES: Record<AvailabilityStatus, string> = {
  in_stock: "border-border bg-secondary text-foreground",
  out_of_stock: "border-border bg-background text-muted-foreground",
  contact_for_availability: "border-border bg-secondary/70 text-foreground",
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
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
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
        <div className="mt-5 rounded-lg border border-border bg-secondary/45 px-4 py-3 text-xs text-muted-foreground sm:mt-6 sm:text-sm">
          <span className="font-semibold text-foreground">
            Demonstration Catalogue Listing:
          </span>{" "}
          Product names, sample brands, illustrative prices, and descriptions
          are temporary demo entries and do not represent verified shop stock.
        </div>
      ) : null}

      <div className="mt-6 grid gap-8 sm:mt-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <div className="lg:sticky lg:top-24">
            <ProductGallery
              images={product.images}
              productName={product.name}
            />
          </div>
        </div>

        <div className="flex flex-col lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                {product.brand ?? product.category}
              </span>
              <span className="text-border" aria-hidden="true">
                /
              </span>
              <Link
                href={`/categories/${product.categorySlug}/`}
                className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {product.category}
              </Link>
            </div>

            {!product.isDemo ? (
              <span
                className={cn(
                  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
                  AVAILABILITY_STYLES[product.availability]
                )}
              >
                {getAvailabilityLabel(product.availability)}
              </span>
            ) : null}
          </div>

          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            <SplitText text={product.name} trigger="mount" staggerDelay={0.035} />
          </h1>

          <div className="mt-5 border-b border-border pb-5">
            <div className="flex items-baseline gap-3 tabular-nums">
              <span className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {priceLabel}
              </span>
              {showDiscount && product.price !== null ? (
                <span className="text-base text-muted-foreground line-through">
                  {formatPriceINR(product.price)}
                </span>
              ) : null}
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">
              {product.isDemo
                ? "Illustrative demonstration pricing — confirm actual models and rates at the shop."
                : "Confirm current store pricing and stock availability with the shop."}
            </p>
          </div>

          <ProductInfoAccordions
            shortDescription={product.shortDescription}
            description={product.description}
            features={product.features}
            warranty={product.warranty}
            availability={product.availability}
            isDemo={Boolean(product.isDemo)}
          />

          <ProductVariantSelector
            variants={product.variants}
            pricingType={product.pricingType}
          />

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
                    "group/wa h-11 rounded-lg px-4 text-sm font-medium transition-transform duration-150 active:scale-[0.98]"
                  )}
                >
                  <AnimatedWhatsAppIcon className="size-4 transition-transform duration-150 group-hover/wa:scale-110" />
                  <span>{STORE_INFO.contactPlaceholders.whatsappLabel}</span>
                </a>
              ) : (
                <Button
                  type="button"
                  variant="outline"
                  disabled
                  size="lg"
                  className="h-11 w-full justify-between rounded-lg bg-secondary/35 px-4 text-sm font-medium"
                  aria-label="WhatsApp enquiry placeholder — store number pending"
                >
                  <span className="inline-flex items-center gap-2">
                    <AnimatedWhatsAppIcon disabled className="size-4" />
                    <span>{STORE_INFO.contactPlaceholders.whatsappLabel}</span>
                  </span>
                  <span className="text-xs font-normal text-muted-foreground">
                    Number Pending
                  </span>
                </Button>
              )}

              {phoneHref ? (
                <a
                  href={phoneHref}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "group/ph h-11 rounded-lg px-4 text-sm font-medium transition-transform duration-150 active:scale-[0.98]"
                  )}
                >
                  <AnimatedPhoneIcon className="size-4 transition-transform duration-150 group-hover/ph:-rotate-12" />
                  <span>{STORE_INFO.contactPlaceholders.phoneLabel}</span>
                </a>
              ) : (
                <Button
                  type="button"
                  variant="outline"
                  disabled
                  size="lg"
                  className="h-11 w-full justify-between rounded-lg bg-secondary/35 px-4 text-sm font-medium"
                  aria-label="Call Shop placeholder — store number pending"
                >
                  <span className="inline-flex items-center gap-2">
                    <AnimatedPhoneIcon disabled className="size-4" />
                    <span>{STORE_INFO.contactPlaceholders.phoneLabel}</span>
                  </span>
                  <span className="text-xs font-normal text-muted-foreground">
                    Number Pending
                  </span>
                </Button>
              )}
            </div>

            <div className="space-y-1.5 pt-1 text-xs text-muted-foreground">
              <div className="flex items-start gap-2">
                <AnimatedLocationIcon className="mt-0.5 size-3.5 shrink-0 text-foreground" />
                <span>Visit us at {STORE_INFO.address}</span>
              </div>
              {STORE_INFO.contact.numbers.length > 0 ? (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pl-5.5 tabular-nums">
                  <span>Call &amp; WhatsApp:</span>
                  {STORE_INFO.contact.numbers.map((item) => {
                    const itemTel = getPhoneHref(item.phoneNumber);
                    const itemWa = getWhatsAppHref(
                      item.whatsappNumber,
                      product.name
                    );
                    return (
                      <span
                        key={item.id}
                        className="inline-flex items-center gap-1.5"
                      >
                        <a
                          href={itemTel ?? "#"}
                          className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground"
                        >
                          {item.name} ({item.display})
                        </a>
                        {itemWa ? (
                          <a
                            href={itemWa}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`WhatsApp ${item.name} (${item.display}) about ${product.name}`}
                            className="text-[11px] text-muted-foreground underline underline-offset-2 transition-colors hover:text-foreground"
                          >
                            (WA)
                          </a>
                        ) : null}
                      </span>
                    );
                  })}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <Reveal>
        <ProductSpecifications
          specifications={product.specifications}
          isDemo={Boolean(product.isDemo)}
          warranty={product.warranty}
        />
      </Reveal>

      <RelatedProductsSection
        relatedProducts={relatedProducts}
        categoryName={product.category}
        categorySlug={product.categorySlug}
      />
    </div>
  );
}
