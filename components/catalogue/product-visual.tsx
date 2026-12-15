import Image from "next/image";
import type { VisualKind } from "@/types/catalogue";
import { cn } from "@/lib/utils";

interface ProductVisualProps {
  kind: VisualKind;
  alt: string;
  src?: string;
  secondarySrc?: string;
  secondaryAlt?: string;
  showSecondary?: boolean;
  badge?: string;
  preload?: boolean;
  className?: string;
}

function CategoryGlyph({ kind }: { kind: VisualKind }) {
  switch (kind) {
    case "speakers":
      return (
        <svg
          viewBox="0 0 240 240"
          fill="none"
          aria-hidden="true"
          className="h-3/4 w-3/4 text-foreground/85"
        >
          <rect
            x="56"
            y="26"
            width="128"
            height="188"
            rx="16"
            fill="#FFFFFF"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx="120"
            cy="72"
            r="20"
            fill="#F5F5F5"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="120" cy="72" r="6" fill="currentColor" />
          <circle
            cx="120"
            cy="148"
            r="40"
            fill="#F5F5F5"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx="120"
            cy="148"
            r="24"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <circle cx="120" cy="148" r="10" fill="currentColor" />
        </svg>
      );
    case "helmets":
      return (
        <svg
          viewBox="0 0 240 240"
          fill="none"
          aria-hidden="true"
          className="h-3/4 w-3/4 text-foreground/85"
        >
          <path
            d="M44 134C44 82 78 44 124 44C168 44 198 76 198 122C198 156 184 182 152 190H72C54 190 44 166 44 134Z"
            fill="#FFFFFF"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M112 92H189C194 102 196 113 196 126H118C106 126 100 118 100 108C100 98 105 92 112 92Z"
            fill="#EEEEEE"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx="94"
            cy="144"
            r="12"
            fill="#F5F5F5"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M134 156H172"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M134 168H166"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "bike":
      return (
        <svg
          viewBox="0 0 240 240"
          fill="none"
          aria-hidden="true"
          className="h-3/4 w-3/4 text-foreground/85"
        >
          <circle
            cx="68"
            cy="152"
            r="34"
            fill="#FFFFFF"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx="68"
            cy="152"
            r="14"
            fill="#F5F5F5"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <circle
            cx="172"
            cy="152"
            r="34"
            fill="#FFFFFF"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx="172"
            cy="152"
            r="14"
            fill="#F5F5F5"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="M68 152L104 94H144L172 152M104 94L124 152H68M144 94L154 74H170"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="168"
            cy="88"
            r="10"
            fill="#FFFFFF"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      );
    case "car-tractor":
      return (
        <svg
          viewBox="0 0 240 240"
          fill="none"
          aria-hidden="true"
          className="h-3/4 w-3/4 text-foreground/85"
        >
          <rect
            x="40"
            y="64"
            width="160"
            height="104"
            rx="16"
            fill="#FFFFFF"
            stroke="currentColor"
            strokeWidth="2"
          />
          <rect
            x="58"
            y="84"
            width="84"
            height="64"
            rx="8"
            fill="#F5F5F5"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="M72 128L92 108L108 122L126 102"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="170"
            cy="100"
            r="12"
            fill="#F5F5F5"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx="170"
            cy="134"
            r="12"
            fill="#F5F5F5"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M74 180H166"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

/**
 * Studio-style neutral product & category visual placeholder.
 * Designed to keep layouts clean until real product photography is uploaded.
 */
export function ProductVisual({
  kind,
  alt,
  src,
  secondarySrc,
  secondaryAlt,
  showSecondary = false,
  badge,
  preload,
  className,
}: ProductVisualProps) {
  return (
    <div
      role={src ? undefined : "img"}
      aria-label={src ? undefined : alt}
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-secondary",
        className
      )}
    >
      {src ? (
        <>
          <Image
            src={src}
            alt={alt}
            fill
            preload={preload}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain object-center transition-transform duration-300 ease-out group-hover:scale-[1.035]"
          />
          {secondarySrc ? (
            <Image
              src={secondarySrc}
              alt={secondaryAlt || alt}
              fill
              loading="lazy"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className={cn(
                "object-contain object-center transition-all duration-300 ease-out",
                showSecondary
                  ? "scale-[1.035] opacity-100"
                  : "pointer-events-none scale-100 opacity-0"
              )}
            />
          ) : null}
        </>
      ) : (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,#ffffff_0%,#f5f5f5_70%)] opacity-80"
          />
          <div className="relative z-10 flex h-full w-full items-center justify-center transition-transform duration-300 ease-out group-hover:scale-[1.035]">
            <CategoryGlyph kind={kind} />
          </div>
        </>
      )}
      {badge ? (
        <span className="absolute top-2.5 left-2.5 z-20 rounded-full border border-border bg-background/95 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-foreground uppercase shadow-2xs">
          {badge}
        </span>
      ) : null}
    </div>
  );
}
