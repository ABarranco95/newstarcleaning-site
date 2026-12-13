"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { captureFirstPaidTouch, readFirstPaidTouch, type FirstPaidTouchRecord } from "@/lib/attribution";
import { paidSessionId, trackFunnelEvent } from "@/lib/conversionTracking";
import { createSubmissionId } from "@/lib/submissionId";
import { normalizedZip } from "@/lib/markets";
import { useBookingHome } from "@/lib/quoteDraft";
import { bookingServiceName } from "@/lib/homeQuoteContext";
import {
  allowedPrefillPair,
  bookingAttributionSnapshot,
  buildPaidBookingTargetUrl,
  navigatePaidBookingSameTab,
  normalizeBookingTier,
  shouldNavigateSameTabOnMobile,
  startBookingPrefill,
  validHandoffToken,
  type BookingPrefillPayload,
  type PrefillSendStatus,
} from "@/lib/bookingPrefill";
import {
  applyReferralHintsToSearchParams,
  normalizeNeighborhoodHood,
  normalizeReferralCode,
  normalizeReferralDay,
  parseReferralUrlHints,
  readStoredReferralUrlHints,
  resolveReferralUrlHints,
  resolveZipWithNeighborhoodHint,
  zipForNeighborhoodHood,
} from "@/lib/bookingUrlHints";

const TRACKING_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
] as const satisfies ReadonlyArray<keyof FirstPaidTouchRecord>;

export type BookingPortalLinkProps = {
  baseUrl: string;
  // Allowlisted non-sensitive context for the receiving booking application.
  service?: string;
  city?: string;
  frequency?: string;
  zip?: string;
  sqft?: string;
  bedrooms?: string;
  bathrooms?: string;
  addons?: readonly string[] | string;
  tier?: string;
  handoffToken?: string;
  refCode?: string;
  hood?: string;
  day?: string;
  offer?: string;
  sourcePage?: string;
  ctaLocation?: string;
  priceLowCents?: number;
  priceHighCents?: number;
  label?: ReactNode;
  className?: string;
  showIcon?: boolean;
  snapshot?: BookingPrefillPayload | null;
  transferHomeDetails?: boolean;
};

const PORTAL_SERVICE_ALIASES: Record<string, string> = {
  "Not sure yet": "Standard recurring cleaning",
  "standard-cleaning": "Standard recurring cleaning",
  standard: "Standard recurring cleaning",
  "deep-cleaning": "Deep cleaning",
  deep: "Deep cleaning",
  "move-out-cleaning": "Move-in / move-out cleaning",
  "move-out": "Move-in / move-out cleaning",
};

const PORTAL_ADDON_ALIASES: Record<string, string> = {
  "Inside oven": "inside_oven",
  inside_oven: "inside_oven",
  "Inside refrigerator": "inside_fridge",
  inside_fridge: "inside_fridge",
};

const FUNNEL_SERVICE_CODES: Record<string, string> = {
  "Deep cleaning": "DEEP",
  "Standard recurring cleaning": "STANDARD",
  "Move-in / move-out cleaning": "MOVE_OUT",
};

function buildPortalFunnelHome(input: {
  service?: string;
  bedrooms?: string;
  bathrooms?: string;
  sqft?: string;
  zip?: string;
  priceLowCents?: number;
  priceHighCents?: number;
}) {
  const parseCount = (value: string | undefined, max: number) =>
    typeof value === "string" && /^\d+(?:\.5)?$/.test(value.trim()) && Number(value.trim()) <= max
      ? Number(value.trim())
      : undefined;
  const normalizedSqft = normalizePortalSqft(input.sqft);
  const parsedSqft =
    normalizedSqft && Number(normalizedSqft) >= 100 && Number(normalizedSqft) <= 20000
      ? Number(normalizedSqft)
      : undefined;
  const parsedZip = normalizedZip(input.zip);
  const effectiveZip = parsedZip && /^\d{5}$/.test(parsedZip) ? parsedZip : undefined;
  const normalizedService = normalizePortalService(input.service);
  const serviceCode = normalizedService ? FUNNEL_SERVICE_CODES[normalizedService] : undefined;
  const validCents = (value: number | undefined) =>
    typeof value === "number" && Number.isFinite(value) && value >= 0 ? Math.round(value) : undefined;
  const homePayload = {
    beds: parseCount(input.bedrooms, 10),
    baths: parseCount(input.bathrooms, 15),
    sqft: parsedSqft,
    zip: effectiveZip,
    service: serviceCode,
    priceLowCents: validCents(input.priceLowCents),
    priceHighCents: validCents(input.priceHighCents),
  };
  return Object.values(homePayload).some((value) => value !== undefined) ? homePayload : undefined;
}

