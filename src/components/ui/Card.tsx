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
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={`glass-surface group flex flex-col rounded-3xl overflow-hidden hover:shadow-[0_20px_48px_rgba(44,94,67,0.12)] transition-shadow duration-300 ${className}`}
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
            <span className="glass-surface absolute top-4 left-4 rounded-full px-3.5 py-1 text-xs font-semibold text-primary">
              {badge}
            </span>
          )}
        </div>
      )}
      <div className="p-7 sm:p-8 flex-1 flex flex-col">
        <h3 className="text-2xl font-serif font-bold text-primary mb-3 leading-snug">
          {title}
        </h3>
        <p className="text-foreground/75 mb-6 leading-relaxed flex-1 font-light text-[15px] sm:text-base">
          {description}
        </p>
        {children && (
          <div className="mt-auto pt-5 border-t border-stone-200/60">
            {children}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Card;
