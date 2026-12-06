"use client";

import Link from "next/link";
import { Suspense, useEffect, useId, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import BookingPortalLink from "@/components/BookingPortalLink";
import GoogleRating from "@/components/GoogleRating";
import ShareQuoteButton from "@/components/ShareQuoteButton";
import { mergeAttributionForSubmission } from "@/lib/attribution";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import {
  applyReferralHintsToSearchParams,
  captureReferralUrlHints,
  formatNeighborInviteBadge,
  type ReferralUrlHints,
} from "@/lib/bookingUrlHints";
import { business } from "@/lib/business";
import {
  paidSessionId,
  trackFunnelEvent,
  trackLeadConversion,
} from "@/lib/conversionTracking";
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
import { isNearbyAssistedZip, isServiceZip, normalizedZip } from "@/lib/markets";
import {
  parseFresnoBathsParam,
  parseFresnoBedsParam,
  parseFresnoFrequencyParam,
  parseFresnoSqftPresetParam,
} from "@/lib/quoteShare";
import {
  buildQuoteSmsConsent,
  QUOTE_SMS_DISCLOSURE,
} from "@/lib/quoteSmsConsent";
import { createSubmissionId } from "@/lib/submissionId";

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

type TextQuoteResponse = {
  error?: string;
  details?: unknown;
  filtered?: boolean;
  metadata?: { apex?: { success?: boolean } };
};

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

function formatCompactSqftOption(id: string, label: string, isCustom?: boolean): string {
  if (id === "under-1200") return "< 1,200";
  if (isCustom) return "3,500+";
  return label.replace(/\s*sq\s*ft$/i, "");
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
      className="mt-0.5 h-4 w-4 shrink-0 text-navy"
    >
      <path d="M13.25 4.5 6.5 11.25 3 7.75" />
    </svg>
  );
}

const SELECT_CLASS =
  "fresno-starter-select block w-full max-w-full min-w-0 min-h-12 cursor-pointer appearance-none overflow-hidden text-ellipsis rounded-md border border-field/45 bg-paper py-2 pr-7 pl-2 sm:pr-8 sm:pl-3 text-base font-normal leading-snug text-ink tabular-nums transition-[border-color,background-color] duration-120 hover:border-navy focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20";

const TEXT_INPUT_CLASS =
  "block w-full min-w-0 min-h-12 rounded-md border border-field/45 bg-paper px-3 py-2 text-base font-normal leading-snug text-ink placeholder:text-slate transition-[border-color] duration-120 hover:border-navy focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20";

