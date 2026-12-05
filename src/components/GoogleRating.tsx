import type { ReactNode } from "react";
import { GoogleGMark, StarRow } from "@/components/Icon";
import { googleRating } from "@/lib/googleRating";

export function HeroProofChip({ children }: { children?: ReactNode }) {
  return (
    <span className="nsc-hero-badge">
      <svg
        className="nsc-hero-badge-star"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M10 1.3l2.62 5.31 5.86.85-4.24 4.13 1 5.84L10 14.67l-5.24 2.76 1-5.84L1.52 7.46l5.86-.85L10 1.3z" />
      </svg>
      {children ?? (
        <span>
          {googleRating.score} on Google <span className="nsc-hero-badge-sep">·</span> Liability insured
        </span>
      )}
    </span>
  );
}

interface GoogleRatingProps {
  onDark?: boolean;
  prominent?: boolean;
  rated?: boolean;
  srOnly?: boolean;
  showClientProof?: boolean;
}

export default function GoogleRating({
  onDark = false,
  prominent = false,
  srOnly = false,
  showClientProof = false,
}: GoogleRatingProps) {
  return (
    <span
      data-review-proof
      className={
        srOnly
          ? "ns-sr"
          : `ns-rating${onDark ? " ns-rating-dark" : ""}${prominent ? " ns-rating-lg" : ""}`
      }
    >
      <span className="ns-sr">
        Rated {googleRating.score} out of {googleRating.scale} on Google
        {showClientProof ? `, ${googleRating.clientProof}` : ""}.{" "}
      </span>
      {!srOnly ? (
        <span className="ns-rating-badge" aria-hidden="true">
          <span className="ns-rating-head">
            <GoogleGMark className="ns-rating-g" />
            <strong className="ns-rating-score">{googleRating.score}</strong>
            <StarRow className="ns-stars ns-rating-stars" />
          </span>
          <span className="ns-rating-label">
            {showClientProof ? `Rated on Google, ${googleRating.clientProof}` : "Rated on Google"}
          </span>
        </span>
      ) : null}
    </span>
  );
}
