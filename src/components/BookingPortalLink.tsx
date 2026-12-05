"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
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
  shouldNavigateSameTabOnMobile,
  startBookingPrefill,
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
import {
  HOME_FREQUENCY_SLUG,
  HOME_SERVICE_PORTAL_NAME,
  HOME_SESSION_KEY,
  sanitizeHomeSession,
  subscribeHomeSession,
} from "@/lib/homeSessionContext";

function readHomeSessionRaw(): string {
  if (typeof window === "undefined") return "";
  try {
    return window.sessionStorage.getItem(HOME_SESSION_KEY) ?? "";
  } catch {
    return "";
  }
}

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

type BookingPortalLinkProps = {
  baseUrl: string;
  // Allowlisted non-sensitive context for the receiving booking application.
  service?: string;
  city?: string;
  frequency?: string;
  zip?: string;
  sqft?: string;
  bedrooms?: string;
  bathrooms?: string;
  // Short aliases for bedrooms/bathrooms (apex-crm nsc_beds / nsc_baths).
  beds?: string;
  baths?: string;
  addons?: readonly string[] | string;
  refCode?: string;
  hood?: string;
  day?: string;
  offer?: string;
  sourcePage?: string;
  ctaLocation?: string;
  label?: ReactNode;
  className?: string;
  showIcon?: boolean;
  snapshot?: BookingPrefillPayload | null;
  transferHomeDetails?: boolean;
  // Opt in to the shared nsc-home-v1 session record (organic pages only).
  sessionHome?: boolean;
};

const PORTAL_SERVICE_ALIASES: Record<string, string> = {
  "Not sure yet": "Standard recurring cleaning",
  "standard-cleaning": "Standard recurring cleaning",
  standard: "Standard recurring cleaning",
  "deep-cleaning": "Deep cleaning",
  deep: "Deep cleaning",
  "move-out-cleaning": "Move-in / move-out cleaning",
  "move-out": "Move-in / move-out cleaning",
  move_out: "Move-in / move-out cleaning",
  "Move-out cleaning": "Move-in / move-out cleaning",
  "Deep Clean": "Deep cleaning",
  DEEP: "Deep cleaning",
  STANDARD: "Standard recurring cleaning",
  MOVE_OUT: "Move-in / move-out cleaning",
};

// Canonical add-on slugs accepted by apex-crm lib/booking-prefill.ts URL_ADDON_SLUGS.
const PORTAL_ADDON_SLUGS = [
  "inside_oven",
  "inside_fridge",
  "interior_windows_glass",
  "interior_windows_full",
  "window_tracks",
  "whole_home_windows",
  "blind_dusting",
  "blinds",
  "carpet_shampoo_room",
  "carpet_shampoo_stairs",
  "carpet_shampoo_hall",
] as const;

const PORTAL_ADDON_ALIASES: Record<string, string> = {
  ...Object.fromEntries(PORTAL_ADDON_SLUGS.map((slug) => [slug, slug])),
  // Friendly labels and short aliases.
  "Inside oven": "inside_oven",
  oven: "inside_oven",
  "inside oven": "inside_oven",
  "Inside refrigerator": "inside_fridge",
  "inside refrigerator": "inside_fridge",
  fridge: "inside_fridge",
  refrigerator: "inside_fridge",
  "inside fridge": "inside_fridge",
  windows: "interior_windows_glass",
  "interior windows": "interior_windows_glass",
  "interior window glass": "interior_windows_glass",
  window_glass: "interior_windows_glass",
  full_windows: "interior_windows_full",
  tracks: "window_tracks",
  "window tracks": "window_tracks",
  "whole home windows": "whole_home_windows",
  "blind dusting": "blind_dusting",
  carpet: "carpet_shampoo_room",
  "carpet shampoo": "carpet_shampoo_room",
  carpet_room: "carpet_shampoo_room",
  carpet_stairs: "carpet_shampoo_stairs",
  carpet_hall: "carpet_shampoo_hall",
};

