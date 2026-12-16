"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, LayoutGroup, motion, type PanInfo } from "motion/react";
import { Maximize2, X } from "lucide-react";
import type { ProductImage, ProductVideo } from "@/types/catalogue";
import { ProductVisual } from "@/components/catalogue/product-visual";
import {
  buildProductGalleryMedia,
  ProductVideoPlayer,
  ProductVideoThumbnail,
  type GalleryMediaItem,
} from "@/components/catalogue/product-media";
import { AnimatedGalleryArrowIcon } from "@/components/icons/animated-icons";
import {
  MOTION_DURATION,
  MOTION_EASE,
  SPRING_SNAPPY,
  SPRING_TACTILE,
  useInteractiveMotion,
} from "@/lib/motion";
import { useModalDrawer } from "@/lib/use-drawer";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  images: readonly ProductImage[];
  video?: ProductVideo;
  productName: string;
}

const SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 22 : direction < 0 ? -22 : 0,
    scale: 0.985,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -22 : direction < 0 ? 22 : 0,
    scale: 0.985,
  }),
};

const SWIPE_OFFSET_THRESHOLD = 45;
const SWIPE_VELOCITY_THRESHOLD = 320;

function isVideoKeyboardEvent(eventTarget: EventTarget | null): boolean {
  const element = eventTarget as HTMLElement | null;
  return Boolean(element?.tagName === "VIDEO" || element?.closest("video"));
}

