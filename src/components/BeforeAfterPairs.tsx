"use client";

import Image from "next/image";
import { useCallback, useId, useRef, useState, type ReactNode } from "react";
import type { RealWorkPair } from "@/lib/realWorkPhotos";

interface BeforeAfterPairsProps {
  pairs: readonly RealWorkPair[];
  titleLevel?: "h3";
  children?: ReactNode;
}

const TITLES: Record<string, string> = {
  "shower-pan": "Walk-in shower pan & tile",
  "jetted-tub": "Jetted tub & grout",
  "teal-tile-tub": "Bathtub & tile surround",
  "shower-caddies": "Shower fixtures & caddies",
  "ac-vent": "AC return vent & louvers",
  "oven-interior": "Inside oven & door glass",
  "mini-blinds": "Window blinds detail",
  "luxury-bath": "Primary bath glass & tub",
  "fridge-interior": "Empty refrigerator interior",
  "double-vanity": "Double vanity, mirrors & floor",
  "kitchen-island": "Kitchen island & counters",
  "moveout-kitchen": "Move-out kitchen & floors",
  "vent-detail": "Return-air vent",
  "tub-surround": "Tub and tile surround",
  "refrigerator-full": "Refrigerator interior",
  "shower-detail": "Shower caddies",
  "refrigerator-detail": "Refrigerator detail",
};

function pairTitle(pair: RealWorkPair): string {
  return (
    Object.entries(TITLES).find(([key]) => pair.before.src.includes(key))?.[1] ??
    pair.after.caption
  );
}

function clampPosition(value: number): number {
  return Math.min(95, Math.max(5, value));
}

