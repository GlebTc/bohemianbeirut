"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function isInRevealRange(target: HTMLElement) {
  const rect = target.getBoundingClientRect();
  return rect.top < window.innerHeight * 0.92 && rect.bottom > 48;
}

export default function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia(REDUCE_QUERY);
    let frame = 0;
    let observer: IntersectionObserver | null = null;

    const clearEffects = () => {
      root.removeAttribute("data-scroll-effects");
      document.querySelectorAll("[data-reveal]").forEach((node) => {
        node.removeAttribute("data-revealed");
      });
      document.querySelectorAll<HTMLElement>("[data-scroll-hero], [data-scroll-table]").forEach((node) => {
        node.style.removeProperty("--hero-exit");
        node.style.removeProperty("--table-shift");
      });
    };

    const updateContinuous = () => {
      frame = 0;
      const hero = document.querySelector<HTMLElement>("[data-scroll-hero]");
      if (hero) {
        const rect = hero.getBoundingClientRect();
        const progress = clamp(-rect.top / Math.max(rect.height * 0.78, 1), 0, 1);
        hero.style.setProperty("--hero-exit", progress.toFixed(4));
      }

      const table = document.querySelector<HTMLElement>("[data-scroll-table]");
      if (table) {
        const rect = table.getBoundingClientRect();
        const view = window.innerHeight || 1;
        const progress = (view / 2 - (rect.top + rect.height / 2)) / view;
        table.style.setProperty("--table-shift", `${(progress * 36).toFixed(2)}px`);
      }
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateContinuous);
    };

    const stop = () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      observer?.disconnect();
      observer = null;
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      clearEffects();
    };

    const start = () => {
      const targets = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
      for (const target of targets) {
        if (isInRevealRange(target)) target.setAttribute("data-revealed", "");
        else target.removeAttribute("data-revealed");
      }

      root.setAttribute("data-scroll-effects", "");
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-revealed", "");
          observer?.unobserve(entry.target);
        }
      }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });

      for (const target of targets) {
        if (!target.hasAttribute("data-revealed")) observer.observe(target);
      }

      updateContinuous();
      window.addEventListener("scroll", requestUpdate, { passive: true });
      window.addEventListener("resize", requestUpdate);
    };

    const sync = () => {
      stop();
      if (pathname === "/" && !reduceMotion.matches) start();
    };

    sync();
    reduceMotion.addEventListener("change", sync);
    return () => {
      reduceMotion.removeEventListener("change", sync);
      stop();
    };
  }, [pathname]);

  return null;
}
