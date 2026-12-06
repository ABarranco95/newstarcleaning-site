"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import QuickQuoteForm from "@/components/QuickQuoteForm";
import CommercialQuoteForm from "@/components/CommercialQuoteForm";
import GoogleRating from "@/components/GoogleRating";
import BookingPortalLink from "@/components/BookingPortalLink";
import TrustStrip from "@/components/TrustStrip";
import ReviewCards from "@/components/ReviewCards";
import InteractiveScopeExplorer, { type ScopeTier } from "@/components/InteractiveScopeExplorer";
import Icon, { GoogleGMark, StarRow } from "@/components/Icon";
import { captureFirstPaidTouch } from "@/lib/attribution";
import { trackFunnelEvent } from "@/lib/conversionTracking";
import { reviewsFor } from "@/lib/googleReviews";
import { bathroomResultPhotos, emptyHomeResultPhotos, homeResultPhotos } from "@/lib/realWorkPhotos";
import { usePaidDropOffTracking } from "./usePaidDropOffTracking";
import { business } from "@/lib/business";

const PAID_HERO_PHOTOS = {
  deep: bathroomResultPhotos.find((photo) => photo.src.endsWith("/glass-shower-freestanding-tub-new-star.webp")),
  move: emptyHomeResultPhotos.find((photo) => photo.src.endsWith("/dining-kitchen-turnover-new-star.webp")),
  house: homeResultPhotos.find((photo) => photo.src.endsWith("/kitchen-island-clean-new-star.webp")),
};

type PaidIntent = "house" | "move" | "deep" | "recurring" | "postConstruction" | "commercial";

type CityKey =
  | "fresno"
  | "clovis"
  | "madera"
  | "north-fresno"
  | "woodward-park"
  | "fig-garden"
  | "tower-district"
  | "near-me";

type ProofPairKey = "shower" | "tub" | "oven" | "refrigerator" | "refrigeratorDetail" | "vent";

type ProofPair = {
  title: string;
  /** Interior-appliance work is an optional add-on; tag it at its caption. */
  optionalAddOn?: boolean;
  addOnPrice?: string;
  before: { src: string; alt: string };
  after: { src: string; alt: string };
};

type PaidIntentConfig = {
  eyebrow: string;
  h1: (city: string) => string;
  subhead: string;
  serviceDefault: string;
  formTitle: string;
  priceLine?: string;

  /** Included scope and optional add-ons, from the service scope contracts. */
  scope?: {
    included: string;
    addOns: string;
  };
  proofOrder: ProofPairKey[];
  faqs: Array<{ question: string; answer: string }>;
};

const CITY_LABELS: Record<CityKey, string> = {
  fresno: "Fresno",
  clovis: "Clovis",
  madera: "Madera",
  "north-fresno": "North Fresno",
  "woodward-park": "Woodward Park",
  "fig-garden": "Fig Garden",
  "tower-district": "Tower District",
  "near-me": "Fresno-area",
};

const PROOF_PAIRS: Record<ProofPairKey, ProofPair> = {
  shower: {
    title: "Shower wall and caddy detail",
    before: {
      src: "/photos/real-work/paid/shower-detail-before.webp",
      alt: "Shower wall and caddies with visible residue before cleaning",
    },
    after: {
      src: "/photos/real-work/paid/shower-detail-after.webp",
      alt: "The same shower wall and caddies after New Star Cleaning detail work",
    },
  },
  tub: {
    title: "Bathtub and tile surround",
    before: {
      src: "/photos/real-work/paid/tub-surround-before.webp",
      alt: "Bathtub and tile surround with visible soil before cleaning",
    },
    after: {
      src: "/photos/real-work/paid/tub-surround-after.webp",
      alt: "The same bathtub and tile surround after New Star Cleaning detail work",
    },
  },
  oven: {
    title: "Oven interior",
    optionalAddOn: true,
    addOnPrice: "+$45",
    before: {
      src: "/photos/real-work/paid/oven-interior-before.webp",
      alt: "Oven interior with visible grease and buildup before cleaning",
    },
    after: {
      src: "/photos/real-work/paid/oven-interior-after.webp",
      alt: "The same oven interior after New Star Cleaning detail work",
    },
  },
  refrigerator: {
    title: "Full refrigerator interior",
    optionalAddOn: true,
    addOnPrice: "+$35",
    before: {
      src: "/photos/real-work/paid/refrigerator-full-before.webp",
      alt: "Empty refrigerator interior with visible residue before cleaning",
    },
    after: {
      src: "/photos/real-work/paid/refrigerator-full-after.webp",
      alt: "The same refrigerator interior after New Star Cleaning detail work",
    },
  },
  refrigeratorDetail: {
    title: "Refrigerator interior detail",
    optionalAddOn: true,
    addOnPrice: "+$35",
    before: {
      src: "/photos/real-work/paid/refrigerator-detail-before.webp",
      alt: "Refrigerator interior surface with visible debris before cleaning",
    },
    after: {
      src: "/photos/real-work/paid/refrigerator-detail-after.webp",
      alt: "The same refrigerator interior surface after New Star Cleaning detail work",
    },
  },
  vent: {
    title: "Reachable return vent detail",
    before: {
      src: "/photos/real-work/paid/vent-detail-before.webp",
      alt: "Reachable return vent with visible dust before cleaning",
    },
    after: {
      src: "/photos/real-work/paid/vent-detail-after.webp",
      alt: "The same reachable return vent after New Star Cleaning detail work",
    },
  },
};

