"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ReactNode, useRef } from "react";

interface HeroProps {
  title: string;
  subtitle?: string;
  imageUrl?: string;
  imageAlt?: string;
  eyebrow?: string;
  size?: "home" | "page";
  actions?: ReactNode;
}

const Hero = ({
  title,
  subtitle,
  imageUrl,
  imageAlt = "Messiah Montessori School Campus",
  eyebrow,
  size = "page",
  actions,
}: HeroProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  const heightClasses =
    size === "home"
      ? "min-h-[82vh] md:min-h-[88vh] pt-28 pb-24 md:pt-36 md:pb-32"
      : "min-h-[56vh] md:min-h-[62vh] pt-28 pb-20 md:pt-36 md:pb-24";

  return (
    <section
      ref={ref}
      className={`relative bg-primary px-4 sm:px-6 lg:px-8 flex items-center justify-center text-center overflow-hidden ${heightClasses}`}
    >
      {imageUrl ? (
        <motion.div
          style={{ y }}
          className="absolute -top-[18%] -bottom-[18%] left-0 right-0 z-0 origin-top"
        >
          <img
            className="w-full h-full object-cover opacity-55 transform-gpu"
            src={imageUrl}
            alt={imageAlt}
          />
          <div className="absolute inset-0 bg-primary/75 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-primary/35 to-background" />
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
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-md px-4 py-1.5 text-xs sm:text-sm font-medium tracking-wider uppercase text-amber-200 mb-6 shadow-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span>{eyebrow}</span>
          </motion.div>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-serif tracking-tight text-white mb-6 leading-[1.1] drop-shadow-lg"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.22, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="text-base sm:text-lg md:text-2xl text-stone-100/95 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md"
          >
            {subtitle}
          </motion.p>
        )}

        {actions && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            {actions}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Hero;
