"use client";

import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Check, X } from "lucide-react";
import type { Product } from "@/types/catalogue";
import {
  formatPriceINR,
  getAvailabilityLabel,
  getDisplayPriceLabel,
  hasDiscountedPrice,
} from "@/lib/catalogue/filters";
import { STORE_INFO, getPhoneHref, getWhatsAppHref } from "@/lib/constants/store";
import {
  MOTION_DURATION,
  MOTION_EASE,
  SPRING_TACTILE,
  useInteractiveMotion,
} from "@/lib/motion";
import { useModalDrawer } from "@/lib/use-drawer";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { ProductVisual } from "@/components/catalogue/product-visual";
import {
  buildProductGalleryMedia,
  ProductVideoPlayer,
  ProductVideoThumbnail,
} from "@/components/catalogue/product-media";
import {
  AnimatedArrowIcon,
  AnimatedPhoneIcon,
  AnimatedWhatsAppIcon,
} from "@/components/icons/animated-icons";

interface ProductQuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductQuickViewModal({
  product,
  onClose,
}: ProductQuickViewModalProps) {
  const { mounted } = useInteractiveMotion();
  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {product ? (
        <QuickViewDialog key={product.id} product={product} onClose={onClose} />
      ) : null}
    </AnimatePresence>,
    document.body
  );
}

