import Link from "next/link";
import {
  NAV_LINKS,
  STORE_INFO,
  getPhoneHref,
  getWhatsAppHref,
} from "@/lib/constants/store";
import {
  AnimatedLocationIcon,
  AnimatedPhoneIcon,
  AnimatedWhatsAppIcon,
} from "@/components/icons/animated-icons";
import type { CategoryItem } from "@/types/catalogue";

export function SiteFooter({
  categories,
}: {
  categories: readonly CategoryItem[];
}) {
  const currentYear = new Date().getFullYear();
  const phoneHref = getPhoneHref(STORE_INFO.contact.phoneNumber);
  const whatsappHref = getWhatsAppHref(STORE_INFO.contact.whatsappNumber);

  return (
    <footer className="relative z-20 mt-auto border-t border-border bg-background text-foreground">
      <div className="bg-secondary/45">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-12 md:gap-8">
          <div className="col-span-2 md:col-span-4">
            <Link
              href="/"
              className="inline-block text-xs font-semibold tracking-[0.16em] text-foreground uppercase transition-opacity hover:opacity-75 sm:text-sm"
            >
              {STORE_INFO.wordmark}
            </Link>
            <p className="mt-3.5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {STORE_INFO.hero.subheading}
            </p>
            <p className="mt-3 text-xs text-muted-foreground">
              Static product showcase — confirm current stock and pricing at our
              store.
            </p>
          </div>

          <div className="col-span-1 md:col-span-2">
            <h2 className="text-[11px] font-semibold tracking-[0.14em] text-foreground uppercase">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 md:col-span-3">
            <h2 className="text-[11px] font-semibold tracking-[0.14em] text-foreground uppercase">
              Categories
            </h2>
            <ul className="mt-4 space-y-2.5">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link
                    href={category.href}
                    className="text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-3">
            <h2 className="text-[11px] font-semibold tracking-[0.14em] text-foreground uppercase">
              Store Location
            </h2>
            <div className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
              <AnimatedLocationIcon className="mt-0.5 size-4 shrink-0 text-foreground" />
              <address className="not-italic">{STORE_INFO.address}</address>
            </div>
            {phoneHref || whatsappHref ? (
              <div className="mt-3.5 grid gap-2.5 text-sm">
                {STORE_INFO.contact.numbers.map((item) => {
                  const itemTel = getPhoneHref(item.phoneNumber);
                  const itemWa = getWhatsAppHref(item.whatsappNumber);
                  return (
                    <div
                      key={item.id}
                      className="space-y-1.5 rounded-lg border border-border bg-secondary/40 p-3"
                    >
                      <p className="text-xs font-semibold text-foreground">
                        {item.name}
                      </p>
                      <div className="flex flex-col gap-1.5 tabular-nums">
                        {itemTel ? (
                          <a
                            href={itemTel}
                            aria-label={`Call ${item.name} at ${item.display}`}
                            className="inline-flex items-center gap-2 text-xs font-medium text-foreground transition-colors hover:text-muted-foreground"
                          >
                            <AnimatedPhoneIcon className="size-3.5 shrink-0 text-foreground" />
                            <span>{item.display}</span>
                          </a>
                        ) : null}
                        {itemWa ? (
                          <a
                            href={itemWa}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`WhatsApp ${item.name} at ${item.display}`}
                            className="inline-flex w-fit items-center gap-1.5 rounded-md bg-[#15803D] px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#16A34A]"
                          >
                            <AnimatedWhatsAppIcon className="size-3.5 shrink-0 text-white" />
                            <span>WhatsApp &middot; {item.display}</span>
                          </a>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="mt-3 text-xs text-muted-foreground">
                Direct phone and WhatsApp numbers will appear here once
                published by the store.
              </p>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2.5 border-t border-border pt-6 text-xs text-muted-foreground sm:mt-12 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {STORE_INFO.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <Link
              href="/image-credits/"
              className="underline underline-offset-4 transition-colors hover:text-foreground"
            >
              Image Credits
            </Link>
            <p>Physical Retail Showcase &mdash; {STORE_INFO.shortLocation}</p>
          </div>
        </div>
        </div>
      </div>
    </footer>
  );
}
