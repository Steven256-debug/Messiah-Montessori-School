"use client";

import { motion, useReducedMotion } from "framer-motion";

export function BackgroundBlobs() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none opacity-85"
    >
      {/* Top right ambient emerald glow */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
              x: [0, 55, 0],
              y: [0, 35, 0],
              scale: [1, 1.12, 1],
            }
        }
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[-12%] right-[-8%] w-[45vw] h-[45vw] rounded-full bg-primary/14 blur-[110px]"
      />

      {/* Bottom left warm gold glow */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
              x: [0, -45, 0],
              y: [0, -50, 0],
              scale: [1, 1.18, 1],
            }
        }
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute bottom-[-12%] left-[-10%] w-[52vw] h-[52vw] rounded-full bg-accent/18 blur-[125px]"
      />

      {/* Mid-page soft blend */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
              x: [-35, 35, -35],
              y: [-25, 35, -25],
            }
        }
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
        className="absolute top-[32%] left-[28%] w-[42vw] h-[42vw] rounded-full bg-primary/8 blur-[95px]"
      />
    </div>
  );
}
