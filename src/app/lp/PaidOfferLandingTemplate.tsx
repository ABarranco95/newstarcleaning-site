"use client";

import Image from "next/image";
import { Suspense, useEffect, useRef, useState, useSyncExternalStore } from "react";
import FresnoInstantPriceCalculator from "@/components/FresnoInstantPriceCalculator";
import CommercialQuoteForm from "@/components/CommercialQuoteForm";
import GoogleRating from "@/components/GoogleRating";
import ProofRow from "@/components/ProofRow";
import BookingPortalLink from "@/components/BookingPortalLink";
import ReviewCards from "@/components/ReviewCards";
import PaidQuoteStickyCTA from "@/components/PaidQuoteStickyCTA";
import Icon from "@/components/Icon";
import { captureFirstPaidTouch } from "@/lib/attribution";
import { trackFunnelEvent } from "@/lib/conversionTracking";
import { googleReviews, type GoogleReview } from "@/lib/googleReviews";
import { type RealWorkPhoto } from "@/lib/realWorkPhotos";
import { business } from "@/lib/business";
import { usePaidDropOffTracking } from "../google-ads/usePaidDropOffTracking";
import "../google-ads/paid-reference.css";

export type PaidOfferFaq = {
  readonly question: string;
  readonly answer: string;
};

export type PaidOfferLandingProps = {
  route: string;
  slug: string;
  sourceTag: string;
  mode: "residential" | "commercial";
  eyebrow: string;
  h1: string;
  subhead: string;
  proofRow: readonly string[];
  lateCancelDisclosure: string;
  primaryCtaLabel: string;
  unabridgedReviewIds: readonly string[];
  faqs: readonly PaidOfferFaq[];
  directBookingUrl?: string | null;
  defaultCalculatorTier?: "STANDARD" | "DEEP" | "MOVE_OUT";
  defaultCommercialService?: string;
  offerKey?: "first_deep_20";
  lockService?: boolean;
  regularFloorsReference?: string;
  heroPhoto?: RealWorkPhoto | null;
  scopeRows?: readonly (readonly [string, string])[];
};

const FLAT_TIER_SCOPE_ROWS = [
  {
    tier: "Standard cleaning",
    floor: "From $165",
    summary:
      "Kitchens, bathrooms, reachable dusting, empty microwave interior, and vacuumed and mopped floors for maintained homes (save 10% to 20% on recurring visits after your first clean).",
  },
  {
    tier: "Deep cleaning",
    floor: "From $235",
    summary:
      "Kitchens, bathrooms, and floors plus shower glass and tile scrubbing, hand-wiped baseboards, door frames, switch plates, vents, window sills, and ceiling fans.",
  },
  {
    tier: "Move-in / move-out",
    floor: "From $325",
    summary:
      "Full vacant-home clean including wiped interiors of cleared kitchen cabinets, bathroom vanities, drawers, and closets.",
  },
] as const;

const FOCUSED_SCOPE_BY_TIER: Record<
  "STANDARD" | "DEEP" | "MOVE_OUT",
  {
    readonly heading: string;
    readonly rows: readonly { readonly tier: string; readonly floor: string; readonly summary: string }[];
  }
> = {
  STANDARD: {
    heading: "What standard cleaning covers",
    rows: [
      {
        tier: "Kitchens & surfaces",
        floor: "Included",
        summary: "Counters, backsplash, stovetop, sinks, exterior appliances, and empty microwave interior.",
      },
      {
        tier: "Bathrooms & bedrooms",
        floor: "Included",
        summary: "Toilets, tubs, showers, mirrors, vanity surfaces, and accessible dusting throughout.",
      },
      {
        tier: "Floors & finish",
        floor: "From $165",
        summary: "Vacuumed and mopped hard floors and carpeted areas on every visit, supplies included.",
      },
    ],
  },
  DEEP: {
    heading: "What deep cleaning covers",
    rows: [
      {
        tier: "Bathrooms & shower glass",
        floor: "Included",
        summary: "Extended scrubbing on shower glass, tile, grout lines, tubs, vanities, mirrors, and chrome fixtures.",
      },
      {
        tier: "Baseboards, doors & vents",
        floor: "Included",
        summary: "Hand-wiped baseboards, door frames, light switch plates, return vents, window sills, and reachable ceiling fans.",
      },
      {
        tier: "Kitchens & floors",
        floor: "From $235",
        summary: "Counters, stovetop, sinks, cabinet fronts, appliance exteriors, and edge-to-edge vacuumed and mopped floors.",
      },
    ],
  },
  MOVE_OUT: {
    heading: "What empty-home move-out cleaning covers",
    rows: [
      {
        tier: "Cleared cabinets, drawers & closets",
        floor: "Included",
        summary: "Wiped interiors and shelves of empty kitchen cabinets, bathroom vanities, drawers, and closets.",
      },
      {
        tier: "Kitchens & bathrooms",
        floor: "Included",
        summary: "Scrubbed counters, stovetop, sinks, showers, tubs, tile, toilets, mirrors, and chrome fixtures.",
      },
      {
        tier: "Baseboards, trim & floors",
        floor: "From $325",
        summary: "Hand-wiped baseboards, door frames, vents, reachable fans, light blind dusting, and edge-to-edge floors.",
      },
    ],
  },
};