const INTENT_CONFIG: Record<PaidIntent, PaidIntentConfig> = {
  house: {
    eyebrow: "Professional house cleaning",
    h1: (city) => `House cleaning in ${city}`,
    subhead: "Kitchen, bathrooms, dusting and floors, once or on a schedule.",
    serviceDefault: "Not sure yet",
    formTitle: "See your price & book",
    priceLine: "See your house-cleaning price for your ZIP and home. Total confirmed before you book.",
    scope: {
      included: "Kitchen counters, stovetop, sinks, bathrooms, reachable dusting, and all floors vacuumed and mopped.",
      addOns: "Inside oven +$45 · Inside fridge +$35 · Interior windows +$9/window",
    },
    proofOrder: ["tub", "shower", "refrigeratorDetail", "oven", "refrigerator", "vent"],
    faqs: [
      {
        question: "One-time or recurring?",
        answer: "Either. Book a single clean, or set up weekly, every-other-week or monthly visits. Tell us what you have in mind and we’ll send your price before anything is booked.",
      },
      {
        question: "Standard or deep clean?",
        answer: "Standard covers the kitchen, bathrooms, dusting and floors. If there’s buildup or it’s been a while, tell us and we’ll quote enough time for a deep clean. Your price depends on size, condition and how often we come, and we confirm it before booking.",
      },
    ],
  },
  move: {
    eyebrow: "Move-in / move-out cleaning",
    h1: (city) => `Move-out & move-in cleaning in ${city}`,
    subhead: "Empty cabinet, drawer and closet interiors included.",
    serviceDefault: "Move-in / move-out cleaning",
    formTitle: "See your price & book",
    priceLine: "See your move-in/out price for your ZIP and home. Total confirmed before you book.",
    scope: {
      included: "Empty kitchen, bathrooms, floors and baseboards, plus empty cabinet, drawer, and closet interiors.",
      addOns: "Inside oven +$45 · Inside fridge +$35 · Interior window glass and reachable window tracks +$9/window",
    },
    proofOrder: ["tub", "shower", "vent", "refrigerator", "refrigeratorDetail", "oven"],
    faqs: [
      {
        question: "Are oven, fridge, cabinets, or windows included?",
        answer: "Move-out cleaning covers the empty home: kitchen, bathrooms, floors, baseboards, and empty cabinet, drawer, and closet interiors. Inside the oven and refrigerator, plus reachable interior window glass and tracks, are optional add-ons. Your quote lists the full scope before booking.",
      },
      {
        question: "What if the home has heavy buildup?",
        answer: "Tell us before booking. Heavy grease, pet hair, or neglected areas may need additional time and pricing so the cleaner arrives prepared.",
      },
    ],
  },
  deep: {
    eyebrow: "Detailed deep cleaning",
    h1: (city) => `Deep house cleaning in ${city}`,
    subhead: "Baseboards, fixtures and the buildup a regular clean skips.",
    serviceDefault: "Deep cleaning",
    formTitle: "See your price & book",
    priceLine: "See your deep-cleaning price for your ZIP and home. Total confirmed before you book.",
    scope: {
      included: "Kitchen, bathrooms, dusting and floors, plus baseboards, doors, trim, fixtures and reachable vents, with extra time for buildup.",
      addOns: "Inside oven +$45 · Inside fridge +$35 · Empty cabinet interiors · Interior windows +$9/window",
    },
    proofOrder: ["tub", "shower", "refrigeratorDetail", "oven", "refrigerator", "vent"],
    faqs: [
      {
        question: "Why can one Deep clean cost more than another?",
        answer: "A maintained home and a home with heavier buildup do not require the same labor. Size, bathrooms, condition, pet hair, and detail priorities determine how much time the cleaner needs.",
      },
      {
        question: "Can I choose priority areas?",
        answer: "Yes. Add the rooms or surfaces that matter most and we’ll reflect them in the confirmed quote.",
      },
    ],
  },
  commercial: {
    eyebrow: "Office & commercial cleaning",
    h1: (city) => `Commercial cleaning proposals for ${city} workplaces.`,
    subhead: "Tell us about your workplace and when cleaning would fit around your team. We’ll review the space before we quote.",
    serviceDefault: "Office / commercial cleaning",
    formTitle: "Request a walkthrough",
    proofOrder: [],
    faqs: [
      {
        question: "How is commercial cleaning priced?",
        answer: "We review the facility size, required areas, frequency, and access before preparing a written proposal. The proposal defines the task list, exclusions, price, and start conditions.",
      },
      {
        question: "Can you work around our business hours?",
        answer: "Share your occupied hours, security requirements, and preferred service window. We confirm access and capacity before proposing a schedule.",
      },
    ],
  },
  postConstruction: {
    eyebrow: "Post-construction cleaning",
    h1: (city) => `Post-construction cleaning for ${city} projects.`,
    subhead: "Once the trades are finished, we handle the dust and detail work. Tell us about the site and when it needs to be ready.",
    serviceDefault: "Post-construction cleaning",
    formTitle: "Request a final-clean proposal",
    proofOrder: [],
    faqs: [
      {
        question: "Is debris hauling included?",
        answer: "No. Lumber, drywall, packaging, and bulk waste need to be out before we clean. We handle the dust and detail work on the finished surfaces, not demo waste.",
      },
      {
        question: "When should the final clean happen?",
        answer: "After dusty trades are finished, utilities are on, and debris is removed. If more trade work leaves new dust after cleaning, a return visit is quoted separately.",
      },
    ],
  },
  recurring: {
    eyebrow: "Weekly · biweekly · monthly",
    h1: (city) => `Reliable recurring house cleaning for ${city} homes.`,
    subhead: "We’ll keep up with the kitchen, bathrooms, dusting, and floors. Choose weekly, every other week, or monthly cleaning.",
    serviceDefault: "Standard recurring cleaning",
    formTitle: "See your price & book",
    priceLine: "See your recurring cleaning price for your ZIP and home. Total confirmed before you book.",
    scope: {
      included: "Kitchen counters, stovetop, sinks, bathrooms, reachable dusting, and all floors vacuumed and mopped on your schedule.",
      addOns: "Inside oven +$45 · Inside fridge +$35 · Need baseboards & heavy buildup first? Choose Deep",
    },
    proofOrder: ["shower", "tub", "refrigeratorDetail", "oven", "refrigerator", "vent"],
    faqs: [
      {
        question: "Do I need a Deep clean first?",
        answer: "Not always. If the home needs extra attention before regular cleaning, we’ll explain the first-visit scope and price before booking.",
      },
      {
        question: "Can I choose biweekly instead of weekly?",
        answer: "Yes. Weekly, biweekly, and monthly options depend on the home, expectations, and available appointment times.",
      },
    ],
  },
};

