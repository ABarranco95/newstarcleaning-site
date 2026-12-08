"use client";

import Link from "next/link";
import { Suspense, useEffect, useId, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import BookingPortalLink from "@/components/BookingPortalLink";
import GoogleRating from "@/components/GoogleRating";
import ShareQuoteButton from "@/components/ShareQuoteButton";
import {
  captureFirstPaidTouch,
  mergeAttributionForSubmission,
} from "@/lib/attribution";
import {
  acceptedPrefillSnapshot,
  bookingAttributionSnapshot,
  validHandoffToken,
  type BookingPrefillPayload,
} from "@/lib/bookingPrefill";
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
  handoffToken?: string;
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
      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
    >
      <path d="M13.25 4.5 6.5 11.25 3 7.75" />
    </svg>
  );
}

const SELECT_CLASS =
  "fresno-starter-select block w-full max-w-full min-w-0 min-h-12 cursor-pointer appearance-none overflow-hidden text-ellipsis rounded-md border border-field bg-paper text-base font-medium leading-snug text-ink tabular-nums transition-[border-color,background-color] duration-120 hover:border-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20";

const TEXT_INPUT_CLASS =
  "block w-full min-w-0 min-h-12 rounded-md border border-field bg-paper px-3 py-2 text-base font-normal leading-snug text-ink placeholder:text-slate transition-[border-color] duration-120 hover:border-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20";

