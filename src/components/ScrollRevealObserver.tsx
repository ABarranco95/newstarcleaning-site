"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const SINGLE_REVEAL_SELECTOR = [
  "[data-reveal]",
  "main .fresno-section-head",
  "main .ns-section-head",
  "main .fresno-editorial-strip",
  "main .home-commercial-band",
  "main .ns-closing-sheet",
  "main .site-price-band-inner",
  "main [data-testid='interactive-scope-explorer']",
  "main [data-testid='fresno-before-after-slider']",
].join(", ");

const STAGGER_REVEAL_SELECTOR = [
  "[data-reveal-stagger]",
  "main .home-steps",
  "main .ns-trust-list",
  "main .ns-city-links",
  "main .site-disclosures",
  "main .se-city-grid",
].join(", ");

export default function ScrollRevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const singles = Array.from(document.querySelectorAll<HTMLElement>(SINGLE_REVEAL_SELECTOR));
    const staggers = Array.from(document.querySelectorAll<HTMLElement>(STAGGER_REVEAL_SELECTOR));
    if (singles.length === 0 && staggers.length === 0) return;

    // Never hide above-the-fold content; keep LCP immediate and crisp.
    const foldThreshold = Math.max(window.innerHeight * 0.88, 620);
    const singleTargets: HTMLElement[] = [];
    const staggerTargets: HTMLElement[] = [];

    // Batch all DOM reads before any attribute writes (zero forced layout thrashing).
    for (const el of singles) {
      if (el.hasAttribute("data-sr") || el.closest(".fresno-hero, .site-hero-band")) continue;
      const rect = el.getBoundingClientRect();
      if (rect.height > 0 && rect.top > foldThreshold) {
        singleTargets.push(el);
      }
    }

    for (const el of staggers) {
      if (el.hasAttribute("data-sr-stagger") || el.closest(".fresno-hero, .site-hero-band")) continue;
      const rect = el.getBoundingClientRect();
      if (rect.height > 0 && rect.top > foldThreshold) {
        staggerTargets.push(el);
      }
    }

    if (singleTargets.length === 0 && staggerTargets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const node = entry.target as HTMLElement;
          if (node.hasAttribute("data-sr")) {
            node.setAttribute("data-sr", "in");
          }
          if (node.hasAttribute("data-sr-stagger")) {
            node.setAttribute("data-sr-stagger", "in");
          }
          observer.unobserve(node);
        }
      },
      {
        rootMargin: "0px 0px -7% 0px",
        threshold: 0.08,
      },
    );

    for (const el of singleTargets) {
      el.setAttribute("data-sr", "ready");
      observer.observe(el);
    }

    for (const el of staggerTargets) {
      el.setAttribute("data-sr-stagger", "ready");
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