function normalizeCity(value: string | null): { key: CityKey; label: string; formValue: string } {
  const normalized = (value || "near-me").trim().toLowerCase().replace(/[ _]+/g, "-");
  const key = Object.prototype.hasOwnProperty.call(CITY_LABELS, normalized)
    ? (normalized as CityKey)
    : "near-me";
  const label = CITY_LABELS[key];
  return {
    key,
    label,
    formValue: key === "near-me" ? "" : label,
  };
}

function detectIntent(
  service: string | null,
  frequency: string | null,
  lane: string | null = null,
): PaidIntent {
  const normalizedLane = (lane || "").trim().toLowerCase();
  const normalizedService = (service || "").trim().toLowerCase();
  const normalizedFrequency = (frequency || "").trim().toLowerCase();

  if (normalizedLane.includes("post") || normalizedService.includes("post")) return "postConstruction";
  if (
    normalizedLane === "commercial" ||
    normalizedLane === "office" ||
    normalizedLane.includes("commercial") ||
    normalizedLane.includes("office") ||
    normalizedService.includes("commercial") ||
    normalizedService.includes("office")
  ) {
    return "commercial";
  }
  if (
    normalizedLane === "deep" ||
    normalizedLane === "deep-clean" ||
    normalizedLane === "deep-cleaning" ||
    normalizedService.includes("deep")
  ) {
    return "deep";
  }
  if (
    normalizedLane === "move-out" ||
    normalizedLane === "move" ||
    normalizedLane === "move-in" ||
    normalizedLane === "moveinout" ||
    normalizedService.includes("move")
  ) {
    return "move";
  }
  if (
    normalizedLane === "recurring" ||
    normalizedService.includes("recurring") ||
    ["recurring", "weekly", "biweekly", "bi-weekly", "monthly"].includes(normalizedFrequency)
  ) {
    return "recurring";
  }
  return "house";
}

function PaidBrand() {
  return (
    <div aria-label="New Star Cleaning">
      <Image
        src="/brand/nsc-lockup-horizontal-reverse.svg"
        alt="New Star Cleaning"
        width={640}
        height={150}
        className="paid-wordmark"
      />
    </div>
  );
}

function TrustLine({ commercial = false }: { commercial?: boolean }) {
  return (
    <div className="paid-trust-inline">
      <GoogleRating />
      <span className="ns-trust-sep" aria-hidden="true">·</span>
      <span className="paid-trust-facts">
        {commercial
          ? "Liability Insured · Locally Owned"
          : "Liability Insured · 24-Hr Re-Clean"}
      </span>
    </div>
  );
}