export function ProductGallery({
  images,
  video,
  productName,
}: ProductGalleryProps) {
  const layoutId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const { mounted, prefersReducedMotion } = useInteractiveMotion();

  const mediaItems = buildProductGalleryMedia(images, video);
  const activeMedia = mediaItems[activeIndex] ?? mediaItems[0];

  if (!activeMedia) return null;

  const isVideoActive = activeMedia.kind === "video";
  const hasMultipleMedia = mediaItems.length > 1;
  const fallbackPoster = images[0]?.src;

  const selectIndex = (nextIndex: number) => {
    if (nextIndex === activeIndex) return;
    setDirection(nextIndex > activeIndex ? 1 : -1);
    setActiveIndex(nextIndex);
  };

  const stepMedia = (delta: number) => {
    if (!hasMultipleMedia) return;
    setDirection(delta);
    setActiveIndex(
      (prev) => (prev + delta + mediaItems.length) % mediaItems.length
    );
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (!hasMultipleMedia || isVideoActive) return;
    if (
      info.offset.x < -SWIPE_OFFSET_THRESHOLD ||
      info.velocity.x < -SWIPE_VELOCITY_THRESHOLD
    ) {
      stepMedia(1);
    } else if (
      info.offset.x > SWIPE_OFFSET_THRESHOLD ||
      info.velocity.x > SWIPE_VELOCITY_THRESHOLD
    ) {
      stepMedia(-1);
    }
  };

  const handleStageKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!hasMultipleMedia || isVideoKeyboardEvent(event.target)) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      stepMedia(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepMedia(-1);
    }
  };

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (!hasMultipleMedia) return;

    let nextIndex: number | null = null;
    let moveDir = 0;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % mediaItems.length;
      moveDir = 1;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + mediaItems.length) % mediaItems.length;
      moveDir = -1;
    } else if (event.key === "Home") {
      nextIndex = 0;
      moveDir = -1;
    } else if (event.key === "End") {
      nextIndex = mediaItems.length - 1;
      moveDir = 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setDirection(moveDir);
      setActiveIndex(nextIndex);
      const tablist = event.currentTarget.parentElement;
      const tabs = tablist?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
      tabs?.[nextIndex]?.focus();
    }
  };

  return (
    <LayoutGroup id={layoutId}>
      <div className="space-y-3 sm:space-y-4">
        <div
          tabIndex={0}
          onKeyDown={handleStageKeyDown}
          aria-label={`${productName} media gallery — use left and right arrows to change views`}
          className="relative touch-pan-y overflow-hidden rounded-lg border border-border bg-secondary focus-visible:outline-2 focus-visible:outline-ring"
        >
          <AnimatePresence initial={false} mode="wait" custom={direction}>
            <motion.div
              key={activeMedia.id}
              custom={direction}
              variants={prefersReducedMotion ? undefined : SLIDE_VARIANTS}
              initial={prefersReducedMotion ? false : "enter"}
              animate="center"
              exit={prefersReducedMotion ? undefined : "exit"}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: MOTION_DURATION.fast, ease: MOTION_EASE }
              }
              drag={
                hasMultipleMedia && !isVideoActive && !prefersReducedMotion
                  ? "x"
                  : false
              }
              dragDirectionLock
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.16}
              onDragEnd={handleDragEnd}
              className={cn(
                "touch-pan-y",
                hasMultipleMedia && !isVideoActive && !prefersReducedMotion
                  ? "cursor-grab active:cursor-grabbing"
                  : undefined
              )}
            >
              {activeMedia.kind === "video" ? (
                <ProductVideoPlayer
                  video={activeMedia.video}
                  fallbackPoster={fallbackPoster}
                  productName={productName}
                  className="aspect-square w-full"
                />
              ) : (
                <ProductVisual
                  kind={activeMedia.image.visualKind}
                  src={activeMedia.image.src}
                  alt={activeMedia.image.alt || productName}
                  preload={activeIndex === 0}
                  badge={activeMedia.image.label}
                  className="aspect-square w-full"
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Top-right Full view action (plus counter pill when video active so bottom player controls stay clear) */}
          <div className="absolute top-2.5 right-2.5 z-20 flex items-center gap-1.5">
            {hasMultipleMedia && isVideoActive ? (
              <span
                aria-live="polite"
                className="rounded-full border border-white/20 bg-black/75 px-2.5 py-1 text-[11px] font-medium text-white tabular-nums backdrop-blur-xs"
              >
                {activeIndex + 1} / {mediaItems.length}
              </span>
            ) : null}

            <motion.button
              type="button"
              onClick={() => setLightboxOpen(true)}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              transition={SPRING_TACTILE}
              aria-label={`Open full-screen viewer for ${activeMedia.label}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/95 px-2.5 py-1 text-[11px] font-medium text-foreground shadow-2xs backdrop-blur-xs transition-colors hover:border-foreground/40 hover:bg-background focus-visible:outline-2 focus-visible:outline-ring"
            >
              <Maximize2 className="size-3" aria-hidden="true" />
              <span>Full view</span>
            </motion.button>
          </div>

          {hasMultipleMedia ? (
            <>
              <div className="pointer-events-none absolute inset-x-3 top-1/2 z-20 flex -translate-y-1/2 items-center justify-between">
                <motion.button
                  type="button"
                  onClick={() => stepMedia(-1)}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                  transition={SPRING_TACTILE}
                  aria-label="Previous gallery item"
                  className="pointer-events-auto group/gal inline-flex size-9 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-2xs backdrop-blur-xs transition-colors hover:border-foreground/40 hover:bg-background focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <AnimatedGalleryArrowIcon direction="prev" />
                </motion.button>
                <motion.button
                  type="button"
                  onClick={() => stepMedia(1)}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                  transition={SPRING_TACTILE}
                  aria-label="Next gallery item"
                  className="pointer-events-auto group/gal inline-flex size-9 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-2xs backdrop-blur-xs transition-colors hover:border-foreground/40 hover:bg-background focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <AnimatedGalleryArrowIcon direction="next" />
                </motion.button>
              </div>

              {!isVideoActive ? (
                <span
                  aria-live="polite"
                  className="absolute right-2.5 bottom-2.5 z-20 rounded-full border border-border bg-background/90 px-2.5 py-0.5 text-[11px] font-medium text-foreground tabular-nums shadow-2xs backdrop-blur-xs"
                >
                  {activeIndex + 1} / {mediaItems.length}
                </span>
              ) : null}
            </>
          ) : null}
        </div>

        {hasMultipleMedia ? (
          <div
            className="grid grid-cols-4 gap-2.5 sm:grid-cols-5 sm:gap-3"
            role="tablist"
            aria-label="Product media thumbnails"
          >
            {mediaItems.map((item, index) => {
              const isActive = index === activeIndex;
              const isVideoTab = item.kind === "video";
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View ${item.label} (${index + 1} of ${mediaItems.length})`}
                  onClick={() => selectIndex(index)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  transition={SPRING_TACTILE}
                  className={cn(
                    "group relative overflow-hidden rounded-lg border bg-background transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-ring",
                    isActive
                      ? "border-transparent opacity-100"
                      : "border-border opacity-75 hover:border-foreground/40 hover:opacity-100"
                  )}
                >
                  {isVideoTab ? (
                    <ProductVideoThumbnail
                      posterSrc={item.posterSrc}
                      posterKind={item.posterKind}
                      productName={productName}
                    />
                  ) : (
                    <ProductVisual
                      kind={item.image.visualKind}
                      src={item.image.src}
                      alt={item.image.alt}
                      className="aspect-square w-full"
                    />
                  )}
                  {isActive ? (
                    <motion.span
                      layoutId="active-gallery-thumb"
                      aria-hidden="true"
                      transition={
                        prefersReducedMotion ? { duration: 0 } : SPRING_SNAPPY
                      }
                      className="pointer-events-none absolute inset-0 z-20 rounded-lg border-2 border-foreground"
                    />
                  ) : null}
                </motion.button>
              );
            })}
          </div>
        ) : null}
      </div>

      {/* Full-Screen Product Media Viewer Lightbox rendered in root body portal above sticky headers */}
      {mounted
        ? createPortal(
            <AnimatePresence>
              {lightboxOpen ? (
                <ProductLightboxModal
                  mediaItems={mediaItems}
                  fallbackPoster={fallbackPoster}
                  activeIndex={activeIndex}
                  direction={direction}
                  productName={productName}
                  onStep={stepMedia}
                  onSelect={selectIndex}
                  onClose={() => setLightboxOpen(false)}
                />
              ) : null}
            </AnimatePresence>,
            document.body
          )
        : null}
    </LayoutGroup>
  );
}

