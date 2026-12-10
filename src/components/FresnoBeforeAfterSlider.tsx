"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState, type ReactNode } from "react";
import {
  acVentPair,
  fridgeInteriorPair,
  luxuryBathPair,
  moveoutKitchenPair,
  showerPanPair,
  verifiedOvenPair,
} from "@/lib/realWorkPhotos";

export interface FresnoBeforeAfterSliderProps {
  leadBeforeImage?: ReactNode;
  leadAfterImage?: ReactNode;
  showFooterLink?: boolean;
}

type SurfaceTab = {
  id: string;
  tabLabel: string;
  title: string;
  scopeLine: string;
  isLead?: boolean;
  beforeSrc: string;
  beforeAlt: string;
  afterSrc: string;
  afterAlt: string;
  summary: string;
};

const SURFACE_TABS: readonly SurfaceTab[] = [
  {
    id: "shower-detail",
    tabLabel: "Shower",
    title: "Shower glass and tile",
    scopeLine: "Included in Deep and Move-Out",
    isLead: true,
    beforeSrc: "/photos/before1.jpg",
    beforeAlt: "Shower before a New Star deep cleaning",
    afterSrc: "/photos/after1.jpg",
    afterAlt: "The same shower after a New Star deep cleaning",
    summary:
      "Mineral buildup and soap residue scrubbed from shower glass and surround tile. Permanent hard-water etching on aged glass can remain.",
  },
  {
    id: "shower-pan",
    tabLabel: "Shower pan",
    title: "Walk-in shower pan & tile",
    scopeLine: "Included in Deep and Move-Out",
    beforeSrc: showerPanPair.before.src,
    beforeAlt: showerPanPair.before.alt,
    afterSrc: showerPanPair.after.src,
    afterAlt: showerPanPair.after.alt,
    summary:
      "Rust staining and pink soap scum scrubbed from white subway tile walls and shower floor.",
  },
  {
    id: "luxury-bath",
    tabLabel: "Primary bath",
    title: "Primary bath glass & tub",
    scopeLine: "Included in Deep and Move-Out",
    beforeSrc: luxuryBathPair.before.src,
    beforeAlt: luxuryBathPair.before.alt,
    afterSrc: luxuryBathPair.after.src,
    afterAlt: luxuryBathPair.after.alt,
    summary:
      "Hard-water spotting cleared from frameless glass and freestanding tub basin.",
  },
  {
    id: "moveout-kitchen",
    tabLabel: "Kitchen",
    title: "Kitchen counters & tile floor",
    scopeLine: "Included in Standard, Deep, and Move-Out",
    beforeSrc: moveoutKitchenPair.before.src,
    beforeAlt: moveoutKitchenPair.before.alt,
    afterSrc: moveoutKitchenPair.after.src,
    afterAlt: moveoutKitchenPair.after.alt,
    summary:
      "Cabinet fronts, stainless appliance exteriors, countertops, and tile floors degreased and mopped.",
  },
  {
    id: "vent-cover",
    tabLabel: "AC Vent",
    title: "Return-air vent cover",
    scopeLine: "Included in Deep and Move-Out",
    beforeSrc: acVentPair.before.src,
    beforeAlt: acVentPair.before.alt,
    afterSrc: acVentPair.after.src,
    afterAlt: acVentPair.after.alt,
    summary:
      "Reachable return-air grille and vent louvers cleared of heavy settled dust.",
  },
  {
    id: "inside-oven",
    tabLabel: "Oven",
    title: "Inside the oven",
    scopeLine: "Optional add-on",
    beforeSrc: verifiedOvenPair.before.src,
    beforeAlt: verifiedOvenPair.before.alt,
    afterSrc: verifiedOvenPair.after.src,
    afterAlt: verifiedOvenPair.after.alt,
    summary:
      "Baked-on grease and residue scrubbed from interior oven floor, door glass, and racks. Wear and staining on aged surfaces can remain.",
  },
  {
    id: "empty-fridge",
    tabLabel: "Fridge",
    title: "Empty refrigerator interior",
    scopeLine: "Optional add-on",
    beforeSrc: fridgeInteriorPair.before.src,
    beforeAlt: fridgeInteriorPair.before.alt,
    afterSrc: fridgeInteriorPair.after.src,
    afterAlt: fridgeInteriorPair.after.alt,
    summary:
      "Empty shelves, door bins, and crisper drawers washed and wiped dry. Appliance interiors are optional add-ons.",
  },
] as const;

function clampPosition(value: number): number {
  return Math.min(95, Math.max(5, value));
}