export default function BeforeAfterPairs({
  pairs,
  titleLevel: Title = "h3",
  children,
}: BeforeAfterPairsProps) {
  const rowId = useId();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragRectRef = useRef<DOMRect | null>(null);

  const [viewMode, setViewMode] = useState<"grid" | "slider">("grid");
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const count = pairs.length;
  const safeIndex = count > 0 ? Math.min(activeIndex, count - 1) : 0;
  const activePair = pairs[safeIndex];

  const scrollTrack = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const nextIndex = ((safeIndex + direction) % count + count) % count;
    setActiveIndex(nextIndex);
    const cards = track.querySelectorAll<HTMLElement>("[data-ba-card]");
    const target = cards[nextIndex];
    if (target) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollTo({ left: target.offsetLeft, behavior: reduced ? "auto" : "smooth" });
    } else {
      track.scrollBy({ left: direction * track.clientWidth * 0.88, behavior: "auto" });
    }
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.querySelectorAll<HTMLElement>("[data-ba-card]"));
    if (cards.length === 0) return;
    const trackLeft = track.getBoundingClientRect().left;
    let bestIdx = 0;
    let bestDist = Number.POSITIVE_INFINITY;
    for (let i = 0; i < cards.length; i++) {
      const dist = Math.abs(cards[i].getBoundingClientRect().left - trackLeft);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }
    setActiveIndex((prev) => (prev === bestIdx ? prev : bestIdx));
  };

  const updateFromClientX = useCallback((clientX: number, cachedRect?: DOMRect | null) => {
    const rect = cachedRect ?? stageRef.current?.getBoundingClientRect() ?? null;
    if (!rect || rect.width <= 0) return;
    const nextPct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(clampPosition(nextPct));
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRectRef.current = event.currentTarget.getBoundingClientRect();
    setIsDragging(true);
    updateFromClientX(event.clientX, dragRectRef.current);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(event.clientX, dragRectRef.current);
  };

  const stopDragging = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    dragRectRef.current = null;
    setIsDragging(false);
  };

  const handleSliderKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 5;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setSliderPos((prev) => clampPosition(prev - step));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setSliderPos((prev) => clampPosition(prev + step));
    } else if (event.key === "Home") {
      event.preventDefault();
      setSliderPos(5);
    } else if (event.key === "End") {
      event.preventDefault();
      setSliderPos(95);
    }
  };

  const openInSlider = (index: number) => {
    setActiveIndex(index);
    setSliderPos(50);
    setViewMode("slider");
  };

  if (count === 0) return null;

  const activePreset =
    sliderPos >= 90
      ? "before"
      : sliderPos <= 10
        ? "after"
        : Math.abs(sliderPos - 50) <= 6
          ? "split"
          : null;

  return (
    <div className="min-w-0">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Choose before and after layout"
          className="inline-flex rounded-md border border-hairline bg-band-subtle p-1"
        >
          <button
            type="button"
            aria-pressed={viewMode === "grid"}
            onClick={() => setViewMode("grid")}
            className={`min-h-11 cursor-pointer rounded-sm px-3.5 text-sm font-bold transition-colors duration-150 ${
              viewMode === "grid"
                ? "bg-primary text-on-dark"
                : "text-ink hover:bg-paper"
            }`}
          >
            Side-by-side ({count})
          </button>
          <button
            type="button"
            aria-pressed={viewMode === "slider"}
            onClick={() => setViewMode("slider")}
            className={`min-h-11 cursor-pointer rounded-sm px-3.5 text-sm font-bold transition-colors duration-150 ${
              viewMode === "slider"
                ? "bg-primary text-on-dark"
                : "text-ink hover:bg-paper"
            }`}
          >
            Drag slider
          </button>
        </div>

        <p className="text-sm text-slate">
          {viewMode === "grid"
            ? "Tap any pair to drag and compare up close."
            : "Drag the handle or pick a room below."}
        </p>
      </div>

      {viewMode === "grid" ? (
        <>
          <div
            id={rowId}
            ref={trackRef}
            onScroll={handleTrackScroll}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                event.preventDefault();
                scrollTrack(1);
              } else if (event.key === "ArrowLeft") {
                event.preventDefault();
                scrollTrack(-1);
              }
            }}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 lg:grid-cols-3"
            data-work-photo="pairs"
            role="region"
            aria-label="Before and after photos"
            aria-describedby={`${rowId}-note`}
            tabIndex={0}
          >
            {pairs.map((pair, index) => {
              const title = pairTitle(pair);
              const addon = /optional add-ons/i.test(pair.label);
              return (
                <article
                  data-ba-card=""
                  className="w-11/12 shrink-0 snap-start rounded-lg border border-hairline bg-paper p-3.5 sm:w-3/4 md:w-auto"
                  key={pair.before.src}
                >
                  <div className="mb-2.5 flex items-baseline justify-between gap-2">
                    <Title className="text-base font-bold leading-snug text-ink">
                      {title}
                    </Title>
                    {addon ? (
                      <span className="shrink-0 rounded-sm border border-hairline bg-band-subtle px-2 py-0.5 text-xs font-bold text-slate">
                        Add-on
                      </span>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    onClick={() => openInSlider(index)}
                    aria-label={`Open ${title} in interactive before and after slider`}
                    className="group grid w-full cursor-pointer grid-cols-2 gap-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {(["before", "after"] as const).map((stage) => (
                      <div
                        className="relative aspect-4/5 overflow-hidden rounded-md border border-hairline bg-band-subtle sm:aspect-4/3"
                        key={stage}
                      >
                        <Image
                          src={pair[stage].src}
                          alt={pair[stage].alt}
                          fill
                          loading="lazy"
                          decoding="async"
                          sizes="(min-width: 1024px) 220px, 44vw"
                          className="object-cover transition-transform duration-200 group-hover:scale-105"
                        />
                        <span
                          className={`pointer-events-none absolute bottom-2 left-2 z-10 rounded-sm px-2.5 py-0.5 text-xs font-bold leading-tight ${
                            stage === "before"
                              ? "bg-ink/85 text-on-dark"
                              : "bg-primary text-on-dark"
                          }`}
                        >
                          {stage === "before" ? "Before" : "After"}
                        </span>
                      </div>
                    ))}
                  </button>
                </article>
              );
            })}
            {children}
          </div>

          {count > 1 ? (
            <div className="mt-3 flex items-center justify-between gap-3 md:hidden">
              <span className="text-sm font-bold tabular-nums text-slate">
                {safeIndex + 1} / {count} results
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous before and after result"
                  aria-controls={rowId}
                  onClick={() => scrollTrack(-1)}
                  className="grid h-11 w-11 cursor-pointer place-items-center rounded-md border border-hairline bg-paper text-ink transition-colors duration-150 hover:border-primary hover:text-primary"
                >
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-4 w-4">
                    <path d="M12.5 4.5 7 10l5.5 5.5" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="Next before and after result"
                  aria-controls={rowId}
                  onClick={() => scrollTrack(1)}
                  className="grid h-11 w-11 cursor-pointer place-items-center rounded-md border border-hairline bg-paper text-ink transition-colors duration-150 hover:border-primary hover:text-primary"
                >
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-4 w-4">
                    <path d="M7.5 4.5 13 10l-5.5 5.5" />
                  </svg>
                </button>
              </div>
            </div>
          ) : null}
        </>
      ) : activePair ? (
        <div className="space-y-4" data-work-photo="pairs">
          <div
            role="tablist"
            aria-label="Choose a room to compare"
            className="flex flex-nowrap gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible"
          >
            {pairs.map((pair, idx) => {
              const selected = idx === safeIndex;
              return (
                <button
                  key={pair.before.src}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveIndex(idx);
                    setSliderPos(50);
                  }}
                  className={`min-h-11 shrink-0 cursor-pointer rounded-md border px-3.5 text-sm font-bold whitespace-nowrap transition-colors duration-150 ${
                    selected
                      ? "border-primary bg-primary text-on-dark"
                      : "border-hairline bg-paper text-ink hover:border-primary hover:text-primary"
                  }`}
                >
                  {pairTitle(pair)}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            <div className="overflow-hidden rounded-lg border border-hairline bg-paper lg:col-span-8">
              <div
                ref={stageRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={stopDragging}
                onPointerCancel={stopDragging}
                className="relative aspect-4/3 w-full cursor-ew-resize touch-pan-y overflow-hidden bg-band-subtle select-none lg:aspect-16/10"
              >
                <div className="pointer-events-none absolute inset-0 h-full w-full select-none">
                  <Image
                    src={activePair.after.src}
                    alt={activePair.after.alt}
                    fill
                    sizes="(min-width: 1024px) 760px, 94vw"
                    className="pointer-events-none object-cover select-none"
                  />
                </div>
                <div
                  className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden select-none"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <Image
                    src={activePair.before.src}
                    alt={activePair.before.alt}
                    fill
                    sizes="(min-width: 1024px) 760px, 94vw"
                    className="pointer-events-none object-cover select-none"
                  />
                </div>

                <span
                  className={`pointer-events-none absolute top-3 left-3 z-10 rounded-sm bg-ink/85 px-2.5 py-1 text-xs font-bold text-on-dark transition-opacity duration-150 ${
                    sliderPos < 14 ? "opacity-0" : "opacity-100"
                  }`}
                >
                  Before
                </span>
                <span
                  className={`pointer-events-none absolute top-3 right-3 z-10 rounded-sm bg-primary px-2.5 py-1 text-xs font-bold text-on-dark transition-opacity duration-150 ${
                    sliderPos > 86 ? "opacity-0" : "opacity-100"
                  }`}
                >
                  After
                </span>

                <div
                  className="absolute inset-y-0 z-20 w-0.5 -translate-x-1/2 bg-paper"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div
                    role="slider"
                    tabIndex={0}
                    aria-label={`Compare ${pairTitle(activePair)} before and after cleaning`}
                    aria-valuemin={5}
                    aria-valuemax={95}
                    aria-valuenow={Math.round(sliderPos)}
                    onKeyDown={handleSliderKeyDown}
                    className={`absolute top-1/2 left-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 touch-none place-items-center rounded-md border-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      isDragging
                        ? "border-paper bg-primary text-on-dark"
                        : "border-primary bg-paper text-primary"
                    }`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.25}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-5 w-5"
                    >
                      <path d="m9 8-4 4 4 4" />
                      <path d="m15 8 4 4-4 4" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-hairline bg-paper p-5 lg:col-span-4">
              <div>
                <Title className="text-lg font-bold leading-snug text-ink">
                  {pairTitle(activePair)}
                </Title>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {activePair.label}
                </p>
              </div>
              <div
                role="group"
                aria-label="Comparison position"
                className="grid grid-cols-3 gap-1 rounded-md border border-hairline bg-band-subtle p-1"
              >
                <button
                  type="button"
                  onClick={() => setSliderPos(95)}
                  aria-pressed={activePreset === "before"}
                  className={`min-h-11 cursor-pointer rounded-sm px-2 text-sm font-bold transition-colors duration-150 ${
                    activePreset === "before"
                      ? "bg-primary text-on-dark"
                      : "text-ink hover:bg-paper"
                  }`}
                >
                  Before
                </button>
                <button
                  type="button"
                  onClick={() => setSliderPos(50)}
                  aria-pressed={activePreset === "split"}
                  className={`min-h-11 cursor-pointer rounded-sm px-2 text-sm font-bold tabular-nums transition-colors duration-150 ${
                    activePreset === "split"
                      ? "bg-primary text-on-dark"
                      : "text-ink hover:bg-paper"
                  }`}
                >
                  50 / 50
                </button>
                <button
                  type="button"
                  onClick={() => setSliderPos(5)}
                  aria-pressed={activePreset === "after"}
                  className={`min-h-11 cursor-pointer rounded-sm px-2 text-sm font-bold transition-colors duration-150 ${
                    activePreset === "after"
                      ? "bg-primary text-on-dark"
                      : "text-ink hover:bg-paper"
                  }`}
                >
                  After
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <p id={`${rowId}-note`} className="mt-4 text-sm leading-normal text-slate">
        Wear, hard-water etching, and deep staining on aged surfaces can remain.
      </p>
    </div>
  );
}
