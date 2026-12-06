"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState, type ReactNode } from "react";
import {
  cooktopGratesPair,
  ovenInteriorPair,
  refrigeratorFullPair,
  tubSurroundPair,
  ventDetailPair,
} from "@/lib/realWorkPhotos";

export interface FresnoBeforeAfterSliderProps {
  leadBeforeImage: ReactNode;
  leadAfterImage: ReactNode;
}

type SurfaceTab = {
  id: string;
  tabLabel: string;
  title: string;
  scopeLine: string;
  isLead?: boolean;
  beforeSrc?: string;
  beforeAlt?: string;
  afterSrc?: string;
  afterAlt?: string;
  summary: string;
};

const SURFACE_TABS: readonly SurfaceTab[] = [
  {
    id: "shower-detail",
    tabLabel: "Shower",
    title: "Shower glass and tile",
    scopeLine: "Included in Deep and Move-Out",
    isLead: true,
    summary:
      "Mineral buildup and soap residue scrubbed from shower glass and surround tile. Permanent hard-water etching on aged glass can remain.",
  },
  {
    id: "tub-surround",
    tabLabel: "Tub",
    title: "Tub and tile surround",
    scopeLine: "Included in Deep and Move-Out",
    beforeSrc: tubSurroundPair.before.src,
    beforeAlt: tubSurroundPair.before.alt,
    afterSrc: tubSurroundPair.after.src,
    afterAlt: tubSurroundPair.after.alt,
    summary:
      "Reachable tub walls, grout lines, and ledges scrubbed free of everyday buildup.",
  },
  {
    id: "cooktop-grates",
    tabLabel: "Cooktop",
    title: "Gas cooktop and grates",
    scopeLine: "Included in Standard, Deep, and Move-Out",
    beforeSrc: cooktopGratesPair.before.src,
    beforeAlt: cooktopGratesPair.before.alt,
    afterSrc: cooktopGratesPair.after.src,
    afterAlt: cooktopGratesPair.after.alt,
    summary:
      "Cooktop enamel, removable burner grates, and control knobs degreased during a residential visit.",
  },
  {
    id: "vent-cover",
    tabLabel: "Vent",
    title: "Return-air vent cover",
    scopeLine: "Included in Deep and Move-Out",
    beforeSrc: ventDetailPair.before.src,
    beforeAlt: ventDetailPair.before.alt,
    afterSrc: ventDetailPair.after.src,
    afterAlt: ventDetailPair.after.alt,
    summary:
      "Reachable return-air grille and vent louvers cleared of heavy settled dust.",
  },
  {
    id: "inside-oven",
    tabLabel: "Oven",
    title: "Inside the oven",
    scopeLine: "Optional add-on ($45)",
    beforeSrc: ovenInteriorPair.before.src,
    beforeAlt: ovenInteriorPair.before.alt,
    afterSrc: ovenInteriorPair.after.src,
    afterAlt: ovenInteriorPair.after.alt,
    summary:
      "Baked-on grease and residue scrubbed from interior oven floor and racks. Wear and staining on aged surfaces can remain.",
  },
  {
    id: "empty-fridge",
    tabLabel: "Fridge",
    title: "Empty refrigerator interior",
    scopeLine: "Optional add-on ($35)",
    beforeSrc: refrigeratorFullPair.before.src,
    beforeAlt: refrigeratorFullPair.before.alt,
    afterSrc: refrigeratorFullPair.after.src,
    afterAlt: refrigeratorFullPair.after.alt,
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
}: FresnoBeforeAfterSliderProps) {
  const [activeId, setActiveId] = useState<string>(SURFACE_TABS[0].id);
  const [pos, setPos] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const activeSurface =
    SURFACE_TABS.find((item) => item.id === activeId) ?? SURFACE_TABS[0];

  const updateFromClientX = useCallback((clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const nextPct = ((clientX - rect.left) / rect.width) * 100;
    setPos(clampPosition(nextPct));
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(event.clientX);
  };

  const stopDragging = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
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
        className="flex max-w-full flex-wrap items-center gap-x-4 gap-y-1 border-b border-[#E0E4EA] sm:flex-nowrap sm:gap-8 sm:overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
              className={`-mb-px inline-flex min-h-[48px] shrink-0 cursor-pointer items-center border-b-2 px-1 text-[16px] whitespace-nowrap transition-[border-color,color] duration-120 ${
                selected
                  ? "border-[#0E2A4D] font-bold text-[#0E2A4D]"
                  : "border-transparent font-normal text-[#525D6E] hover:border-[#525D6E] hover:text-[#111927]"
              }`}
            >
              {surface.tabLabel}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
        <div className="overflow-hidden rounded-[var(--radius-lg,14px)] border border-[#E0E4EA] bg-[#FFFFFF] lg:col-span-8">
          <div
            ref={stageRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={stopDragging}
            onPointerCancel={stopDragging}
            className="relative aspect-[4/3] w-full cursor-ew-resize touch-pan-y overflow-hidden bg-[#F1F3F5] select-none lg:aspect-[16/10]"
          >
            <div className="pointer-events-none absolute inset-0 h-full w-full select-none [&_img]:pointer-events-none [&_img]:object-cover [&_img]:select-none">
              {activeSurface.isLead ? (
                leadAfterImage
              ) : (
                <Image
                  src={activeSurface.afterSrc!}
                  alt={activeSurface.afterAlt!}
                  fill
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 1024px) 780px, 94vw"
                  className="pointer-events-none object-cover select-none"
                />
              )}
            </div>

            <div
              className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden select-none [&_img]:pointer-events-none [&_img]:object-cover [&_img]:select-none"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            >
              {activeSurface.isLead ? (
                leadBeforeImage
              ) : (
                <Image
                  src={activeSurface.beforeSrc!}
                  alt={activeSurface.beforeAlt!}
                  fill
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 1024px) 780px, 94vw"
                  className="pointer-events-none object-cover select-none"
                />
              )}
            </div>

            <span
              className={`pointer-events-none absolute top-3 left-3 z-10 rounded-[var(--radius-sm,6px)] bg-[#0E2A4D] px-2.5 py-1 text-[13px] font-bold leading-[1.3] text-[#FFFFFF] transition-opacity duration-120 ${
                pos < 14 ? "opacity-0" : "opacity-100"
              }`}
            >
              Before
            </span>
            <span
              className={`pointer-events-none absolute top-3 right-3 z-10 rounded-[var(--radius-sm,6px)] border border-[#E0E4EA] bg-[#FFFFFF] px-2.5 py-1 text-[13px] font-bold leading-[1.3] text-[#0E2A4D] transition-opacity duration-120 ${
                pos > 86 ? "opacity-0" : "opacity-100"
              }`}
            >
              After
            </span>

            <div
              className="absolute inset-y-0 z-20 w-0.5 -translate-x-1/2 bg-[#FFFFFF]"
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
                className={`absolute top-1/2 left-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 touch-none place-items-center rounded-[var(--radius-md,10px)] border-2 transition-[transform,background-color,color] duration-120 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A524] ${
                  isDragging
                    ? "scale-[0.985] border-[#FFFFFF] bg-[#0E2A4D] text-[#FFFFFF]"
                    : "border-[#0E2A4D] bg-[#FFFFFF] text-[#0E2A4D]"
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

        <div className="flex flex-col justify-between gap-6 border-t-2 border-[#0E2A4D] pt-5 lg:col-span-4">
          <div>
            <p className="text-[14px] font-normal leading-[1.45] text-[#525D6E]">
              {activeSurface.scopeLine}
            </p>
            <h3 className="mt-1.5 text-[20px] font-bold leading-[1.3] text-[#111927]">
              {activeSurface.title}
            </h3>
            <p className="mt-3 text-[16px] leading-[1.55] text-[#111927]">
              {activeSurface.summary}
            </p>

            <div className="mt-6">
              <div
                role="group"
                aria-label="Comparison position"
                className="grid grid-cols-3 gap-1 rounded-[var(--radius-md,10px)] border border-[#E0E4EA] bg-[#F1F3F5] p-1"
              >
                <button
                  type="button"
                  onClick={() => setPos(95)}
                  aria-pressed={activePreset === "before"}
                  className={`min-h-[48px] cursor-pointer rounded-[var(--radius-sm,6px)] px-3 text-[14px] font-bold transition-[background-color,color] duration-120 ${
                    activePreset === "before"
                      ? "bg-[#0E2A4D] text-[#FFFFFF]"
                      : "text-[#111927] hover:bg-[#FFFFFF]"
                  }`}
                >
                  Before
                </button>
                <button
                  type="button"
                  onClick={() => setPos(50)}
                  aria-pressed={activePreset === "split"}
                  className={`min-h-[48px] cursor-pointer rounded-[var(--radius-sm,6px)] px-3 text-[14px] font-bold tabular-nums transition-[background-color,color] duration-120 ${
                    activePreset === "split"
                      ? "bg-[#0E2A4D] text-[#FFFFFF]"
                      : "text-[#111927] hover:bg-[#FFFFFF]"
                  }`}
                >
                  50 / 50
                </button>
                <button
                  type="button"
                  onClick={() => setPos(5)}
                  aria-pressed={activePreset === "after"}
                  className={`min-h-[48px] cursor-pointer rounded-[var(--radius-sm,6px)] px-3 text-[14px] font-bold transition-[background-color,color] duration-120 ${
                    activePreset === "after"
                      ? "bg-[#0E2A4D] text-[#FFFFFF]"
                      : "text-[#111927] hover:bg-[#FFFFFF]"
                  }`}
                >
                  After
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-[#E0E4EA] pt-4">
            <Link
              href="/our-work"
              className="inline-flex min-h-[48px] items-center text-[16px] font-bold text-[#0E2A4D] underline underline-offset-4 hover:text-[#111927]"
            >
              See all real job photos
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
