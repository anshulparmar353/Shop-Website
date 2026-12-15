"use client";

import Image from "next/image";

interface Hero3DFallbackProps {
  /**
   * Shown behind transparent R3F fade or permanently when WebGL is disabled /
   * reduced-motion prefers a clean static showcase.
   */
  isOverlay?: boolean;
  readyToHide?: boolean;
}

/**
 * Full-bleed charcoal studio fallback rendered before WebGL initialization
 * and gracefully when WebGL is unavailable or context is lost.
 */
export function Hero3DFallback({
  isOverlay = false,
  readyToHide = false,
}: Hero3DFallbackProps) {
  return (
    <div
      aria-hidden={isOverlay || undefined}
      className={`pointer-events-none relative flex h-full w-full items-center justify-center bg-[#08080a] transition-opacity duration-500 ${
        isOverlay
          ? `absolute inset-0 z-20 ${readyToHide ? "opacity-0" : "opacity-100"}`
          : "opacity-100"
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <div className="h-72 w-72 rounded-full bg-[#c99b70]/12 blur-3xl sm:h-[28rem] sm:w-[28rem]" />
      </div>

      <div className="relative flex w-full max-w-[18rem] items-center justify-center sm:max-w-[26rem] lg:max-w-[30rem]">
        <div className="relative aspect-square w-full overflow-hidden rounded-full [mask-image:radial-gradient(closest-side,black_70%,transparent_100%)]">
          <Image
            src="/images/products/turbo-hero-stage.jpg"
            alt="Matte-black dual-woofer Turbo floorstanding and party speakers on a charcoal studio stage"
            fill
            preload
            sizes="(max-width: 640px) 84vw, 480px"
            className="object-cover object-center opacity-90"
          />
        </div>
      </div>
    </div>
  );
}
