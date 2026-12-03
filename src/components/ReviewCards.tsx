import { GoogleGMark, StarRow } from "@/components/Icon";
import { reviewsFor, type GoogleReview, type ReviewTopic } from "@/lib/googleReviews";

interface ReviewCardsProps {
  reviews?: GoogleReview[];
  topic?: ReviewTopic;
  count?: number;
  showRating?: boolean;
  lead?: boolean;
}

export default function ReviewCards({
  reviews,
  topic = "home",
  count = 3,
  showRating = true,
  lead = false,
}: ReviewCardsProps) {
  const list = reviews ?? reviewsFor(topic, count);
  return (
    <div
      className={`ns-reviews${lead ? " ns-reviews-lead" : ""}`}
      role="region"
      aria-label="Customer reviews"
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
  );
}
