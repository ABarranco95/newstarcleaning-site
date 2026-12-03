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
    <div className="home-ba-grid" data-work-photo="pairs">
      {pairs.map((pair) => {
        const title =
          Object.entries(titles).find(([key]) => pair.before.src.includes(key))?.[1] ??
          pair.after.caption;
        const addon = /optional add-ons/i.test(pair.label);
        return (
          <article className="home-ba-pair" key={pair.before.src}>
            <div className="home-ba-pair-images">
              {(["before", "after"] as const).map((stage) => (
                <div className="home-comparison-image" key={stage}>
                  <Image
                    src={pair[stage].src}
                    alt={pair[stage].alt}
                    fill
                    sizes="(min-width: 1024px) 220px, 46vw"
                  />
                  <span className="home-ba-tag">
                    {stage === "before" ? "Before" : "After"}
                  </span>
                  {addon ? (
                    <span className="home-ba-tag home-ba-addon">Add-on</span>
                  ) : null}
                </div>
              ))}
            </div>
            <div className="home-ba-pair-label">
              <Title>{title}</Title>
            </div>
          </article>
        );
      })}
      {children}
    </div>
  );
}
