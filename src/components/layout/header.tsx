"use client";

import Link from 'next/link';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';

export function Header() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const isSolid = isScrolled || isMobileMenuOpen;

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isSolid 
          ? "bg-white/95 backdrop-blur-xl border-b border-white/50 shadow-sm py-0 text-foreground" 
          : "bg-transparent border-transparent shadow-none py-2 text-white"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group z-50" onClick={() => setIsMobileMenuOpen(false)}>
          <Image 
            src="/logo.png" 
            alt="Messiah Montessori Logo" 
            width={48} 
            height={48} 
            className="h-12 w-auto shrink-0 object-contain transition-transform group-hover:scale-105 rounded-full bg-white shadow-sm" 
          />
          <span className={`font-serif text-xl md:text-2xl font-bold transition-colors ${isSolid ? 'text-primary group-hover:text-primary/80' : 'text-white group-hover:text-white/80'}`}>
            Messiah Montessori
          </span>
        </Link>

        <nav className={`hidden md:flex items-center gap-8 font-medium text-sm tracking-wide ${isSolid ? 'text-foreground/80' : 'text-white'}`}>
          <Link href="/our-story" className="hover:text-primary transition-colors">Our Story</Link>
          <Link href="/programs" className="hover:text-primary transition-colors">Programs</Link>
          <Link href="/admissions" className="hover:text-primary transition-colors">Admissions</Link>
          <Link href="/news" className="hover:text-primary transition-colors">News</Link>
          <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
        </nav>

        <div className="flex items-center gap-4 z-50">
          <Link 
            href="/contact#tour"
            className="hidden md:inline-flex bg-accent text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-accent/90 hover:scale-105 active:scale-95 transition-all duration-300 shadow-md shadow-accent/20"
          >
            Book a Tour
          </Link>
          <button 
            className={`md:hidden p-2 transition-colors hover:text-accent ${isSolid ? 'text-foreground' : 'text-white'}`} 
            aria-label="Menu"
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
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white/95 backdrop-blur-xl border-b border-stone-200 shadow-lg overflow-hidden text-foreground"
          >
            <nav className="flex flex-col px-4 py-6 gap-2">
              <Link href="/our-story" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-3 text-lg font-medium hover:bg-stone-50 rounded-lg transition-colors">Our Story</Link>
              <Link href="/programs" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-3 text-lg font-medium hover:bg-stone-50 rounded-lg transition-colors">Programs</Link>
              <Link href="/admissions" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-3 text-lg font-medium hover:bg-stone-50 rounded-lg transition-colors">Admissions</Link>
              <Link href="/news" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-3 text-lg font-medium hover:bg-stone-50 rounded-lg transition-colors">News</Link>
              <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-3 text-lg font-medium hover:bg-stone-50 rounded-lg transition-colors">Contact</Link>
              <Link 
                href="/contact#tour"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-4 mx-4 bg-accent text-white px-6 py-3 rounded-full text-center font-medium hover:bg-accent/90 transition-colors shadow-md shadow-accent/20"
              >
                Book a Tour
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
