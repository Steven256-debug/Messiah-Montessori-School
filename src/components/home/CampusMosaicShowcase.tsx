"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

interface CampusScene {
  src: string;
  alt: string;
  eyebrow: string;
  title: string;
  positionClass?: string;
}

const LEFT_SCENES: CampusScene[] = [
  {
    src: "/gallery/school_classroom_3.jpg",
    alt: "Engaging Montessori classroom environment",
    eyebrow: "Prepared Environments",
    title: "Engaging Classrooms",
  },
  {
    src: "/gallery/school_pool_edited.jpg",
    alt: "On-campus swimming pool facility",
    eyebrow: "Active Growth",
    title: "Supervised Swimming Pool",
  },
  {
    src: "/gallery/school_mural_2.jpg",
    alt: "Students gathered beside the school mural",
    eyebrow: "Creative Expression",
    title: "Joyful Discovery",
  },
];

const RIGHT_SCENES: CampusScene[] = [
  {
    src: "/gallery/school_group_4.jpg",
    alt: "Vibrant Messiah Montessori student community",
    eyebrow: "Nyame mma",
    title: "Vibrant Community",
    positionClass: "object-[center_30%]",
  },
  {
    src: "/gallery/school_fountain_new.jpg",
    alt: "Sunlit campus fountain courtyard",
    eyebrow: "Manso-Antoakrom",
    title: "Sunlit Campus Courtyard",
  },
  {
    src: "/gallery/school_bus_new.jpg",
    alt: "Messiah Montessori School bus fleet",
    eyebrow: "Safe Commute",
    title: "Reliable School Transport",
  },
];

function RotatingMosaicCard({
  scenes,
  intervalMs,
  initialDelayMs = 0,
}: {
  scenes: CampusScene[];
  intervalMs: number;
  initialDelayMs?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || scenes.length <= 1) return;
    let intervalId: number | undefined;
    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setIndex((prev) => (prev + 1) % scenes.length);
      }, intervalMs);
    }, initialDelayMs);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [intervalMs, initialDelayMs, prefersReducedMotion, scenes.length]);

  const active = scenes[index];

  return (
    <div className="relative rounded-3xl overflow-hidden group shadow-lg ring-1 ring-white/60 h-[300px] md:h-[420px]">
      <AnimatePresence mode="sync" initial={false}>
        <motion.img
          key={active.src}
          src={active.src}
          alt={active.alt}
          initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1, ease: "easeInOut" },
            scale: { duration: 5.5, ease: "easeOut" },
          }}
          className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
            active.positionClass ?? ""
          }`}
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />

      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
        <div className="glass-dark rounded-2xl px-4 py-3 backdrop-blur-xl">
          <p className="text-amber-300 text-[11px] uppercase tracking-widest font-semibold mb-0.5">
            {active.eyebrow}
          </p>
          <span className="text-white font-serif text-lg sm:text-xl font-bold block">
            {active.title}
          </span>
        </div>

        <div className="flex items-center gap-1.5 pb-1" aria-label="Scene selector">
          {scenes.map((scene, idx) => (
            <button
              key={scene.src}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`View ${scene.title}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === index ? "w-5 bg-accent" : "w-2 bg-white/50 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function CampusMosaicShowcase() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
      <RotatingMosaicCard scenes={LEFT_SCENES} intervalMs={5200} />
      <RotatingMosaicCard
        scenes={RIGHT_SCENES}
        intervalMs={5200}
        initialDelayMs={2600}
      />
    </div>
  );
}