const ADD_ON_SUMMARY_LINE =
  "Optional upfront extras: Inside oven +$45, empty refrigerator +$35, reachable interior window glass +$6 (+$9 with tracks), carpet shampooing +$60/room.";

const subscribeHydrated = () => () => {};
const getClientHydrated = () => true;
const getServerHydrated = () => false;

function reviewsByIds(ids: readonly string[]): GoogleReview[] {
  const byId = new Map(googleReviews.map((review) => [review.id, review]));
  const ordered = ids.map((id) => byId.get(id)).filter((review): review is GoogleReview => Boolean(review));
  return ordered.length > 0 ? ordered : googleReviews.slice(0, 3);
}

function appendOfferToBookingUrl(baseUrl: string | null | undefined, offerKey?: "first_deep_20"): string | null {
  if (!baseUrl) return null;
  if (offerKey !== "first_deep_20") return baseUrl;
  try {
    const url = new URL(baseUrl);
    url.searchParams.set("offer", "first_deep_20");
    return url.toString();
  } catch {
    return baseUrl;
  }
}

function portalServiceForTier(tier: "STANDARD" | "DEEP" | "MOVE_OUT"): string {
  if (tier === "DEEP") return "Deep cleaning";
  if (tier === "MOVE_OUT") return "Move-in / move-out cleaning";
  return "Standard recurring cleaning";
}

