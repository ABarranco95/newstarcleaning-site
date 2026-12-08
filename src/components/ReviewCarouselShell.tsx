"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface ReviewCarouselShellProps {
  count?: number;
  children: ReactNode;
}

export default function ReviewCarouselShell({
  count = 3,
  children,
}: ReviewCarouselShellProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const pendingTargetRef = useRef<number | null>(null);
  const settledIndexRef = useRef<number>(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const track = root.querySelector<HTMLElement>(".ns-reviews");
    if (!track) return;

    const slides = () =>
      Array.from(track.querySelectorAll<HTMLElement>(".ns-review"));

    const nearestSlideIndex = () => {
      const items = slides();
      if (items.length === 0) return 0;
      const trackRect = track.getBoundingClientRect();
      let bestIdx = 0;
      let bestDist = Number.POSITIVE_INFINITY;
      for (let i = 0; i < items.length; i++) {
        const rect = items[i].getBoundingClientRect();
        const dist = Math.abs(rect.left - trackRect.left);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      }
      return bestIdx;
    };

    let rafId = 0;
    let settleTimer = 0;

    const handleSettle = () => {
      pendingTargetRef.current = null;
      const idx = nearestSlideIndex();
      setActiveIndex(idx);
      if (idx !== settledIndexRef.current) {
        settledIndexRef.current = idx;
        setAnnouncement(`Review ${idx + 1} of ${slides().length || count}`);
      }
    };

    const supportsScrollEnd = "onscrollend" in window;

    const onScroll = () => {
      if (pendingTargetRef.current === null) {
        if (!rafId) {
          rafId = window.requestAnimationFrame(() => {
            rafId = 0;
            const idx = nearestSlideIndex();
            setActiveIndex((prev) => (prev === idx ? prev : idx));
          });
        }
      }
      if (!supportsScrollEnd) {
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(handleSettle, 140);
      }
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    if (supportsScrollEnd) {
      track.addEventListener("scrollend", handleSettle);
    }

    return () => {
      track.removeEventListener("scroll", onScroll);
      if (supportsScrollEnd) {
        track.removeEventListener("scrollend", handleSettle);
      }
      if (rafId) window.cancelAnimationFrame(rafId);
      if (settleTimer) window.clearTimeout(settleTimer);
    };
  }, [count]);

  const scrollToSlide = (targetIndex: number) => {
    const root = rootRef.current;
    if (!root) return;
    const track = root.querySelector<HTMLElement>(".ns-reviews");
    if (!track) return;
    const items = Array.from(track.querySelectorAll<HTMLElement>(".ns-review"));
    if (items.length === 0) return;

    const wrapped = ((targetIndex % items.length) + items.length) % items.length;
    const target = items[wrapped];
    if (!target) return;

    pendingTargetRef.current = wrapped;
    setActiveIndex(wrapped);
    settledIndexRef.current = wrapped;
    setAnnouncement(`Review ${wrapped + 1} of ${items.length}`);

    const trackStyle = window.getComputedStyle(track);
    const padLeft = Number.parseFloat(trackStyle.paddingLeft || "0") || 0;
    const left = Math.max(0, target.offsetLeft - padLeft);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left, behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <div ref={rootRef} className="ns-review-carousel">
      {children}
      <p className="ns-sr" role="status" aria-live="polite">
        {announcement}
      </p>
      <div className="ns-review-controls" aria-label="Review carousel navigation">
        <div className="ns-review-dots" role="group" aria-label="Choose a review">
          {Array.from({ length: count }, (_, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={idx}
                type="button"
                aria-label={`Show review ${idx + 1} of ${count}`}
                aria-current={active ? "true" : undefined}
                onClick={() => scrollToSlide(idx)}
                className="ns-review-dot"
              >
                <span className="ns-review-dot-bar" aria-hidden="true" />
              </button>
            );
          })}
        </div>
        <div className="ns-review-nav">
          <span className="ns-review-counter tabular-nums" aria-hidden="true">
            {activeIndex + 1} / {count}
          </span>
          <button
            type="button"
            aria-label="Previous review"
            onClick={() => scrollToSlide(activeIndex - 1)}
            className="ns-review-arrow"
          >
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m12.5 5-5 5 5 5" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next review"
            onClick={() => scrollToSlide(activeIndex + 1)}
            className="ns-review-arrow"
          >
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m7.5 5 5 5-5 5" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
