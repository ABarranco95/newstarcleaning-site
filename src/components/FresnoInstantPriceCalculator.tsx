"use client";

import Link from "next/link";
import { Suspense, useEffect, useId, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import BookingPortalLink from "@/components/BookingPortalLink";
import ShareQuoteButton from "@/components/ShareQuoteButton";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { trackFunnelEvent } from "@/lib/conversionTracking";
import {
  buildRecurringUpkeepPreview,
  calculateFresnoInstantEstimate,
  calculateFresnoMoveOutBundle,
  estimateFresnoHomeWindows,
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
import { isNearbyAssistedZip, isServiceZip, normalizedZip } from "@/lib/markets";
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
  offer?: "first_deep_20";
  lockService?: boolean;
}

type MoveOutPackageTier = "ESSENTIALS" | "COMPLETE";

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

const CLOVIS_ZIPS = new Set(["93611", "93612", "93613", "93619"]);
const MADERA_ZIPS = new Set(["93636", "93637", "93638", "93639"]);

function resolveZipCityLabel(zip: string): string {
  const five = zip.slice(0, 5);
  if (CLOVIS_ZIPS.has(five)) return "Clovis";
  if (MADERA_ZIPS.has(five)) return "Madera";
  if (five === "93650") return "North Fresno";
  if (/^937\d{2}$/.test(five)) return "Fresno";
  return "Central Valley";
}

function CheckMark() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mt-0.5 h-4 w-4 shrink-0 text-[#0E2A4D]"
    >
      <path d="M13.25 4.5 6.5 11.25 3 7.75" />
    </svg>
  );
}

const SELECT_CLASS =
  "block w-full min-w-0 min-h-[48px] cursor-pointer appearance-none rounded-[10px] border border-[#525D6E]/45 bg-white py-2 pr-9 pl-3 text-[16px] font-normal leading-[1.4] text-[#111927] tabular-nums transition-[border-color,background-color] duration-120 hover:border-[#0E2A4D] focus:border-[#0E2A4D] focus:outline-none focus:ring-2 focus:ring-[#0E2A4D]/20 bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230E2A4D' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")] bg-[length:16px] bg-[position:right_12px_center] bg-no-repeat";

