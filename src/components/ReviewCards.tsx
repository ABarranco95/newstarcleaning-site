import { GoogleGMark, StarRow } from "@/components/Icon";
import { reviewsFor, type GoogleReview, type ReviewTopic } from "@/lib/googleReviews";

interface ReviewCardsProps {
  reviews?: GoogleReview[];
  topic?: ReviewTopic;
  count?: number;
  showRating?: boolean;
  lead?: boolean;
}

// Verbatim Google review cards. Below 768px the list becomes a horizontal scroll-snap
// rail (86% cards with a peek of the next); 2 and 3 column grids above. Quotes render
// uncut, with a monogram avatar and no review-count claims.
export default function ReviewCards({
  reviews,
  topic = "home",
  count = 3,
  showRating = true,
  lead = false,
}: ReviewCardsProps) {
  const list = reviews ?? reviewsFor(topic, count);
  return (
    <>
      <div
        className={`ns-reviews${lead ? " ns-reviews-lead" : ""}`}
        role="region"
        aria-label="Customer reviews"
        tabIndex={0}
      >
        {list.map((review) => {
          const initial = review.author.trim().charAt(0).toUpperCase() || "C";
          return (
            <figure key={review.id} className="ns-review" data-review-id={review.id}>
              <div className="ns-review-top">
                {showRating ? <StarRow /> : <span />}
                <GoogleGMark />
              </div>
              <blockquote>
                <p>&ldquo;{review.text}&rdquo;</p>
              </blockquote>
              <figcaption>
                <div className="ns-review-author-row">
                  <span className="ns-review-avatar" aria-hidden="true">
                    {initial}
                  </span>
                  <div className="ns-review-meta">
                    <strong>{review.author}</strong>
                    <span className="ns-review-service">Google review, {review.label}</span>
                  </div>
                </div>
                {showRating ? <span className="ns-sr">Rated 5 out of 5</span> : null}
              </figcaption>
            </figure>
          );
        })}
      </div>
      {list.length > 1 ? (
        <p className="ns-reviews-hint" aria-hidden="true">
          Swipe to read more
        </p>
      ) : null}
    </>
  );
}
