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

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (images.length <= 1) return;

    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % images.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + images.length) % images.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = images.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveIndex(nextIndex);
      const tablist = event.currentTarget.parentElement;
      const tabs = tablist?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
      tabs?.[nextIndex]?.focus();
    }
  };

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
              preload={activeIndex === 0}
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
                aria-label={`View ${image.label} (${index + 1} of ${images.length})`}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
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
