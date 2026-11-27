"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ReactNode, useEffect, useMemo, useRef, useState } from "react";

export interface HeroSlide {
  src: string;
  alt: string;
  label?: string;
}

interface HeroProps {
  title: string;
  subtitle?: string;
  imageUrl?: string;
  imageAlt?: string;
  images?: HeroSlide[];
  eyebrow?: string;
  size?: "home" | "page";
  actions?: ReactNode;
  slideIntervalMs?: number;
}

const Hero = ({
  title,
  subtitle,
  imageUrl,
  imageAlt = "Messiah Montessori School Campus",
  images,
  eyebrow,
  size = "page",
  actions,
  slideIntervalMs = 5500,
}: HeroProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const slides = useMemo<HeroSlide[]>(() => {
    if (images && images.length > 0) return images;
    if (imageUrl) return [{ src: imageUrl, alt: imageAlt }];
    return [];
  }, [images, imageUrl, imageAlt]);

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (slides.length <= 1 || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, slideIntervalMs);
    return () => window.clearInterval(timer);
  }, [slides.length, slideIntervalMs, prefersReducedMotion]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const currentSlide = slides[activeSlide] ?? slides[0];

  const heightClasses =
    size === "home"
      ? "min-h-[84vh] md:min-h-[90vh] pt-28 pb-28 md:pt-36 md:pb-36"
      : "min-h-[56vh] md:min-h-[62vh] pt-28 pb-20 md:pt-36 md:pb-24";

  return (
    <section
      ref={ref}
      className={`relative bg-primary px-4 sm:px-6 lg:px-8 flex items-center justify-center text-center overflow-hidden ${heightClasses}`}
    >
      {slides.length > 0 ? (
        <motion.div
          style={prefersReducedMotion ? undefined : { y }}
          className="absolute -top-[18%] -bottom-[18%] left-0 right-0 z-0 origin-top"
        >
          <AnimatePresence mode="sync" initial={false}>
            <motion.img
              key={currentSlide.src}
              src={currentSlide.src}
              alt={currentSlide.alt}
              initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.06 }}
              animate={{ opacity: 0.62, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.15, ease: "easeInOut" },
                scale: { duration: 6.2, ease: "easeOut" },
              }}
              className="absolute inset-0 w-full h-full object-cover transform-gpu"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-primary/70 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-primary/30 to-background" />
        </motion.div>
      ) : (
        <>
          <div className="absolute inset-0 z-0 opacity-25 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/40 via-primary to-primary" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent z-0" />
        </>
      )}

      <div className="relative z-10 max-w-4xl mx-auto px-2 sm:px-4">
        {eyebrow && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium tracking-wider uppercase text-amber-200 mb-6"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
            <span>{eyebrow}</span>
          </motion.div>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-serif tracking-tight text-white mb-6 leading-[1.1] drop-shadow-lg"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="text-base sm:text-lg md:text-2xl text-stone-100/95 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md"
          >
            {subtitle}
          </motion.p>
        )}

        {actions && (
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            {actions}
          </motion.div>
        )}
      </div>

      {/* Frosted glass slideshow indicator */}
      {slides.length > 1 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="glass-dark absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-3 rounded-full px-4 py-2"
        >
          {currentSlide?.label && (
            <span className="hidden sm:inline text-xs font-medium text-white/90 tracking-wide pr-2 border-r border-white/20 whitespace-nowrap">
              {currentSlide.label}
            </span>
          )}
          <div className="flex items-center gap-2" role="group" aria-label="Campus hero slides">
            {slides.map((slide, idx) => {
              const isSelected = idx === activeSlide;
              return (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Show slide ${idx + 1}: ${slide.label || slide.alt}`}
                  aria-current={isSelected ? "true" : undefined}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isSelected
                      ? "w-7 bg-accent"
                      : "w-2 bg-white/45 hover:bg-white/80"
                  }`}
                />
              );
            })}
          </div>
        </motion.div>
      )}
    </section>
  );
};

export default Hero;
