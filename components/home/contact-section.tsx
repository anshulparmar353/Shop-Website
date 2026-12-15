import { Button, buttonVariants } from "@/components/ui/button";
import {
  STORE_INFO,
  getPhoneHref,
  getWhatsAppHref,
} from "@/lib/constants/store";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import {
  AnimatedLocationIcon,
  AnimatedPhoneIcon,
  AnimatedWhatsAppIcon,
} from "@/components/icons/animated-icons";

export function ContactSection() {
  const whatsappHref = getWhatsAppHref(STORE_INFO.contact.whatsappNumber);
  const phoneHref = getPhoneHref(STORE_INFO.contact.phoneNumber);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-white/10 bg-black/55 py-14 text-white backdrop-blur-sm sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="rounded-2xl border border-white/14 bg-[#121216]/85 p-6 backdrop-blur-md sm:p-10 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#d6b08a] uppercase">
                Visit or Enquire
              </p>
              <h2
                id="contact-heading"
                className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl"
              >
                <SplitText text={`Contact ${STORE_INFO.name}`} trigger="inView" />
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                Need pricing, specifications, or availability for a specific
                product? Visit our shop in person or reach out directly via
                phone or WhatsApp.
              </p>

              <div className="mt-6 flex items-start gap-2.5 text-sm text-white/85">
                <AnimatedLocationIcon className="mt-0.5 size-4 shrink-0 text-[#d6b08a]" />
                <address className="not-italic">{STORE_INFO.address}</address>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <div className="rounded-xl border border-white/14 bg-black/45 p-4">
                {whatsappHref ? (
                  <div className="space-y-2.5">
                    <p className="text-[11px] font-semibold tracking-wider text-white/60 uppercase">
                      {STORE_INFO.contactPlaceholders.whatsappLabel}
                    </p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {STORE_INFO.contact.numbers.map((item, idx) => {
                        const href = getWhatsAppHref(item.whatsappNumber);
                        if (!href) return null;
                        return (
                          <a
                            key={item.id}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`WhatsApp ${item.name} at ${item.display}`}
                            className={cn(
                              buttonVariants({
                                variant: idx === 0 ? "default" : "outline",
                                size: "lg",
                              }),
                              idx === 0
                                ? "group/wa h-auto min-h-12 w-full justify-start gap-2.5 rounded-lg bg-white px-3.5 py-2.5 text-left text-[#171717] transition-transform duration-150 hover:bg-white/90 active:scale-[0.98]"
                                : "group/wa h-auto min-h-12 w-full justify-start gap-2.5 rounded-lg border-white/25 bg-transparent px-3.5 py-2.5 text-left text-white transition-transform duration-150 hover:border-white/50 hover:bg-white/10 hover:text-white active:scale-[0.98]"
                            )}
                          >
                            <AnimatedWhatsAppIcon className="size-4 shrink-0 transition-transform duration-150 group-hover/wa:scale-110" />
                            <span className="flex min-w-0 flex-col leading-tight">
                              <span
                                className={
                                  idx === 0
                                    ? "truncate text-[11px] font-medium text-[#171717]/75"
                                    : "truncate text-[11px] font-medium text-white/70"
                                }
                              >
                                {item.name}
                              </span>
                              <span className="mt-0.5 text-xs font-semibold tabular-nums sm:text-sm">
                                {item.display}
                              </span>
                            </span>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <>
                    <Button
                      type="button"
                      variant="outline"
                      disabled
                      size="lg"
                      className="h-11 w-full justify-between rounded-lg border-white/15 bg-white/[0.04] px-4 text-sm font-medium text-white"
                      aria-describedby="whatsapp-placeholder-note"
                    >
                      <span className="inline-flex items-center gap-2">
                        <AnimatedWhatsAppIcon disabled className="size-4" />
                        <span>
                          {STORE_INFO.contactPlaceholders.whatsappLabel}
                        </span>
                      </span>
                      <span className="text-xs font-normal text-white/55">
                        Number Pending
                      </span>
                    </Button>
                    <p
                      id="whatsapp-placeholder-note"
                      className="mt-2 text-xs text-white/60"
                    >
                      {STORE_INFO.contactPlaceholders.whatsappNote}
                    </p>
                  </>
                )}
              </div>

              <div className="rounded-xl border border-white/14 bg-black/45 p-4">
                {phoneHref ? (
                  <div className="space-y-2.5">
                    <p className="text-[11px] font-semibold tracking-wider text-white/60 uppercase">
                      {STORE_INFO.contactPlaceholders.phoneLabel}
                    </p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {STORE_INFO.contact.numbers.map((item) => {
                        const href = getPhoneHref(item.phoneNumber);
                        if (!href) return null;
                        return (
                          <a
                            key={item.id}
                            href={href}
                            aria-label={`Call ${item.name} at ${item.display}`}
                            className={cn(
                              buttonVariants({ variant: "outline", size: "lg" }),
                              "group/ph h-auto min-h-12 w-full justify-start gap-2.5 rounded-lg border-white/25 bg-transparent px-3.5 py-2.5 text-left text-white transition-transform duration-150 hover:border-white/50 hover:bg-white/10 hover:text-white active:scale-[0.98]"
                            )}
                          >
                            <AnimatedPhoneIcon className="size-4 shrink-0 transition-transform duration-150 group-hover/ph:-rotate-12" />
                            <span className="flex min-w-0 flex-col leading-tight">
                              <span className="truncate text-[11px] font-medium text-white/70">
                                {item.name}
                              </span>
                              <span className="mt-0.5 text-xs font-semibold tabular-nums sm:text-sm">
                                {item.display}
                              </span>
                            </span>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <>
                    <Button
                      type="button"
                      variant="outline"
                      disabled
                      size="lg"
                      className="h-11 w-full justify-between rounded-lg border-white/15 bg-white/[0.04] px-4 text-sm font-medium text-white"
                      aria-describedby="phone-placeholder-note"
                    >
                      <span className="inline-flex items-center gap-2">
                        <AnimatedPhoneIcon disabled className="size-4" />
                        <span>{STORE_INFO.contactPlaceholders.phoneLabel}</span>
                      </span>
                      <span className="text-xs font-normal text-white/55">
                        Number Pending
                      </span>
                    </Button>
                    <p
                      id="phone-placeholder-note"
                      className="mt-2 text-xs text-white/60"
                    >
                      {STORE_INFO.contactPlaceholders.phoneNote}
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
