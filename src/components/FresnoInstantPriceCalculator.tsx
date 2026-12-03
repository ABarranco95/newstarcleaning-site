"use client";

import Link from "next/link";
import { Suspense, useEffect, useId, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import BookingPortalLink from "@/components/BookingPortalLink";
import ShareQuoteButton from "@/components/ShareQuoteButton";
import { business } from "@/lib/business";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { trackFunnelEvent } from "@/lib/conversionTracking";
import {
  buildRecurringUpkeepPreview,
  calculateFresnoInstantEstimate,
  FRESNO_SQFT_PRESETS,
  normalizeFresnoServiceParam,
  type FresnoFrequency,
  type FresnoResidentialService,
} from "@/lib/fresnoPricingEngine";
import {
  parseFresnoBathsParam,
  parseFresnoBedsParam,
  parseFresnoFrequencyParam,
  parseFresnoSqftPresetParam,
} from "@/lib/quoteShare";
import { normalizedZip } from "@/lib/markets";
import {
  applyReferralHintsToSearchParams,
  captureReferralUrlHints,
  formatNeighborInviteBadge,
  type ReferralUrlHints,
} from "@/lib/bookingUrlHints";

export interface FresnoInstantPriceCalculatorProps {
  id?: string;
  defaultService?: "STANDARD" | "DEEP" | "MOVE_OUT";
  defaultCity?: string;
  directBookingUrl?: string | null;
  source?: string;
  compact?: boolean;
  offer?: string;
  lockService?: boolean;
  defaultBeds?: number;
  defaultBaths?: number;
  defaultSqftId?: string;
  variant?: "hero" | "inline";
}

const configuredDirectBookingUrl = resolveDirectBookingUrl();

const SERVICE_TABS: ReadonlyArray<{
  key: FresnoResidentialService;
  label: string;
  slug: string;
  portalName: string;
}> = [
  {
    key: "STANDARD",
    label: "Standard",
    slug: "standard-cleaning",
    portalName: "Standard recurring cleaning",
  },
  {
    key: "DEEP",
    label: "Deep Clean",
    slug: "deep-cleaning",
    portalName: "Deep cleaning",
  },
  {
    key: "MOVE_OUT",
    label: "Move-Out",
    slug: "move-out-cleaning",
    portalName: "Move-in / move-out cleaning",
  },
];

const BEDROOM_OPTIONS = [1, 2, 3, 4, 5, 6] as const;
const BATHROOM_OPTIONS = [1, 1.5, 2, 2.5, 3, 3.5, 4] as const;

const STANDARD_FREQUENCIES: ReadonlyArray<{
  key: FresnoFrequency;
  label: string;
  shortTag?: string;
  portalValue: string;
}> = [
  { key: "BIWEEKLY", label: "Bi-weekly", shortTag: "-15%", portalValue: "bi-weekly" },
  { key: "WEEKLY", label: "Weekly", shortTag: "-20%", portalValue: "weekly" },
  { key: "MONTHLY", label: "Monthly", shortTag: "-10%", portalValue: "monthly" },
  { key: "ONE_TIME", label: "One-time", portalValue: "one-time" },
];

function buildSsrCalculatorBookingHref(args: {
  baseUrl: string;
  service: string;
  city?: string;
  zip?: string;
  frequency: string;
  beds: number;
  baths: number;
  sqft: number;
  pathname: string;
  offer?: string;
}): string {
  try {
    const url = new URL(args.baseUrl);
    url.searchParams.set("nsc_service", args.service);
    if (args.city) url.searchParams.set("nsc_city", args.city);
    if (args.zip) {
      url.searchParams.set("zip", args.zip);
      url.searchParams.set("nsc_zip", args.zip);
    }
    url.searchParams.set("nsc_frequency", args.frequency);
    url.searchParams.set("nsc_beds", String(args.beds));
    url.searchParams.set("nsc_baths", String(args.baths));
    url.searchParams.set("nsc_sqft", String(args.sqft));
    if (args.offer === "first_deep_20") url.searchParams.set("offer", args.offer);
    url.searchParams.set("market", "fresno");
    url.searchParams.set("nsc_market", "fresno");
    url.searchParams.set(
      "utm_source_page",
      args.pathname ? `newstarcleaning.com${args.pathname}` : "newstarcleaning.com",
    );
    return url.toString();
  } catch {
    return args.baseUrl;
  }
}

export default function FresnoInstantPriceCalculator({
  id,
  defaultService = "STANDARD",
  defaultCity,
  directBookingUrl,
  source = "instant_calculator",
  compact = false,
  offer,
  lockService = false,
  defaultBeds = 3,
  defaultBaths = 2,
  defaultSqftId = "1200-1799",
  variant = "inline",
}: FresnoInstantPriceCalculatorProps) {
  const pathname = usePathname();
  const uid = useId();
  const resolvedBookingUrl =
    directBookingUrl === undefined ? configuredDirectBookingUrl : directBookingUrl;

  const [hydrated, setHydrated] = useState<boolean>(false);
  const [priceRevealed, setPriceRevealed] = useState<boolean>(false);
  const [service, setService] = useState<FresnoResidentialService>(defaultService);
  const [frequency, setFrequency] = useState<FresnoFrequency>("ONE_TIME");
  const [beds, setBeds] = useState<number>(defaultBeds);
  const [baths, setBaths] = useState<number>(defaultBaths);
  const [sqftId, setSqftId] = useState<string>(defaultSqftId);
  const [urlCity, setUrlCity] = useState<string>("");
  const [urlZip, setUrlZip] = useState<string>("");
  const [activeOffer, setActiveOffer] = useState<string>(offer ?? "");
  const [referralHints, setReferralHints] = useState<ReferralUrlHints>({});
  const hasTrackedRef = useRef<boolean>(false);

  const isServiceLocked = Boolean(
    lockService || pathname === "/lp/deep-clean" || pathname === "/lp/move-out",
  );

  useEffect(() => {
    setService(defaultService);
  }, [defaultService]);

  useEffect(() => {
    setHydrated(true);
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const incomingCity = params.get("city") || params.get("nsc_city");
    if (incomingCity) setUrlCity(incomingCity.trim());
    const incomingOffer = params.get("offer");
    if (
      incomingOffer &&
      (Boolean(offer) || pathname === "/lp/first-deep-20" || pathname.startsWith("/google-ads"))
    ) {
      setActiveOffer(incomingOffer.trim());
    }
    const hints = captureReferralUrlHints(params);
    setReferralHints(hints);
    const explicitZip = normalizedZip(params.get("zip") || params.get("nsc_zip"));
    const effectiveZip = explicitZip ? explicitZip.slice(0, 5) : hints.resolvedZip || "";
    if (effectiveZip) setUrlZip(effectiveZip);

    const incomingService = params.get("service") || params.get("nsc_service");
    if (incomingService && !isServiceLocked) {
      setService(normalizeFresnoServiceParam(incomingService, defaultService));
    }

    const parsedBeds = parseFresnoBedsParam(
      params.get("beds") || params.get("bedrooms") || params.get("nsc_beds"),
    );
    if (parsedBeds !== null) setBeds(parsedBeds);

    const parsedBaths = parseFresnoBathsParam(
      params.get("baths") || params.get("bathrooms") || params.get("nsc_baths"),
    );
    if (parsedBaths !== null) setBaths(parsedBaths);

    const parsedSqftPreset = parseFresnoSqftPresetParam(
      params.get("sqft") || params.get("size") || params.get("nsc_sqft"),
    );
    if (parsedSqftPreset) setSqftId(parsedSqftPreset);

    const parsedFreq = parseFresnoFrequencyParam(
      params.get("freq") ||
        params.get("frequency") ||
        params.get("nsc_freq") ||
        params.get("nsc_frequency"),
    );
    if (parsedFreq) setFrequency(parsedFreq);
  }, [defaultService, isServiceLocked, offer, pathname]);

  const activePreset = useMemo(
    () => FRESNO_SQFT_PRESETS.find((preset) => preset.id === sqftId) ?? FRESNO_SQFT_PRESETS[1],
    [sqftId],
  );

  const estimate = useMemo(
    () =>
      calculateFresnoInstantEstimate({
        beds,
        baths,
        sqft: activePreset.sqft,
        condition: "lived_in",
        serviceType: service,
      }),
    [beds, baths, activePreset.sqft, service],
  );

  const activeTabMeta = useMemo(
    () => SERVICE_TABS.find((tab) => tab.key === service) ?? SERVICE_TABS[0],
    [service],
  );

  const activeStandardPrice = useMemo(() => {
    if (frequency === "WEEKLY") return estimate.standardWeekly;
    if (frequency === "BIWEEKLY") return estimate.standardBiweekly;
    if (frequency === "MONTHLY") return estimate.standardMonthly;
    return estimate.standardOneTime;
  }, [estimate, frequency]);

  const activeDollars =
    service === "STANDARD"
      ? activeStandardPrice
      : service === "DEEP"
        ? estimate.deepClean
        : estimate.moveOut;

  const effectiveCity = (defaultCity || urlCity || "").trim();
  const isCustomLarge = Boolean(activePreset.isCustom);
  const hasFirstCleanOffer = activeOffer === "first_deep_20" && !isCustomLarge;
  const discountedOneTimeDollars = hasFirstCleanOffer
    ? Math.round(activeDollars * 0.8)
    : activeDollars;
  const discountedFirstStandardDollars = hasFirstCleanOffer
    ? Math.round(estimate.standardOneTime * 0.8)
    : estimate.standardOneTime;

  const recurringPreview = useMemo(() => {
    if (isCustomLarge) return null;
    const isOneTimeClean =
      service === "DEEP" || (service === "STANDARD" && frequency === "ONE_TIME");
    if (!isOneTimeClean) return null;
    return buildRecurringUpkeepPreview({
      beds,
      baths,
      sqft: activePreset.sqft,
    });
  }, [baths, beds, frequency, isCustomLarge, activePreset.sqft, service]);

  const activeFrequencyMeta = useMemo(
    () =>
      STANDARD_FREQUENCIES.find((item) => item.key === frequency) ?? STANDARD_FREQUENCIES[0],
    [frequency],
  );

  const portalFrequency =
    service === "STANDARD" && frequency !== "ONE_TIME"
      ? activeFrequencyMeta.portalValue
      : undefined;

  const bookingHandoffFrequency =
    service === "STANDARD" ? activeFrequencyMeta.portalValue : "one-time";

  const fallbackQuoteHref = useMemo(() => {
    const query = new URLSearchParams();
    query.set("service", activeTabMeta.slug);
    if (effectiveCity) query.set("city", effectiveCity);
    if (portalFrequency) query.set("frequency", portalFrequency);
    if (activeOffer === "first_deep_20") query.set("offer", activeOffer);
    if (referralHints.explicitZip) query.set("zip", referralHints.explicitZip);
    applyReferralHintsToSearchParams(query, referralHints);
    return `/book-now?${query.toString()}`;
  }, [activeOffer, activeTabMeta.slug, effectiveCity, portalFrequency, referralHints]);

  const neighborBadgeText = useMemo(
    () =>
      formatNeighborInviteBadge({
        ref: referralHints.ref,
        hood: referralHints.hood,
        zip: urlZip || referralHints.resolvedZip,
      }),
    [referralHints.hood, referralHints.ref, referralHints.resolvedZip, urlZip],
  );

  const recordInteraction = (nextService = service) => {
    setPriceRevealed(true);
    if (hasTrackedRef.current) return;
    hasTrackedRef.current = true;
    const tab = SERVICE_TABS.find((item) => item.key === nextService) ?? activeTabMeta;
    trackFunnelEvent("price_view", {
      source,
      service: tab.portalName,
      city: effectiveCity || "Fresno",
      page: pathname || "/",
    });
  };

  const priceCaption =
    service === "STANDARD"
      ? frequency === "ONE_TIME"
        ? "One-time standard estimate"
        : `${activeFrequencyMeta.label} recurring estimate`
      : service === "DEEP"
        ? "Deep cleaning estimate"
        : "Empty-home move-out estimate";

  const ctaLabel = isCustomLarge
    ? "Request custom quote"
    : resolvedBookingUrl
      ? "Continue to booking"
      : "Get exact quote";

  const ctaClassName =
    "fresno-calc-cta inline-flex min-h-[48px] min-w-[44px] w-full sm:w-auto sm:min-w-[216px] items-center justify-center rounded-[10px] border border-gold bg-gold px-6 py-3 text-center text-[16px] lg:text-[18px] font-bold text-ink transition-colors hover:border-gold-hover hover:bg-gold-hover active:scale-[0.985] whitespace-nowrap";

  const ssrBookingHref = resolvedBookingUrl
    ? buildSsrCalculatorBookingHref({
        baseUrl: resolvedBookingUrl,
        service: activeTabMeta.portalName,
        city: effectiveCity || undefined,
        zip: urlZip || undefined,
        frequency: bookingHandoffFrequency,
        beds,
        baths,
        sqft: activePreset.sqft,
        pathname: pathname || "/",
        offer: activeOffer || undefined,
      })
    : fallbackQuoteHref;

  const ssrBookingAnchor = (
    <a href={ssrBookingHref} className={ctaClassName}>
      {ctaLabel}
    </a>
  );

  return (
    <div
      id={id}
      data-testid="fresno-instant-calculator"
      data-calc-variant={variant}
      className={`fresno-starter-card w-full scroll-mt-24 rounded-[14px] border border-hairline bg-paper text-ink ${compact ? "p-4 sm:p-6" : "p-4 sm:p-6"}`}
    >
      {neighborBadgeText ? (
        <div
          role="status"
          data-testid="neighbor-invite-badge"
          className="mb-4 flex items-start gap-2.5 border-b border-hairline pb-3 text-[14px] leading-5 text-ink"
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="mt-0.5 h-4 w-4 shrink-0 text-navy"
          >
            <path d="M10 2.5 3 8v9a1 1 0 0 0 1 1h4.5v-5h3v5H16a1 1 0 0 0 1-1V8l-7-5.5Z" />
          </svg>
          <div className="min-w-0">
            <p className="font-bold text-ink">{neighborBadgeText}</p>
            {referralHints.dayLabel ? (
              <p className="mt-0.5 text-[14px] font-normal text-slate">
                Local route day: crews in your corridor on {referralHints.dayLabel}.
              </p>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* 1. Service Type Segmented Bar */}
      {!isServiceLocked ? (
        <div
          role="group"
          aria-label="Cleaning service type"
          className="mb-4 grid grid-cols-3 gap-2 rounded-[10px] border border-hairline bg-band p-1"
        >
          {SERVICE_TABS.map((tab) => {
            const selected = service === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  recordInteraction(tab.key);
                  setService(tab.key);
                }}
                className={`flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-[6px] px-2 py-2 text-center text-[14px] transition-colors ${
                  selected
                    ? "bg-navy font-bold text-paper"
                    : "bg-transparent font-normal text-slate hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      ) : null}

      {/* 2. Home Size Selectors */}
      <div className="fresno-starter-fields">
        <div>
          <label htmlFor={`${uid}-beds`} className="fresno-starter-label">
            Bedrooms
          </label>
          <select
            id={`${uid}-beds`}
            value={beds}
            onChange={(e) => {
              recordInteraction();
              setBeds(Number(e.target.value));
            }}
            className="fresno-starter-select"
          >
            {BEDROOM_OPTIONS.map((count) => (
              <option key={count} value={count}>
                {count}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${uid}-baths`} className="fresno-starter-label">
            Bathrooms
          </label>
          <select
            id={`${uid}-baths`}
            value={baths}
            onChange={(e) => {
              recordInteraction();
              setBaths(Number(e.target.value));
            }}
            className="fresno-starter-select"
          >
            {BATHROOM_OPTIONS.map((count) => (
              <option key={count} value={count}>
                {count}
              </option>
            ))}
          </select>
        </div>

        <div className="fresno-starter-sqft">
          <label htmlFor={`${uid}-sqft`} className="fresno-starter-label">
            Home size
          </label>
          <select
            id={`${uid}-sqft`}
            value={sqftId}
            onChange={(e) => {
              recordInteraction();
              setSqftId(e.target.value);
            }}
            className="fresno-starter-select"
          >
            {FRESNO_SQFT_PRESETS.map((preset) => (
              <option key={preset.id} value={preset.id}>
                {preset.isCustom ? "3,500+ sq ft" : `${preset.label} sq ft`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 3. Visit-Frequency Bar */}
      {service === "STANDARD" ? (
        <div
          role="group"
          aria-label="Visit frequency"
          className="mt-4 grid grid-cols-2 gap-2 rounded-[10px] border border-hairline bg-band p-1 sm:grid-cols-4"
        >
          {STANDARD_FREQUENCIES.map((opt) => {
            const selected = frequency === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  recordInteraction();
                  setFrequency(opt.key);
                }}
                className={`inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-1 rounded-[6px] px-2 py-2 text-[14px] whitespace-nowrap transition-colors ${
                  selected
                    ? "bg-navy font-bold text-paper"
                    : "text-slate font-normal hover:bg-paper hover:text-ink"
                }`}
              >
                <span>{opt.label}</span>
                {opt.shortTag ? (
                  <span className={selected ? "font-bold text-paper" : "font-normal text-slate"}>
                    {opt.shortTag}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      ) : null}

      {/* 4. On-Demand Estimate Reveal + Booking Action */}
      <div
        aria-live="polite"
        data-testid="fresno-calculator-price"
        className="mt-4 flex flex-col gap-4 border-t border-hairline pt-4 sm:flex-row sm:items-center sm:justify-between"
      >
        {priceRevealed ? (
          <>
            <div className="min-w-0">
              <p className="text-[14px] font-normal text-slate">{priceCaption}</p>
              {isCustomLarge ? (
                <p className="mt-1 text-[16px] font-bold text-ink lg:text-[18px]">
                  Custom walkthrough or photo quote
                </p>
              ) : service === "STANDARD" && frequency !== "ONE_TIME" ? (
                <div className="mt-1">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="text-[24px] leading-[1.2] font-bold tracking-[-0.01em] text-ink tabular-nums lg:text-[32px] lg:leading-[1.15]">
                      ${activeDollars}
                    </span>
                    <span className="text-[14px] font-normal text-slate">/ visit</span>
                  </div>
                  <p
                    data-testid="fresno-calculator-recurring-parity"
                    className="mt-1 text-[14px] font-normal text-slate tabular-nums"
                  >
                    {hasFirstCleanOffer
                      ? `$${discountedFirstStandardDollars} first clean with 20% off, normally $${estimate.standardOneTime}, then $${activeDollars}/visit`
                      : `First visit $${estimate.standardOneTime}, then $${activeDollars}/visit`}
                  </p>
                </div>
              ) : (
                <div className="mt-1">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="text-[24px] leading-[1.2] font-bold tracking-[-0.01em] text-ink tabular-nums lg:text-[32px] lg:leading-[1.15]">
                      ${hasFirstCleanOffer ? discountedOneTimeDollars : activeDollars}
                    </span>
                    <span className="text-[14px] font-normal text-slate">
                      {hasFirstCleanOffer
                        ? `first clean with 20% off, normally $${activeDollars}`
                        : "flat rate"}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="shrink-0">
              {resolvedBookingUrl && !isCustomLarge ? (
                hydrated ? (
                  <Suspense fallback={ssrBookingAnchor}>
                    <BookingPortalLink
                      baseUrl={resolvedBookingUrl}
                      service={activeTabMeta.portalName}
                      city={effectiveCity || undefined}
                      zip={urlZip || undefined}
                      frequency={bookingHandoffFrequency}
                      bedrooms={String(beds)}
                      bathrooms={String(baths)}
                      sqft={String(activePreset.sqft)}
                      refCode={referralHints.ref}
                      hood={referralHints.hood}
                      day={referralHints.day}
                      offer={activeOffer || undefined}
                      sourcePage={pathname}
                      ctaLocation="instant_calculator"
                      label={ctaLabel}
                      showIcon={false}
                      className={ctaClassName}
                    />
                  </Suspense>
                ) : (
                  ssrBookingAnchor
                )
              ) : (
                <Link href={fallbackQuoteHref} className={ctaClassName}>
                  {ctaLabel}
                </Link>
              )}
            </div>
          </>
        ) : (
          <>
            <p className="min-w-0 text-[14px] leading-[1.45] text-slate">
              Select your home details to see your flat rate right here. $0 charged today; free cancel or reschedule up to 24 hours before (50% after).
            </p>
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => recordInteraction()}
                className={ctaClassName}
              >
                See your price
              </button>
            </div>
          </>
        )}
      </div>

      {priceRevealed && recurringPreview ? (
        <p
          data-testid="recurring-savings-preview"
          className="mt-4 border-t border-hairline pt-3 text-[14px] font-normal leading-[1.45] text-ink"
        >
          Ongoing bi-weekly upkeep: ${recurringPreview.biweeklyDollars}/visit (15% off) or monthly ${recurringPreview.monthlyDollars}/visit (10% off), no contracts.
        </p>
      ) : null}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[14px] text-slate">
        {priceRevealed ? (
          <span>Customize add-ons and pick your open date next. Nothing charged today; free cancel or reschedule up to 24 hours before (50% after).</span>
        ) : (
          <span>No phone number needed to see your flat rate.</span>
        )}
        <div className="flex flex-wrap items-center gap-3">
          {priceRevealed && !isCustomLarge ? (
            <ShareQuoteButton
              service={activeTabMeta.slug}
              beds={beds}
              baths={baths}
              sqft={sqftId}
              zip={urlZip || undefined}
              freq={bookingHandoffFrequency}
              refCode={referralHints.ref}
              hood={referralHints.hood}
              day={referralHints.day}
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center gap-2 rounded-[10px] border border-hairline bg-paper px-3.5 py-2 text-[14px] font-bold text-navy transition-colors hover:border-navy hover:bg-band"
            />
          ) : null}
          <a
            href={business.phoneHref}
            data-phone-location="instant_calculator"
            className="inline-flex min-h-[44px] items-center font-bold text-navy underline underline-offset-4 hover:text-ink"
          >
            Text or call {business.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
