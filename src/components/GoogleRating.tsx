import { GoogleGMark, StarRow } from "@/components/Icon";
import { googleRating } from "@/lib/googleRating";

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
