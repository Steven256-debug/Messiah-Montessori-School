"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface HeroProps {
  title: string;
  subtitle?: string;
  imageUrl?: string;
}

const Hero = ({ title, subtitle, imageUrl }: HeroProps) => {
  const ref = useRef(null);
  
  // Track the scroll position relative to this component
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Map scroll progress to a Y translation (parallax effect)
  // Background moves down slowly
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  // Text moves up slightly faster, fading out
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div ref={ref} className="relative bg-primary py-32 sm:py-48 px-4 sm:px-6 lg:px-8 flex items-center justify-center text-center overflow-hidden min-h-[70vh]">
      {imageUrl ? (
        <motion.div 
          style={{ y: backgroundY }}
          className="absolute inset-0 z-0 origin-top will-change-transform"
        >
          <img 
            className="w-full h-[140%] object-cover opacity-40 -mt-10 transform-gpu animate-[kenburns_30s_ease-in-out_infinite_alternate]" 
            src={imageUrl} 
            alt="Hero Background" 
          />
          <div className="absolute inset-0 bg-primary mix-blend-multiply opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-95" />
        </motion.div>
      ) : (
        <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-primary to-primary"></div>
      )}

      <motion.div 
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 max-w-4xl mx-auto will-change-transform"
      >
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-4xl md:text-5xl lg:text-7xl font-bold font-serif tracking-tight text-white mb-6 leading-tight drop-shadow-lg"
        >
          {title}
        </motion.h1>
        
        {subtitle && (
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="text-lg md:text-2xl text-stone-200 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md"
          >
            {subtitle}
          </motion.p>
        )}
      </motion.div>
    </div>
  );
};

export default Hero;