const PORTAL_FREQUENCY_ALIASES: Record<string, string> = {
  one_time: "one-time",
  "one-time": "one-time",
  onetime: "one-time",
  once: "one-time",
  weekly: "weekly",
  biweekly: "bi-weekly",
  "bi-weekly": "bi-weekly",
  bi_weekly: "bi-weekly",
  monthly: "monthly",
};

function normalizePortalFrequency(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const key = value.trim().toLowerCase();
  if (!key) return undefined;
  return Object.prototype.hasOwnProperty.call(PORTAL_FREQUENCY_ALIASES, key)
    ? PORTAL_FREQUENCY_ALIASES[key]
    : undefined;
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
        const raw = typeof entry === "string" ? entry.trim() : "";
        const key = Object.prototype.hasOwnProperty.call(PORTAL_ADDON_ALIASES, raw)
          ? raw
          : raw.toLowerCase();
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
  service: serviceProp,
  city,
  frequency: frequencyProp,
  zip: zipProp,
  sqft: sqftProp,
  bedrooms: bedroomsProp,
  bathrooms: bathroomsProp,
  beds,
  baths,
  addons: addonsProp,
  refCode,
  hood,
  day,
  offer,
  sourcePage,
  ctaLocation,
  label = "Start my booking",
  className =
    "home-button",
  showIcon = true,
  snapshot,
  transferHomeDetails = true,
  sessionHome = false,
}: BookingPortalLinkProps) {
  // Organic closing bands opt in to the shared nsc-home-v1 record so the visitor's
  // estimator choices (service, home size, recurring, add-ons, ZIP) survive the click.
  const sessionRaw = useSyncExternalStore(subscribeHomeSession, readHomeSessionRaw, () => "");
  const sess = useMemo(() => {
    if (!sessionHome || !sessionRaw) return null;
    try {
      return sanitizeHomeSession(JSON.parse(sessionRaw));
    } catch {
      return null;
    }
  }, [sessionHome, sessionRaw]);
  const service = sess?.service ? HOME_SERVICE_PORTAL_NAME[sess.service] : serviceProp;
  const frequency =
    frequencyProp ??
    (sess?.frequency
      ? sess.service === "MOVE_OUT"
        ? "one-time"
        : HOME_FREQUENCY_SLUG[sess.frequency]
      : undefined);
  const zip = zipProp ?? sess?.zip;
  const sqft = sqftProp ?? (sess?.sqft !== undefined ? String(sess.sqft) : undefined);
  const addons = addonsProp ?? (sess?.addons && sess.addons.length > 0 ? sess.addons : undefined);
  const bedrooms = bedroomsProp ?? beds ?? (sess?.beds !== undefined ? String(sess.beds) : undefined);
  const bathrooms = bathroomsProp ?? baths ?? (sess?.baths !== undefined ? String(sess.baths) : undefined);
  const searchParams = useSearchParams();
  const home = useBookingHome();
  const [status, setStatus] = useState<PrefillSendStatus | null>(null);
  const cancelRef = useRef<(() => void) | null>(null);
  useEffect(() => () => cancelRef.current?.(), []);

  // Only actual visitor edits (or an explicit accepted snapshot) establish a
  // known home to carry straight into /book while keeping 27017ca attribution
  // and mobile same-tab navigation intact.
  const explicitZip = normalizedZip(zip || home?.zip);
  const knownHome: BookingPrefillPayload | null = !transferHomeDetails
    ? null
    : snapshot || (home ? {
        service: normalizePortalService(service || home.service) || home.service,
        bedrooms: bedrooms || home.bedrooms,
        bathrooms: bathrooms || home.bathrooms,
        squareFeet: sqft || home.size,
        ...(explicitZip ? { zip: explicitZip } : {}),
        // A selected home ZIP wins over a city-page/campaign hint.
        ...(!explicitZip && city ? { city } : {}),
        ...(normalizePortalFrequency(frequency) ? { frequency: normalizePortalFrequency(frequency)! } : {}),
        market: "fresno",
      } : null);

  const href = useMemo(() => {
    const url = new URL(baseUrl);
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
    const explicitPostal = normalizedZip(zip || draftHome?.zip || searchParams.get("zip") || searchParams.get("nsc_zip"));
    const resolvedService = normalizePortalService(service || draftHome?.service || searchParams.get("nsc_service") || undefined);
    const resolvedCity = (!explicitPostal ? city : undefined) || searchParams.get("nsc_city") || undefined;
    const resolvedFrequency = normalizePortalFrequency(frequency || (snapshot?.frequency) || searchParams.get("nsc_frequency") || undefined);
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
    url.searchParams.set(
      "utm_source_page",
      sourcePage ? `newstarcleaning.com${sourcePage}` : "newstarcleaning.com"
    );
    return url.toString();
  }, [baseUrl, searchParams, service, city, frequency, sourcePage, zip, sqft, bedrooms, bathrooms, addons, refCode, hood, day, offer, home, snapshot, transferHomeDetails]);

  // The correlation ID is minted at click time and stamped onto the anchor
  // before navigation, so the analytics event and the booking URL carry
  // the same value without server/client markup drift.
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (knownHome && typeof window !== "undefined") {
      let targetDestination: URL | null = null;
      try {
        targetDestination = new URL(baseUrl);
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
        const activeOffer = offer || searchParams.get("offer") || undefined;
        const baseTargetUrl = buildPaidBookingTargetUrl(`${targetDestination.origin}${targetDestination.pathname}`, {
          service: resolvedService,
          bedrooms: knownHome.bedrooms,
          bathrooms: knownHome.bathrooms,
          squareFeet: knownHome.squareFeet,
          zip: resolvedZip,
          frequency: knownHome.frequency,
          moveOutAddons: knownHome.moveOutAddons,
          ref: referral.ref,
          hood: referral.hood,
          day: referral.day,
          offer: activeOffer === "first_deep_20" ? "first_deep_20" : undefined,
          internal,
          attribution,
        });
        // The shared target builder only knows the oven and fridge labels, so
        // stamp the full add-on slug list and the city hint onto the same URL.
        let targetUrl = baseTargetUrl;
        try {
          const stamped = new URL(baseTargetUrl);
          const stampedAddons = normalizePortalAddons(addons || snapshot?.moveOutAddons || undefined);
          if (stampedAddons) stamped.searchParams.set("nsc_addons", stampedAddons);
          if (!stamped.searchParams.get("nsc_city") && knownHome.city) {
            stamped.searchParams.set("nsc_city", knownHome.city);
          }
          targetUrl = stamped.toString();
        } catch {
          targetUrl = baseTargetUrl;
        }
        if (shouldNavigateSameTabOnMobile(window)) {
          const handoffId = navigatePaidBookingSameTab(window, targetUrl);
          trackFunnelEvent("booking_cta_click", {
            source: "booking_portal_link",
            service: resolvedService,
            city,
            page: window.location.pathname,
            ctaLocation,
          });
          trackFunnelEvent("booking_handoff_started", {
            source: "booking_portal_link",
            service: resolvedService,
            city,
            page: window.location.pathname,
            handoffId: handoffId || undefined,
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
        });
        return;
      }
    }
    const handoffId = createSubmissionId();
    const sessionId = typeof paidSessionId === "function" ? paidSessionId() : "";
    try {
      const url = new URL(event.currentTarget.href);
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
    trackFunnelEvent("booking_cta_click", {
      source: "booking_portal_link",
      service,
      city,
      page: typeof window !== "undefined" ? window.location.pathname : sourcePage,
      ctaLocation,
    });
    trackFunnelEvent("booking_handoff_started", {
      source: "booking_portal_link",
      service,
      city,
      page: typeof window !== "undefined" ? window.location.pathname : sourcePage,
      handoffId,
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
      <span role="status" className={failed ? "block text-xs leading-relaxed" : "ns-sr"}>
        {notice}
        {failed ? <> <a href={href} className="underline">Continue to online booking</a></> : null}
      </span>
    </>
  );
}
