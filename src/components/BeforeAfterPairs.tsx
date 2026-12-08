"use client";

import Image from "next/image";
import { useId, type ReactNode } from "react";
import type { RealWorkPair } from "@/lib/realWorkPhotos";

interface BeforeAfterPairsProps {
  pairs: RealWorkPair[];
  titleLevel?: "h3";
  children?: ReactNode;
}

const titles: Record<string, string> = {
  "vent-detail": "Return-air vent",
  "tub-surround": "Tub and tile surround",
  "refrigerator-full": "Refrigerator interior",
  "oven-interior": "Oven interior",
  "shower-detail": "Shower caddies",
  "refrigerator-detail": "Refrigerator detail",
};

export default function BeforeAfterPairs({
  pairs,
  titleLevel: Title = "h3",
  children,
}: BeforeAfterPairsProps) {
  const rowId = useId();

  return (
    <div>
      <div
        id={rowId}
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        data-work-photo="pairs"
        role="region"
        aria-label="Before and after photos"
        aria-describedby={`${rowId}-note`}
      >
        {pairs.map((pair) => {
          const title =
            Object.entries(titles).find(([key]) => pair.before.src.includes(key))?.[1] ??
            pair.after.caption;
          const addon = /optional add-ons/i.test(pair.label);
          return (
            <article
              className="min-w-0 border-t border-hairline pt-4"
              key={pair.before.src}
            >
              <div className="mb-3 flex items-baseline justify-between gap-3">
                <Title className="text-base font-bold leading-snug text-ink">
                  {title}
                </Title>
                {addon ? (
                  <span className="shrink-0 text-sm font-normal text-slate">
                    Optional add-on
                  </span>
                ) : null}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {(["before", "after"] as const).map((stage) => (
                  <div
                    className="relative aspect-4/3 overflow-hidden rounded-lg border border-hairline bg-band-subtle"
                    key={stage}
                  >
                    <Image
                      src={pair[stage].src}
                      alt={pair[stage].alt}
                      fill
                      loading="lazy"
                      decoding="async"
                      sizes="(min-width: 1024px) 220px, 46vw"
                      className="object-cover"
                    />
                    <span
                      className={`pointer-events-none absolute top-2 left-2 z-10 rounded-sm px-2.5 py-0.5 text-xs font-bold leading-tight ${
                        stage === "before"
                          ? "bg-ink/80 text-on-dark backdrop-blur-sm"
                          : "border border-hairline bg-paper text-primary"
                      }`}
                    >
                      {stage === "before" ? "Before" : "After"}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          );
        })}
        {children}
      </div>
      <p id={`${rowId}-note`} className="mt-4 text-sm leading-normal text-slate">
        Wear, hard-water etching, and deep staining on aged surfaces can remain.
      </p>
    </div>
  );
}
