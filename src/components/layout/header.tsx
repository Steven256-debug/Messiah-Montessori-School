"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useScroll, useMotionValueEvent, AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { BRAND_CREST } from "@/lib/media";

const NAV_LINKS = [
  { href: "/our-story", label: "Our Story" },
  { href: "/programs", label: "Programs" },
  { href: "/admissions", label: "Admissions" },
  { href: "/gallery", label: "Gallery" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 36);
  });

  const isSolid = isScrolled || isMobileMenuOpen;
  const isActive = (path: string) =>
    pathname === path || (path !== "/" && pathname.startsWith(path));

  return (
    <header
      data-surface={isSolid ? undefined : "dark"}
      className={`fixed top-0 z-[var(--z-sticky-nav)] w-full transition-[background-color,border-color,color,box-shadow] duration-[var(--dur-short)] ease-[var(--ease-out)] motion-reduce:transition-none ${isSolid
        ? "border-b border-rule bg-surface/95 text-ink shadow-[var(--shadow-card)] backdrop-blur-md"
        : "border-b border-primary-ink/10 bg-primary-deep/95 text-primary-ink"
        }`}
    >
      <div className="mms-container flex h-20 items-center justify-between gap-4">
        <Link
          href="/"
          className="group relative z-10 flex shrink-0 items-center gap-3 rounded-full py-1 pr-2"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-label="Messiah Montessori School home"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface p-0.5 shadow-[var(--shadow-card)] transition-transform duration-[var(--dur-short)] ease-[var(--ease-out)] group-hover:-translate-y-0.5 motion-reduce:transition-none">
            <Image
              src={BRAND_CREST}
              alt=""
              width={44}
              height={44}
              className="h-full w-full object-contain"
            />
          </span>
          <span
            className={`whitespace-nowrap font-display text-lg font-bold tracking-tight transition-colors duration-[var(--dur-short)] sm:text-xl ${isSolid ? "text-primary" : "text-primary-ink"
              }`}
          >
            Messiah Montessori
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className={`hidden items-center gap-1 lg:flex ${isSolid ? "text-ink-2" : "text-primary-ink/85"
            }`}
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition-colors duration-[var(--dur-short)] motion-reduce:transition-none ${active
                  ? isSolid
                    ? "bg-primary-soft text-primary"
                    : "bg-primary-ink/15 text-accent"
                  : isSolid
                    ? "hover:bg-paper-2 hover:text-primary"
                    : "hover:bg-primary-ink/10 hover:text-primary-ink"
                  }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="relative z-10 flex shrink-0 items-center gap-3">
          <Link
            href="/contact#tour"
            className={`hidden min-h-11 items-center justify-center whitespace-nowrap rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors duration-[var(--dur-short)] motion-reduce:transition-none md:inline-flex ${isSolid
              ? "border-primary text-primary hover:bg-primary-soft"
              : "border-primary-ink/40 text-primary-ink hover:border-primary-ink hover:bg-primary-ink/15"
              }`}
          >
            Book a Tour
          </Link>
          <button
            type="button"
            className={`grid h-11 w-11 place-items-center rounded-full border transition-colors duration-[var(--dur-short)] lg:hidden ${isSolid
              ? "border-rule bg-paper text-ink hover:bg-paper-2"
              : "border-primary-ink/30 bg-primary/40 text-primary-ink hover:bg-primary/70"
              }`}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="border-b border-rule bg-surface text-ink shadow-[var(--shadow-elevated)] lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mms-container flex max-h-[calc(100dvh-5rem)] flex-col gap-1 overflow-y-auto py-5"
            >
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors duration-[var(--dur-micro)] ${active
                      ? "bg-primary-soft text-primary"
                      : "text-ink-2 hover:bg-paper-2 hover:text-primary"
                      }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/method"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors duration-[var(--dur-micro)] ${isActive("/method")
                  ? "bg-primary-soft text-primary"
                  : "text-ink-2 hover:bg-paper-2 hover:text-primary"
                  }`}
              >
                Montessori Method
              </Link>
              <Link
                href="/staff"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors duration-[var(--dur-micro)] ${isActive("/staff")
                  ? "bg-primary-soft text-primary"
                  : "text-ink-2 hover:bg-paper-2 hover:text-primary"
                  }`}
              >
                Our Guides
              </Link>
              <Link
                href="/contact#tour"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-3 inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full border border-primary px-6 py-3 text-center text-base font-semibold text-primary transition-colors duration-[var(--dur-short)] hover:bg-primary-soft"
              >
                Book a Tour
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
