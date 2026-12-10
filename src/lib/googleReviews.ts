// Verbatim Google reviews from the New Star Business Profile reads (2026-09-22
// and 2026-11-06). Recorded provenance URL kept in sync with
// business.recordedProfileUrls; public profile is CID 17160713985942079636.
// (https://www.google.com/maps?cid=13545152036473270457), read 2026-11-06.
// Every excerpt segment is an exact verbatim substring of the full posted
// `text` (enforced by scripts/verify-trust-proof.mjs). Weak generic filler and
// the carpet-washing review are excluded.
// Names follow the site's first-name + initial presentation convention.
export type ReviewTopic = "home" | "standard" | "deep" | "move";

export type GoogleReview = {
  id: string;
  author: string;
  label: string;
  rating: 5;
  topics: ReviewTopic[];
  excerpt: string[];
  text: string;
};

export const googleReviews: GoogleReview[] = [
  {
    id: "daumdatta",
    author: "daumdatta",
    label: "Deep cleaning",
    rating: 5,
    topics: ["deep", "standard", "home"],
    excerpt: [
      "We booked a deep cleaning for a 3-bedroom, 2-bath home (around 1,200 sq ft) and were amazed at how spotless everything turned out. Every surface was cleaned with care, the windows and tracks were sparkling, and the fridge and oven looked like new.",
      "The service was so good that we set her up to come back for monthly cleanings.",
    ],
    text: "We booked a deep cleaning for a 3-bedroom, 2-bath home (around 1,200 sq ft) and were amazed at how spotless everything turned out. Every surface was cleaned with care, the windows and tracks were sparkling, and the fridge and oven looked like new. Margarita's attention to detail stood out, she didn't miss a thing. The house felt fresh and truly deep cleaned, not just surface-level. The service was so good that we set her up to come back for monthly cleanings. Reliable, thorough, and worth every cent.",
  },
  {
    id: "daniel",
    author: "Daniel",
    label: "Deep cleaning",
    rating: 5,
    topics: ["deep", "home", "standard"],
    excerpt: [
      "You get what you pay for. I’ve hired cheaper cleaners before who just wiped around things, but New Star actually scrubbed. The baseboards look new. Angel was professional and sent a reminder before the appointment which was helpful.",
    ],
    text: "You get what you pay for. I’ve hired cheaper cleaners before who just wiped around things, but New Star actually scrubbed. The baseboards look new. Angel was professional and sent a reminder before the appointment which was helpful. Definitely worth it for the quality of the deep clean.",
  },
  {
    id: "daviana-j",
    author: "Daviana J.",
    label: "Move-out cleaning",
    rating: 5,
    topics: ["move", "home"],
    excerpt: [
      "I needed a move out cleaning done and went with New Star Cleaning. The process was very easy and staff was very kind, helpful and communicative. The ladies arrived promptly at the start time and went above and beyond!",
      "Even though they were a bit higher in price than others, I truly believe it was worth it.",
    ],
    text: "I needed a move out cleaning done and went with New Star Cleaning. The process was very easy and staff was very kind, helpful and communicative. The ladies arrived promptly at the start time and went above and beyond! Even though they were a bit higher in price than others, I truly believe it was worth it. Highly recommend and will work with them again if ever needed in the future!",
  },
  {
    id: "joseph-b",
    author: "Joseph B.",
    label: "Move-in cleaning",
    rating: 5,
    topics: ["move", "home"],
    excerpt: [
      "Angel and Muneca were very professional and easy to work with. Got my appointment scheduled for a move in cleaning next day.",
      "They list everything they will do and leave no question about the work being done.",
    ],
    text: "Angel and Muneca were very professional and easy to work with. Got my appointment scheduled for a move in cleaning next day. Was not able to be present during the time of cleaning but they had great communication throughout the entire process. They list everything they will do and leave no question about the work being done. Happy with the service and would recommend",
  },
  {
    id: "kondor-m",
    author: "Kondor M.",
    label: "House cleaning",
    rating: 5,
    topics: ["standard", "deep", "home"],
    excerpt: [
      "I’ve tried a couple cleaners and this is the first time my kitchen actually looked “done.” Stove and sink were spotless.",
    ],
    text: "I’ve tried a couple cleaners and this is the first time my kitchen actually looked “done.” Stove and sink were spotless.",
  },
  {
    id: "anmol-r",
    author: "Anmol R.",
    label: "Deep cleaning",
    rating: 5,
    topics: ["deep", "standard", "home"],
    excerpt: [
      "The cleaner asked what I wanted them to focus on first, which I appreciated. Hit the bathrooms and baseboards like I asked.",
    ],
    text: "The cleaner asked what I wanted them to focus on first, which I appreciated. Hit the bathrooms and baseboards like I asked.",
  },
  {
    id: "kayla-c",
    author: "Kayla C.",
    label: "First cleaning service",
    rating: 5,
    topics: ["standard", "home"],
    excerpt: [
      "This was the first time we’ve hired anyone for a clean and I wish I did it sooner! The team did such a good job and even addressed any concerns I had after the clean. I really appreciate the attention to detail & will be using them in the future!",
    ],
    text: "This was the first time we’ve hired anyone for a clean and I wish I did it sooner! The team did such a good job and even addressed any concerns I had after the clean. I really appreciate the attention to detail & will be using them in the future!",
  },
  {
    id: "nicholas-m",
    author: "Nicholas M.",
    label: "House cleaning",
    rating: 5,
    topics: ["home", "standard", "move"],
    excerpt: [
      "Excellent, professional service. Muñeca does a wonderful job and is very kind. Would highly recommend.",
    ],
    text: "Excellent, professional service. Muñeca does a wonderful job and is very kind. Would highly recommend.",
  },
  {
    id: "merle-f",
    author: "Merle F.",
    label: "Move-out cleaning",
    rating: 5,
    topics: ["move"],
    excerpt: [
      "Selected New Star because they have a checklist that specifies what they clean instead of me having to ask or wonder.",
      "Angel (company contact) sent someone back to remedy the issues at no additional cost.",
    ],
    text: "Selected New Star because they have a checklist that specifies what they clean instead of me having to ask or wonder. They also have a flat rate and satisfaction guaranteed policy. For me this is preferable to surprise charges or additional charges for incomplete or unsatisfactory cleaning. After they left, I discovered a couple of issues and Angel (company contact) sent someone back to remedy the issues at no additional cost. That's not something you will find with most cleaning companies. We had a very large house that needed a move out clean and I was very happy.",
  },
  {
    id: "daisy-m",
    author: "Daisy M.",
    label: "Recurring house cleaning",
    rating: 5,
    topics: ["standard"],
    excerpt: [
      "They did an amazing job would always keep coming back to them. Definitely recommend!",
    ],
    text: "They did an amazing job would always keep coming back to them. Definitely recommend!",
  },
];

export function reviewsFor(topic: ReviewTopic, count = 3): GoogleReview[] {
  const matching = googleReviews.filter((review) => review.topics.includes(topic));
  const rest = googleReviews.filter((review) => !review.topics.includes(topic));
  return [...matching, ...rest].slice(0, count);
}

export function reviewsByIds(ids: readonly string[]): GoogleReview[] {
  const byId = new Map(googleReviews.map((review) => [review.id, review]));
  return ids
    .map((id) => byId.get(id))
    .filter((review): review is GoogleReview => Boolean(review));
}