export default function FresnoBeforeAfterSlider({
  leadBeforeImage,
  leadAfterImage,
  showFooterLink = true,
}: FresnoBeforeAfterSliderProps) {
  const [activeId, setActiveId] = useState<string>(SURFACE_TABS[0].id);
  const [pos, setPos] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragRectRef = useRef<DOMRect | null>(null);

  const activeSurface =
    SURFACE_TABS.find((item) => item.id === activeId) ?? SURFACE_TABS[0];

  const updateFromClientX = useCallback((clientX: number, cachedRect?: DOMRect | null) => {
    const rect = cachedRect ?? stageRef.current?.getBoundingClientRect() ?? null;
    if (!rect || rect.width <= 0) return;
    const nextPct = ((clientX - rect.left) / rect.width) * 100;
    setPos(clampPosition(nextPct));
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
      setPos((prev) => clampPosition(prev - step));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setPos((prev) => clampPosition(prev + step));
    } else if (event.key === "Home") {
      event.preventDefault();
      setPos(5);
    } else if (event.key === "End") {
      event.preventDefault();
      setPos(95);
    }
  };

  const selectSurface = (id: string) => {
    setActiveId(id);
    setPos(50);
  };

  const activePreset =
    pos >= 90
      ? "before"
      : pos <= 10
        ? "after"
        : Math.abs(pos - 50) <= 6
          ? "split"
          : null;

  return (
    <div className="min-w-0 max-w-full space-y-6" data-testid="fresno-before-after-slider">
      <div
        role="tablist"
        aria-label="Room and surface comparison tabs"
        className="ns-scroll-tabs flex max-w-full flex-nowrap items-center gap-6 overflow-x-auto border-b border-hairline sm:gap-8"
      >
        {SURFACE_TABS.map((surface) => {
          const selected = surface.id === activeSurface.id;
          return (
            <button
              key={surface.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => selectSurface(surface.id)}
              className={`-mb-px inline-flex min-h-12 shrink-0 cursor-pointer items-center border-b-2 px-1 text-base whitespace-nowrap transition-colors duration-150 ${
                selected
                  ? "border-primary font-bold text-primary"
                  : "border-transparent font-normal text-slate hover:border-slate hover:text-ink"
              }`}
            >
              {surface.tabLabel}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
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
              {activeSurface.isLead && leadAfterImage ? (
                leadAfterImage
              ) : (
                <Image
                  src={activeSurface.afterSrc}
                  alt={activeSurface.afterAlt}
                  fill
                  sizes="(min-width: 1024px) 780px, 94vw"
                  className="pointer-events-none object-cover select-none"
                  {...(activeSurface.isLead
                    ? { priority: true }
                    : { loading: "lazy", decoding: "async" })}
                />
              )}
            </div>

            <div
              className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden select-none"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            >
              {activeSurface.isLead && leadBeforeImage ? (
                leadBeforeImage
              ) : (
                <Image
                  src={activeSurface.beforeSrc}
                  alt={activeSurface.beforeAlt}
                  fill
                  sizes="(min-width: 1024px) 780px, 94vw"
                  className="pointer-events-none object-cover select-none"
                  {...(activeSurface.isLead
                    ? { priority: true }
                    : { loading: "lazy", decoding: "async" })}
                />
              )}
            </div>

            <span
              className={`pointer-events-none absolute top-3 left-3 z-10 rounded-sm bg-ink/80 px-2.5 py-1 text-sm font-bold leading-snug text-on-dark backdrop-blur-sm transition-opacity duration-150 ${
                pos < 14 ? "opacity-0" : "opacity-100"
              }`}
            >
              Before
            </span>
            <span
              className={`pointer-events-none absolute top-3 right-3 z-10 rounded-sm border border-hairline bg-paper px-2.5 py-1 text-sm font-bold leading-snug text-primary transition-opacity duration-150 ${
                pos > 86 ? "opacity-0" : "opacity-100"
              }`}
            >
              After
            </span>

            <div
              className="absolute inset-y-0 z-20 w-0.5 -translate-x-1/2 bg-paper"
              style={{ left: `${pos}%` }}
            >
              <div
                role="slider"
                tabIndex={0}
                aria-label={`Compare ${activeSurface.title} before and after cleaning`}
                aria-valuemin={5}
                aria-valuemax={95}
                aria-valuenow={Math.round(pos)}
                onKeyDown={handleSliderKeyDown}
                className={`absolute top-1/2 left-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 touch-none place-items-center rounded-md border-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isDragging
                    ? "scale-95 border-paper bg-primary text-on-dark"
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

        <div className="flex flex-col justify-between gap-6 border-t-2 border-primary pt-5 lg:col-span-4">
          <div>
            <p className="text-sm font-bold leading-normal text-primary">
              {activeSurface.scopeLine}
            </p>
            <h3 className="mt-1.5 text-xl font-bold leading-snug text-ink">
              {activeSurface.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-ink">
              {activeSurface.summary}
            </p>

            <div className="mt-6">
              <div
                role="group"
                aria-label="Comparison position"
                className="grid grid-cols-3 gap-1 rounded-md border border-hairline bg-band-subtle p-1"
              >
                <button
                  type="button"
                  onClick={() => setPos(95)}
                  aria-pressed={activePreset === "before"}
                  className={`min-h-12 cursor-pointer rounded-sm px-3 text-sm font-bold transition-colors duration-150 ${
                    activePreset === "before"
                      ? "bg-primary text-on-dark"
                      : "text-ink hover:bg-paper"
                  }`}
                >
                  Before
                </button>
                <button
                  type="button"
                  onClick={() => setPos(50)}
                  aria-pressed={activePreset === "split"}
                  className={`min-h-12 cursor-pointer rounded-sm px-3 text-sm font-bold tabular-nums transition-colors duration-150 ${
                    activePreset === "split"
                      ? "bg-primary text-on-dark"
                      : "text-ink hover:bg-paper"
                  }`}
                >
                  50 / 50
                </button>
                <button
                  type="button"
                  onClick={() => setPos(5)}
                  aria-pressed={activePreset === "after"}
                  className={`min-h-12 cursor-pointer rounded-sm px-3 text-sm font-bold transition-colors duration-150 ${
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

          {showFooterLink ? (
            <div className="border-t border-hairline pt-4">
              <Link
                href="/our-work"
                className="inline-flex min-h-12 items-center text-base font-bold text-primary underline underline-offset-4 hover:text-ink"
              >
                See all real job photos
              </Link>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
