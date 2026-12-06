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
      className={`ns-reviews${lead ? " ns-reviews-lead" : ""} !grid !grid-cols-1 md:!grid-cols-3 !gap-0 !overflow-visible !pb-0 border-y border-[#E0E4EA] bg-[#FFFFFF] divide-y md:divide-y-0 md:divide-x divide-[#E0E4EA]`}
      role="region"
      aria-label="Customer reviews"
      tabIndex={0}
    >
      {list.map((review, index) => {
        const initial = review.author.trim().charAt(0).toUpperCase() || "C";
        return (
          <figure
            key={review.id}
            className={`ns-review${lead && index === 0 ? " ns-review-lead" : ""}${
              review.id === "joel-s" ? " ns-review-brief" : ""
            } !m-0 !flex !flex-col !justify-between !gap-5 !rounded-none !border-0 !bg-transparent !p-6 lg:!p-8 !shadow-none !col-span-1`}
            data-review-id={review.id}
          >
            <div className="ns-review-top flex items-center justify-between gap-3 [&_.ns-stars]:text-[#E5A524]">
              {showRating ? <StarRow /> : <span />}
              <GoogleGMark />
            </div>
            <div className="text-[16px] leading-[1.6] text-[#111927] [&_blockquote]:m-0 [&_blockquote]:text-[16px] [&_blockquote]:font-normal [&_blockquote]:leading-[1.6] [&_blockquote]:tracking-normal [&_p]:m-0">
              <blockquote>
                <p>&ldquo;{review.excerpt.join(" … ")}&rdquo;</p>
              </blockquote>
            </div>
            <figcaption className="!mt-auto !border-t !border-[#E0E4EA] !pt-4 !text-[14px] !leading-[1.45] !text-[#525D6E]">
              <div className="ns-review-author-row flex items-center gap-3">
                <span
                  className="ns-review-avatar !grid !h-9 !w-9 !shrink-0 !place-items-center !rounded-[var(--radius-sm,6px)] !border-0 !bg-[#0E2A4D] !text-[14px] !font-bold !text-[#FFFFFF]"
                  aria-hidden="true"
                >
                  {initial}
                </span>
                <div className="ns-review-meta grid min-w-0 gap-0.5 [&_strong]:text-[15px] [&_strong]:font-bold [&_strong]:leading-[1.35] [&_strong]:text-[#111927]">
                  <strong>{review.author}</strong>
                  <span className="text-[14px] text-[#525D6E]">
                    Google review, {review.label}
                  </span>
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
