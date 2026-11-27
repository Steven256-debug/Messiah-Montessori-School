"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type MotionRole = "card" | "image" | "heading" | "text" | "button" | "panel";

const REVEAL_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const SELECTORS: Array<[string, MotionRole]> = [
  ['[data-reveal="card"]', "card"],
  ['[data-reveal="image"]', "image"],
  ['[data-reveal="heading"]', "heading"],
  ['[data-reveal="text"]', "text"],
  ['[data-reveal="button"]', "button"],
  ['[data-reveal="panel"]', "panel"],
];

/**
 * Bidirectional scroll-reveal engine modeled on Arc Optical Club's Web Animations API
 * orchestrator: keeps SSR content visible at rest, avoids layout shift, respects
 * `prefers-reduced-motion`, and replays gracefully as items re-enter the viewport.
 */
export function ScrollMotionProvider() {
  const pathname = usePathname();

  useEffect(() => {
    const main = document.querySelector("main");
    if (
      !main ||
      typeof main.animate !== "function" ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isMobile = window.matchMedia("(max-width: 40rem)").matches;
    const activeAnimations = new Map<HTMLElement, Animation>();
    let seenElements = new WeakSet<HTMLElement>();
    let registeredElements = new WeakSet<HTMLElement>();
    const trackedNodes = new Set<HTMLElement>();
    let rafId = 0;
    let disposed = false;

    const animateElement = (el: HTMLElement, role: MotionRole, delay = 0) => {
      if (disposed || reducedMotion.matches || !el.isConnected) return;

      activeAnimations.get(el)?.cancel();

      const duration =
        role === "image"
          ? 900
          : role === "panel"
            ? 840
            : role === "card"
              ? 760
              : 800;

      const travel =
        role === "image"
          ? 0
          : role === "heading"
            ? 30
            : role === "card"
              ? 26
              : role === "panel"
                ? 24
                : 20;

      const from: Keyframe = {};
      const to: Keyframe = {};

      if (travel > 0 && CSS.supports("translate", "0 1px")) {
        const px = Math.round(isMobile ? travel * 0.65 : travel);
        from.translate = `0 ${px}px`;
        to.translate = "0 0";
      }

      if (role === "image" && CSS.supports("scale", "1")) {
        from.scale = "1.045";
        to.scale = "1";
      }

      if (role === "panel" && CSS.supports("scale", "1")) {
        from.scale = "0.96";
        to.scale = "1";
      }

      if (Object.keys(from).length === 0) return;

      const anim = el.animate([from, to], {
        duration: Math.round(duration * (isMobile ? 0.85 : 1)),
        delay,
        easing: REVEAL_EASE,
        fill: "backwards",
      });

      activeAnimations.set(el, anim);
      const cleanup = () => {
        if (activeAnimations.get(el) === anim) {
          activeAnimations.delete(el);
        }
      };
      anim.finished.then(cleanup, cleanup);
    };

    const enterObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (!entry.isIntersecting || seenElements.has(el)) continue;
          seenElements.add(el);
          const role = (el.dataset.mmsMotion as MotionRole) || "card";
          const delay = Number(el.dataset.mmsDelay || 0);
          animateElement(el, role, delay);
        }
      },
      { threshold: 0, rootMargin: "0px 0px -24px 0px" }
    );

    const exitObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting || !seenElements.has(el)) continue;
          seenElements.delete(el);
          const anim = activeAnimations.get(el);
          activeAnimations.delete(el);
          anim?.cancel();
        }
      },
      { threshold: 0, rootMargin: "180px 0px 180px 0px" }
    );

    const registerElement = (el: HTMLElement, role: MotionRole) => {
      if (
        registeredElements.has(el) ||
        el.closest('dialog, [data-no-reveal="true"], [aria-hidden="true"]') ||
        !el.getClientRects().length
      ) {
        return;
      }

      registeredElements.add(el);
      trackedNodes.add(el);
      el.dataset.mmsMotion = role;

      const siblings = el.parentElement
        ? Array.from(el.parentElement.children).filter((child) =>
            child.matches('[data-reveal="card"], [data-reveal="panel"]')
          )
        : [];
      const siblingIndex = Math.max(0, siblings.indexOf(el));

      const explicitDelay = el.dataset.revealDelay
        ? Number(el.dataset.revealDelay)
        : null;

      const computedDelay =
        explicitDelay !== null && Number.isFinite(explicitDelay)
          ? explicitDelay
          : role === "card" || role === "panel"
            ? (siblingIndex % (isMobile ? 2 : 4)) * (isMobile ? 65 : 85)
            : role === "text"
              ? 85
              : role === "button"
                ? 160
                : 0;

      el.dataset.mmsDelay = String(computedDelay);

      const rect = el.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        seenElements.add(el);
      }

      exitObserver.observe(el);
      enterObserver.observe(el);
    };

    const scanDom = () => {
      rafId = 0;
      if (disposed || reducedMotion.matches) return;
      for (const [selector, role] of SELECTORS) {
        main.querySelectorAll<HTMLElement>(selector).forEach((el) => {
          registerElement(el, role);
        });
      }
    };

    const scheduleScan = () => {
      if (!rafId && !disposed) {
        rafId = requestAnimationFrame(scanDom);
      }
    };

    const teardown = () => {
      enterObserver.disconnect();
      exitObserver.disconnect();
      activeAnimations.forEach((anim) => anim.cancel());
      activeAnimations.clear();
      trackedNodes.forEach((el) => {
        delete el.dataset.mmsMotion;
        delete el.dataset.mmsDelay;
      });
      trackedNodes.clear();
      registeredElements = new WeakSet<HTMLElement>();
      seenElements = new WeakSet<HTMLElement>();
    };

    const handlePreferenceChange = () => {
      teardown();
      if (!reducedMotion.matches) {
        scanDom();
      }
    };

    scanDom();

    const mutationObserver = new MutationObserver(scheduleScan);
    mutationObserver.observe(main, { childList: true, subtree: true });
    reducedMotion.addEventListener("change", handlePreferenceChange);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      mutationObserver.disconnect();
      reducedMotion.removeEventListener("change", handlePreferenceChange);
      teardown();
    };
  }, [pathname]);

  return null;
}
