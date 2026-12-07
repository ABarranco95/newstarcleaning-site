"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollRevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const candidates = Array.from(
      document.querySelectorAll<HTMLElement>("main section, main article"),
    );
    if (candidates.length === 0) return;

    const foldThreshold = window.innerHeight * 0.92;
    const belowFold: HTMLElement[] = [];

    // Batch all layout reads before any DOM writes to avoid forced synchronous layout.
    for (const el of candidates) {
      if (el.hasAttribute("data-sr")) continue;
      const rect = el.getBoundingClientRect();
      if (rect.height > 0 && rect.top > foldThreshold) {
        belowFold.push(el);
      }
    }

    if (belowFold.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).setAttribute("data-sr", "in");
          observer.unobserve(entry.target);
        }
      },
      {
        rootMargin: "0px 0px -40px 0px",
        threshold: 0.06,
      },
    );

    for (const el of belowFold) {
      el.setAttribute("data-sr", "ready");
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
