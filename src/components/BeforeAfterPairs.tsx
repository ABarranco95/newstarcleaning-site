import Image from "next/image";
import type { ReactNode } from "react";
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
  "oven-buildup": "Oven interior",
  "cooktop-grates": "Gas cooktop and grates",
};

export default function BeforeAfterPairs({
  pairs,
  titleLevel: Title = "h3",
  children,
}: BeforeAfterPairsProps) {
  return (
    <div
      className="home-ba-grid"
      data-pair-count={pairs.length}
      data-work-photo="pairs"
    >
      {pairs.map((pair) => {
        const title =
          Object.entries(titles).find(([key]) => pair.before.src.includes(key))?.[1] ??
          pair.after.caption;
        return (
          <article className="home-ba-pair" key={pair.before.src}>
            <Title className="mb-2 text-[16px] font-bold text-ink lg:text-[18px]">
              {title}
            </Title>
            <div className="home-ba-pair-images">
              {(["before", "after"] as const).map((stage) => (
                <div key={stage} className="min-w-0">
                  <p className="mb-1 text-[14px] font-normal text-slate">
                    {stage === "before" ? "Before" : "After"}
                  </p>
                  <div className="home-comparison-image">
                    <Image
                      src={pair[stage].src}
                      alt={pair[stage].alt}
                      fill
                      sizes="(min-width: 1024px) 220px, 46vw"
                    />
                  </div>
                </div>
              ))}
            </div>
          </article>
        );
      })}
      {children}
    </div>
  );
}