export default function FresnoInstantPriceCalculator({
  id,
  defaultService = "STANDARD",
  defaultCity,
  directBookingUrl,
  source = "instant_calculator",
  compact = false,
  offer,
  lockService = false,
}: FresnoInstantPriceCalculatorProps) {
  const pathname = usePathname();
  const uid = useId();
  const resolvedBookingUrl =
    directBookingUrl === undefined ? configuredDirectBookingUrl : directBookingUrl;

  const [service, setService] = useState<FresnoResidentialService>(defaultService);
  const [frequency, setFrequency] = useState<FresnoFrequency>("BIWEEKLY");
  const [moveOutTier, setMoveOutTier] = useState<MoveOutPackageTier>("ESSENTIALS");
  const [beds, setBeds] = useState<number>(3);
  const [baths, setBaths] = useState<number>(2);
  const [sqftId, setSqftId] = useState<string>("1200-1799");
  const [customWindowCount, setCustomWindowCount] = useState<number | null>(null);
  const [urlCity, setUrlCity] = useState<string>("");
  const [zipInput, setZipInput] = useState<string>("");
  const [referralHints, setReferralHints] = useState<ReferralUrlHints>({});
  const hasTrackedRef = useRef<boolean>(false);

  useEffect(() => {
    setService(defaultService);
  }, [defaultService]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const incomingCity = params.get("city") || params.get("nsc_city");
    if (incomingCity) setUrlCity(incomingCity.trim());
    const hints = captureReferralUrlHints(params);
    setReferralHints(hints);
    const explicitZip = normalizedZip(params.get("zip") || params.get("nsc_zip"));
    const effectiveZip = explicitZip ? explicitZip.slice(0, 5) : hints.resolvedZip || "";
    if (effectiveZip) setZipInput(effectiveZip);

    const incomingService = params.get("service") || params.get("nsc_service");
    if (incomingService) {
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
  }, [defaultService]);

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

  const autoWindowEstimate = useMemo(
    () =>
      estimateFresnoHomeWindows({
        beds,
        baths,
        sqft: activePreset.sqft,
        propertyType: "house",
      }),
    [beds, baths, activePreset.sqft],
  );

  const effectiveWindows = customWindowCount ?? autoWindowEstimate.count;

  const moveOutBundle = useMemo(
    () =>
      calculateFresnoMoveOutBundle({
        beds,
        baths,
        sqft: activePreset.sqft,
        condition: "lived_in",
        propertyType: "house",
        windowCount: effectiveWindows,
      }),
    [beds, baths, activePreset.sqft, effectiveWindows],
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

  const baseDeepDollars = estimate.deepClean;
  const offerDeepDollars =
    offer === "first_deep_20" ? Math.max(235, Math.round(baseDeepDollars * 0.8)) : baseDeepDollars;

  const activeDollars =
    service === "STANDARD"
      ? activeStandardPrice
      : service === "DEEP"
        ? offerDeepDollars
        : moveOutTier === "COMPLETE"
          ? moveOutBundle.completeDollars
          : moveOutBundle.essentialsDollars;

  const standardSavings =
    service === "STANDARD" && frequency !== "ONE_TIME"
      ? Math.max(0, estimate.standardOneTime - activeStandardPrice)
      : 0;

  const validatedZip = normalizedZip(zipInput)?.slice(0, 5) || "";
  const zipInServiceArea = validatedZip ? isServiceZip(validatedZip) : false;
  const zipNearbyAssisted = validatedZip ? isNearbyAssistedZip(validatedZip) : false;
  const zipOutOfArea = Boolean(validatedZip) && !zipInServiceArea && !zipNearbyAssisted;
  const effectiveZip = zipInServiceArea ? validatedZip : referralHints.resolvedZip || "";

  const effectiveCity = (defaultCity || urlCity || "").trim();
  const isCustomLarge = Boolean(activePreset.isCustom);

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

  const portalAddons = useMemo(() => {
    if (service === "MOVE_OUT" && moveOutTier === "COMPLETE") {
      return ["inside_oven", "inside_fridge"] as const;
    }
    return undefined;
  }, [service, moveOutTier]);

  const fallbackQuoteHref = useMemo(() => {
    const query = new URLSearchParams();
    query.set("service", activeTabMeta.slug);
    if (effectiveCity) query.set("city", effectiveCity);
    if (portalFrequency) query.set("frequency", portalFrequency);
    const carryZip = validatedZip || referralHints.explicitZip;
    if (carryZip) query.set("zip", carryZip);
    applyReferralHintsToSearchParams(query, referralHints);
    return `/book-now?${query.toString()}`;
  }, [activeTabMeta.slug, effectiveCity, portalFrequency, referralHints, validatedZip]);

  const neighborBadgeText = useMemo(
    () =>
      formatNeighborInviteBadge({
        ref: referralHints.ref,
        hood: referralHints.hood,
        zip: effectiveZip || referralHints.resolvedZip,
      }),
    [referralHints.hood, referralHints.ref, referralHints.resolvedZip, effectiveZip],
  );

  const recordInteraction = (nextService = service) => {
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
        : moveOutTier === "COMPLETE"
          ? `Complete Out-the-Door move-out (${effectiveWindows} windows)`
          : "Essentials Turnover move-out estimate";

  const serviceIncludedHighlight =
    service === "STANDARD"
      ? "Kitchen, bathrooms, dusting & floors"
      : service === "DEEP"
        ? "Baseboards, doors, trim & reachable vents"
        : moveOutTier === "COMPLETE"
          ? `Empty cabinets/closets + fridge, oven & ${effectiveWindows} windows`
          : "Empty cabinets, drawers, closets & baseboards";

  const ctaLabel = isCustomLarge
    ? "Request custom quote"
    : zipNearbyAssisted
      ? "Check route availability"
      : resolvedBookingUrl
        ? "Book online at this price"
        : "Get exact quote";

  const ctaClassName =
    "fresno-calc-cta inline-flex min-h-[52px] w-full sm:w-auto sm:min-w-[236px] cursor-pointer items-center justify-center rounded-[10px] bg-[#E5A524] px-5 py-3 text-center text-[17px] font-bold leading-[1.35] text-[#111927] transition-[background-color,transform] duration-120 hover:bg-[#d1961f] active:scale-[0.985] whitespace-nowrap sm:text-[18px]";

  return (
    <div
      id={id}
      data-testid="fresno-instant-calculator"
      className={`fresno-starter-card w-full scroll-mt-24 rounded-[14px] border border-[#E0E4EA] bg-white text-[#111927] shadow-[0_16px_36px_-16px_rgb(17_25_39/0.14)] ${compact ? "p-4 sm:p-5" : "p-5 sm:p-6"}`}
    >
      {/* Top Coverage Header + Optional Inline ZIP Check (Zero Gate Friction) */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-[#E0E4EA] pb-3.5">
        <div className="min-w-0">
          <p className="text-[14px] font-bold leading-[1.4] text-[#111927]">
            Fresno, Clovis &amp; Madera
          </p>
          <p
            role="status"
            aria-live="polite"
            className={`text-[14px] leading-[1.4] ${
              zipInServiceArea
                ? "font-bold text-[#166440]"
                : zipOutOfArea
                  ? "font-bold text-[#AD1A2D]"
                  : "text-[#525D6E]"
            }`}
          >
            {zipInServiceArea
              ? `Covered: ${resolveZipCityLabel(validatedZip)} (${validatedZip})`
              : zipNearbyAssisted
                ? `Outer valley (${validatedZip}): route quote`
                : zipOutOfArea
                  ? `ZIP ${validatedZip} is outside Fresno, Clovis & Madera`
                  : "Instant flat-rate estimate, no ZIP gate"}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label
            htmlFor={`${uid}-zip`}
            className="text-[14px] font-bold text-[#525D6E]"
          >
            ZIP
          </label>
          <input
            id={`${uid}-zip`}
            name="zip"
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={5}
            value={zipInput}
            onChange={(e) => {
              const cleaned = e.target.value.replace(/\D/g, "").slice(0, 5);
              recordInteraction();
              setZipInput(cleaned);
            }}
            placeholder="Optional"
            aria-label="Optional 5-digit ZIP code"
            className="min-h-[48px] w-[112px] rounded-[10px] border border-[#525D6E]/45 bg-white px-3 text-[16px] font-normal text-[#111927] tabular-nums placeholder:text-[#525D6E] transition-[border-color] duration-120 hover:border-[#0E2A4D] focus:border-[#0E2A4D] focus:outline-none focus:ring-2 focus:ring-[#0E2A4D]/20"
          />
        </div>
      </div>

      {neighborBadgeText ? (
        <div
          role="status"
          data-testid="neighbor-invite-badge"
          className="mb-4 flex items-start gap-2.5 rounded-[10px] border border-[#E5A524]/60 bg-[#F1F3F5] px-3.5 py-2.5 text-[14px] leading-[1.45] text-[#111927]"
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="mt-0.5 h-4 w-4 shrink-0 text-[#0E2A4D]"
          >
            <path d="M10 2.5 3 8v9a1 1 0 0 0 1 1h4.5v-5h3v5H16a1 1 0 0 0 1-1V8l-7-5.5Z" />
          </svg>
          <div className="min-w-0">
            <p className="font-bold text-[#111927]">{neighborBadgeText}</p>
            {referralHints.dayLabel ? (
              <p className="mt-0.5 text-[14px] text-[#525D6E]">
                Local route day: crews in your corridor on {referralHints.dayLabel}.
              </p>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* 1. Service Type Segmented Control (10px outer -> 6px active navy thumb) */}
      {!lockService ? (
        <div
          role="group"
          aria-label="Cleaning service type"
          className="grid grid-cols-3 gap-1 rounded-[10px] border border-[#E0E4EA] bg-[#F1F3F5] p-1"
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
                className={`flex min-h-[48px] cursor-pointer items-center justify-center rounded-[6px] px-2 py-2 text-center text-[14px] font-bold transition-[background-color,color,transform] duration-120 active:scale-[0.985] sm:text-[15px] ${
                  selected
                    ? "bg-[#0E2A4D] text-white"
                    : "bg-transparent text-[#525D6E] hover:text-[#111927]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      ) : null}

      {/* 2. Home Size Selectors */}
      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        <div>
          <label
            htmlFor={`${uid}-beds`}
            className="mb-1.5 block text-[14px] font-bold leading-[1.35] text-[#525D6E]"
          >
            Bedrooms
          </label>
          <select
            id={`${uid}-beds`}
            value={beds}
            onChange={(e) => {
              recordInteraction();
              setBeds(Number(e.target.value));
            }}
            className={SELECT_CLASS}
          >
            {BEDROOM_OPTIONS.map((count) => (
              <option key={count} value={count}>
                {count} {count === 1 ? "Bedroom" : "Bedrooms"}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`${uid}-baths`}
            className="mb-1.5 block text-[14px] font-bold leading-[1.35] text-[#525D6E]"
          >
            Bathrooms
          </label>
          <select
            id={`${uid}-baths`}
            value={baths}
            onChange={(e) => {
              recordInteraction();
              setBaths(Number(e.target.value));
            }}
            className={SELECT_CLASS}
          >
            {BATHROOM_OPTIONS.map((count) => (
              <option key={count} value={count}>
                {count} {count === 1 ? "Bathroom" : "Bathrooms"}
              </option>
            ))}
          </select>
        </div>

        <div className="col-span-2 sm:col-span-1">
          <label
            htmlFor={`${uid}-sqft`}
            className="mb-1.5 block text-[14px] font-bold leading-[1.35] text-[#525D6E]"
          >
            Home size
          </label>
          <select
            id={`${uid}-sqft`}
            value={sqftId}
            onChange={(e) => {
              recordInteraction();
              setSqftId(e.target.value);
            }}
            className={SELECT_CLASS}
          >
            {FRESNO_SQFT_PRESETS.map((preset) => (
              <option key={preset.id} value={preset.id}>
                {preset.isCustom ? "3,500+ sq ft" : `${preset.label} sq ft`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 3A. Standard Visit-Frequency Bar */}
      {service === "STANDARD" ? (
        <div
          role="group"
          aria-label="Visit frequency"
          className="mt-3.5 grid grid-cols-2 gap-1 rounded-[10px] border border-[#E0E4EA] bg-[#F1F3F5] p-1 sm:grid-cols-4"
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
                className={`inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-1 rounded-[6px] px-2 py-1.5 text-[14px] font-bold tabular-nums whitespace-nowrap transition-[background-color,color,transform] duration-120 active:scale-[0.985] ${
                  selected
                    ? "bg-[#0E2A4D] text-white"
                    : "text-[#525D6E] hover:bg-white hover:text-[#111927]"
                }`}
              >
                <span>{opt.label}</span>
                {opt.shortTag ? (
                  <span className={selected ? "text-[#E5A524]" : "text-[#166440]"}>
                    {opt.shortTag}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      ) : null}

      {/* 3B. Move-Out Essentials Turnover vs Complete Out-the-Door Selector */}
      {service === "MOVE_OUT" && !isCustomLarge ? (
        <div className="mt-4">
          <div
            role="group"
            aria-label="Move-out package"
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
          >
            <button
              type="button"
              aria-pressed={moveOutTier === "ESSENTIALS"}
              onClick={() => {
                recordInteraction("MOVE_OUT");
                setMoveOutTier("ESSENTIALS");
              }}
              className={`flex min-h-[48px] cursor-pointer flex-col justify-between rounded-[10px] border p-3.5 text-left transition-[border-color,background-color,transform] duration-120 active:scale-[0.985] ${
                moveOutTier === "ESSENTIALS"
                  ? "border-[#0E2A4D] bg-[#F1F3F5] ring-1 ring-[#0E2A4D]"
                  : "border-[#E0E4EA] bg-white hover:border-[#525D6E]"
              }`}
            >
              <div className="flex w-full items-baseline justify-between gap-2">
                <span className="text-[15px] font-bold text-[#111927]">Essentials Turnover</span>
                <span className="text-[18px] font-bold text-[#0E2A4D] tabular-nums">
                  ${moveOutBundle.essentialsDollars}
                </span>
              </div>
              <span className="mt-1 text-[14px] leading-[1.4] text-[#525D6E]">
                Empty cabinets, drawers, closets, baseboards &amp; floors
              </span>
            </button>

            <button
              type="button"
              aria-pressed={moveOutTier === "COMPLETE"}
              onClick={() => {
                recordInteraction("MOVE_OUT");
                setMoveOutTier("COMPLETE");
              }}
              className={`flex min-h-[48px] cursor-pointer flex-col justify-between rounded-[10px] border p-3.5 text-left transition-[border-color,background-color,transform] duration-120 active:scale-[0.985] ${
                moveOutTier === "COMPLETE"
                  ? "border-[#0E2A4D] bg-[#F1F3F5] ring-1 ring-[#0E2A4D]"
                  : "border-[#E0E4EA] bg-white hover:border-[#525D6E]"
              }`}
            >
              <div className="flex w-full items-baseline justify-between gap-2">
                <span className="text-[15px] font-bold text-[#111927]">
                  Complete Out-the-Door
                </span>
                <span className="text-[18px] font-bold text-[#0E2A4D] tabular-nums">
                  ${moveOutBundle.completeDollars}
                </span>
              </div>
              <span className="mt-1 text-[14px] leading-[1.4] text-[#525D6E] tabular-nums">
                Fridge, Oven &amp; {effectiveWindows} Windows (+$
                {moveOutBundle.completeAddonDeltaDollars})
              </span>
            </button>
          </div>

          {moveOutTier === "COMPLETE" ? (
            <div
              data-testid="move-out-window-stepper"
              className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#E0E4EA] pt-3"
            >
              <div className="min-w-0 flex-1">
                <p className="text-[14px] leading-[1.45] text-[#525D6E]">
                  {customWindowCount === null
                    ? `Auto-sized to ${effectiveWindows} interior windows & tracks typical for this home size; adjustable on booking`
                    : `${effectiveWindows} interior windows & tracks selected ($9/window); adjustable on booking`}
                </p>
                {customWindowCount !== null &&
                customWindowCount !== autoWindowEstimate.count ? (
                  <button
                    type="button"
                    onClick={() => setCustomWindowCount(null)}
                    className="mt-1 cursor-pointer text-[14px] font-bold text-[#0E2A4D] underline underline-offset-4 hover:text-[#111927]"
                  >
                    Reset to typical {autoWindowEstimate.count} windows
                  </button>
                ) : null}
              </div>

              <div
                role="group"
                aria-label="Interior windows count"
                className="inline-flex shrink-0 items-center gap-1.5"
              >
                <button
                  type="button"
                  aria-label="Decrease interior windows"
                  disabled={effectiveWindows <= 1}
                  onClick={() => {
                    recordInteraction("MOVE_OUT");
                    setCustomWindowCount(Math.max(1, effectiveWindows - 1));
                  }}
                  className="inline-flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center rounded-[10px] border border-[#E0E4EA] bg-white text-[18px] font-bold text-[#0E2A4D] transition-[border-color,background-color,transform] duration-120 hover:border-[#0E2A4D] hover:bg-[#F1F3F5] active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  −
                </button>
                <span className="min-w-[44px] text-center text-[16px] font-bold text-[#111927] tabular-nums">
                  {effectiveWindows}
                </span>
                <button
                  type="button"
                  aria-label="Increase interior windows"
                  disabled={effectiveWindows >= 40}
                  onClick={() => {
                    recordInteraction("MOVE_OUT");
                    setCustomWindowCount(Math.min(40, effectiveWindows + 1));
                  }}
                  className="inline-flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center rounded-[10px] border border-[#E0E4EA] bg-white text-[18px] font-bold text-[#0E2A4D] transition-[border-color,background-color,transform] duration-120 hover:border-[#0E2A4D] hover:bg-[#F1F3F5] active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  +
                </button>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      {/* 4. Scannable Inline "Included with every visit" Strip */}
      <div className="mt-4 border-t border-[#E0E4EA] pt-3.5">
        <p className="text-[14px] font-bold leading-[1.4] text-[#111927]">
          Included with every visit
        </p>
        <ul className="mt-2 grid gap-1.5 text-[14px] leading-[1.45] text-[#525D6E] sm:grid-cols-2">
          <li className="flex items-start gap-2">
            <CheckMark />
            <span>Supplies, HEPA vacuum &amp; dry blind dusting included</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckMark />
            <span>{serviceIncludedHighlight}</span>
          </li>
        </ul>
      </div>

      {/* 5. Estimate Readout + Gold Primary CTA */}
      <div
        aria-live="polite"
        data-testid="fresno-calculator-price"
        className="mt-4 flex flex-col gap-4 border-t border-[#E0E4EA] pt-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="min-w-0">
          <p className="text-[14px] font-bold leading-[1.4] text-[#525D6E]">{priceCaption}</p>
          {isCustomLarge ? (
            <p className="mt-1 text-[20px] font-bold leading-[1.25] text-[#0E2A4D]">
              Custom walkthrough or photo quote
            </p>
          ) : service === "STANDARD" && frequency !== "ONE_TIME" ? (
            <div className="mt-1">
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="text-[36px] font-bold leading-[1.1] tracking-[-0.015em] text-[#111927] tabular-nums">
                  ${activeDollars}
                </span>
                <span className="text-[15px] text-[#525D6E]">/ visit</span>
                {standardSavings > 0 ? (
                  <span className="text-[14px] font-bold text-[#166440] tabular-nums">
                    Save ${standardSavings}/visit ongoing
                  </span>
                ) : null}
              </div>
              <p
                data-testid="fresno-calculator-recurring-parity"
                className="mt-1 text-[14px] font-bold text-[#111927] tabular-nums"
              >
                First visit: ${estimate.standardOneTime} · Then ${activeDollars}/visit
              </p>
            </div>
          ) : (
            <div className="mt-1 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <span className="text-[36px] font-bold leading-[1.1] tracking-[-0.015em] text-[#111927] tabular-nums">
                ${activeDollars}
              </span>
              {offer === "first_deep_20" && service === "DEEP" && offerDeepDollars < baseDeepDollars ? (
                <>
                  <span className="text-[16px] text-[#525D6E] line-through tabular-nums">
                    ${baseDeepDollars}
                  </span>
                  <span className="text-[14px] font-bold text-[#166440]">20% off first clean</span>
                </>
              ) : (
                <span className="text-[15px] text-[#525D6E]">flat rate</span>
              )}
            </div>
          )}
        </div>

        <div className="shrink-0">
          {resolvedBookingUrl && !isCustomLarge && !zipNearbyAssisted ? (
            <Suspense
              fallback={
                <a href={resolvedBookingUrl} className={ctaClassName}>
                  {ctaLabel}
                </a>
              }
            >
              <BookingPortalLink
                baseUrl={resolvedBookingUrl}
                service={activeTabMeta.portalName}
                city={effectiveCity || undefined}
                zip={effectiveZip || undefined}
                frequency={bookingHandoffFrequency}
                bedrooms={String(beds)}
                bathrooms={String(baths)}
                sqft={String(activePreset.sqft)}
                addons={portalAddons}
                refCode={referralHints.ref}
                hood={referralHints.hood}
                day={referralHints.day}
                offer={offer}
                sourcePage={pathname}
                ctaLocation="instant_calculator"
                label={ctaLabel}
                showIcon={false}
                className={ctaClassName}
              />
            </Suspense>
          ) : (
            <Link href={fallbackQuoteHref} className={ctaClassName}>
              {ctaLabel}
            </Link>
          )}
        </div>
      </div>

      {recurringPreview ? (
        <p
          data-testid="recurring-savings-preview"
          className="mt-3.5 rounded-[10px] border border-[#166440]/25 bg-[#F1F3F5] px-3.5 py-2.5 text-[14px] leading-[1.45] text-[#111927]"
        >
          {recurringPreview.message}
        </p>
      ) : null}

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[#E0E4EA] pt-3 text-[14px] text-[#525D6E]">
        <span>Customize add-ons and pick your open date next. Nothing charged today.</span>
        <div className="flex flex-wrap items-center gap-3">
          {!isCustomLarge ? (
            <ShareQuoteButton
              service={activeTabMeta.slug}
              beds={beds}
              baths={baths}
              sqft={sqftId}
              zip={effectiveZip || undefined}
              freq={bookingHandoffFrequency}
              refCode={referralHints.ref}
              hood={referralHints.hood}
              day={referralHints.day}
            />
          ) : null}
          <a
            href={pathname === "/" ? "#quote" : fallbackQuoteHref}
            className="inline-flex min-h-[44px] items-center font-bold text-[#0E2A4D] underline underline-offset-4 hover:text-[#111927]"
          >
            Prefer a text quote?
          </a>
        </div>
      </div>
    </div>
  );
}
