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
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <div ref={ref} className="relative bg-primary py-24 sm:py-32 md:py-48 px-4 sm:px-6 lg:px-8 flex items-center justify-center text-center overflow-hidden min-h-[70vh]">
      {imageUrl ? (
        <motion.div style={{ y }} className="absolute -top-[20%] -bottom-[20%] left-0 right-0 z-0 origin-top">
          <img 
            className="w-full h-full object-cover opacity-40 transform-gpu" 
            src={imageUrl} 
            alt="Hero Background" 
          />
          <div className="absolute inset-0 bg-primary mix-blend-multiply opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-95" />
        </motion.div>
      ) : (
        <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-primary to-primary"></div>
      )}

      <motion.div className="relative z-10 max-w-4xl mx-auto px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold font-serif tracking-tight text-white mb-6 leading-tight drop-shadow-lg"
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
