"use client";

import { ReactNode } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface CardProps {
  title: string;
  description: string;
  image?: string;
  children?: ReactNode;
  className?: string;
  delay?: number;
}

const Card = ({ title, description, image, children, className = "", delay = 0 }: CardProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
      className={`group bg-white/60 backdrop-blur-md rounded-2xl overflow-hidden shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${className}`}
    >
      {image && (
        <div className="h-56 overflow-hidden bg-stone-100 relative">
          <Image 
            src={image} 
            alt={title} 
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105" 
          />
          <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-500" />
        </div>
      )}
      <div className="p-8 flex-1 flex flex-col bg-white">
        <h3 className="text-2xl font-serif text-primary mb-3">{title}</h3>
        <p className="text-foreground/70 mb-6 leading-relaxed flex-1 font-light">{description}</p>
        {children && <div className="mt-auto pt-4 border-t border-stone-50">{children}</div>}
      </div>
    </motion.div>
  );
};

export default Card;
