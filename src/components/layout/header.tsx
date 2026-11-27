"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/our-story", label: "Our Story" },
  { href: "/programs", label: "Programs" },
  { href: "/admissions", label: "Admissions" },
  { href: "/gallery", label: "Gallery" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
] as const;

const MOBILE_EXTRA_LINKS = [
  { href: "/method", label: "Montessori Method" },
  { href: "/staff", label: "Our Guides" },
] as const;

export function Header() {
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 40);
  });

  const isSolid = isScrolled || isMobileMenuOpen;

  const isActive = (path: string) =>
    pathname === path || (path !== "/" && pathname.startsWith(path));

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        isSolid
          ? "bg-white/75 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/60 shadow-[0_8px_32px_rgba(44,94,67,0.08)] text-foreground"
          : "bg-gradient-to-b from-black/45 via-black/20 to-transparent border-transparent shadow-none text-white"
      }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 h-18 md:h-20 flex items-center justify-between gap-4">
        {/* Brand anchored cleanly to the left */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group z-50 shrink-0"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div className="relative h-11 w-11 md:h-12 md:w-12 rounded-full bg-white/95 backdrop-blur-md p-0.5 shadow-sm ring-1 ring-white/80 overflow-hidden shrink-0 transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/logo.png"
              alt="Messiah Montessori Logo"
              width={48}
              height={48}
              priority
              className="h-full w-full object-contain rounded-full"
            />
          </div>
          <span
            className={`font-serif text-lg sm:text-xl md:text-2xl font-bold tracking-tight whitespace-nowrap transition-colors ${
              isSolid
                ? "text-primary group-hover:text-primary/85"
                : "text-white drop-shadow-sm group-hover:text-white/90"
            }`}
          >
            Messiah Montessori
          </span>
        </Link>

        {/* Centered Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className={`hidden md:flex items-center gap-2 lg:gap-3 font-medium text-sm tracking-wide rounded-full px-2 py-1 transition-all duration-300 ${
            isSolid
              ? "text-foreground/80"
              : "text-white/95 bg-white/10 backdrop-blur-md border border-white/15"
          }`}
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-1.5 rounded-full whitespace-nowrap transition-colors duration-200 ${
                  active
                    ? isSolid
                      ? "text-primary font-semibold"
                      : "text-primary font-semibold"
                    : isSolid
                      ? "hover:text-primary hover:bg-primary/5"
                      : "hover:text-amber-200 hover:bg-white/10"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    aria-hidden="true"
                    className={`absolute inset-0 rounded-full -z-10 ${
                      isSolid
                        ? "bg-accent/20 ring-1 ring-accent/40"
                        : "bg-white/90 shadow-sm"
                    }`}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* CTA & Mobile Menu Toggle anchored cleanly to the right */}
        <div className="flex items-center gap-3 z-50 shrink-0">
          <Link
            href="/contact#tour"
            className="hidden md:inline-flex items-center gap-1.5 whitespace-nowrap bg-accent text-primary px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-accent/90 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 shadow-md shadow-accent/25 ring-1 ring-white/40"
          >
            <span>Book a Tour</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </Link>
          <button
            type="button"
            className={`md:hidden p-2 rounded-xl backdrop-blur-md transition-colors hover:text-accent ${
              isSolid
                ? "text-foreground hover:bg-white/60"
                : "text-white bg-white/10 border border-white/20 hover:bg-white/20"
            }`}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="md:hidden bg-white/85 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/60 shadow-2xl overflow-hidden text-foreground absolute top-full left-0 w-full max-h-[calc(100vh-4.5rem)] overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col px-4 py-5 gap-1.5">
              {[...NAV_LINKS, ...MOBILE_EXTRA_LINKS].map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-4 py-3 text-base font-medium rounded-2xl transition-colors ${
                      active
                        ? "bg-accent/15 text-primary font-semibold ring-1 ring-accent/30"
                        : "text-foreground hover:bg-white/60"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/contact#tour"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-3 mx-1 bg-accent text-primary px-6 py-3.5 rounded-full text-center font-semibold hover:bg-accent/90 transition-colors shadow-md shadow-accent/20 inline-flex items-center justify-center gap-2"
              >
                <span>Book a Tour</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