function normalizePortalService(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  return PORTAL_SERVICE_ALIASES[trimmed] ?? trimmed;
}

function normalizePortalSqft(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  if (/^\d+$/.test(trimmed)) return trimmed;
  if (trimmed === "under-1000") return "850";
  const bandMatch = /^(\d{4})-\d{4}$/.exec(trimmed);
  if (bandMatch && Number(bandMatch[1]) >= 1000 && Number(bandMatch[1]) < 3500) {
    return bandMatch[1];
  }
  return undefined;
}

function normalizePortalAddons(value: readonly string[] | string | undefined): string | undefined {
  if (!value) return undefined;
  const items: readonly string[] = typeof value === "string" ? value.split(",") : value;
  const mapped = Array.from(
    new Set(
      items.flatMap((entry: string) => {
        const key = typeof entry === "string" ? entry.trim() : "";
        return Object.prototype.hasOwnProperty.call(PORTAL_ADDON_ALIASES, key)
          ? [PORTAL_ADDON_ALIASES[key]]
          : [];
      }),
    ),
  );
  return mapped.length > 0 ? mapped.join(",") : undefined;
}

// An outbound click is a handoff start, never a completed booking.
// Only the receiving booking application can verify booking completion.
export default function BookingPortalLink({
  baseUrl,
  service,
  city,
  frequency,
  zip,
  sqft,
  bedrooms,
  bathrooms,
  addons,
  tier,
  handoffToken,
  refCode,
  hood,
  day,
  offer,
  sourcePage,
  ctaLocation,
  priceLowCents,
  priceHighCents,
  label = "Start my booking",
  className = "home-button",
  showIcon = false,
  snapshot,
  transferHomeDetails = true,
}: BookingPortalLinkProps) {
  const searchParams = useSearchParams();
  const home = useBookingHome();
  const [status, setStatus] = useState<PrefillSendStatus | null>(null);
  const cancelRef = useRef<(() => void) | null>(null);
  useEffect(() => () => cancelRef.current?.(), []);

  // Only actual visitor edits (or an explicit accepted snapshot) establish a
  // known home to carry straight into /book while keeping 27017ca attribution
  // and mobile same-tab navigation intact.
  const knownHome: BookingPrefillPayload | null = !transferHomeDetails
    ? null
    : snapshot || (home ? {
        service: normalizePortalService(service || home.service) || home.service,
        bedrooms: bedrooms || home.bedrooms,
        bathrooms: bathrooms || home.bathrooms,
        squareFeet: sqft || home.size,
        ...(normalizedZip(zip || home.zip) ? { zip: normalizedZip(zip || home.zip)! } : {}),
        // A selected home ZIP wins over a city-page/campaign hint.
        ...(!home.zip && !zip && city ? { city } : {}),
        ...(frequency ? { frequency } : {}),
        market: "fresno",
      } : null);

  const href = useMemo(() => {
    // This component is only for explicit booking destinations. Never carry a
    // saved home, attribution, or a sealed handoff to another brand or preview.
    let url: URL;
    try {
      url = new URL(baseUrl);
    } catch {
      return null;
    }
    if (url.origin !== "https://book.newstarcleaning.com" || url.username || url.password ||
        !["/book", "/book/"].includes(url.pathname) || typeof window === "undefined" ||
        !allowedPrefillPair(window.location.origin, url.origin)) return null;
    url.search = "";
    url.hash = "";
    const stored = readFirstPaidTouch();

    TRACKING_PARAMS.forEach((key) => {
      const value = searchParams.get(key) || stored?.[key];
      if (value) url.searchParams.set(key, value);
    });
    const offerParam = offer || searchParams.get("offer");
    if (offerParam === "first_deep_20") {
      url.searchParams.set("offer", offerParam);
    }

    const draftHome = transferHomeDetails ? (snapshot || home) : null;
    const draftSqft = snapshot ? snapshot.squareFeet : home?.size;
    const resolvedService = normalizePortalService(service || draftHome?.service || searchParams.get("nsc_service") || undefined);
    const resolvedCity = (!draftHome?.zip && !zip ? city : undefined) || searchParams.get("nsc_city") || undefined;
    const resolvedFrequency = frequency || (snapshot?.frequency) || searchParams.get("nsc_frequency") || undefined;
    const resolvedSqft = normalizePortalSqft(sqft || draftSqft || searchParams.get("nsc_sqft") || searchParams.get("sqft") || undefined);
    const resolvedBeds = bedrooms || draftHome?.bedrooms || searchParams.get("nsc_beds") || searchParams.get("beds") || undefined;
    const resolvedBaths = bathrooms || draftHome?.bathrooms || searchParams.get("nsc_baths") || searchParams.get("baths") || undefined;
    const resolvedAddons = normalizePortalAddons(addons || snapshot?.moveOutAddons || searchParams.get("nsc_addons") || searchParams.get("addons") || undefined);
    const urlReferral = parseReferralUrlHints(searchParams);
    const explicitPropRef = normalizeReferralCode(refCode);
    const resolvedRef = explicitPropRef ?? urlReferral.ref;
    const resolvedHood =
      normalizeNeighborhoodHood(hood) ?? (explicitPropRef ? undefined : urlReferral.hood);
    const resolvedDay =
      normalizeReferralDay(day) ?? (explicitPropRef ? undefined : urlReferral.day);

    if (resolvedService) url.searchParams.set("nsc_service", resolvedService);
    if (resolvedCity) url.searchParams.set("nsc_city", resolvedCity);
    if (resolvedFrequency) url.searchParams.set("nsc_frequency", resolvedFrequency);
    if (resolvedSqft) url.searchParams.set("nsc_sqft", resolvedSqft);
    if (resolvedBeds && /^\d+$/.test(resolvedBeds.trim())) url.searchParams.set("nsc_beds", resolvedBeds.trim());
    if (resolvedBaths && /^\d+(?:\.5)?$/.test(resolvedBaths.trim())) url.searchParams.set("nsc_baths", resolvedBaths.trim());
    if (resolvedAddons) url.searchParams.set("nsc_addons", resolvedAddons);
    const explicitPostal = normalizedZip(zip || draftHome?.zip || searchParams.get("zip") || searchParams.get("nsc_zip"));
    const postal = resolveZipWithNeighborhoodHint(explicitPostal, resolvedHood);
    for (const key of ["zip", "nsc_zip", "market", "nsc_market"]) url.searchParams.delete(key);
    if (postal) { url.searchParams.set("zip", postal); url.searchParams.set("nsc_zip", postal); }
    applyReferralHintsToSearchParams(url.searchParams, {
      ref: resolvedRef,
      hood: resolvedHood,
      day: resolvedDay,
    });
    url.searchParams.set("market", "fresno");
    url.searchParams.set("nsc_market", "fresno");
    const hasVerifiedIdentity = Boolean(
      transferHomeDetails &&
      snapshot?.name?.trim() &&
      (snapshot.phone ?? "").replace(/\D/g, "").length >= 10,
    );
    if (hasVerifiedIdentity) {
      url.searchParams.set("nsc_unlocked", "1");
    } else {
      url.searchParams.delete("nsc_unlocked");
    }
    url.searchParams.delete("nsc_ht");
    if (transferHomeDetails && validHandoffToken(handoffToken)) {
      url.searchParams.set("nsc_ht", handoffToken);
    }
    url.searchParams.delete("nsc_tier");
    const resolvedTier = normalizeBookingTier(tier);
    if (resolvedTier) {
      url.searchParams.set("nsc_tier", resolvedTier);
    }
    url.searchParams.set(
      "utm_source_page",
      sourcePage ? `newstarcleaning.com${sourcePage}` : "newstarcleaning.com"
    );
    return url.toString();
  }, [baseUrl, searchParams, service, city, frequency, sourcePage, zip, sqft, bedrooms, bathrooms, addons, tier, handoffToken, refCode, hood, day, offer, home, snapshot, transferHomeDetails]);

  if (!href) return <Link href="/#quote" className={className}>Get a quote</Link>;

  // The correlation ID is minted at click time and stamped onto the anchor
  // before navigation, so the analytics event and the booking URL carry
  // the same value without server/client markup drift.
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (knownHome && typeof window !== "undefined" && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && !event.button) {
      let targetDestination: URL | null = null;
      try {
        targetDestination = new URL(href);
      } catch {
        targetDestination = null;
      }
      if (
        targetDestination &&
        allowedPrefillPair(window.location.origin, targetDestination.origin) &&
        ["/book", "/book/"].includes(targetDestination.pathname) &&
        !targetDestination.username &&
        !targetDestination.password
      ) {
        event.preventDefault();
        cancelRef.current?.();
        let internal = searchParams.get("nsinternal") === "1";
        try { internal ||= window.localStorage.getItem("ns_internal") === "1"; } catch { /* URL flag still applies. */ }
        const firstTouch = captureFirstPaidTouch();
        const currentTracking: Record<string, string> = {};
        TRACKING_PARAMS.forEach((key) => {
          const val = searchParams.get(key);
          if (val) currentTracking[key] = val;
        });
        const attribution = bookingAttributionSnapshot({
          ...firstTouch,
          ...currentTracking,
          funnelSessionId: typeof paidSessionId === "function" ? paidSessionId() : "",
          ...(internal ? { nsinternal: "1" } : {}),
        });
        const referral = resolveReferralUrlHints(window.location.search, {
          ref: refCode,
          hood,
          day,
          explicitZip: knownHome.zip,
        });
        const resolvedZip = resolveZipWithNeighborhoodHint(knownHome.zip, referral.hood);
        const resolvedService = bookingServiceName(knownHome.service);
        const hasVerifiedIdentity = Boolean(
          transferHomeDetails &&
          snapshot?.name?.trim() &&
          (snapshot.phone ?? "").replace(/\D/g, "").length >= 10,
        );
        const targetUrl = buildPaidBookingTargetUrl(`${targetDestination.origin}${targetDestination.pathname}`, {
          service: resolvedService,
          bedrooms: knownHome.bedrooms,
          bathrooms: knownHome.bathrooms,
          squareFeet: knownHome.squareFeet,
          zip: resolvedZip,
          frequency: knownHome.frequency,
          moveOutAddons: knownHome.moveOutAddons,
          tier,
          handoffToken: transferHomeDetails ? handoffToken : undefined,
          ref: referral.ref,
          hood: referral.hood,
          day: referral.day,
          internal,
          unlocked: hasVerifiedIdentity,
          attribution,
        });
        const funnelHome = buildPortalFunnelHome({
          service: resolvedService,
          bedrooms: knownHome.bedrooms,
          bathrooms: knownHome.bathrooms,
          sqft: knownHome.squareFeet,
          zip: resolvedZip,
          priceLowCents,
          priceHighCents,
        });
        if (shouldNavigateSameTabOnMobile(window)) {
          const handoffId = navigatePaidBookingSameTab(window, targetUrl);
          trackFunnelEvent("booking_cta_click", {
            source: "booking_portal_link",
            service: resolvedService,
            city,
            page: window.location.pathname,
            ctaLocation,
            ...(funnelHome ? { home: funnelHome } : {}),
          });
          trackFunnelEvent("booking_handoff_started", {
            source: "booking_portal_link",
            service: resolvedService,
            city,
            page: window.location.pathname,
            handoffId: handoffId || undefined,
            ...(funnelHome ? { home: funnelHome } : {}),
          });
          return;
        }
        const payload: BookingPrefillPayload = Object.freeze({
          ...attribution,
          ...knownHome,
          ...(resolvedZip ? { zip: resolvedZip } : {}),
          service: resolvedService,
        });
        cancelRef.current = startBookingPrefill(window, targetUrl, payload, setStatus);
        trackFunnelEvent("booking_cta_click", {
          source: "booking_portal_link",
          service: resolvedService,
          city,
          page: window.location.pathname,
          ctaLocation,
          ...(funnelHome ? { home: funnelHome } : {}),
        });
        return;
      }
    }
    const handoffId = createSubmissionId();
    const sessionId = typeof paidSessionId === "function" ? paidSessionId() : "";
    let stampedZip = normalizedZip(zip || searchParams.get("zip") || searchParams.get("nsc_zip")) || undefined;
    try {
      const url = new URL(href);
      if (!url.searchParams.get("ref")) {
        const storedReferral = readStoredReferralUrlHints();
        if (storedReferral.ref) {
          const carryHood = url.searchParams.get("hood") ?? storedReferral.hood;
          const carryDay = url.searchParams.get("day") ?? storedReferral.day;
          applyReferralHintsToSearchParams(url.searchParams, {
            ref: storedReferral.ref,
            hood: carryHood,
            day: carryDay,
          });
          if (!url.searchParams.get("zip")) {
            const mappedZip = zipForNeighborhoodHood(carryHood);
            if (mappedZip) {
              url.searchParams.set("zip", mappedZip);
              url.searchParams.set("nsc_zip", mappedZip);
            }
          }
        }
      }
      stampedZip = normalizedZip(url.searchParams.get("zip") || url.searchParams.get("nsc_zip")) || stampedZip;
      const activeOffer = offer || searchParams.get("offer");
      if (activeOffer === "first_deep_20") {
        url.searchParams.set("offer", "first_deep_20");
      }
      url.searchParams.set("nsc_handoff", handoffId);
      if (sessionId) url.searchParams.set("funnelSessionId", sessionId);
      event.currentTarget.href = url.toString();
    } catch {
      // The handoff still proceeds on the unstamped URL.
    }
    const fallbackFunnelHome = buildPortalFunnelHome({
      service: service || searchParams.get("nsc_service") || undefined,
      bedrooms: bedrooms || searchParams.get("nsc_beds") || searchParams.get("beds") || undefined,
      bathrooms: bathrooms || searchParams.get("nsc_baths") || searchParams.get("baths") || undefined,
      sqft: sqft || searchParams.get("nsc_sqft") || searchParams.get("sqft") || undefined,
      zip: stampedZip,
      priceLowCents,
      priceHighCents,
    });
    trackFunnelEvent("booking_cta_click", {
      source: "booking_portal_link",
      service,
      city,
      page: typeof window !== "undefined" ? window.location.pathname : sourcePage,
      ctaLocation,
      ...(fallbackFunnelHome ? { home: fallbackFunnelHome } : {}),
    });
    trackFunnelEvent("booking_handoff_started", {
      source: "booking_portal_link",
      service,
      city,
      page: typeof window !== "undefined" ? window.location.pathname : sourcePage,
      handoffId,
      ...(fallbackFunnelHome ? { home: fallbackFunnelHome } : {}),
    });
  };

  const failed = Boolean(status && ["blocked", "unsupported", "unavailable", "rejected", "cancelled"].includes(status));
  const notice = status === "applied"
    ? "Your home details arrived in the booking tab. Review them there."
    : status === "review"
      ? "Your existing booking draft was kept. Review your home details in the booking tab."
      : failed
        ? "Your home details could not be transferred. Try again, or enter them in booking."
        : "Booking opened in a new tab with your home details. Review them there before booking.";

  const anchor = (
    <a
      href={href}
      onClick={handleClick}
      className={className}
    >
      {label}
      {showIcon ? (
        <svg
          className="ml-2 h-5 w-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 12h14m-6-6 6 6-6 6"
          />
        </svg>
      ) : null}
    </a>
  );

  if (!status) return anchor;
  return (
    <>
      {anchor}
      <span role="status" className={failed ? "block text-sm leading-relaxed text-slate" : "ns-sr"}>
        {notice}
        {failed ? <> <a href={href} className="underline">Continue to online booking</a></> : null}
      </span>
    </>
  );
}
