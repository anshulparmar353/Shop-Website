import { MapPin, MessageCircle, Phone } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  STORE_INFO,
  getPhoneHref,
  getWhatsAppHref,
} from "@/lib/constants/store";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";

export function ContactSection() {
  const whatsappHref = getWhatsAppHref(STORE_INFO.contact.whatsappNumber);
  const phoneHref = getPhoneHref(STORE_INFO.contact.phoneNumber);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="rounded-2xl border border-border bg-secondary/45 p-6 sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                Visit or Enquire
              </p>
              <h2
                id="contact-heading"
                className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
              >
                Contact {STORE_INFO.name}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Need pricing, specifications, or availability for a specific
                product? Visit our shop in person or reach out once direct
                contact channels are published.
              </p>

              <div className="mt-6 flex items-start gap-2.5 text-sm text-foreground">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
                <address className="not-italic">{STORE_INFO.address}</address>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <div className="rounded-xl border border-border bg-background p-4">
                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "h-11 w-full justify-center rounded-lg px-4 text-sm font-medium"
                    )}
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    <span>{STORE_INFO.contactPlaceholders.whatsappLabel}</span>
                  </a>
                ) : (
                  <>
                    <Button
                      type="button"
                      disabled
                      size="lg"
                      className="h-11 w-full justify-between rounded-lg px-4 text-sm font-medium"
                      aria-describedby="whatsapp-placeholder-note"
                    >
                      <span className="inline-flex items-center gap-2">
                        <MessageCircle className="size-4" aria-hidden="true" />
                        <span>
                          {STORE_INFO.contactPlaceholders.whatsappLabel}
                        </span>
                      </span>
                      <span className="text-xs font-normal opacity-80">
                        Number Pending
                      </span>
                    </Button>
                    <p
                      id="whatsapp-placeholder-note"
                      className="mt-2 text-xs text-muted-foreground"
                    >
                      {STORE_INFO.contactPlaceholders.whatsappNote}
                    </p>
                  </>
                )}
              </div>

              <div className="rounded-xl border border-border bg-background p-4">
                {phoneHref ? (
                  <a
                    href={phoneHref}
                    className={cn(
                      buttonVariants({ variant: "outline", size: "lg" }),
                      "h-11 w-full justify-center rounded-lg px-4 text-sm font-medium"
                    )}
                  >
                    <Phone className="size-4" aria-hidden="true" />
                    <span>{STORE_INFO.contactPlaceholders.phoneLabel}</span>
                  </a>
                ) : (
                  <>
                    <Button
                      type="button"
                      variant="outline"
                      disabled
                      size="lg"
                      className="h-11 w-full justify-between rounded-lg px-4 text-sm font-medium"
                      aria-describedby="phone-placeholder-note"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Phone className="size-4" aria-hidden="true" />
                        <span>{STORE_INFO.contactPlaceholders.phoneLabel}</span>
                      </span>
                      <span className="text-xs font-normal text-muted-foreground">
                        Number Pending
                      </span>
                    </Button>
                    <p
                      id="phone-placeholder-note"
                      className="mt-2 text-xs text-muted-foreground"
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