interface ProductLightboxModalProps {
  mediaItems: readonly GalleryMediaItem[];
  fallbackPoster?: string;
  activeIndex: number;
  direction: number;
  productName: string;
  onStep: (delta: number) => void;
  onSelect: (index: number) => void;
  onClose: () => void;
}

function ProductLightboxModal({
  mediaItems,
  fallbackPoster,
  activeIndex,
  direction,
  productName,
  onStep,
  onSelect,
  onClose,
}: ProductLightboxModalProps) {
  const { prefersReducedMotion } = useInteractiveMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const activeMedia = mediaItems[activeIndex] ?? mediaItems[0];
  const hasMultipleMedia = mediaItems.length > 1;
  const isVideoActive = activeMedia?.kind === "video";

  useModalDrawer({
    open: true,
    onClose,
    containerRef,
    initialFocusRef: closeButtonRef,
  });

  useEffect(() => {
    if (!hasMultipleMedia) return;
    const handleArrows = (event: KeyboardEvent) => {
      if (isVideoKeyboardEvent(event.target)) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onStep(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        onStep(-1);
      }
    };
    window.addEventListener("keydown", handleArrows);
    return () => window.removeEventListener("keydown", handleArrows);
  }, [hasMultipleMedia, onStep]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (!hasMultipleMedia || isVideoActive) return;
    if (
      info.offset.x < -SWIPE_OFFSET_THRESHOLD ||
      info.velocity.x < -SWIPE_VELOCITY_THRESHOLD
    ) {
      onStep(1);
    } else if (
      info.offset.x > SWIPE_OFFSET_THRESHOLD ||
      info.velocity.x > SWIPE_VELOCITY_THRESHOLD
    ) {
      onStep(-1);
    }
  };

  if (!activeMedia) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${productName} full-screen media viewer`}
      className="fixed inset-0 z-50 flex flex-col justify-between p-4 sm:p-6"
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
        className="fixed inset-0 bg-[#0d0d10]/90 backdrop-blur-md"
      />

      <div
        ref={containerRef}
        className="relative z-10 mx-auto flex h-full w-full max-w-4xl flex-col justify-between gap-4"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 text-white">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{productName}</p>
            <p className="truncate text-xs text-white/70">
              {activeMedia.label} ({activeIndex + 1} of {mediaItems.length})
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close full-screen viewer"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        {/* Center main media */}
        <div className="relative flex min-h-0 flex-1 items-center justify-center">
          <div className="relative aspect-square w-full max-h-[68vh] max-w-[68vh] overflow-hidden rounded-2xl border border-white/15 bg-secondary">
            <AnimatePresence initial={false} mode="wait" custom={direction}>
              <motion.div
                key={`lb-${activeMedia.id}`}
                custom={direction}
                variants={prefersReducedMotion ? undefined : SLIDE_VARIANTS}
                initial={prefersReducedMotion ? false : "enter"}
                animate="center"
                exit={prefersReducedMotion ? undefined : "exit"}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: MOTION_DURATION.fast, ease: MOTION_EASE }
                }
                drag={
                  hasMultipleMedia && !isVideoActive && !prefersReducedMotion
                    ? "x"
                    : false
                }
                dragDirectionLock
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.16}
                onDragEnd={handleDragEnd}
                className="h-full w-full touch-pan-y"
              >
                {activeMedia.kind === "video" ? (
                  <ProductVideoPlayer
                    video={activeMedia.video}
                    fallbackPoster={fallbackPoster}
                    productName={productName}
                    className="h-full w-full"
                  />
                ) : (
                  <ProductVisual
                    kind={activeMedia.image.visualKind}
                    src={activeMedia.image.src}
                    alt={activeMedia.image.alt || productName}
                    preload
                    className="h-full w-full"
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {hasMultipleMedia ? (
            <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-between sm:inset-x-2">
              <button
                type="button"
                onClick={() => onStep(-1)}
                aria-label="Previous full-screen gallery item"
                className="pointer-events-auto inline-flex size-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-white"
              >
                <AnimatedGalleryArrowIcon direction="prev" />
              </button>
              <button
                type="button"
                onClick={() => onStep(1)}
                aria-label="Next full-screen gallery item"
                className="pointer-events-auto inline-flex size-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-white"
              >
                <AnimatedGalleryArrowIcon direction="next" />
              </button>
            </div>
          ) : null}
        </div>

        {/* Bottom caption & thumbnails */}
        <div className="flex flex-col items-center gap-3">
          {hasMultipleMedia ? (
            <div className="flex items-center gap-2">
              {mediaItems.map((item, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={`lb-thumb-${item.id}`}
                    type="button"
                    onClick={() => onSelect(index)}
                    aria-label={`View ${item.label} in full screen`}
                    className={cn(
                      "size-12 overflow-hidden rounded-lg border bg-background transition-all focus-visible:outline-2 focus-visible:outline-white sm:size-14",
                      isActive
                        ? "border-white ring-2 ring-white"
                        : "border-white/25 opacity-60 hover:opacity-100"
                    )}
                  >
                    {item.kind === "video" ? (
                      <ProductVideoThumbnail
                        posterSrc={item.posterSrc}
                        posterKind={item.posterKind}
                        productName={productName}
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
                  </button>
                );
              })}
            </div>
          ) : null}
          <p className="max-w-xl text-center text-xs text-white/70">
            {activeMedia.kind === "video"
              ? `${productName} — ${activeMedia.label}`
              : activeMedia.image.alt || productName}
          </p>
        </div>
      </div>
    </div>
  );
}
