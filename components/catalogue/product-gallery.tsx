"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ProductImage } from "@/types/catalogue";
import { ProductVisual } from "@/components/catalogue/product-visual";
import { MOTION_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  images: readonly ProductImage[];
  productName: string;
  isDemo?: boolean;
}

export function ProductGallery({
  images,
  productName,
  isDemo,
}: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex] ?? images[0];

  if (!activeImage) return null;

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-border bg-secondary">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeImage.id}
            initial={{ opacity: 0.4 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.4 }}
            transition={{ duration: 0.2, ease: MOTION_EASE }}
          >
            <ProductVisual
              kind={activeImage.visualKind}
              src={activeImage.src}
              alt={activeImage.alt || productName}
              badge={
                isDemo ? `Demo · ${activeImage.label}` : activeImage.label
              }
              className="aspect-square w-full"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {images.length > 1 ? (
        <div
          className="grid grid-cols-4 gap-3 sm:grid-cols-5"
          role="tablist"
          aria-label="Product image angles"
        >
          {images.map((image, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={image.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View ${image.label}`}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "group overflow-hidden rounded-xl border bg-background transition-all focus-visible:outline-2 focus-visible:outline-ring",
                  isActive
                    ? "border-foreground ring-1 ring-foreground"
                    : "border-border opacity-75 hover:opacity-100"
                )}
              >
                <ProductVisual
                  kind={image.visualKind}
                  src={image.src}
                  alt={image.alt}
                  className="aspect-square w-full"
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
