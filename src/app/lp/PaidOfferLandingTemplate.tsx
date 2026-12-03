"use client";

import Image from "next/image";
import { Suspense, useEffect, useRef, useState, useSyncExternalStore } from "react";
import FresnoInstantPriceCalculator from "@/components/FresnoInstantPriceCalculator";
import CommercialQuoteForm from "@/components/CommercialQuoteForm";
import GoogleRating from "@/components/GoogleRating";
import BookingPortalLink from "@/components/BookingPortalLink";
import ReviewCards from "@/components/ReviewCards";
import PaidQuoteStickyCTA from "@/components/PaidQuoteStickyCTA";
import Icon, { GoogleGMark, StarRow } from "@/components/Icon";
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
  offerBannerTitle?: string;
  offerBannerBody?: string;
  regularFloorsReference?: string;
  heroPhoto?: RealWorkPhoto | null;
  scopeRows?: readonly (readonly [string, string])[];
};

const FLAT_TIER_SCOPE_ROWS = [
  {
    tier: "Standard cleaning",
    floor: "From $165",
    summary:
      "Kitchens, bathrooms, reachable dusting, empty microwave interior, and vacuumed/mopped floors for maintained homes (save 10% to 20% Visit #2+).",
  },
  {
    tier: "Deep cleaning",
    floor: "From $235",
    summary:
      "Adds shower glass and tile scrubbing plus hand-wiped baseboards, door frames, switch plates, return vents, window sills, and ceiling fans ($380 for 3 bed, 2 bath, 1,500 sq ft).",
  },
  {
    tier: "Move-in / move-out",
    floor: "From $325",
    summary:
      "Full vacant-home clean including wiped interiors of cleared kitchen cabinets, bathroom vanities, drawers, and closets.",
  },
] as const;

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
  offerBannerTitle,
  offerBannerBody,
  regularFloorsReference,
  heroPhoto = null,
  scopeRows,
}: PaidOfferLandingProps) {
  const hasTrackedLandingView = useRef(false);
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
        ["1", "Share project square footage & handoff date"],
        ["2", "Site walkthrough or photo scope review"],
        ["3", "Receive your written room-by-room proposal"],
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
        <div className="home-wrap flex min-h-[64px] items-center justify-between gap-3 py-2">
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
              className="paid-header-icon-btn"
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
        <div className="home-wrap py-4 sm:py-8 lg:py-14">
          <div className="paid-hero-grid">
            <div className="paid-hero-story">
              <div className="paid-hero-copy min-w-0">
                <p className="paid-eyebrow">{eyebrow}</p>
                <h1 id="paid-title" className="paid-h1">
                  {h1}
                </h1>
                <p className="paid-subhead">{subhead}</p>
                <div className="paid-trust-inline">
                  <GoogleRating />
                  <span className="paid-trust-facts">
                    {isCommercial
                      ? "Liability insured, COI available on request, month-to-month, no long contracts"
                      : "Hundreds of happy clients, liability insured, COI available on request"}
                  </span>
                </div>
                <ul className="paid-hero-proof-list hidden lg:grid">
                  {proofRow.map((point) => (
                    <li key={point}>
                      <Icon name="check" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p className="paid-policy-note hidden lg:block">{lateCancelDisclosure}</p>
              </div>

              {!isCommercial && heroPhoto ? (
                <div className="paid-hero-media">
                  <div className="paid-job-photo">
                    <div className="paid-job-photo-frame">
                      <Image
                        src={heroPhoto.src}
                        alt={heroPhoto.alt}
                        fill
                        priority
                        fetchPriority="high"
                        sizes="(min-width: 1024px) 480px, 348px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              ) : null}

              {isCommercial && scopeRows && scopeRows.length > 0 ? (
                <div className="paid-hero-media">
                  <div className="paid-scope-rows" aria-label="Post-construction final-clean scope">
                    {scopeRows.map(([title, detail]) => (
                      <div key={title} className="paid-scope-row">
                        <span className="paid-scope-row-title">{title}</span>
                        <span className="paid-scope-row-desc">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <div id="lp-conversion-card" className="paid-hero-form site-form-panel min-w-0 scroll-mt-4">
              {isCommercial ? (
                <CommercialQuoteForm
                  source={sourceTag}
                  defaultService={defaultCommercialService}
                  title={primaryCtaLabel}
                  subtitle="Share square footage, dust stage, and target handoff date for a written project quote. Ongoing work runs month-to-month, no long contracts."
                />
              ) : (
                <div
                  className="paid-calc-sheet [&_.fresno-starter-card]:border-0 [&_.fresno-starter-card]:bg-transparent [&_.fresno-starter-card]:p-0 [&_.fresno-starter-card]:rounded-none [&_.fresno-starter-card]:shadow-none"
                  data-has-booking-url={resolvedBookingUrl ? "true" : undefined}
                >
                  {offerKey && offerBannerTitle && offerBannerBody ? (
                    <div className="mb-4 border-b border-hairline pb-4" role="status" data-offer={offerKey}>
                      <p className="paid-offer-title">{offerBannerTitle}</p>
                      <p className="paid-offer-sub mt-1">{offerBannerBody}</p>
                    </div>
                  ) : null}
                  <FresnoInstantPriceCalculator
                    defaultService={defaultCalculatorTier}
                    directBookingUrl={resolvedBookingUrl}
                    source={sourceTag}
                    offer={offerKey}
                    compact
                  />
                </div>
              )}

              <div className="paid-under-form">
                <div className="paid-under-row">
                  <a
                    href={business.phoneHref.replace("tel:", "sms:")}
                    data-phone-location="paid_under_form"
                    className="paid-under-chip"
                  >
                    <Icon name="message" className="h-4 w-4" />
                    <span>{`Text ${business.phoneDisplay}`}</span>
                  </a>
                  <span className="paid-under-meta">
                    {isCommercial
                      ? `${business.hoursDisplay}, month-to-month, no long contracts`
                      : "Open Mon-Sat starting 2 days out, $0 charged today"}
                  </span>
                </div>
                <p className="text-[14px] leading-5 text-slate">{lateCancelDisclosure}</p>
                {regularFloorsReference ? (
                  <p className="text-[14px] leading-5 text-slate">{regularFloorsReference}</p>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      {!isCommercial ? (
        <section className="border-b border-hairline bg-paper" aria-labelledby="paid-scope-summary-title">
          <div className="home-wrap py-12 md:py-16">
            <p className="paid-eyebrow">Clear flat-rate tiers</p>
            <h2 id="paid-scope-summary-title" className="type-h2 mt-1 text-ink">
              What is included in every tier
            </h2>
            <div className="paid-scope-rows mt-6">
              {FLAT_TIER_SCOPE_ROWS.map((row) => (
                <div key={row.tier} className="paid-scope-row">
                  <div className="paid-scope-row-head">
                    <span className="paid-scope-row-title">{row.tier}</span>
                    <span className="paid-scope-row-floor">{row.floor}</span>
                  </div>
                  <p className="paid-scope-row-desc">{row.summary}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[14px] leading-6 text-slate">{ADD_ON_SUMMARY_LINE}</p>
          </div>
        </section>
      ) : null}

      <section className="border-b border-hairline bg-band" aria-labelledby="paid-reviews-title">
        <div className="site-section">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="paid-eyebrow">Customer feedback</p>
              <h2 id="paid-reviews-title" className="type-h2 mt-1 text-ink">
                What customers say on Google
              </h2>
            </div>
            <div className="paid-review-kicker">
              <GoogleGMark className="paid-google-g" />
              <StarRow className="ns-stars paid-stars" />
              <span>5.0 Rated on Google, hundreds of happy clients</span>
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
            <h2>{isCommercial ? "Scope your project" : "Ready to check your price?"}</h2>
            <p className="mt-3 max-w-md text-base leading-6 text-slate lg:text-lg">
              {isCommercial
                ? "Share your square footage, dust stage, and target handoff date for a written proposal. Liability insured, COI available on request. Month-to-month, no long contracts."
                : "See your exact price online before booking, pick an open Mon-Sat slot starting 2 days out, and pay $0 today. Free cancellation until 24 hours before; 50% fee within 24 hours."}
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
        <div className="home-wrap flex flex-col gap-2 text-[14px] text-white/85 sm:flex-row sm:items-center sm:justify-between">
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
        href="#lp-conversion-card"
        label={isCommercial ? "Request walkthrough" : "See price & book"}
        bookingAvailable={!isCommercial}
        onClick={() => trackStickyCta("sticky_mobile")}
        onCallClick={() => trackStickyCta("sticky_mobile_call", false)}
      />
    </div>
  );
}
