"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface CardProps {
  title: string;
  description: string;
  image?: string;
  badge?: string;
  children?: ReactNode;
  className?: string;
  delay?: number;
}

const Card = ({
  title,
  description,
  image,
  badge,
  children,
  className = "",
  delay = 0,
}: CardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay }}
      className={`group flex flex-col bg-white rounded-3xl overflow-hidden shadow-[0_8px_30px_rgba(44,94,67,0.06)] border border-stone-200/75 hover:border-primary/25 hover:shadow-[0_16px_40px_rgba(44,94,67,0.1)] transition-all duration-300 hover:-translate-y-1 ${className}`}
    >
      {image && (
        <div className="aspect-[16/10] overflow-hidden bg-stone-100 relative">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
          {badge && (
            <span className="absolute top-4 left-4 rounded-full bg-white/95 backdrop-blur-sm px-3.5 py-1 text-xs font-semibold text-primary shadow-sm">
              {badge}
            </span>
          )}
        </div>
      )}
      <div className="p-7 sm:p-8 flex-1 flex flex-col bg-white">
        <h3 className="text-2xl font-serif font-bold text-primary mb-3 leading-snug">
          {title}
        </h3>
        <p className="text-foreground/75 mb-6 leading-relaxed flex-1 font-light text-[15px] sm:text-base">
          {description}
        </p>
        {children && (
          <div className="mt-auto pt-5 border-t border-stone-100">{children}</div>
        )}
      </div>
    </motion.div>
  );
};

export default Card;
