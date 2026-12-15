import Link from "next/link";
import { Store } from "lucide-react";
import { STORE_INFO } from "@/lib/constants/store";
import { MediaReveal, Reveal } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import { AnimatedLocationIcon } from "@/components/icons/animated-icons";

export function StoreSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-store-heading"
      className="border-t border-white/10 bg-black/45 py-14 text-white backdrop-blur-sm sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
          <Reveal className="lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#d6b08a] uppercase">
              About the Store
            </p>
            <h2
              id="about-store-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl"
            >
              <SplitText text={STORE_INFO.name} trigger="inView" />
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75">
              {STORE_INFO.name} is a physical retail electronics and accessories
              store serving customers in and around Ashta. Browse our core
              categories — including speakers and audio equipment, helmets, and
              accessories for bikes, cars, and tractors — and reach out to the
              store directly to confirm product availability.
            </p>
            <div className="mt-6">
              <Link
                href="#contact"
                className="inline-flex items-center text-sm font-medium text-white underline underline-offset-4 transition-colors hover:text-[#d6b08a]"
              >
                Check product availability with the store
              </Link>
            </div>
          </Reveal>

          <MediaReveal delay={0.06} className="lg:col-span-5">
            <div className="rounded-2xl border border-white/14 bg-[#121216]/85 p-6 backdrop-blur-md transition-colors duration-200 hover:border-white/30 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06]">
                  <Store className="size-5 text-white" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium tracking-wider text-[#d6b08a] uppercase">
                    Physical Storefront
                  </p>
                  <p className="text-sm font-semibold text-white">
                    {STORE_INFO.name}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-white/12 pt-5">
                <p className="text-xs font-medium tracking-wider text-white/55 uppercase">
                  Address
                </p>
                <div className="mt-2 flex items-start gap-2.5 text-sm leading-relaxed text-white/85">
                  <AnimatedLocationIcon className="mt-0.5 size-4 shrink-0 text-[#d6b08a]" />
                  <address className="not-italic">{STORE_INFO.address}</address>
                </div>
              </div>
            </div>
          </MediaReveal>
        </div>
      </div>
    </section>
  );
}