function ScopeNote({ scope }: { scope: NonNullable<PaidIntentConfig["scope"]> }) {
  return (
    <dl className="paid-scope mt-5 grid gap-2.5 text-[15px] leading-[1.55]">
      <div>
        <dt className="inline font-bold text-[#0E2A4D]">Included every visit: </dt>
        <dd className="inline text-[#525D6E]">{scope.included}</dd>
      </div>
      <div>
        <dt className="inline font-bold text-[#0E2A4D]">Optional add-ons: </dt>
        <dd className="inline text-[#525D6E]">{scope.addOns}</dd>
      </div>
    </dl>
  );
}

function ZeroSurpriseScopeSummary({
  scope,
  defaultTier,
}: {
  scope: NonNullable<PaidIntentConfig["scope"]>;
  defaultTier: ScopeTier;
}) {
  return (
    <section className="border-b border-[#E0E4EA] bg-white" aria-labelledby="paid-scope-summary-title">
      <div className="home-wrap py-12 md:py-20">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[14px] leading-[1.45] text-[#525D6E]">Room-by-room checklist</p>
            <h2 id="paid-scope-summary-title" className="mt-1.5 text-[#111927]">
              What&apos;s included vs. optional add-ons
            </h2>
          </div>
          <p className="text-[14px] leading-[1.45] text-[#525D6E]">
            Included every visit: supplies, HEPA vacuums, and dry blind dusting.
          </p>
        </div>
        <InteractiveScopeExplorer defaultTier={defaultTier} compact />
        <p className="mt-5 border-t border-[#E0E4EA] pt-4 text-[14px] leading-[1.55] text-[#525D6E]">
          <strong className="font-bold text-[#111927]">24-hour make-it-right promise:</strong>{" "}
          If something included in your agreed scope was missed, tell us within 24 hours and we come back and fix it at no charge. Popular add-ons: {scope.addOns}.
        </p>
      </div>
    </section>
  );
}

function BeforeAfterGallery({ order }: { order: ProofPairKey[] }) {
  const pairs = order.map((key) => ({ key, ...PROOF_PAIRS[key] }));
  const galleryRef = useRef<HTMLDivElement>(null);
  const scrollGallery = (direction: number) => {
    const gallery = galleryRef.current;
    if (!gallery) return;
    gallery.scrollBy({ left: direction * gallery.clientWidth * 0.86, behavior: "auto" });
  };

  return (
    <section className="border-b border-[#E0E4EA] bg-white" aria-labelledby="paid-proof-title">
      <div className="site-section">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[14px] leading-[1.45] text-[#525D6E]">Real New Star work</p>
            <h2 id="paid-proof-title" className="mt-1.5 text-[#111927]">
              Six real before-and-after results
            </h2>
          </div>
          <p className="max-w-sm text-[14px] leading-[1.5] text-[#525D6E]">Photographed from actual Fresno, Clovis, and Madera jobs.</p>
        </div>

        <div
          id="paid-proof-gallery"
          ref={galleryRef}
          role="region"
          aria-label="Six New Star before-and-after cleaning results"
          aria-describedby="paid-proof-guidance paid-proof-caption"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
              event.preventDefault();
              scrollGallery(event.key === "ArrowRight" ? 1 : -1);
            }
          }}
          className="paid-proof-gallery mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:mt-8 md:grid md:grid-cols-3 md:gap-x-6 md:gap-y-8 md:overflow-visible md:pb-0"
        >
          {pairs.map((pair) => (
            <article key={pair.key} className="paid-proof-card min-w-[90%] snap-start sm:min-w-[64%] md:min-w-0">
              <div className="grid grid-cols-2 gap-2">
                {(["before", "after"] as const).map((stage) => {
                  const image = pair[stage];
                  return (
                    <figure key={stage} className="paid-proof-frame relative aspect-[4/5] bg-[#F1F3F5]">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(max-width: 767px) 44vw, 200px"
                        className="object-cover"
                      />
                      <figcaption className={`paid-proof-badge paid-proof-badge-${stage}`}>
                        {stage}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 pt-3">
                <h3 className="text-[15px] font-bold text-[#111927]">{pair.title}</h3>
                {pair.optionalAddOn ? (
                  <span className="rounded-[6px] border border-[#E0E4EA] bg-[#F1F3F5] px-2 py-0.5 text-[13px] font-bold text-[#525D6E] tabular-nums">
                    {pair.addOnPrice ? `Optional add-on · ${pair.addOnPrice}` : "Optional add-on"}
                  </span>
                ) : null}
              </div>
            </article>
          ))}
        </div>
        <div className="paid-proof-controls md:hidden">
          <p id="paid-proof-guidance" className="text-[14px] text-[#525D6E]">Swipe to see all six results, or use the arrow keys.</p>
          <div className="flex gap-2">
            <button type="button" aria-label="Previous cleaning result" aria-controls="paid-proof-gallery" onClick={() => scrollGallery(-1)}>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-4 w-4">
                <path d="M12.5 4.5 7 10l5.5 5.5" />
              </svg>
            </button>
            <button type="button" aria-label="Next cleaning result" aria-controls="paid-proof-gallery" onClick={() => scrollGallery(1)}>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-4 w-4">
                <path d="M7.5 4.5 13 10l-5.5 5.5" />
              </svg>
            </button>
          </div>
        </div>
        <p id="paid-proof-caption" className="mt-4 max-w-3xl text-[14px] leading-[1.45] text-[#525D6E]">
          Cleaning doesn’t remove every stain or sign of wear. Oven and fridge interiors are optional extras.
        </p>
      </div>
    </section>
  );
}

const REVIEW_TOPIC: Record<PaidIntent, "home" | "standard" | "deep" | "move"> = {
  house: "home",
  move: "move",
  deep: "deep",
  recurring: "standard",
  postConstruction: "home",
  commercial: "home",
};

const DECISION_REVIEW_ID: Partial<Record<PaidIntent, string>> = {
  deep: "daumdatta",
  move: "merle-f",
  house: "merle-f",
  recurring: "daisy-m",
};

const HOME_POINTS = [
  "One flat price for your home, confirmed before you book",
  "We bring every supply and tool, nothing for you to buy or prep",
  "Missed something? Tell us within 24 hours and we’ll come back and fix it at no charge",
];

const BUSINESS_POINTS = [
  "Walkthrough or photo review before we quote",
  "Written scope and price before work starts",
  "Locally owned and based in Fresno",
];

// Verbatim Google reviews (src/lib/googleReviews.ts), led by the ones about
// the service this ad promised.
function ReviewStrip({ intent, excludeReviewId }: { intent: PaidIntent; excludeReviewId?: string }) {
  return (
    <section className="border-b border-[#E0E4EA] bg-[#F1F3F5]" aria-labelledby="paid-reviews-title">
      <div className="site-section">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[14px] leading-[1.45] text-[#525D6E]">Customer feedback</p>
            <h2 id="paid-reviews-title" className="mt-1.5 text-[#111927]">What customers say on Google</h2>
          </div>
          <div className="paid-review-kicker">
            <GoogleGMark className="paid-google-g" />
            <StarRow className="ns-stars paid-stars" />
            <span>Verified Google feedback</span>
          </div>
        </div>
        <div className="mt-6 md:mt-8">
          <ReviewCards showRating reviews={reviewsFor(REVIEW_TOPIC[intent]).filter((review) => review.id !== excludeReviewId)} />
        </div>
      </div>
    </section>
  );
}

function ProcessStrip({ commercial = false }: { commercial?: boolean }) {
  const steps = commercial ? [
    ["1", "Share the property details"],
    ["2", "Walkthrough & scope review"],
    ["3", "Review your written proposal"],
  ] : [
    ["1", "See your instant price"],
    ["2", "Pick your open day online"],
    ["3", "$0 due until clean is done"],
  ];

  return (
    <section className="border-b border-[#E0E4EA] bg-[#F1F3F5]" aria-label={commercial ? "How the proposal works" : "How online booking works"}>
      <div className="home-wrap py-8 sm:py-10">
        <div className="paid-process-grid">
          {steps.map(([number, label]) => (
            <div key={number} className="paid-process-step">
              <span className="paid-process-num">{number}</span>
              <span className="text-[15px] font-bold text-[#111927] sm:text-[16px]">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQAccordion({ faqs }: { faqs: PaidIntentConfig["faqs"] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="paid-faq-stack">
      {faqs.map((faq, index) => (
        <div key={faq.question} className="paid-faq-item">
          <button
            id={`paid-faq-trigger-${index}`}
            type="button"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-[16px] font-bold text-[#111927] transition-colors duration-120 hover:text-[#0E2A4D]"
            aria-expanded={openIndex === index}
            aria-controls={`paid-faq-panel-${index}`}
          >
            <span>{faq.question}</span>
            <span className="paid-faq-toggle" aria-hidden="true">{openIndex === index ? "−" : "+"}</span>
          </button>
          <div
            id={`paid-faq-panel-${index}`}
            role="region"
            aria-labelledby={`paid-faq-trigger-${index}`}
            className={openIndex === index ? "pb-4 text-[15px] leading-[1.6] text-[#525D6E]" : "hidden"}
          >
            {faq.answer}
          </div>
        </div>
      ))}
    </div>
  );
}

function StickyMobileCTA({ onQuoteClick, onCallClick, commercial = false }: { onQuoteClick: () => void; onCallClick: () => void; commercial?: boolean }) {
  const [visible, setVisible] = useState(false);
  const phone = business;

  useEffect(() => {
    const form = document.getElementById("booking-form");
    if (!form) return;

    const viewport = window.visualViewport;
    const updateVisibility = () => {
      const editing = document.activeElement?.matches("input, textarea, select, [contenteditable='true']");
      const keyboardOpen = viewport ? window.innerHeight - viewport.height > 150 : false;
      setVisible(form.getBoundingClientRect().bottom <= 0 && !editing && !keyboardOpen);
    };
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
    viewport?.addEventListener("resize", updateVisibility);
    viewport?.addEventListener("scroll", updateVisibility);
    document.addEventListener("focusin", updateVisibility);
    document.addEventListener("focusout", updateVisibility);

    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
      viewport?.removeEventListener("resize", updateVisibility);
      viewport?.removeEventListener("scroll", updateVisibility);
      document.removeEventListener("focusin", updateVisibility);
      document.removeEventListener("focusout", updateVisibility);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="paid-sticky-cta fixed inset-x-0 bottom-0 z-50 border-t border-[#E0E4EA] bg-white/95 backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <a
          href={phone.phoneHref}
          onClick={onCallClick}
          aria-label={`Call ${phone.phoneDisplay}`}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] border border-[#E0E4EA] bg-[#F1F3F5] text-[#0E2A4D] transition-[background-color,border-color,transform] duration-120 hover:border-[#0E2A4D] hover:bg-white active:scale-[0.985]"
        >
          <Icon name="phone" className="h-[19px] w-[19px]" />
          <span className="ns-sr">Call {phone.phoneDisplay}</span>
        </a>
        <a
          href={phone.phoneHref.replace("tel:", "sms:")}
          aria-label={`Text ${phone.phoneDisplay}`}
          data-phone-location="paid_mobile_text"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] border border-[#E0E4EA] bg-[#F1F3F5] text-[#0E2A4D] transition-[background-color,border-color,transform] duration-120 hover:border-[#0E2A4D] hover:bg-white active:scale-[0.985]"
        >
          <Icon name="message" className="h-[19px] w-[19px]" />
          <span className="ns-sr">Text {phone.phoneDisplay}</span>
        </a>
        <a href="#booking-form" onClick={onQuoteClick} className="paid-dock-primary flex-1">
          {commercial ? "Request a proposal" : "See price & book"}
        </a>
      </div>
    </div>
  );
}

export default function GoogleAdsLandingPageClient({
  directBookingUrl = null,
  lane = null,
  service = null,
  city: cityParam = null,
  frequency = null,
  offer = null,
}: {
  directBookingUrl?: string | null;
  lane?: string | null;
  service?: string | null;
  city?: string | null;
  frequency?: string | null;
  offer?: string | null;
}) {
  const hasTrackedLandingView = useRef(false);
  const city = useMemo(() => normalizeCity(cityParam), [cityParam]);
  const isFirstDeep20Offer = (offer || "").trim().toLowerCase() === "first_deep_20";
  const intentKey = useMemo(() => {
    if (!service && !lane && !frequency && isFirstDeep20Offer) return "deep" as const;
    return detectIntent(service, frequency, lane);
  }, [service, frequency, lane, isFirstDeep20Offer]);
  const intent = INTENT_CONFIG[intentKey];
  const headline = intent.h1(city.formValue ? city.label : business.serviceAreaName);
  const decisionReview = reviewsFor(REVIEW_TOPIC[intentKey]).find((review) => review.id === DECISION_REVIEW_ID[intentKey]);
  const isProjectRequest = intentKey === "postConstruction";
  const isCommercialRequest = intentKey === "commercial";
  const isBusinessRequest = isProjectRequest || isCommercialRequest;
  const compactResidentialHero =
    intentKey === "deep" || intentKey === "move" || intentKey === "house" || intentKey === "recurring";
  const residentialBookingUrl = isBusinessRequest ? null : directBookingUrl;
  const requestedFrequency = frequency?.trim().toLowerCase().replace(/^bi-weekly$/, "biweekly");
  const bookingFrequency = intentKey === "recurring" && (requestedFrequency === "weekly" || requestedFrequency === "biweekly" || requestedFrequency === "monthly") ? requestedFrequency : undefined;
  const heroPhoto = isBusinessRequest ? null : intentKey === "deep" ? PAID_HERO_PHOTOS.deep : intentKey === "move" ? PAID_HERO_PHOTOS.move : PAID_HERO_PHOTOS.house;
  const proofPoints = isBusinessRequest ? BUSINESS_POINTS : HOME_POINTS;

  useEffect(() => {
    captureFirstPaidTouch({
      landingService: service || lane || intentKey,
      landingCity: cityParam || city.label,
    });

    if (!hasTrackedLandingView.current) {
      hasTrackedLandingView.current = true;
      trackFunnelEvent("paid_landing_view", {
        source: "google-ads",
        service: intent.serviceDefault,
        city: city.formValue || city.label,
        page: "/google-ads",
        intent: intentKey,
      });
    }
  }, [city.formValue, city.label, intent.serviceDefault, intentKey, lane, service, cityParam]);

  usePaidDropOffTracking({ service: intent.serviceDefault, city: city.formValue || city.label, intent: intentKey });

  const trackQuoteCta = (ctaLocation: string) => {
    trackFunnelEvent("quote_cta_click", {
      source: "google-ads",
      service: intent.serviceDefault,
      city: city.formValue || city.label,
      page: "/google-ads",
      intent: intentKey,
      ctaLocation,
    });
  };

  const trackStickyCta = (ctaLocation: string, quote = true) => {
    trackFunnelEvent("sticky_cta_click", {
      source: "google-ads",
      service: intent.serviceDefault,
      city: city.formValue || city.label,
      page: "/google-ads",
      intent: intentKey,
      ctaLocation,
    });
    if (quote) trackQuoteCta(ctaLocation);
  };

  return (
    <div className={compactResidentialHero ? "site-reference paid-reference paid-flow bg-white text-[#111927]" : "site-reference paid-reference bg-white text-[#111927]"}>
      <header className="paid-topbar bg-[#0E2A4D] text-white">
        <div className="home-wrap flex h-15 items-center justify-between gap-3 md:h-16">
          <PaidBrand />
          <div className="flex items-center gap-2">
            <a
              href={business.phoneHref.replace("tel:", "sms:")}
              aria-label={`Text ${business.phoneDisplay}`}
              title={`Text ${business.phoneDisplay}`}
              data-phone-location="paid_header_text"
              className="paid-header-icon-btn"
            >
              <Icon name="message" />
              <span className="ns-sr">Text</span>
            </a>
            <a
              href={business.phoneHref}
              className="home-header-quote shrink-0 whitespace-nowrap"
            >
              <Icon name="phone" />
              <span>{business.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </header>

      <section className="paid-hero-band" data-compact-hero={compactResidentialHero || undefined} aria-labelledby="paid-title">
        <div className={compactResidentialHero ? "home-wrap pt-5 pb-7 sm:py-9 lg:py-13" : "home-wrap py-6 sm:py-9 lg:py-13"}>
          <div className="paid-hero-grid">
            <div className="paid-hero-story">
              <div className="paid-hero-copy min-w-0">
                <p className={compactResidentialHero ? "paid-eyebrow hidden md:block" : "paid-eyebrow"}>{intent.eyebrow}</p>
                <h1 id="paid-title" className="paid-h1">
                  {headline}
                </h1>
                <p className="paid-subhead">
                  {intent.subhead}
                </p>
                <TrustLine commercial={isBusinessRequest} />
                {intent.scope && !compactResidentialHero ? <ScopeNote scope={intent.scope} /> : null}
                <ul className="site-form-points paid-hero-points">
                  {proofPoints.map((point) => (
                    <li key={point}><Icon name="check" /><span>{point}</span></li>
                  ))}
                </ul>
              </div>

              {!isBusinessRequest ? (
                <div className="paid-hero-media">
                  {heroPhoto ? (
                    <figure className="paid-job-photo">
                      <div className="paid-job-photo-frame">
                        <Image
                          src={heroPhoto.src}
                          alt={heroPhoto.alt}
                          fill
                          preload
                          fetchPriority="high"
                          sizes="(min-width: 1024px) 48vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="ns-sr">{heroPhoto.caption} · Real New Star work</figcaption>
                    </figure>
                  ) : null}
                </div>
              ) : null}
            </div>

            <div id="booking-form" className="paid-hero-form site-form-panel min-w-0 scroll-mt-4">
              {isFirstDeep20Offer && !isBusinessRequest ? (
                <div className="paid-offer-banner" role="status" data-offer="first_deep_20">
                  <span className="paid-offer-tag">New customer offer</span>
                  <div className="min-w-0">
                    <p className="paid-offer-title">20% off your first deep clean</p>
                    <p className="paid-offer-sub">
                      Request your quote below to lock in 20% off your first one-time deep clean ($235 minimum).
                    </p>
                  </div>
                </div>
              ) : null}
              {isBusinessRequest ? (
                <CommercialQuoteForm
                  source="google-ads"
                  defaultService={intent.serviceDefault}
                  defaultCity={city.formValue || undefined}
                  title={intent.formTitle}
                  subtitle={
                    isProjectRequest
                      ? "Share the project details. Angel will confirm scope, timing, and whether a walkthrough is needed."
                      : "Share your facility details. We confirm scope and availability before proposing work."
                  }
                />
              ) : (
                <QuickQuoteForm
                  source="google-ads"
                  title={intent.formTitle}
                  subtitle={intent.priceLine || "We’ll follow up with your price and available dates."}
                  landingCity={city.formValue || city.label}
                  defaultService={intent.serviceDefault}
                  directBookingUrl={residentialBookingUrl}
                  extended
                  paidSearch
                  compact={Boolean(intent.priceLine)}
                  paidFlow={compactResidentialHero}
                  stickyPaidCta={compactResidentialHero}
                  onStickyPaidClick={() => trackStickyCta("sticky_paid")}
                  submitLabel={compactResidentialHero ? "Text me this quote" : undefined}
                  submitAlternative={intent.priceLine ? (
                    <a
                      href={business.phoneHref}
                      data-phone-location="paid_quote_submit"
                      className="mt-1 flex min-h-12 items-center justify-center text-center text-[15px] font-bold text-[#0E2A4D] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2A4D]"
                    >
                      Call {business.phoneDisplay}
                    </a>
                  ) : null}
                  decisionProof={decisionReview ? (
                    <figure className="paid-decision-proof" data-review-id={decisionReview.id}>
                      <div className="paid-decision-meta">
                        <StarRow className="ns-stars paid-stars-sm" />
                        <span>{decisionReview.author} · Google review</span>
                      </div>
                      <blockquote>
                        <p>&ldquo;{decisionReview.excerpt.join(" … ")}&rdquo;</p>
                      </blockquote>
                    </figure>
                  ) : null}
                />
              )}
              <div className="paid-under-form">
                <a
                  href={business.phoneHref.replace("tel:", "sms:")}
                  data-phone-location="paid_under_form"
                  className="paid-under-chip"
                >
                  <Icon name="message" className="h-3.5 w-3.5" />
                  <span>{`Text ${business.phoneDisplay}`}</span>
                </a>
                <span className="paid-under-meta">
                  {isBusinessRequest ? "Mon-Sat 8am-6pm" : "Mon-Sat 8am-6pm · $0 today"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {!isBusinessRequest && intent.scope ? (
        <ZeroSurpriseScopeSummary
          scope={intent.scope}
          defaultTier={intentKey === "deep" ? "DEEP" : intentKey === "move" ? "MOVE_OUT" : "STANDARD"}
        />
      ) : null}
      {!isBusinessRequest ? <TrustStrip links={false} /> : null}
      <ReviewStrip intent={intentKey} excludeReviewId={decisionReview?.id} />
      {!isBusinessRequest ? <BeforeAfterGallery order={intent.proofOrder} /> : null}
      <ProcessStrip commercial={isBusinessRequest} />

      <section className="bg-white">
        <div className="site-section grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-start lg:gap-14">
          <div>
            <h2 className="text-[#111927]">{isBusinessRequest ? "Before we propose the work." : "Before you book"}</h2>
            <div className="mt-5">
              <FAQAccordion faqs={intent.faqs} />
            </div>
          </div>

          <div id="paid-footer">
            <h2>{isCommercialRequest ? "Let’s scope your facility" : isProjectRequest ? "Let’s scope your project" : "Ready to check your price?"}</h2>
            <p className="mt-2.5 max-w-md text-[15px] leading-[1.6] text-[#525D6E]">
              {isCommercialRequest
                ? "Share your facility details and preferred service window. We’ll confirm scope, access, and capacity before sending a written proposal."
                : isProjectRequest
                  ? "Send the site details and handoff date. We’ll confirm scope, access, and capacity before proposing the work."
                  : "Enter your ZIP above to see your price, pick an open day online, or request your quote by text."}
            </p>
            <div className="paid-closing-actions">
              <a href="#booking-form" onClick={() => trackQuoteCta("closing_section")} className="paid-closing-primary">
                {isBusinessRequest ? "Request a proposal" : "See your price & book"}
              </a>
              <div className="paid-closing-links">
                <a href={business.phoneHref} className="paid-closing-chip" aria-label={`Call ${business.phoneDisplay}`}>
                  <Icon name="phone" className="h-4 w-4" />
                  <span>Call</span>
                </a>
                <a
                  href={business.phoneHref.replace("tel:", "sms:")}
                  data-phone-location="paid_closing_text"
                  className="paid-closing-chip"
                  aria-label={`Text ${business.phoneDisplay}`}
                >
                  <Icon name="message" className="h-4 w-4" />
                  <span>Text</span>
                </a>
                {residentialBookingUrl ? (
                  <BookingPortalLink
                    baseUrl={residentialBookingUrl}
                    sourcePage="/google-ads"
                    ctaLocation="paid_closing"
                    service={intentKey === "house" ? "Standard recurring cleaning" : intent.serviceDefault}
                    city={city.formValue || undefined}
                    frequency={bookingFrequency}
                    label="Book online"
                    showIcon={false}
                    className="paid-closing-chip"
                  />
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="paid-legal-footer">
        <div className="home-wrap flex flex-col gap-2 text-[14px] text-white/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            <strong className="font-bold text-white">New Star Cleaning LLC</strong> · Fresno, Clovis &amp; Madera, CA ·{" "}
            <a href={business.phoneHref} className="whitespace-nowrap tabular-nums underline underline-offset-4 hover:text-white">
              {business.phoneDisplay}
            </a>
          </p>
          <div className="flex items-center gap-4">
            <a href="/privacy" className="underline underline-offset-4 hover:text-white">Privacy</a>
            <a href="/terms" className="underline underline-offset-4 hover:text-white">Terms</a>
          </div>
        </div>
      </footer>

      {!compactResidentialHero ? <StickyMobileCTA commercial={isBusinessRequest} onQuoteClick={() => trackStickyCta("sticky_mobile")} onCallClick={() => trackStickyCta("sticky_mobile_call", false)} /> : null}
    </div>
  );
}
