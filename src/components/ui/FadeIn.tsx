import type { ReactNode } from "react";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  className?: string;
}

/**
 * Progressive reveal wrapper hooked into ScrollMotionProvider (Web Animations API),
 * keeping SSR content visible at rest without JavaScript.
 */
export function FadeIn({
  children,
  delay,
  direction = "up",
  className = "",
}: FadeInProps) {
  const role = direction === "none" ? "panel" : "card";

  return (
    <div
      data-reveal={role}
      data-reveal-delay={delay !== undefined ? Math.round(delay * 1000) : undefined}
      className={className}
    >
      {children}
    </div>
  );
}