function QuickViewDialog({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const { prefersReducedMotion } = useInteractiveMotion();
  const [imageIndex, setImageIndex] = useState(0);
  const dialogPanelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useModalDrawer({
    open: true,
    onClose,
    containerRef: dialogPanelRef,
    initialFocusRef: closeButtonRef,
  });

  const mediaItems = buildProductGalleryMedia(product.images, product.video);
  const activeMedia = mediaItems[imageIndex] ?? mediaItems[0];
  const fallbackPoster = product.images[0]?.src;
  const priceLabel = getDisplayPriceLabel(product);
  const showDiscount = hasDiscountedPrice(product);
  const whatsappHref = getWhatsAppHref(
    STORE_INFO.contact.whatsappNumber,
    product.name
  );
  const phoneHref = getPhoneHref(STORE_INFO.contact.phoneNumber);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={prefersReducedMotion ? undefined : { opacity: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0 : MOTION_DURATION.fast,
          ease: MOTION_EASE,
        }}
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-foreground/30 backdrop-blur-[3px]"
      />

      <motion.div
        ref={dialogPanelRef}
        initial={
          prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 10 }
        }
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={
          prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 10 }
        }
        transition={{
          duration: prefersReducedMotion ? 0 : 0.24,
          ease: MOTION_EASE,
        }}
        className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-border bg-background shadow-2xl"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close product quick view"
          className="absolute top-3.5 right-3.5 z-20 inline-flex size-9 items-center justify-center rounded-full border border-border bg-background/95 text-foreground shadow-2xs transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring"
        >
          <X className="size-4" aria-hidden="true" />
        </button>

        <div className="grid gap-6 p-5 sm:grid-cols-12 sm:gap-8 sm:p-7">
          {/* Product imagery, video & thumbnails */}
          <div className="space-y-3 sm:col-span-6">
            <div className="overflow-hidden rounded-xl border border-border bg-secondary">
              {activeMedia?.kind === "video" ? (
                <ProductVideoPlayer
                  video={activeMedia.video}
                  fallbackPoster={fallbackPoster}
                  productName={product.name}
                  className="aspect-square w-full"
                />
              ) : (
                <ProductVisual
                  kind={activeMedia?.image.visualKind ?? "speakers"}
                  src={activeMedia?.image.src}
                  alt={activeMedia?.image.alt ?? product.name}
                  badge={product.isDemo ? "Demo" : activeMedia?.label}
                  preload
                  className="aspect-square w-full"
                />
              )}
            </div>

            {mediaItems.length > 1 ? (
              <div
                role="tablist"
                aria-label="Quick view product media"
                className="grid grid-cols-4 gap-2"
              >
                {mediaItems.map((item, idx) => {
                  const selected = idx === imageIndex;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-label={`View ${item.label}`}
                      onClick={() => setImageIndex(idx)}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                      transition={SPRING_TACTILE}
                      className={cn(
                        "group overflow-hidden rounded-lg border bg-background transition-all focus-visible:outline-2 focus-visible:outline-ring",
                        selected
                          ? "border-foreground ring-1 ring-foreground"
                          : "border-border opacity-70 hover:opacity-100"
                      )}
                    >
                      {item.kind === "video" ? (
                        <ProductVideoThumbnail
                          posterSrc={item.posterSrc}
                          posterKind={item.posterKind}
                          productName={product.name}
                          compact
                        />
                      ) : (
                        <ProductVisual
                          kind={item.image.visualKind}
                          src={item.image.src}
                          alt={item.image.alt}
                          className="aspect-square w-full"
                        />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            ) : null}
          </div>

          {/* Existing catalogue summary details */}
          <div className="flex flex-col justify-between sm:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 pr-8">
                <span className="text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                  {product.brand ?? product.category}
                </span>
                <span aria-hidden="true" className="text-border">
                  /
                </span>
                <Link
                  href={`/categories/${product.categorySlug}/`}
                  onClick={onClose}
                  className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {product.category}
                </Link>
              </div>

              <h2
                id="quick-view-title"
                className="mt-2.5 text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
              >
                {product.name}
              </h2>

              <div className="mt-3.5 flex flex-wrap items-center gap-3 border-b border-border pb-3.5">
                <div className="flex items-baseline gap-2 tabular-nums">
                  <span className="text-xl font-semibold tracking-tight text-foreground">
                    {priceLabel}
                  </span>
                  {showDiscount && product.price !== null ? (
                    <span className="text-xs text-muted-foreground line-through">
                      {formatPriceINR(product.price)}
                    </span>
                  ) : null}
                </div>

                <span className="rounded-full border border-border bg-secondary/70 px-2.5 py-0.5 text-[11px] font-medium text-foreground">
                  {product.isDemo
                    ? "Demo Catalogue Entry"
                    : getAvailabilityLabel(product.availability)}
                </span>
              </div>

              {product.shortDescription ? (
                <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground">
                  {product.shortDescription}
                </p>
              ) : null}

              {product.features && product.features.length > 0 ? (
                <ul className="mt-4 space-y-1.5 border-t border-border pt-3.5">
                  {product.features.slice(0, 3).map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
                    >
                      <Check
                        className="mt-0.5 size-3.5 shrink-0 text-foreground"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            <div className="mt-6 space-y-2.5 border-t border-border pt-4">
              <Link
                href={`/products/${product.slug}/`}
                onClick={onClose}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "group h-11 w-full justify-center gap-2 rounded-lg text-sm font-medium"
                )}
              >
                <span>View Full Product Details</span>
                <AnimatedArrowIcon direction="right" className="size-4" />
              </Link>

              {whatsappHref || phoneHref ? (
                <div className="grid gap-2 sm:grid-cols-2">
                  {STORE_INFO.contact.numbers.map((item) => {
                    const itemTel = getPhoneHref(item.phoneNumber);
                    const itemWa = getWhatsAppHref(
                      item.whatsappNumber,
                      product.name
                    );
                    return (
                      <div
                        key={item.id}
                        className="flex flex-col gap-1.5 rounded-lg border border-border bg-secondary/35 p-2.5"
                      >
                        <p className="truncate text-xs font-semibold text-foreground">
                          {item.name}
                        </p>
                        {itemTel ? (
                          <a
                            href={itemTel}
                            aria-label={`Call ${item.name} at ${item.display}`}
                            className={cn(
                              buttonVariants({ variant: "outline", size: "sm" }),
                              "h-8 w-full justify-start gap-1.5 rounded-md bg-background px-2.5 text-xs tabular-nums"
                            )}
                          >
                            <AnimatedPhoneIcon className="size-3.5 shrink-0" />
                            <span>{item.display}</span>
                          </a>
                        ) : null}
                        {itemWa ? (
                          <a
                            href={itemWa}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`WhatsApp ${item.name} at ${item.display}`}
                            className={cn(
                              buttonVariants({ size: "sm" }),
                              "h-8 w-full justify-start gap-1.5 rounded-md border border-[#22C55E]/40 bg-[#15803D] px-2.5 text-xs text-white hover:bg-[#16A34A] hover:text-white tabular-nums"
                            )}
                          >
                            <AnimatedWhatsAppIcon className="size-3.5 shrink-0 text-white" />
                            <span>WhatsApp</span>
                          </a>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
