"use client";

import Image from "next/image";
import { useCallback, useState } from "react";

export type BeforeAfterItem = {
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  label?: string;
};

/**
 * Restrained before/after switcher for real New Star job photos.
 */
export default function BeforeAfterCarousel({
  items,
}: {
  items?: BeforeAfterItem[];
}) {
  const [index, setIndex] = useState(0);
  const [showAfter, setShowAfter] = useState(true);
  const count = items?.length ?? 0;

  const go = useCallback(
    (dir: 1 | -1) => {
      setIndex((i) => (i + dir + count) % count);
      setShowAfter(true);
    },
    [count],
  );

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (count <= 1 || e.target !== e.currentTarget) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
  };

  if (!count) return null;
  const item = items![index];
  const current = showAfter ? item.after : item.before;

  const segmentClass = (active: boolean) =>
    `min-h-[44px] min-w-[44px] flex-1 rounded-[6px] px-3 text-[14px] font-bold transition-colors ${
      active
        ? "bg-navy text-paper"
        : "bg-transparent text-slate hover:text-ink"
    }`;

  return (
    <div
      onKeyDown={onKeyDown}
      tabIndex={count > 1 ? 0 : undefined}
      role="group"
      aria-roledescription="carousel"
      aria-label={`Before and after comparison, result ${index + 1} of ${count}`}
      className="overflow-hidden rounded-[14px] border border-hairline bg-paper focus-visible:outline-2 focus-visible:outline-gold"
    >
      <button
        type="button"
        onClick={() => setShowAfter((s) => !s)}
        aria-label={showAfter ? "Show the before photo" : "Show the after photo"}
        className="relative block aspect-[4/3] w-full cursor-pointer bg-band"
      >
        <Image
          src={current.src}
          alt={current.alt}
          fill
          sizes="(min-width: 768px) 480px, 92vw"
          className="object-cover"
        />
        <span className="absolute left-3 top-3 rounded-[6px] bg-navy px-2.5 py-1 text-[14px] font-bold text-paper">
          {showAfter ? "After" : "Before"}
        </span>
      </button>

      <div className="flex flex-wrap items-center gap-3 px-4 py-3">
        <div
          className="flex flex-1 gap-2 rounded-[10px] border border-hairline bg-band p-1"
          role="group"
          aria-label="Choose before or after photo"
        >
          <button
            type="button"
            aria-pressed={!showAfter}
            onClick={() => setShowAfter(false)}
            className={segmentClass(!showAfter)}
          >
            Before
          </button>
          <button
            type="button"
            aria-pressed={showAfter}
            onClick={() => setShowAfter(true)}
            className={segmentClass(showAfter)}
          >
            After
          </button>
        </div>

        {count > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous result"
              className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-hairline text-ink transition-colors hover:border-navy hover:text-navy"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <span className="min-w-10 text-center text-[14px] font-bold text-slate tabular-nums">
              {index + 1} / {count}
            </span>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next result"
              className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-hairline text-ink transition-colors hover:border-navy hover:text-navy"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
