"use client";

import Link from 'next/link';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isScrolled 
          ? "bg-white/80 backdrop-blur-xl border-b border-white/50 shadow-sm py-0" 
          : "bg-transparent border-transparent shadow-none py-2"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <img src="/logo.png" alt="Messiah Montessori Logo" width={48} height={48} className="h-12 w-auto shrink-0 object-contain mix-blend-multiply group-hover:scale-105 transition-transform" />
          <span className="font-serif text-xl md:text-2xl font-bold text-primary group-hover:text-primary/80 transition-colors">
            Messiah Montessori
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 font-medium text-sm tracking-wide text-foreground/80">
          <Link href="/our-story" className="hover:text-primary transition-colors">Our Story</Link>
          <Link href="/programs" className="hover:text-primary transition-colors">Programs</Link>
          <Link href="/admissions" className="hover:text-primary transition-colors">Admissions</Link>
          <Link href="/news" className="hover:text-primary transition-colors">News</Link>
          <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link 
            href="/contact#tour"
            className="hidden md:inline-flex bg-accent text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-accent/90 hover:scale-105 active:scale-95 transition-all duration-300 shadow-md shadow-accent/20"
          >
            Book a Tour
          </Link>
          <button className="md:hidden p-2 text-foreground hover:text-primary transition-colors" aria-label="Menu">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