const SHARE_BUTTON_CLASS =
  "inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-hairline bg-paper px-2.5 py-1.5 text-xs sm:text-sm font-bold text-navy transition-[border-color,background-color,transform] duration-120 hover:border-navy hover:bg-band-subtle active:scale-[0.985]";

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
  const isCompactMode = compact || source === "home_hero_calc";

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

  // Lane 2: Fast 60-Sec Inline Text Quote Drawer state
  const [textQuoteOpen, setTextQuoteOpen] = useState<boolean>(false);
  const [textQuoteName, setTextQuoteName] = useState<string>("");
  const [textQuotePhone, setTextQuotePhone] = useState<string>("");
  const [textQuoteSmsOptIn, setTextQuoteSmsOptIn] = useState<boolean>(false);
  const [honeypotUrl, setHoneypotUrl] = useState<string>("");
  const [textQuoteSubmitting, setTextQuoteSubmitting] = useState<boolean>(false);
  const [textQuoteError, setTextQuoteError] = useState<string>("");
  const [textQuoteSent, setTextQuoteSent] = useState<{
    firstName: string;
    phone: string;
    quotedLabel: string;
  } | null>(null);

  const textQuoteInFlightRef = useRef<boolean>(false);
  const textQuoteSubmissionIdRef = useRef<string>("");
  const textQuoteStartedRef = useRef<boolean>(false);
  const hasMountedTelemetryRef = useRef<boolean>(false);
  const lastTrackedPriceKeyRef = useRef<string>("");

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
    const effectiveInitialZip = explicitZip ? explicitZip.slice(0, 5) : hints.resolvedZip || "";
    if (effectiveInitialZip) setZipInput(effectiveInitialZip);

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
  const activePriceCents = isCustomLarge ? undefined : Math.round(activeDollars * 100);

  // Live Journey Price Telemetry: emit exact priceLowCents/priceHighCents on mount
  // and debounced (400ms) on any calculator control change so Apex /reports/journeys
  // never records price_shown: null.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const telemetryZip = validatedZip || undefined;
    const telemetryKey = JSON.stringify([
      source,
      pathname || "/",
      activeTabMeta.portalName,
      beds,
      baths,
      activePreset.sqft,
      telemetryZip || "",
      frequency,
      moveOutTier,
      effectiveWindows,
      activePriceCents ?? "custom",
    ]);

    const emit = () => {
      if (lastTrackedPriceKeyRef.current === telemetryKey) return;
      lastTrackedPriceKeyRef.current = telemetryKey;
      trackFunnelEvent("price_view", {
        source,
        service: activeTabMeta.portalName,
        city: effectiveCity || "Fresno",
        page: pathname || "/",
        home: {
          beds,
          baths,
          sqft: activePreset.sqft,
          zip: telemetryZip,
          service,
          priceLowCents: activePriceCents,
          priceHighCents: activePriceCents,
        },
      });
    };

    if (!hasMountedTelemetryRef.current) {
      hasMountedTelemetryRef.current = true;
      emit();
      return;
    }

    const timer = window.setTimeout(emit, 400);
    return () => window.clearTimeout(timer);
  }, [
    activePriceCents,
    activePreset.sqft,
    activeTabMeta.portalName,
    baths,
    beds,
    effectiveCity,
    effectiveWindows,
    frequency,
    moveOutTier,
    pathname,
    service,
    source,
    validatedZip,
  ]);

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

  const priceCaption =
    service === "STANDARD"
      ? frequency === "ONE_TIME"
        ? "One-time standard"
        : `${activeFrequencyMeta.label} standard`
      : service === "DEEP"
        ? "Deep clean"
        : moveOutTier === "COMPLETE"
          ? `Complete Out-the-Door (${effectiveWindows} windows)`
          : "Essentials Turnover";

  const serviceIncludedHighlight =
    service === "STANDARD"
      ? "Kitchen, bathrooms, dusting & floors"
      : service === "DEEP"
        ? "Shower descaling, baseboards, vents & dry blind dusting"
        : moveOutTier === "COMPLETE"
          ? `Empty cabinets/closets + fridge, oven & ${effectiveWindows} windows`
          : "Empty cabinets, drawers, closets & baseboards";

  const ctaLabel = isCustomLarge
    ? "Request custom quote"
    : zipNearbyAssisted
      ? "Check route availability"
      : resolvedBookingUrl
        ? "Lock in price & book"
        : "Get exact quote";

  const ctaClassName =
    "fresno-calc-cta inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-md bg-gold px-5 py-2.5 text-center text-lg font-bold leading-snug text-on-gold transition-[background-color,transform] duration-120 hover:bg-gold-hover active:scale-[0.985] whitespace-nowrap";

  const toggleTextQuoteDrawer = () => {
    setTextQuoteOpen((prev) => {
      const next = !prev;
      if (next && !textQuoteStartedRef.current) {
        textQuoteStartedRef.current = true;
        trackFunnelEvent("quote_form_start", {
          source: `${source}_text_quote`,
          service: activeTabMeta.portalName,
          city: effectiveCity || "Fresno",
          page: pathname || "/",
        });
      }
      return next;
    });
  };

  const handleTextQuoteSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (textQuoteInFlightRef.current) return;

    const cleanName = textQuoteName.trim();
    const cleanPhone = textQuotePhone.trim();
    const phoneDigits = cleanPhone.replace(/\D/g, "");

    if (!cleanName) {
      setTextQuoteError("Enter your first name.");
      trackFunnelEvent("quote_validation_error", {
        source: `${source}_text_quote`,
        service: activeTabMeta.portalName,
        city: effectiveCity || "Fresno",
        page: pathname || "/",
        validationField: "name",
      });
      return;
    }

    if (phoneDigits.length < 10) {
      setTextQuoteError("Enter a 10-digit mobile number.");
      trackFunnelEvent("quote_validation_error", {
        source: `${source}_text_quote`,
        service: activeTabMeta.portalName,
        city: effectiveCity || "Fresno",
        page: pathname || "/",
        validationField: "phone",
      });
      return;
    }

    textQuoteInFlightRef.current = true;
    setTextQuoteSubmitting(true);
    setTextQuoteError("");

    const leadSource = `${source}_text_quote`;
    const resolvedLeadCity =
      effectiveCity || (zipInServiceArea ? resolveZipCityLabel(validatedZip) : "Fresno");
    const contactPreference = textQuoteSmsOptIn ? "text" : "call";
    const quotedLabel = isCustomLarge ? "custom 3,500+ sq ft quote" : `$${activeDollars} (${priceCaption})`;
    const quoteSummary = [
      `Calculator fast text quote: ${quotedLabel}.`,
      `Home: ${beds} bed, ${baths} bath, ${activePreset.approxLabel}.`,
      service === "STANDARD" && frequency !== "ONE_TIME"
        ? `Recurring cadence: ${activeFrequencyMeta.label} (First visit $${estimate.standardOneTime}, then $${activeDollars}/visit).`
        : "",
      service === "MOVE_OUT" && moveOutTier === "COMPLETE"
        ? `Complete Out-the-Door add-ons: Inside fridge, Inside oven, ${effectiveWindows} interior windows & tracks.`
        : "",
      validatedZip ? `ZIP: ${validatedZip}.` : "",
    ]
      .filter(Boolean)
      .join(" ");

    trackFunnelEvent("quote_submit_attempt", {
      source: leadSource,
      service: activeTabMeta.portalName,
      city: resolvedLeadCity,
      page: pathname || "/",
    });

    try {
      if (!textQuoteSubmissionIdRef.current) {
        textQuoteSubmissionIdRef.current = createSubmissionId();
      }

      const attribution = mergeAttributionForSubmission({
        firstLandingPage: pathname || "/",
        firstReferrer: typeof document !== "undefined" ? document.referrer : "",
        landingService: activeTabMeta.portalName,
        landingCity: resolvedLeadCity,
      });

      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          phone: cleanPhone,
          city: resolvedLeadCity,
          zip: validatedZip || effectiveZip || "",
          market: "fresno",
          service: activeTabMeta.portalName,
          frequency: bookingHandoffFrequency,
          bedrooms: String(beds),
          bathrooms: String(baths),
          sqft: String(activePreset.sqft),
          homeSize: activePreset.approxLabel,
          contactPreference,
          message: quoteSummary,
          moveOutAddons:
            service === "MOVE_OUT" && moveOutTier === "COMPLETE"
              ? ["Inside oven", "Inside refrigerator", "Interior Windows (glass + tracks)"]
              : [],
          quoteWebsiteUrl: honeypotUrl,
          ...attribution,
          source: leadSource,
          sourceForm: leadSource,
          funnelSessionId: paidSessionId(),
          submissionId: textQuoteSubmissionIdRef.current,
          page: pathname || "/",
          submittedAt: new Date().toISOString(),
          smsConsent: buildQuoteSmsConsent(textQuoteSmsOptIn, contactPreference, leadSource),
          consentText: QUOTE_SMS_DISCLOSURE,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as TextQuoteResponse;

      if (!res.ok) {
        trackFunnelEvent("lead_submit_failed", {
          source: leadSource,
          service: activeTabMeta.portalName,
          city: resolvedLeadCity,
          page: pathname || "/",
          validationField:
            res.status === 429
              ? "rate_limited"
              : res.status === 400
                ? "server_validation"
                : res.status >= 500
                  ? "server_error"
                  : "unknown",
        });
        const serverError =
          res.status === 400 && typeof data?.error === "string"
            ? data.error
            : `We could not send your quote right now. Please try again or call ${business.phoneDisplay}.`;
        setTextQuoteError(serverError);
        return;
      }

      const apexRejected = data?.filtered !== true && data?.metadata?.apex?.success === false;
      if (apexRejected) {
        trackFunnelEvent("lead_submit_failed", {
          source: leadSource,
          service: activeTabMeta.portalName,
          city: resolvedLeadCity,
          page: pathname || "/",
          validationField: "server_error",
        });
        setTextQuoteError(
          `We could not confirm receipt right now. Please try again or call ${business.phoneDisplay}.`,
        );
        return;
      }

      if (res.ok && data?.filtered !== true && data?.metadata?.apex?.success !== false) {
        trackLeadConversion({
          source: leadSource,
          service: activeTabMeta.portalName,
          city: resolvedLeadCity,
          page: pathname || "/",
          leadType: "quote_request",
        });
      }

      setTextQuoteSent({
        firstName: cleanName.split(/\s+/)[0] || cleanName,
        phone: cleanPhone,
        quotedLabel,
      });
      textQuoteSubmissionIdRef.current = "";
      setTextQuoteName("");
      setTextQuotePhone("");
      setTextQuoteSmsOptIn(false);
    } catch {
      trackFunnelEvent("lead_submit_failed", {
        source: leadSource,
        service: activeTabMeta.portalName,
        city: resolvedLeadCity,
        page: pathname || "/",
        validationField: "network",
      });
      setTextQuoteError(
        `Connection interrupted. Please try again or call ${business.phoneDisplay}.`,
      );
    } finally {
      textQuoteInFlightRef.current = false;
      setTextQuoteSubmitting(false);
    }
  };

  return (
    <div
      id={id}
      data-testid="fresno-instant-calculator"
      className={`fresno-starter-card w-full scroll-mt-24 rounded-lg border border-hairline bg-paper text-ink shadow-sheet ${
        isCompactMode ? "p-3 sm:p-4" : "p-4 sm:p-5"
      }`}
    >
      {neighborBadgeText ? (
        <div
          role="status"
          data-testid="neighbor-invite-badge"
          className="mb-2.5 flex items-start gap-2 rounded-md border border-gold/60 bg-band-subtle px-3 py-2 text-sm leading-snug text-ink"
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
              <p className="mt-0.5 text-sm text-slate">
                Local route day: crews in your corridor on {referralHints.dayLabel}.
              </p>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* Row 1: 3-Tab Service Type Segmented Control */}
      {!lockService ? (
        <div
          role="group"
          aria-label="Cleaning service type"
          className="grid grid-cols-3 gap-1 rounded-md border border-hairline bg-band-subtle p-1"
        >
          {SERVICE_TABS.map((tab) => {
            const selected = service === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                aria-pressed={selected}
                onClick={() => setService(tab.key)}
                className={`flex min-h-11 cursor-pointer items-center justify-center rounded-sm px-2 py-1.5 text-center text-sm font-bold transition-[background-color,color,transform] duration-120 active:scale-[0.985] sm:text-base ${
                  selected
                    ? "bg-navy text-white"
                    : "bg-transparent text-slate hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      ) : null}

      {/* Row 2: Single Horizontal 3-Column Row (Beds | Baths | Sq ft) on Mobile & Desktop */}
      <div
        className={`${
          lockService ? "" : "mt-2.5"
        } grid grid-cols-[minmax(0,0.88fr)_minmax(0,0.92fr)_minmax(0,1.2fr)] gap-1.5 sm:grid-cols-3 sm:gap-2`}
      >
        <div className="min-w-0">
          <label
            htmlFor={`${uid}-beds`}
            className="mb-1 block text-xs font-bold leading-tight text-slate sm:text-sm"
          >
            Beds
          </label>
          <select
            id={`${uid}-beds`}
            value={beds}
            onChange={(e) => setBeds(Number(e.target.value))}
            className={SELECT_CLASS}
          >
            {BEDROOM_OPTIONS.map((count) => (
              <option key={count} value={count}>
                {count} {count === 1 ? "Bed" : "Beds"}
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-0">
          <label
            htmlFor={`${uid}-baths`}
            className="mb-1 block text-xs font-bold leading-tight text-slate sm:text-sm"
          >
            Baths
          </label>
          <select
            id={`${uid}-baths`}
            value={baths}
            onChange={(e) => setBaths(Number(e.target.value))}
            className={SELECT_CLASS}
          >
            {BATHROOM_OPTIONS.map((count) => (
              <option key={count} value={count}>
                {count} {count === 1 ? "Bath" : "Baths"}
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-0">
          <label
            htmlFor={`${uid}-sqft`}
            className="mb-1 block text-xs font-bold leading-tight text-slate sm:text-sm"
          >
            Sq ft
          </label>
          <select
            id={`${uid}-sqft`}
            value={sqftId}
            onChange={(e) => setSqftId(e.target.value)}
            className={SELECT_CLASS}
          >
            {FRESNO_SQFT_PRESETS.map((preset) => (
              <option key={preset.id} value={preset.id}>
                {formatCompactSqftOption(preset.id, preset.label, preset.isCustom)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Row 3: Compact Context Strip */}
      {service === "STANDARD" ? (
        <div
          role="group"
          aria-label="Visit frequency"
          className="mt-2.5 grid grid-cols-4 gap-1 rounded-md border border-hairline bg-band-subtle p-1"
        >
          {STANDARD_FREQUENCIES.map((opt) => {
            const selected = frequency === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                aria-pressed={selected}
                onClick={() => setFrequency(opt.key)}
                className={`flex min-h-11 cursor-pointer flex-col items-center justify-center rounded-sm px-1 py-1 text-center text-xs font-bold leading-tight tabular-nums transition-[background-color,color,transform] duration-120 active:scale-[0.985] sm:text-sm ${
                  selected
                    ? "bg-navy text-white"
                    : "text-slate hover:bg-paper hover:text-ink"
                }`}
              >
                <span className="whitespace-nowrap">{opt.label}</span>
                {opt.shortTag ? (
                  <span className={selected ? "text-gold" : "text-success"}>
                    {opt.shortTag}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      ) : service === "MOVE_OUT" && !isCustomLarge ? (
        <div
          role="group"
          aria-label="Move-out package"
          className="mt-2.5 grid grid-cols-2 gap-1.5"
        >
          <button
            type="button"
            aria-pressed={moveOutTier === "ESSENTIALS"}
            onClick={() => setMoveOutTier("ESSENTIALS")}
            className={`flex min-h-13 cursor-pointer flex-col justify-between rounded-md border px-2.5 py-2 text-left transition-[border-color,background-color,transform] duration-120 active:scale-[0.985] ${
              moveOutTier === "ESSENTIALS"
                ? "border-navy bg-band-subtle ring-1 ring-navy"
                : "border-hairline bg-paper hover:border-slate"
            }`}
          >
            <div className="flex w-full items-baseline justify-between gap-1.5">
              <span className="text-xs font-bold text-ink sm:text-sm">
                Essentials
              </span>
              <span className="text-sm font-bold text-navy tabular-nums sm:text-base">
                ${moveOutBundle.essentialsDollars}
              </span>
            </div>
            <span className="mt-0.5 text-xs leading-snug text-slate">
              Empty cabinets, closets &amp; baseboards
            </span>
          </button>

          <button
            type="button"
            aria-pressed={moveOutTier === "COMPLETE"}
            onClick={() => setMoveOutTier("COMPLETE")}
            className={`flex min-h-13 cursor-pointer flex-col justify-between rounded-md border px-2.5 py-2 text-left transition-[border-color,background-color,transform] duration-120 active:scale-[0.985] ${
              moveOutTier === "COMPLETE"
                ? "border-navy bg-band-subtle ring-1 ring-navy"
                : "border-hairline bg-paper hover:border-slate"
            }`}
          >
            <div className="flex w-full items-baseline justify-between gap-1.5">
              <span className="text-xs font-bold text-ink sm:text-sm">
                Complete Out-the-Door
              </span>
              <span className="text-sm font-bold text-navy tabular-nums sm:text-base">
                ${moveOutBundle.completeDollars}
              </span>
            </div>
            <span className="mt-0.5 text-xs leading-snug text-slate tabular-nums">
              +Fridge, Oven &amp; ~{effectiveWindows} Windows
            </span>
          </button>
        </div>
      ) : service === "DEEP" ? (
        <p className="mt-2 text-sm leading-snug text-slate">
          Includes shower descaling, baseboards, vents &amp; dry blind dusting
        </p>
      ) : null}

      {/* Row 4: High-Impact Payoff + Two-Lane Action + Arbor Trail Trust Clincher */}
      <div className="mt-2.5 border-t border-hairline pt-2">
        <div
          aria-live="polite"
          data-testid="fresno-calculator-price"
          className="flex flex-wrap items-start justify-between gap-2"
        >
          <div className="min-w-0">
            {isCustomLarge ? (
              <div>
                <p className="text-xl font-bold leading-tight text-navy">
                  Custom walkthrough or photo quote
                </p>
                <p className="mt-0.5 text-sm text-slate">
                  3,500+ sq ft {activeTabMeta.label.toLowerCase()} estimate
                </p>
              </div>
            ) : service === "STANDARD" && frequency !== "ONE_TIME" ? (
              <div>
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="text-4xl font-bold leading-none tracking-tight text-ink tabular-nums">
                    ${activeDollars}
                  </span>
                  <span className="text-sm text-slate">/ visit</span>
                  {standardSavings > 0 ? (
                    <span className="text-sm font-bold text-success tabular-nums">
                      Save ${standardSavings}/visit
                    </span>
                  ) : null}
                </div>
                <p
                  data-testid="fresno-calculator-recurring-parity"
                  className="mt-0.5 text-sm font-bold leading-snug text-slate tabular-nums"
                >
                  First visit: ${estimate.standardOneTime} · Then ${activeDollars}/visit
                </p>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="text-4xl font-bold leading-none tracking-tight text-ink tabular-nums">
                    ${activeDollars}
                  </span>
                  {offer === "first_deep_20" &&
                  service === "DEEP" &&
                  offerDeepDollars < baseDeepDollars ? (
                    <>
                      <span className="text-base text-slate line-through tabular-nums">
                        ${baseDeepDollars}
                      </span>
                      <span className="text-sm font-bold text-success">
                        20% off first clean
                      </span>
                    </>
                  ) : (
                    <span className="text-sm text-slate">flat rate</span>
                  )}
                </div>
                <p className="mt-0.5 text-sm leading-snug text-slate">
                  {priceCaption}
                </p>
              </div>
            )}
          </div>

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
              className={SHARE_BUTTON_CLASS}
            />
          ) : null}
        </div>

        {recurringPreview ? (
          <p
            data-testid="recurring-savings-preview"
            className="mt-2 border-t border-hairline pt-1.5 text-sm leading-snug text-ink"
          >
            {recurringPreview.message}
          </p>
        ) : null}

        {/* Lane 1: Full-Width Tactile Gold Self-Book CTA */}
        <div className="mt-2.5">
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
                priceLowCents={activePriceCents}
                priceHighCents={activePriceCents}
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

        {/* Arbor Trail Trust Strip Directly Under Primary Button */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs leading-snug text-slate sm:text-sm">
          <span className="inline-flex items-center gap-0.5" aria-hidden="true">
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-sm bg-navy px-1 text-xs font-bold text-white">
              MF
            </span>
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-sm border border-hairline bg-band-subtle px-1 text-xs font-bold text-navy">
              D
            </span>
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-sm bg-navy px-1 text-xs font-bold text-white">
              JS
            </span>
          </span>
          <GoogleRating />
          <span>· Insured · Charged after clean</span>
        </div>

        {/* Lane 2: Fast 60-Sec Inline Text Quote Switch */}
        <div className="mt-1 text-center">
          <button
            type="button"
            aria-expanded={textQuoteOpen}
            aria-controls={`${uid}-text-quote-drawer`}
            onClick={toggleTextQuoteDrawer}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-sm px-2 text-sm font-bold text-navy underline underline-offset-4 transition-colors duration-120 hover:text-ink"
          >
            {textQuoteOpen ? "Hide fast text quote" : "Prefer a fast text quote instead?"}
          </button>
        </div>

        {textQuoteOpen ? (
          <div
            id={`${uid}-text-quote-drawer`}
            data-testid="fast-text-quote-drawer"
            className="mt-2 rounded-md border border-hairline bg-band-subtle p-3"
          >
            {textQuoteSent ? (
              <div role="status" className="space-y-1.5 text-sm leading-normal text-ink">
                <p className="font-bold text-success">
                  Quote request received, {textQuoteSent.firstName}.
                </p>
                <p className="text-slate">
                  We have your {textQuoteSent.quotedLabel} details and will follow up shortly at{" "}
                  <span className="font-bold text-ink tabular-nums">
                    {textQuoteSent.phone}
                  </span>
                  .
                </p>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={handleTextQuoteSubmit}
                data-clarity-mask="true"
                className="space-y-2.5"
              >
                <input
                  type="text"
                  name="quote-website-url"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={honeypotUrl}
                  onChange={(e) => setHoneypotUrl(e.target.value)}
                  className="ns-sr"
                />

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor={`${uid}-tq-name`}
                      className="mb-1 block text-sm font-bold text-ink"
                    >
                      First name
                    </label>
                    <input
                      id={`${uid}-tq-name`}
                      name="name"
                      type="text"
                      autoComplete="given-name"
                      required
                      value={textQuoteName}
                      onChange={(e) => {
                        setTextQuoteName(e.target.value);
                        if (textQuoteError) setTextQuoteError("");
                      }}
                      placeholder="Your first name"
                      className={TEXT_INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`${uid}-tq-phone`}
                      className="mb-1 block text-sm font-bold text-ink"
                    >
                      Mobile number
                    </label>
                    <input
                      id={`${uid}-tq-phone`}
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      pattern="[0-9\(\)+\-\s.]{10,}"
                      value={textQuotePhone}
                      onChange={(e) => {
                        setTextQuotePhone(e.target.value);
                        if (textQuoteError) setTextQuoteError("");
                      }}
                      placeholder="(559) 555-0199"
                      className={`${TEXT_INPUT_CLASS} tabular-nums`}
                    />
                  </div>
                </div>

                <label
                  htmlFor={`${uid}-tq-sms`}
                  className="flex cursor-pointer items-start gap-2 text-xs leading-snug text-slate"
                >
                  <input
                    id={`${uid}-tq-sms`}
                    name="smsOptIn"
                    type="checkbox"
                    checked={textQuoteSmsOptIn}
                    onChange={(e) => setTextQuoteSmsOptIn(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded-sm border border-field accent-navy"
                  />
                  <span>{QUOTE_SMS_DISCLOSURE}</span>
                </label>

                {textQuoteError ? (
                  <p role="alert" className="text-sm font-bold text-danger">
                    {textQuoteError}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={textQuoteSubmitting}
                  className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-md bg-navy px-4 py-2 text-base font-bold text-white transition-[background-color,transform] duration-120 hover:bg-primary-light active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {textQuoteSubmitting
                    ? "Sending your quote"
                    : isCustomLarge
                      ? "Request my custom text quote"
                      : `Text me my $${activeDollars} quote`}
                </button>
              </form>
            )}
          </div>
        ) : null}

        {/* Quiet Collapsible Footer: ZIP check, Move-Out window stepper & included tasks */}
        <details className="fresno-calc-details mt-1.5 border-t border-hairline pt-1.5">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 text-sm font-bold text-slate transition-colors duration-120 hover:text-ink [&::-webkit-details-marker]:hidden">
            <span>
              Check ZIP, window count &amp; included tasks
              {validatedZip ? (
                <span
                  className={`ml-1.5 ${
                    zipInServiceArea
                      ? "text-success"
                      : zipOutOfArea
                        ? "text-danger"
                        : "text-navy"
                  }`}
                >
                  · {validatedZip}
                </span>
              ) : null}
            </span>
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="fresno-calc-details-caret h-4 w-4 shrink-0 text-navy transition-transform duration-180"
            >
              <path d="m6 8 4 4 4-4" />
            </svg>
          </summary>

          <div className="mt-2.5 space-y-3 text-sm text-slate">
            {/* Optional 5-Digit ZIP Check */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="font-bold text-ink">Fresno, Clovis &amp; Madera</p>
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-sm leading-snug ${
                    zipInServiceArea
                      ? "font-bold text-success"
                      : zipOutOfArea
                        ? "font-bold text-danger"
                        : "text-slate"
                  }`}
                >
                  {zipInServiceArea
                    ? `Covered: ${resolveZipCityLabel(validatedZip)} (${validatedZip})`
                    : zipNearbyAssisted
                      ? `Outer valley (${validatedZip}): route quote`
                      : zipOutOfArea
                        ? `ZIP ${validatedZip} is outside Fresno, Clovis & Madera`
                        : "Optional ZIP check, no gate required"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <label htmlFor={`${uid}-zip`} className="text-sm font-bold text-slate">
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
                    setZipInput(cleaned);
                  }}
                  placeholder="Optional"
                  aria-label="Optional 5-digit ZIP code"
                  className="min-h-11 w-28 rounded-md border border-field/45 bg-paper px-2.5 text-base font-normal text-ink tabular-nums placeholder:text-slate transition-[border-color] duration-120 hover:border-navy focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20"
                />
              </div>
            </div>

            {/* Custom Move-Out Interior Window Stepper */}
            {service === "MOVE_OUT" && !isCustomLarge ? (
              <div
                data-testid="move-out-window-stepper"
                className="flex flex-wrap items-center justify-between gap-2.5 border-t border-hairline pt-2.5"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm leading-snug text-slate">
                    {customWindowCount === null
                      ? `Complete Out-the-Door auto-sized to ${effectiveWindows} interior windows & tracks ($9/window)`
                      : `${effectiveWindows} interior windows & tracks selected ($9/window)`}
                  </p>
                  {customWindowCount !== null &&
                  customWindowCount !== autoWindowEstimate.count ? (
                    <button
                      type="button"
                      onClick={() => setCustomWindowCount(null)}
                      className="mt-1 inline-flex min-h-11 cursor-pointer items-center text-sm font-bold text-navy underline underline-offset-4 hover:text-ink"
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
                      setMoveOutTier("COMPLETE");
                      setCustomWindowCount(Math.max(1, effectiveWindows - 1));
                    }}
                    className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md border border-hairline bg-paper text-lg font-bold text-navy transition-[border-color,background-color,transform] duration-120 hover:border-navy hover:bg-band-subtle active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    -
                  </button>
                  <span className="min-w-9 text-center text-base font-bold text-ink tabular-nums">
                    {effectiveWindows}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase interior windows"
                    disabled={effectiveWindows >= 40}
                    onClick={() => {
                      setMoveOutTier("COMPLETE");
                      setCustomWindowCount(Math.min(40, effectiveWindows + 1));
                    }}
                    className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md border border-hairline bg-paper text-lg font-bold text-navy transition-[border-color,background-color,transform] duration-120 hover:border-navy hover:bg-band-subtle active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    +
                  </button>
                </div>
              </div>
            ) : null}

            {/* Concise Included Room Highlights */}
            <div className="border-t border-hairline pt-2.5">
              <p className="text-sm font-bold text-ink">Included with every visit</p>
              <ul className="mt-1.5 space-y-1 text-sm leading-snug text-slate">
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
          </div>
        </details>
      </div>
    </div>
  );
}
