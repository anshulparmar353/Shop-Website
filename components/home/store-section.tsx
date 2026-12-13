import Link from "next/link";
import { MapPin, Store } from "lucide-react";
import { STORE_INFO } from "@/lib/constants/store";
import { Reveal } from "@/components/motion/reveal";

export function StoreSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-store-heading"
      className="border-b border-border bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <Reveal className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              About the Store
            </p>
            <h2
              id="about-store-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              {STORE_INFO.name}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
              {STORE_INFO.name} is a physical retail electronics and accessories
              store serving customers in and around Ashta. Browse our core
              categories — including speakers and audio equipment, helmets, and
              accessories for bikes, cars, and tractors — and reach out to the
              store directly to confirm product availability.
            </p>
            <div className="mt-6">
              <Link
                href="#contact"
                className="inline-flex items-center text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground"
              >
                Check product availability with the store
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="rounded-2xl border border-border bg-secondary/50 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg border border-border bg-background">
                  <Store
                    className="size-5 text-foreground"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                    Physical Storefront
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    {STORE_INFO.name}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-border pt-5">
                <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                  Address
                </p>
                <div className="mt-2 flex items-start gap-2.5 text-sm leading-relaxed text-foreground">
                  <MapPin
                    className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <address className="not-italic">{STORE_INFO.address}</address>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
