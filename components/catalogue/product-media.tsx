"use client";

import { Play } from "lucide-react";
import type {
  ProductImage,
  ProductVideo,
  VisualKind,
} from "@/types/catalogue";
import { ProductVisual } from "@/components/catalogue/product-visual";
import { cn } from "@/lib/utils";

export type GalleryMediaItem =
  | {
      kind: "image";
      id: string;
      label: string;
      image: ProductImage;
    }
  | {
      kind: "video";
      id: string;
      label: string;
      video: ProductVideo;
      posterSrc?: string;
      posterKind: VisualKind;
    };

export function getVideoMimeType(src: string, explicitType?: string): string {
  if (explicitType) return explicitType;
  const cleanSrc = src.split("?")[0]?.toLowerCase() ?? "";
  if (cleanSrc.endsWith(".webm")) return "video/webm";
  if (cleanSrc.endsWith(".ogg") || cleanSrc.endsWith(".ogv")) {
    return "video/ogg";
  }
  return "video/mp4";
}

export function buildProductGalleryMedia(
  images: readonly ProductImage[],
  video?: ProductVideo
): GalleryMediaItem[] {
  const items: GalleryMediaItem[] = images.map((image) => ({
    kind: "image",
    id: image.id,
    label: image.label,
    image,
  }));

  if (video) {
    items.push({
      kind: "video",
      id: `video-${video.src}`,
      label: video.label ?? "Product Video",
      video,
      posterSrc: video.poster ?? images[0]?.src,
      posterKind: images[0]?.visualKind ?? "speakers",
    });
  }

  return items;
}

interface ProductVideoPlayerProps {
  video: ProductVideo;
  fallbackPoster?: string;
  productName: string;
  className?: string;
}

export function ProductVideoPlayer({
  video,
  fallbackPoster,
  productName,
  className,
}: ProductVideoPlayerProps) {
  const poster = video.poster ?? fallbackPoster;
  const mimeType = getVideoMimeType(video.src, video.type);

  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0d0d10]",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/75 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-white uppercase backdrop-blur-xs"
      >
        <Play className="size-2.5 fill-current" aria-hidden="true" />
        <span>VIDEO</span>
      </span>

      <video
        key={video.src}
        controls
        playsInline
        preload="metadata"
        poster={poster}
        aria-label={`${productName} product video`}
        onClick={(event) => event.stopPropagation()}
        onPointerDown={(event) => event.stopPropagation()}
        className="h-full w-full bg-[#0d0d10] object-contain focus-visible:outline-2 focus-visible:outline-white"
      >
        <source src={video.src} type={mimeType} />
        Your browser does not support embedded MP4 or WebM video playback.
      </video>
    </div>
  );
}

interface ProductVideoThumbnailProps {
  posterSrc?: string;
  posterKind: VisualKind;
  productName: string;
  className?: string;
  compact?: boolean;
}

export function ProductVideoThumbnail({
  posterSrc,
  posterKind,
  productName,
  className,
  compact = false,
}: ProductVideoThumbnailProps) {
  return (
    <div
      className={cn(
        "relative aspect-square w-full overflow-hidden bg-neutral-900",
        className
      )}
    >
      {posterSrc ? (
        <ProductVisual
          kind={posterKind}
          src={posterSrc}
          alt={`${productName} video thumbnail`}
          className="h-full w-full opacity-80 brightness-75"
        />
      ) : null}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-1 bg-black/30 p-1">
        <span
          className={cn(
            "inline-flex items-center justify-center rounded-full border border-white/45 bg-black/75 text-white shadow-2xs transition-transform duration-150 group-hover:scale-105",
            compact ? "size-6" : "size-7 sm:size-8"
          )}
        >
          <Play
            className={cn("ml-0.5 fill-current", compact ? "size-3" : "size-3.5")}
            aria-hidden="true"
          />
        </span>
        <span
          className={cn(
            "rounded bg-black/80 px-1.5 py-0.5 font-semibold tracking-wider text-white uppercase",
            compact ? "text-[8px]" : "text-[9px]"
          )}
        >
          VIDEO
        </span>
      </div>
    </div>
  );
}
