"use client";

import { useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import {
  NAV_LINKS,
  STORE_INFO,
  getPhoneHref,
  getWhatsAppHref,
} from "@/lib/constants/store";
import {
  MOTION_EASE,
  SPRING_TACTILE,
  createStaggerVariants,
  fadeUpVariants,
  useInteractiveMotion,
} from "@/lib/motion";
import { useModalDrawer } from "@/lib/use-drawer";
import { cn } from "@/lib/utils";
import {
  AnimatedArrowIcon,
  AnimatedLocationIcon,
  AnimatedPhoneIcon,
  AnimatedWhatsAppIcon,
} from "@/components/icons/animated-icons";

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
}

const navListVariants = createStaggerVariants(0.045, 0.08);

export function MobileNavigation({ open, onClose }: MobileNavigationProps) {
  const pathname = usePathname();
  const { mounted, prefersReducedMotion } = useInteractiveMotion();
  const drawerPanelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useModalDrawer({
    open,
    onClose,
    containerRef: drawerPanelRef,
    initialFocusRef: closeButtonRef,
  });

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/products/") return pathname.startsWith("/products");
    if (href === "/#categories") return pathname.startsWith("/categories");
    return false;
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <div
          id="mobile-navigation-drawer"
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.2,
              ease: MOTION_EASE,
            }}
            className="fixed inset-0 bg-foreground/20 backdrop-blur-[3px]"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            ref={drawerPanelRef}
            initial={prefersReducedMotion ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={prefersReducedMotion ? undefined : { x: "100%" }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.28,
              ease: MOTION_EASE,
            }}
            className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col border-l border-border bg-background shadow-lg"
          >
            <div className="flex h-16 items-center justify-between border-b border-border px-5">
              <span className="text-xs font-semibold tracking-[0.16em] text-foreground uppercase">
                {STORE_INFO.wordmark}
              </span>
              <motion.button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                transition={SPRING_TACTILE}
                className="inline-flex size-9 items-center justify-center rounded-md text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring"
                aria-label="Close navigation menu"
              >
                <X className="size-5" aria-hidden="true" />
              </motion.button>
            </div>

            <nav
              aria-label="Mobile"
              className="flex-1 overflow-y-auto px-5 py-6"
            >
              <motion.ul
                variants={prefersReducedMotion ? undefined : navListVariants}
                initial={prefersReducedMotion ? false : "hidden"}
                animate="visible"
                className="space-y-1.5"
              >
                {NAV_LINKS.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <motion.li
                      key={item.label}
                      variants={prefersReducedMotion ? undefined : fadeUpVariants}
                    >
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={onClose}
                        className={cn(
                          "group flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium transition-colors active:scale-[0.99]",
                          active
                            ? "bg-secondary font-semibold text-foreground"
                            : "text-foreground hover:bg-secondary"
                        )}
                      >
                        <span className="inline-flex items-center gap-2.5">
                          {active ? (
                            <span
                              aria-hidden="true"
                              className="size-1.5 rounded-full bg-foreground"
                            />
                          ) : null}
                          <span>{item.label}</span>
                        </span>
                        <AnimatedArrowIcon
                          direction="right"
                          className="size-4 text-muted-foreground group-hover:text-foreground"
                        />
                      </Link>
                    </motion.li>
                  );
                })}
              </motion.ul>
            </nav>

            <div className="space-y-2.5 border-t border-border bg-secondary/60 px-5 py-4">
              {STORE_INFO.contact.numbers.map((item) => {
                const tel = getPhoneHref(item.phoneNumber);
                const wa = getWhatsAppHref(item.whatsappNumber);
                return (
                  <div
                    key={item.id}
                    className="space-y-1.5 rounded-lg border border-border bg-background/80 p-2.5"
                  >
                    <p className="text-xs font-semibold text-foreground">
                      {item.name}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 tabular-nums">
                      {tel ? (
                        <a
                          href={tel}
                          className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary/40 px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:border-foreground/40"
                        >
                          <AnimatedPhoneIcon className="size-3.5 shrink-0 text-foreground" />
                          <span>{item.display}</span>
                        </a>
                      ) : null}
                      {wa ? (
                        <a
                          href={wa}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md bg-[#15803D] px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#16A34A]"
                        >
                          <AnimatedWhatsAppIcon className="size-3.5 shrink-0 text-white" />
                          <span>WhatsApp</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                );
              })}
              <div className="flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground">
                <AnimatedLocationIcon className="mt-0.5 size-4 shrink-0 text-foreground" />
                <span>{STORE_INFO.address}</span>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}
