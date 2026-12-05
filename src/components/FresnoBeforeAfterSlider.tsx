"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState, type ReactNode } from "react";
import {
  cooktopGratesPair,
  ovenBuildupPair,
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
  detailLine: string;
  isLead?: boolean;
  beforeSrc?: string;
  beforeAlt?: string;
  afterSrc?: string;
  afterAlt?: string;
};

const SURFACE_TABS: readonly SurfaceTab[] = [
  {
    id: "shower-detail",
    tabLabel: "Shower glass",
    title: "Shower glass and tile",
    scopeLine: "Included in Deep and Move-Out cleaning",
    detailLine: "Hard-water film and soap buildup scrubbed from glass, grout lines, and trim.",
    isLead: true,
  },
  {
    id: "tub-surround",
    tabLabel: "Tub surround",
    title: "Tub and tile surround",
    scopeLine: "Included in Deep and Move-Out cleaning",
    detailLine: "Soap film, grout edges, and tub walls hand-scrubbed in one appointment.",
    beforeSrc: tubSurroundPair.before.src,
    beforeAlt: tubSurroundPair.before.alt,
    afterSrc: tubSurroundPair.after.src,
    afterAlt: tubSurroundPair.after.alt,
  },
  {
    id: "cooktop-grates",
    tabLabel: "Gas cooktop",
    title: "Gas cooktop and grates",
    scopeLine: "Included in Standard, Deep, and Move-Out",
    detailLine: "Burner grates, knobs, and enamel surface degreased and wiped clean.",
    beforeSrc: cooktopGratesPair.before.src,
    beforeAlt: cooktopGratesPair.before.alt,
    afterSrc: cooktopGratesPair.after.src,
    afterAlt: cooktopGratesPair.after.alt,
  },
  {
    id: "vent-detail",
    tabLabel: "Return vent",
    title: "Return-air vent cover",
    scopeLine: "Included in Deep and Move-Out cleaning",
    detailLine: "Dust-packed slats hand-washed and dried on reachable return registers.",
    beforeSrc: ventDetailPair.before.src,
    beforeAlt: ventDetailPair.before.alt,
    afterSrc: ventDetailPair.after.src,
    afterAlt: ventDetailPair.after.alt,
  },
  {
    id: "inside-oven",
    tabLabel: "Inside oven (+$45)",
    title: "Inside the oven",
    scopeLine: "Optional add-on, $45",
    detailLine: "Baked-on grease scrubbed from racks, oven floor, and interior door glass.",
    beforeSrc: ovenBuildupPair.before.src,
    beforeAlt: ovenBuildupPair.before.alt,
    afterSrc: ovenBuildupPair.after.src,
    afterAlt: ovenBuildupPair.after.alt,
  },
  {
    id: "empty-fridge",
    tabLabel: "Empty fridge (+$35)",
    title: "Refrigerator interior",
    scopeLine: "Optional add-on, $35",
    detailLine: "Empty shelves, crisper drawers, and door seals washed and dried.",
    beforeSrc: refrigeratorFullPair.before.src,
    beforeAlt: refrigeratorFullPair.before.alt,
    afterSrc: refrigeratorFullPair.after.src,
    afterAlt: refrigeratorFullPair.after.alt,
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

  const activeSurface = SURFACE_TABS.find((item) => item.id === activeId) ?? SURFACE_TABS[0];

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
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setPos((prev) => clampPosition(prev - 5));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setPos((prev) => clampPosition(prev + 5));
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
    pos >= 90 ? "before" : pos <= 10 ? "after" : Math.abs(pos - 50) <= 6 ? "split" : null;

  return (
    <div className="min-w-0 max-w-full space-y-6" data-testid="fresno-before-after-slider">
      {/* Architectural underline room tabs */}
      <div
        role="tablist"
        aria-label="Select cleaned surface to inspect"
        className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-hairline sm:flex-nowrap sm:overflow-x-auto sm:gap-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
              className={`-mb-px min-h-[44px] min-w-[44px] shrink-0 cursor-pointer border-b-2 px-1 py-2.5 text-[14px] whitespace-nowrap transition-colors ${
                selected
                  ? "border-navy font-bold text-navy"
                  : "border-transparent font-normal text-slate hover:border-slate hover:text-ink"
              }`}
            >
              {surface.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Split-reveal stage + editorial scope summary */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
        <div className="overflow-hidden rounded-[14px] border border-hairline bg-paper lg:col-span-8">
          <div
            ref={stageRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={stopDragging}
            onPointerCancel={stopDragging}
            className="relative aspect-[4/3] w-full cursor-ew-resize touch-pan-y overflow-hidden bg-band select-none lg:aspect-[16/10]"
          >
            {/* Base AFTER layer */}
            <div className="pointer-events-none absolute inset-0 h-full w-full select-none [&_img]:pointer-events-none [&_img]:object-cover [&_img]:select-none">
              {activeSurface.isLead ? (
                leadAfterImage
              ) : (
                <Image
                  src={activeSurface.afterSrc!}
                  alt={activeSurface.afterAlt!}
                  fill
                  sizes="(min-width: 1024px) 780px, 94vw"
                  className="pointer-events-none object-cover select-none"
                />
              )}
            </div>

            {/* Clipped BEFORE layer */}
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
                  sizes="(min-width: 1024px) 780px, 94vw"
                  className="pointer-events-none object-cover select-none"
                />
              )}
            </div>

            {/* Corner before/after indicators (6px radius) */}
            <span
              className={`pointer-events-none absolute top-3 left-3 z-10 rounded-[6px] bg-navy px-2.5 py-1 text-[14px] font-bold text-paper transition-opacity ${
                pos < 14 ? "opacity-0" : "opacity-100"
              }`}
            >
              Before
            </span>
            <span
              className={`pointer-events-none absolute top-3 right-3 z-10 rounded-[6px] border border-hairline bg-paper px-2.5 py-1 text-[14px] font-bold text-navy transition-opacity ${
                pos > 86 ? "opacity-0" : "opacity-100"
              }`}
            >
              After
            </span>

            {/* Vertical hairline + 44x44 scrub handle */}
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
                className="absolute top-1/2 left-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 touch-none place-items-center rounded-[10px] border-2 border-navy bg-paper text-navy focus-visible:outline-2 focus-visible:outline-gold"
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

        {/* Unboxed editorial details column */}
        <div className="flex flex-col justify-between gap-6 border-t border-hairline pt-6 lg:col-span-4">
          <div>
            <p className="text-[14px] font-bold text-navy">{activeSurface.scopeLine}</p>
            <h3 className="mt-2 text-[16px] font-bold text-ink lg:text-[18px]">{activeSurface.title}</h3>
            <p className="mt-2 text-[16px] leading-relaxed text-slate lg:text-[18px]">
              {activeSurface.detailLine}
            </p>

            <div className="mt-6">
              <span className="block text-[14px] font-bold text-slate">Quick view</span>
              <div
                role="group"
                aria-label="Quick comparison presets"
                className="mt-2 grid grid-cols-3 gap-2 rounded-[10px] border border-hairline bg-band p-1"
              >
                <button
                  type="button"
                  onClick={() => setPos(95)}
                  aria-pressed={activePreset === "before"}
                  className={`min-h-[44px] min-w-[44px] cursor-pointer rounded-[6px] px-2.5 py-1 text-[14px] transition-colors ${
                    activePreset === "before"
                      ? "bg-navy font-bold text-paper"
                      : "font-normal text-slate hover:text-ink"
                  }`}
                >
                  Before
                </button>
                <button
                  type="button"
                  onClick={() => setPos(50)}
                  aria-pressed={activePreset === "split"}
                  className={`min-h-[44px] min-w-[44px] cursor-pointer rounded-[6px] px-2.5 py-1 text-[14px] transition-colors ${
                    activePreset === "split"
                      ? "bg-navy font-bold text-paper"
                      : "font-normal text-slate hover:text-ink"
                  }`}
                >
                  50 / 50
                </button>
                <button
                  type="button"
                  onClick={() => setPos(5)}
                  aria-pressed={activePreset === "after"}
                  className={`min-h-[44px] min-w-[44px] cursor-pointer rounded-[6px] px-2.5 py-1 text-[14px] transition-colors ${
                    activePreset === "after"
                      ? "bg-navy font-bold text-paper"
                      : "font-normal text-slate hover:text-ink"
                  }`}
                >
                  After
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-hairline pt-4">
            <div className="mb-4 grid grid-cols-5 gap-2">
              {SURFACE_TABS.filter((item) => !item.isLead).map((surface) => {
                const selected = surface.id === activeSurface.id;
                return (
                  <button
                    key={surface.id}
                    type="button"
                    onClick={() => selectSurface(surface.id)}
                    aria-label={`Inspect ${surface.title}`}
                    className={`relative min-h-[44px] min-w-[44px] aspect-[4/3] cursor-pointer overflow-hidden rounded-[6px] border transition-opacity ${
                      selected
                        ? "border-navy opacity-100"
                        : "border-hairline opacity-80 hover:border-navy hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={surface.afterSrc!}
                      alt={surface.afterAlt!}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
            <Link
              href="/our-work"
              className="inline-flex min-h-[44px] items-center text-[16px] font-bold text-navy underline underline-offset-4 hover:text-ink lg:text-[18px]"
            >
              See all 14 job photos
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