function LpFaqAccordion({ faqs }: { faqs: readonly PaidOfferFaq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="paid-faq-stack">
      {faqs.map((faq, index) => (
        <div key={faq.question} className="paid-faq-item">
          <button
            id={`paid-faq-trigger-${index}`}
            type="button"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left text-base font-bold text-ink transition-colors hover:text-navy lg:text-lg"
            aria-expanded={openIndex === index}
            aria-controls={`paid-faq-panel-${index}`}
          >
            <span>{faq.question}</span>
            <span className="paid-faq-toggle" aria-hidden="true">
              {openIndex === index ? "−" : "+"}
            </span>
          </button>
          <div
            id={`paid-faq-panel-${index}`}
            role="region"
            aria-labelledby={`paid-faq-trigger-${index}`}
            className={openIndex === index ? "pb-4 text-base leading-6 text-slate md:pb-5 lg:text-lg" : "hidden"}
          >
            {faq.answer}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function PaidOfferLandingTemplate({
  route,
  slug,
  sourceTag,
  mode,
  eyebrow,
  h1,
  subhead,
  proofRow,
  lateCancelDisclosure,
  primaryCtaLabel,
  unabridgedReviewIds,
  faqs,
  directBookingUrl = null,
  defaultCalculatorTier = "DEEP",
  defaultCommercialService = "Post-construction cleaning",
  offerKey,
  lockService = false,
  regularFloorsReference,
  heroPhoto = null,
  scopeRows,
}: PaidOfferLandingProps) {
  const hasTrackedLandingView = useRef(false);
  const conversionCardRef = useRef<HTMLDivElement | null>(null);
  const hydrated = useSyncExternalStore(subscribeHydrated, getClientHydrated, getServerHydrated);

  const isCommercial = mode === "commercial";
  const serviceLabel = isCommercial ? defaultCommercialService : portalServiceForTier(defaultCalculatorTier);
  const resolvedBookingUrl = isCommercial ? null : appendOfferToBookingUrl(directBookingUrl, offerKey);
  const reviews = reviewsByIds(unabridgedReviewIds);

  useEffect(() => {
    captureFirstPaidTouch({
      landingService: slug,
      landingCity: "Fresno",
    });

    if (!hasTrackedLandingView.current) {
      hasTrackedLandingView.current = true;
      trackFunnelEvent("paid_landing_view", {
        source: sourceTag,
        service: serviceLabel,
        city: "Fresno",
        page: route,
        intent: slug,
      });
    }
  }, [route, serviceLabel, slug, sourceTag]);

  usePaidDropOffTracking({
    service: serviceLabel,
    city: "Fresno",
    intent: slug,
    source: sourceTag,
    page: route,
  });

  const trackQuoteCta = (ctaLocation: string) => {
    trackFunnelEvent("quote_cta_click", {
      source: sourceTag,
      service: serviceLabel,
      city: "Fresno",
      page: route,
      intent: slug,
      ctaLocation,
    });
  };

  const trackStickyCta = (ctaLocation: string, quote = true) => {
    trackFunnelEvent("sticky_cta_click", {
      source: sourceTag,
      service: serviceLabel,
      city: "Fresno",
      page: route,
      intent: slug,
      ctaLocation,
    });
    if (quote) trackQuoteCta(ctaLocation);
  };

  const ssrClosingBookingAnchor = resolvedBookingUrl ? (
    <a href={resolvedBookingUrl} className="paid-closing-chip">
      Book online
    </a>
  ) : null;

  const processSteps = isCommercial
    ? [
        ["1", "Send your square footage and handoff date"],
        ["2", "Quick site walk or photo review"],
        ["3", "Get your written flat-rate quote"],
      ]
    : [
        ["1", "See your exact price online"],
        ["2", "Pick an open Mon-Sat day (2+ days out)"],
        ["3", "$0 charged today; card billed after cleaning"],
      ];

  return (
    <div
      data-paid-lp={slug}
      data-offer={offerKey}
      className={
        isCommercial
          ? "site-reference paid-reference bg-paper text-ink"
          : "site-reference paid-reference paid-flow bg-paper text-ink"
      }
    >
      <header className="paid-topbar">
        <div className="home-wrap flex min-h-[60px] items-center justify-between gap-3 py-2">
          <div aria-label="New Star Cleaning" className="flex items-center gap-3">
            <Image
              src="/brand/nsc-lockup-horizontal-reverse.svg"
              alt="New Star Cleaning"
              width={640}
              height={150}
              className="paid-wordmark"
            />
            <span className="paid-topbar-area">{business.serviceAreaName}</span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={business.phoneHref.replace("tel:", "sms:")}
              aria-label={`Text ${business.phoneDisplay}`}
              title={`Text ${business.phoneDisplay}`}
              data-phone-location="paid_header_text"
              className="paid-header-icon-btn inline-flex items-center gap-1.5 sm:!w-auto sm:!px-3.5"
            >
              <Icon name="message" />
              <span className="hidden sm:inline">Text</span>
              <span className="ns-sr sm:hidden">Text {business.phoneDisplay}</span>
            </a>
            <a href={business.phoneHref} className="home-header-quote shrink-0 whitespace-nowrap">
              <Icon name="phone" />
              <span>{business.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </header>

      <section className="paid-hero-band" aria-labelledby="paid-title">
        <div className="home-wrap py-4 sm:py-5 lg:py-6">
          <div className="paid-hero-grid lg:grid-cols-[minmax(0,1.02fr)_minmax(0,516px)] lg:items-start lg:gap-10">
            <div className="paid-hero-story lg:gap-4">
              <div className="paid-hero-copy min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  {offerKey === "first_deep_20" ? (
                    <span className="inline-flex items-center rounded-sm bg-navy px-2.5 py-0.5 text-sm font-bold leading-5 text-white">
                      20% off first clean
                    </span>
                  ) : null}
                  <p className="paid-eyebrow mb-0">{eyebrow}</p>
                </div>
                <h1 id="paid-title" className="paid-h1 mt-2">
                  {h1}
                </h1>
                <div className="mt-3 [&_.ns-proof-row]:mt-0">
                  <ProofRow tone="light" />
                </div>
                <p className="paid-subhead mt-2.5 text-base leading-6 text-slate">{subhead}</p>
                <ul className="mt-3 hidden flex-wrap items-center gap-x-5 gap-y-1.5 text-sm font-bold text-ink lg:flex">
                  {proofRow.map((point) => (
                    <li key={point} className="inline-flex items-center gap-1.5">
                      <Icon name="check" className="h-4 w-4 shrink-0 text-navy" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="paid-hero-media gap-3">
                {!isCommercial && heroPhoto ? (
                  <div className="paid-job-photo">
                    <div className="relative aspect-video max-h-[260px] w-full overflow-hidden rounded-lg border border-hairline bg-band-subtle">
                      <Image
                        src={heroPhoto.src}
                        alt={heroPhoto.alt}
                        fill
                        priority
                        fetchPriority="high"
                        sizes="(min-width: 1024px) 560px, 350px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                ) : null}

                {isCommercial && scopeRows && scopeRows.length > 0 ? (
                  <div
                    className="divide-y divide-hairline border-y border-hairline"
                    aria-label="Post-construction final-clean scope"
                  >
                    {scopeRows.map(([title, detail]) => (
                      <div key={title} className="grid gap-0.5 py-2.5">
                        <span className="text-base font-bold text-ink">{title}</span>
                        <span className="text-sm leading-5 text-slate">{detail}</span>
                      </div>
                    ))}
                  </div>
                ) : null}

                {isCommercial && heroPhoto ? (
                  <div className="paid-job-photo">
                    <div className="relative aspect-video max-h-[260px] w-full overflow-hidden rounded-lg border border-hairline bg-band-subtle">
                      <Image
                        src={heroPhoto.src}
                        alt={heroPhoto.alt}
                        fill
                        sizes="(min-width: 1024px) 560px, 350px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-hairline bg-paper px-3.5 py-2">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <a
                      href={business.phoneHref}
                      data-phone-location="paid_hero_call_bar"
                      className="inline-flex min-h-[44px] items-center gap-2 text-base font-bold text-navy tabular-nums underline-offset-4 hover:underline"
                    >
                      <Icon name="phone" className="h-4 w-4 shrink-0" />
                      <span>Call {business.phoneDisplay}</span>
                    </a>
                    <a
                      href={business.phoneHref.replace("tel:", "sms:")}
                      data-phone-location="paid_hero_text_bar"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-navy underline underline-offset-4 hover:text-ink"
                    >
                      <Icon name="message" className="h-4 w-4 shrink-0" />
                      <span>Text us</span>
                    </a>
                  </div>
                  <span className="text-sm text-slate tabular-nums">{business.hoursDisplay}</span>
                </div>
              </div>
            </div>

            <div id="lp-conversion-card" ref={conversionCardRef} className="paid-hero-form site-form-panel min-w-0 scroll-mt-4">
              {isCommercial ? (
                <div data-quote-next="">
                  <CommercialQuoteForm
                    source={sourceTag}
                    defaultService={defaultCommercialService}
                    title={primaryCtaLabel}
                    subtitle="Share your square footage, photos or scope, and handoff date for a written quote."
                  />
                </div>
              ) : (
                <div
                  data-has-booking-url={resolvedBookingUrl ? "true" : undefined}
                  data-offer={offerKey}
                  data-quote-next=""
                >
                  <FresnoInstantPriceCalculator
                    defaultService={defaultCalculatorTier}
                    directBookingUrl={resolvedBookingUrl}
                    source={sourceTag}
                    offer={offerKey}
                    lockService={lockService}
                    compact
                  />
                </div>
              )}

              {isCommercial ? (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 text-sm text-slate">
                  <div className="inline-flex flex-wrap items-center gap-2">
                    <GoogleRating />
                    <span className="font-bold text-ink">Hundreds of happy clients</span>
                  </div>
                  <span>Insured, COI available on request</span>
                </div>
              ) : null}

              {isCommercial ? (
                <p className="mt-2 text-sm leading-5 text-slate">{lateCancelDisclosure}</p>
              ) : regularFloorsReference ? (
                <p className="mt-2 text-sm leading-5 text-slate">{regularFloorsReference}</p>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {!isCommercial ? (
        <section className="border-b border-hairline bg-paper" aria-labelledby="paid-scope-summary-title">
          <div className="home-wrap py-12 md:py-16">
            <h2 id="paid-scope-summary-title" className="type-h2 text-ink">
              {lockService
                ? FOCUSED_SCOPE_BY_TIER[defaultCalculatorTier].heading
                : "What each cleaning service covers"}
            </h2>
            <div className="mt-6 divide-y divide-hairline border-y border-hairline">
              {(lockService
                ? FOCUSED_SCOPE_BY_TIER[defaultCalculatorTier].rows
                : FLAT_TIER_SCOPE_ROWS
              ).map((row) => (
                <div key={row.tier} className="grid gap-1.5 py-4 sm:grid-cols-[240px_minmax(0,1fr)] sm:items-baseline sm:gap-6">
                  <div className="flex items-baseline justify-between gap-3 sm:block">
                    <span className="block text-base font-bold text-ink lg:text-lg">{row.tier}</span>
                    <span className="text-sm font-bold text-navy tabular-nums">{row.floor}</span>
                  </div>
                  <p className="text-base leading-6 text-slate">{row.summary}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm leading-6 text-slate">{ADD_ON_SUMMARY_LINE}</p>
          </div>
        </section>
      ) : null}

      <section className="border-b border-hairline bg-band-subtle" aria-labelledby="paid-reviews-title">
        <div className="site-section">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="paid-reviews-title" className="type-h2 text-ink">
                What customers say on Google
              </h2>
              {isCommercial ? (
                <p className="mt-1 text-sm text-slate">
                  Verified Google reviews from Fresno, Clovis, and Madera clients.
                </p>
              ) : null}
            </div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <GoogleRating prominent />
              <span className="text-sm text-slate">Trusted by hundreds of happy clients</span>
            </div>
          </div>
          <div className="mt-6 md:mt-8">
            <ReviewCards showRating reviews={reviews} />
          </div>
        </div>
      </section>

      <section
        className="border-b border-hairline bg-paper"
        aria-label={isCommercial ? "How the proposal works" : "How online booking works"}
      >
        <div className="home-wrap py-8 sm:py-10">
          <div className="paid-process-grid">
            {processSteps.map(([number, label]) => (
              <div key={number} className="paid-process-step">
                <span className="paid-process-num">{number}</span>
                <span className="text-base font-bold text-ink lg:text-lg">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="site-section grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-start lg:gap-14">
          <div>
            <h2 className="type-h2 text-ink">
              {isCommercial ? "Before we propose the work" : "Before you book"}
            </h2>
            <div className="mt-5">
              <LpFaqAccordion faqs={faqs} />
            </div>
          </div>

          <div id="paid-footer">
            <h2>{isCommercial ? "Get a written post-construction quote" : "Check your price and book online"}</h2>
            <p className="mt-3 max-w-md text-base leading-6 text-slate lg:text-lg">
              {isCommercial
                ? "Send your square footage, build stage, and handoff date for a written quote. Insured with COI available on request, and month-to-month, no long contracts on repeat work."
                : "Check your flat price above and pick an open Monday through Saturday spot starting 2 days out, with $0 charged today. Free cancellation until 24 hours before; 50% fee within 24 hours."}
            </p>
            <div className="paid-closing-actions">
              <a
                href="#lp-conversion-card"
                onClick={() => trackQuoteCta("closing_section")}
                className="paid-closing-primary"
              >
                {primaryCtaLabel}
              </a>
              <div className="paid-closing-links">
                <a
                  href={business.phoneHref}
                  className="paid-closing-chip"
                  aria-label={`Call ${business.phoneDisplay}`}
                >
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
                {resolvedBookingUrl ? (
                  hydrated ? (
                    <Suspense fallback={ssrClosingBookingAnchor}>
                      <BookingPortalLink
                        baseUrl={resolvedBookingUrl}
                        sourcePage={route}
                        ctaLocation="paid_closing"
                        service={serviceLabel}
                        offer={offerKey}
                        label="Book online"
                        showIcon={false}
                        className="paid-closing-chip"
                      />
                    </Suspense>
                  ) : (
                    ssrClosingBookingAnchor
                  )
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="paid-legal-footer">
        <div className="home-wrap flex flex-col gap-2 text-sm text-white/85 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>
              <strong className="font-bold text-white">New Star Cleaning LLC</strong>, Fresno, Clovis &amp; Madera, CA
            </span>
            <a
              href={business.phoneHref}
              className="inline-flex min-h-[44px] min-w-[44px] items-center whitespace-nowrap underline underline-offset-4 hover:text-white"
            >
              {business.phoneDisplay}
            </a>
          </p>
          <div className="flex items-center gap-2">
            <a
              href="/privacy"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 underline underline-offset-4 hover:text-white"
            >
              Privacy
            </a>
            <a
              href="/terms"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 underline underline-offset-4 hover:text-white"
            >
              Terms
            </a>
          </div>
        </div>
      </footer>

      <PaidQuoteStickyCTA
        formRef={conversionCardRef}
        href="#lp-conversion-card"
        label={isCommercial ? "Get a written quote" : "See price & book"}
        bookingAvailable={!isCommercial}
        onClick={() => trackStickyCta("sticky_mobile")}
        onCallClick={() => trackStickyCta("sticky_mobile_call", false)}
      />
    </div>
  );
}