const SHARE_BUTTON_CLASS =
  "inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-hairline bg-paper px-3 py-1.5 text-sm font-semibold text-primary transition-[border-color,background-color,transform] duration-120 hover:border-primary hover:bg-selected active:scale-[0.985]";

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

  // Gated Instant On-Screen Price Reveal state
  const [priceUnlocked, setPriceUnlocked] = useState<boolean>(false);
  const [unlockedIdentity, setUnlockedIdentity] = useState<{
    firstName: string;
    fullName: string;
    phone: string;
  } | null>(null);
  const [unlockedHandoffToken, setUnlockedHandoffToken] = useState<string>("");
  const [textQuoteName, setTextQuoteName] = useState<string>("");
  const [textQuotePhone, setTextQuotePhone] = useState<string>("");
  const [textQuoteSmsOptIn, setTextQuoteSmsOptIn] = useState<boolean>(false);
  const [honeypotUrl, setHoneypotUrl] = useState<string>("");
  const [textQuoteSubmitting, setTextQuoteSubmitting] = useState<boolean>(false);
  const [textQuoteError, setTextQuoteError] = useState<string>("");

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

    try {
      const savedRaw = window.sessionStorage.getItem("nsc_price_unlock_v1");
      if (savedRaw) {
        const saved = JSON.parse(savedRaw) as {
          firstName?: string;
          fullName?: string;
          phone?: string;
          zip?: string;
          handoffToken?: string;
        };
        if (
          saved &&
          typeof saved.firstName === "string" &&
          saved.firstName.trim() &&
          typeof saved.phone === "string" &&
          saved.phone.replace(/\D/g, "").length >= 10
        ) {
          const savedZip = normalizedZip(saved.zip || "")?.slice(0, 5) || "";
          if (!effectiveInitialZip && savedZip) {
            setZipInput(savedZip);
          }
          setTextQuoteName(saved.fullName || saved.firstName);
          setTextQuotePhone(saved.phone);
          setUnlockedIdentity({
            firstName: saved.firstName.trim(),
            fullName: (saved.fullName || saved.firstName).trim(),
            phone: saved.phone.trim(),
          });
          setUnlockedHandoffToken(
            validHandoffToken(saved.handoffToken) ? saved.handoffToken : "",
          );
          if (effectiveInitialZip || savedZip) {
            setPriceUnlocked(true);
          }
        }
      }
    } catch {
      // sessionStorage may be blocked in strict privacy modes
    }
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

  // Live Journey Price Telemetry: emit exact priceLowCents/priceHighCents ONLY
  // after the visitor unlocks the instant price so visitor_journeys never records
  // phantom price views before the contact gate.
  useEffect(() => {
    if (typeof window === "undefined" || !priceUnlocked) return;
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
    priceUnlocked,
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
      : "Pick your day & time";

  const ctaClassName =
    "fresno-calc-cta inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-md px-5 py-2.5 text-center text-lg font-bold leading-snug text-on-primary transition-[background-color,box-shadow,transform] duration-120 active:scale-[0.985] whitespace-nowrap";

  const unlockedSnapshot = useMemo<BookingPrefillPayload | null>(() => {
    if (!priceUnlocked || !unlockedIdentity || isCustomLarge) return null;
    const base = acceptedPrefillSnapshot(
      {
        name: unlockedIdentity.fullName,
        phone: unlockedIdentity.phone,
        zip: validatedZip || effectiveZip || "",
        market: "fresno",
        service: activeTabMeta.portalName,
        frequency: bookingHandoffFrequency,
        bedrooms: String(beds),
        bathrooms: String(baths),
        sqft: String(activePreset.sqft),
        condition: "normal",
        moveOutAddons:
          service === "MOVE_OUT" && moveOutTier === "COMPLETE"
            ? ["Inside oven", "Inside refrigerator", "Interior Windows (glass + tracks)"]
            : service === "MOVE_OUT"
              ? []
              : undefined,
      },
      true,
      false,
    );
    if (!base) return null;
    if (typeof window === "undefined") return base;
    const attr = bookingAttributionSnapshot({
      ...captureFirstPaidTouch(),
      funnelSessionId: paidSessionId(),
    });
    return Object.freeze({ ...base, ...attr });
  }, [
    priceUnlocked,
    unlockedIdentity,
    isCustomLarge,
    validatedZip,
    effectiveZip,
    activeTabMeta.portalName,
    bookingHandoffFrequency,
    beds,
    baths,
    activePreset.sqft,
    service,
    moveOutTier,
  ]);

  const markUnlockStart = () => {
    if (textQuoteStartedRef.current) return;
    textQuoteStartedRef.current = true;
    trackFunnelEvent("quote_form_start", {
      source: `${source}_instant_reveal`,
      service: activeTabMeta.portalName,
      city: effectiveCity || "Fresno",
      page: pathname || "/",
    });
  };

  const handleUnlockSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (textQuoteInFlightRef.current) return;

    const cleanZip = normalizedZip(zipInput)?.slice(0, 5) || "";
    const cleanName = textQuoteName.trim();
    const cleanPhone = textQuotePhone.trim();
    const phoneDigits = cleanPhone.replace(/\D/g, "");

    if (cleanZip.length !== 5) {
      setTextQuoteError("Enter your 5-digit ZIP code.");
      trackFunnelEvent("quote_validation_error", {
        source: `${source}_instant_reveal`,
        service: activeTabMeta.portalName,
        city: effectiveCity || "Fresno",
        page: pathname || "/",
        validationField: "zip",
      });
      return;
    }

    if (!isServiceZip(cleanZip) && !isNearbyAssistedZip(cleanZip)) {
      setTextQuoteError("We serve Fresno, Clovis, and Madera ZIP codes.");
      return;
    }

    if (!cleanName) {
      setTextQuoteError("Enter your first name.");
      trackFunnelEvent("quote_validation_error", {
        source: `${source}_instant_reveal`,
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
        source: `${source}_instant_reveal`,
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

    const leadSource = `${source}_instant_reveal`;
    const resolvedLeadCity =
      effectiveCity || (isServiceZip(cleanZip) ? resolveZipCityLabel(cleanZip) : "Fresno");
    const contactPreference = textQuoteSmsOptIn ? "text" : "call";
    const quotedLabel = isCustomLarge
      ? "custom 3,500+ sq ft quote"
      : isNearbyAssistedZip(cleanZip)
        ? `outer valley route quote (${cleanZip})`
        : `$${activeDollars} (${priceCaption})`;
    const quoteSummary = [
      `Instant price reveal: ${quotedLabel}.`,
      `Home: ${beds} bed, ${baths} bath, ${activePreset.approxLabel}.`,
      service === "STANDARD" && frequency !== "ONE_TIME" && !isCustomLarge
        ? `Recurring cadence: ${activeFrequencyMeta.label} (First visit $${estimate.standardOneTime}, then $${activeDollars}/visit).`
        : "",
      service === "MOVE_OUT" && moveOutTier === "COMPLETE" && !isCustomLarge
        ? `Complete Out-the-Door add-ons: Inside fridge, Inside oven, ${effectiveWindows} interior windows & tracks.`
        : "",
      `ZIP: ${cleanZip}.`,
    ]
      .filter(Boolean)
      .join(" ");

    const firstName = cleanName.split(/\s+/)[0] || cleanName;
    const persistUnlock = (handoffToken?: string) => {
      const identity = { firstName, fullName: cleanName, phone: cleanPhone };
      const validToken = validHandoffToken(handoffToken) ? handoffToken : "";
      setUnlockedIdentity(identity);
      setUnlockedHandoffToken(validToken);
      setPriceUnlocked(true);
      try {
        window.sessionStorage.setItem(
          "nsc_price_unlock_v1",
          JSON.stringify({
            ...identity,
            zip: cleanZip,
            ...(validToken ? { handoffToken: validToken } : {}),
          }),
        );
      } catch {
        // ignore storage errors
      }
    };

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
          zip: cleanZip,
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

      if (res.status === 400) {
        trackFunnelEvent("lead_submit_failed", {
          source: leadSource,
          service: activeTabMeta.portalName,
          city: resolvedLeadCity,
          page: pathname || "/",
          validationField: "server_validation",
        });
        setTextQuoteError(
          typeof data?.error === "string"
            ? data.error
            : "Please check your name and 10-digit mobile number.",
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
      } else if (!res.ok) {
        trackFunnelEvent("lead_submit_failed", {
          source: leadSource,
          service: activeTabMeta.portalName,
          city: resolvedLeadCity,
          page: pathname || "/",
          validationField: res.status === 429 ? "rate_limited" : "server_error",
        });
      }

      const responseToken =
        res.ok && data?.filtered !== true && validHandoffToken(data?.handoffToken)
          ? data.handoffToken
          : undefined;
      textQuoteSubmissionIdRef.current = "";
      persistUnlock(responseToken);
    } catch {
      trackFunnelEvent("lead_submit_failed", {
        source: leadSource,
        service: activeTabMeta.portalName,
        city: resolvedLeadCity,
        page: pathname || "/",
        validationField: "network",
      });
      persistUnlock();
    } finally {
      textQuoteInFlightRef.current = false;
      setTextQuoteSubmitting(false);
    }
  };

  return (
    <div
      id={id}
      data-testid="fresno-instant-calculator"
      className="fresno-starter-card w-full text-ink"
    >
      <div className="ns-sheet-head">
        <p className="ns-sheet-head-title">
          {priceUnlocked ? "Your exact flat-rate quote" : "Exact flat-rate price"}
        </p>
        <span className="ns-sheet-head-meta">
          {priceUnlocked ? "Flat rate" : "$0 charged today"}
        </span>
      </div>

      <div className={isCompactMode ? "fresno-starter-body" : "p-4 sm:p-5"}>
      {neighborBadgeText ? (
        <div
          role="status"
          data-testid="neighbor-invite-badge"
          className="mb-2.5 flex items-start gap-2 rounded-md border border-primary/35 bg-selected px-3 py-2 text-sm leading-snug text-ink"
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="mt-0.5 h-4 w-4 shrink-0 text-primary"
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

      {/* Row 1: 3-Tab Service Type Connected Sapphire Pill-Track */}
      {!lockService ? (
        <div
          role="group"
          aria-label="Cleaning service type"
          className="grid grid-cols-3 gap-1 rounded-md border border-hairline bg-selected p-1"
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
                    ? "bg-primary text-on-primary"
                    : "bg-transparent text-slate hover:bg-paper hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      ) : null}

      {/* Row 2: Single Horizontal 3-Column Row (Beds | Baths | Sq ft) */}
      <div
        className={`${
          lockService ? "" : "mt-2.5"
        } grid grid-cols-[minmax(0,0.68fr)_minmax(0,0.72fr)_minmax(0,1.6fr)] gap-1.5 sm:grid-cols-3 sm:gap-2`}
      >
        <div className="min-w-0">
          <label
            htmlFor={`${uid}-beds`}
            className="mb-1 block text-sm font-semibold leading-tight text-slate"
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
                {count}
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-0">
          <label
            htmlFor={`${uid}-baths`}
            className="mb-1 block text-sm font-semibold leading-tight text-slate"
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
                {count}
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-0">
          <label
            htmlFor={`${uid}-sqft`}
            className="mb-1 block text-sm font-semibold leading-tight text-slate"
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

      {/* Row 3: Subtle Cadence / Package Selector */}
      {service === "STANDARD" ? (
        <div
          role="group"
          aria-label="Visit frequency"
          className="mt-2.5 grid grid-cols-2 gap-1 rounded-md border border-hairline bg-selected p-1 sm:grid-cols-4"
        >
          {STANDARD_FREQUENCIES.map((opt) => {
            const selected = frequency === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                aria-pressed={selected}
                onClick={() => setFrequency(opt.key)}
                className={`flex min-h-10 cursor-pointer flex-row items-center justify-center gap-1 rounded-sm px-2 py-1 text-center text-sm font-semibold leading-tight tabular-nums transition-[background-color,color,transform] duration-120 active:scale-[0.985] sm:min-h-11 sm:flex-col sm:gap-0 sm:px-1 ${
                  selected
                    ? "bg-primary text-on-primary"
                    : "text-slate hover:bg-paper hover:text-ink"
                }`}
              >
                <span className="whitespace-nowrap">{opt.label}</span>
                {opt.shortTag ? (
                  <span className={selected ? "text-white/90" : "text-primary"}>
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
                ? "border-primary bg-selected ring-1 ring-primary"
                : "border-hairline bg-paper hover:border-primary"
            }`}
          >
            <div className="flex w-full items-baseline justify-between gap-1.5">
              <span className="text-sm font-bold text-ink">Essentials</span>
              {priceUnlocked ? (
                <span className="text-sm font-bold text-primary tabular-nums sm:text-base">
                  ${moveOutBundle.essentialsDollars}
                </span>
              ) : null}
            </div>
            <span className="mt-0.5 text-sm leading-snug text-slate">
              Empty cabinets, closets &amp; baseboards
            </span>
          </button>

          <button
            type="button"
            aria-pressed={moveOutTier === "COMPLETE"}
            onClick={() => setMoveOutTier("COMPLETE")}
            className={`flex min-h-13 cursor-pointer flex-col justify-between rounded-md border px-2.5 py-2 text-left transition-[border-color,background-color,transform] duration-120 active:scale-[0.985] ${
              moveOutTier === "COMPLETE"
                ? "border-primary bg-selected ring-1 ring-primary"
                : "border-hairline bg-paper hover:border-primary"
            }`}
          >
            <div className="flex w-full items-baseline justify-between gap-1.5">
              <span className="text-sm font-bold text-ink">
                Complete Out-the-Door
              </span>
              {priceUnlocked ? (
                <span className="text-sm font-bold text-primary tabular-nums sm:text-base">
                  ${moveOutBundle.completeDollars}
                </span>
              ) : null}
            </div>
            <span className="mt-0.5 text-sm leading-snug text-slate tabular-nums">
              +Fridge, Oven &amp; ~{effectiveWindows} Windows
            </span>
          </button>
        </div>
      ) : service === "DEEP" ? (
        <p className="mt-2 text-sm leading-snug text-slate">
          Includes shower descaling, baseboards, vents &amp; dry blind dusting
        </p>
      ) : null}

      {/* Row 4: Gated Instant On-Screen Price Reveal OR Unlocked Exact Flat Price Payoff */}
      <div className="mt-2.5 border-t border-hairline pt-2.5">
        {!priceUnlocked ? (
          <form
            noValidate
            onSubmit={handleUnlockSubmit}
            data-clarity-mask="true"
            data-testid="instant-price-unlock-form"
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

            <div className="grid grid-cols-12 gap-2 sm:grid-cols-3">
              <div className="col-span-5 min-w-0 sm:col-span-1">
                <label
                  htmlFor={`${uid}-unlock-zip`}
                  className="mb-1 block text-sm font-semibold leading-tight text-ink"
                >
                  5-digit ZIP
                </label>
                <input
                  id={`${uid}-unlock-zip`}
                  name="zip"
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={5}
                  required
                  value={zipInput}
                  onFocus={markUnlockStart}
                  onChange={(e) => {
                    markUnlockStart();
                    setZipInput(e.target.value.replace(/\D/g, "").slice(0, 5));
                    if (textQuoteError) setTextQuoteError("");
                  }}
                  placeholder="93720"
                  className={`${TEXT_INPUT_CLASS} tabular-nums`}
                />
              </div>

              <div className="col-span-7 min-w-0 sm:col-span-1">
                <label
                  htmlFor={`${uid}-tq-name`}
                  className="mb-1 block text-sm font-semibold leading-tight text-ink"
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
                  onFocus={markUnlockStart}
                  onChange={(e) => {
                    markUnlockStart();
                    setTextQuoteName(e.target.value);
                    if (textQuoteError) setTextQuoteError("");
                  }}
                  placeholder="First name"
                  className={TEXT_INPUT_CLASS}
                />
              </div>

              <div className="col-span-12 min-w-0 sm:col-span-1">
                <label
                  htmlFor={`${uid}-tq-phone`}
                  className="mb-1 block text-sm font-semibold leading-tight text-ink"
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
                  onFocus={markUnlockStart}
                  onChange={(e) => {
                    markUnlockStart();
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
                className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded-sm border border-field accent-primary"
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
              className={ctaClassName}
            >
              {textQuoteSubmitting ? "Revealing your exact price…" : "See my exact price"}
            </button>

            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs leading-snug text-slate sm:text-sm">
              <GoogleRating />
              <span>Shows instantly on screen. $0 charged today.</span>
            </div>
          </form>
        ) : (
          <>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 rounded-md border border-hairline bg-selected px-2.5 py-1.5 text-xs font-semibold text-ink sm:text-sm">
              <span>
                Quote ready{unlockedIdentity?.firstName ? ` for ${unlockedIdentity.firstName}` : ""}
                {validatedZip ? ` (${resolveZipCityLabel(validatedZip)} ${validatedZip})` : ""}
              </span>
              <button
                type="button"
                onClick={() => setPriceUnlocked(false)}
                className="cursor-pointer font-bold text-primary underline underline-offset-2 hover:text-ink"
              >
                Edit info
              </button>
            </div>

            <div
              aria-live="polite"
              data-testid="fresno-calculator-price"
              className="flex flex-wrap items-start justify-between gap-2"
            >
              <div className="min-w-0">
                {isCustomLarge || zipNearbyAssisted ? (
                  <div>
                    <p className="font-display text-xl font-bold leading-tight text-ink">
                      Custom flat-rate quote in progress
                    </p>
                    <p className="mt-1 text-sm leading-snug text-slate">
                      {isCustomLarge
                        ? `Homes 3,500+ sq ft get a custom flat rate from Angel so you never overpay an automated estimate. We received your ${activeTabMeta.label.toLowerCase()} details${unlockedIdentity?.phone ? ` for ${unlockedIdentity.phone}` : ""} and will follow up shortly.`
                        : `We received your ${validatedZip} details${unlockedIdentity?.phone ? ` for ${unlockedIdentity.phone}` : ""} and are confirming route availability and flat-rate pricing.`}
                    </p>
                  </div>
                ) : service === "STANDARD" && frequency !== "ONE_TIME" ? (
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="font-display text-4xl font-bold leading-none tracking-tight text-ink tabular-nums">
                        ${activeDollars}
                      </span>
                      <span className="text-sm text-slate">/ visit</span>
                      {standardSavings > 0 ? (
                        <span className="text-sm font-bold text-primary tabular-nums">
                          Save ${standardSavings}/visit
                        </span>
                      ) : null}
                    </div>
                    <p
                      data-testid="fresno-calculator-recurring-parity"
                      className="mt-0.5 text-sm font-medium leading-snug text-slate tabular-nums"
                    >
                      First visit ${estimate.standardOneTime}, then ${activeDollars}/visit
                    </p>
                  </div>
                ) : (
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="font-display text-4xl font-bold leading-none tracking-tight text-ink tabular-nums">
                        ${activeDollars}
                      </span>
                      {offer === "first_deep_20" &&
                      service === "DEEP" &&
                      offerDeepDollars < baseDeepDollars ? (
                        <>
                          <span className="text-base text-slate line-through tabular-nums">
                            ${baseDeepDollars}
                          </span>
                          <span className="text-sm font-bold text-primary">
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

              {!isCustomLarge && !zipNearbyAssisted ? (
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

            {recurringPreview && !zipNearbyAssisted ? (
              <p
                data-testid="recurring-savings-preview"
                className="mt-2 border-t border-hairline pt-1.5 text-sm leading-snug text-ink"
              >
                {recurringPreview.message}
              </p>
            ) : null}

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
                    tier={
                      service === "MOVE_OUT"
                        ? moveOutTier === "COMPLETE"
                          ? "complete"
                          : "essentials"
                        : undefined
                    }
                    handoffToken={unlockedHandoffToken || undefined}
                    refCode={referralHints.ref}
                    hood={referralHints.hood}
                    day={referralHints.day}
                    offer={offer}
                    snapshot={unlockedSnapshot}
                    sourcePage={pathname}
                    ctaLocation="instant_calculator"
                    priceLowCents={activePriceCents}
                    priceHighCents={activePriceCents}
                    label={ctaLabel}
                    showIcon={false}
                    className={ctaClassName}
                  />
                </Suspense>
              ) : isCustomLarge || zipNearbyAssisted ? (
                <a
                  href={business.phoneHref}
                  data-phone-location="instant_calculator_custom"
                  className={ctaClassName}
                >
                  Call {business.phoneDisplay}
                </a>
              ) : (
                <Link href={fallbackQuoteHref} className={ctaClassName}>
                  {ctaLabel}
                </Link>
              )}
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm leading-snug text-slate">
              <GoogleRating />
              <span>Liability insured. Card charged after the clean.</span>
            </div>
          </>
        )}

        {/* Quiet Collapsible Footer: Included tasks & Move-Out window count */}
        <details className="fresno-calc-details mt-1.5 border-t border-hairline pt-1.5">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 text-sm font-semibold text-slate transition-colors duration-120 hover:text-ink [&::-webkit-details-marker]:hidden">
            <span>
              {service === "MOVE_OUT"
                ? "Included tasks & window count"
                : "What is included with every visit"}
              {validatedZip ? (
                <span
                  className={`ml-1.5 tabular-nums ${
                    zipInServiceArea
                      ? "text-success"
                      : zipOutOfArea
                        ? "text-danger"
                        : "text-primary"
                  }`}
                >
                  ({validatedZip})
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
              className="fresno-calc-details-caret h-4 w-4 shrink-0 text-primary transition-transform duration-180"
            >
              <path d="m6 8 4 4 4-4" />
            </svg>
          </summary>

          <div className="mt-2.5 space-y-3 text-sm text-slate">
            {service === "MOVE_OUT" && !isCustomLarge ? (
              <div
                data-testid="move-out-window-stepper"
                className="flex flex-wrap items-center justify-between gap-2.5"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm leading-snug text-slate">
                    {customWindowCount === null
                      ? `Complete Out-the-Door auto-sized to ${effectiveWindows} interior windows & tracks`
                      : `${effectiveWindows} interior windows & tracks selected`}
                  </p>
                  {customWindowCount !== null &&
                  customWindowCount !== autoWindowEstimate.count ? (
                    <button
                      type="button"
                      onClick={() => setCustomWindowCount(null)}
                      className="mt-1 inline-flex min-h-11 cursor-pointer items-center text-sm font-bold text-primary underline underline-offset-4 hover:text-ink"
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
                    className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md border border-hairline bg-paper text-lg font-bold text-primary transition-[border-color,background-color,transform] duration-120 hover:border-primary hover:bg-selected active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-40"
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
                    className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md border border-hairline bg-paper text-lg font-bold text-primary transition-[border-color,background-color,transform] duration-120 hover:border-primary hover:bg-selected active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    +
                  </button>
                </div>
              </div>
            ) : null}

            <div className={service === "MOVE_OUT" && !isCustomLarge ? "border-t border-hairline pt-2.5" : ""}>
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
    </div>
  );
}
