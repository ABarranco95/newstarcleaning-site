"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { readFirstPaidTouch, type FirstPaidTouchRecord } from "@/lib/attribution";
import { paidSessionId, trackFunnelEvent } from "@/lib/conversionTracking";
import { createSubmissionId } from "@/lib/submissionId";
import { normalizedZip } from "@/lib/markets";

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
  sourcePage?: string;
  ctaLocation?: string;
  label?: string;
  className?: string;
  showIcon?: boolean;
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

function normalizePortalService(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  return PORTAL_SERVICE_ALIASES[trimmed] ?? trimmed;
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
  sourcePage,
  ctaLocation,
  label = "Start my booking",
  className =
    "home-button",
  showIcon = true,
}: BookingPortalLinkProps) {
  const searchParams = useSearchParams();

  const href = useMemo(() => {
    const url = new URL(baseUrl);
    const stored = readFirstPaidTouch();

    TRACKING_PARAMS.forEach((key) => {
      const value = searchParams.get(key) || stored?.[key];
      if (value) url.searchParams.set(key, value);
    });

    const resolvedService = normalizePortalService(service || searchParams.get("nsc_service") || undefined);
    const resolvedCity = city || searchParams.get("nsc_city") || undefined;
    const resolvedFrequency = frequency || searchParams.get("nsc_frequency") || undefined;
    const resolvedSqft = sqft || searchParams.get("nsc_sqft") || searchParams.get("sqft") || undefined;
    const resolvedBeds = bedrooms || searchParams.get("nsc_beds") || searchParams.get("beds") || undefined;
    const resolvedBaths = bathrooms || searchParams.get("nsc_baths") || searchParams.get("baths") || undefined;

    if (resolvedService) url.searchParams.set("nsc_service", resolvedService);
    if (resolvedCity) url.searchParams.set("nsc_city", resolvedCity);
    if (resolvedFrequency) url.searchParams.set("nsc_frequency", resolvedFrequency);
    if (resolvedSqft) url.searchParams.set("nsc_sqft", resolvedSqft);
    if (resolvedBeds) url.searchParams.set("nsc_beds", resolvedBeds);
    if (resolvedBaths) url.searchParams.set("nsc_baths", resolvedBaths);
    const postal = normalizedZip(zip || searchParams.get("zip") || searchParams.get("nsc_zip"));
    for (const key of ["zip", "nsc_zip", "market", "nsc_market"]) url.searchParams.delete(key);
    if (postal) { url.searchParams.set("zip", postal); url.searchParams.set("nsc_zip", postal); }
    url.searchParams.set("market", "fresno");
    url.searchParams.set("nsc_market", "fresno");
    url.searchParams.set(
      "utm_source_page",
      sourcePage ? `newstarcleaning.com${sourcePage}` : "newstarcleaning.com"
    );
    return url.toString();
  }, [baseUrl, searchParams, service, city, frequency, sourcePage, zip, sqft, bedrooms, bathrooms]);

  // The correlation ID is minted at click time and stamped onto the anchor
  // before navigation, so the analytics event and the booking URL carry
  // the same value without server/client markup drift.
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const handoffId = createSubmissionId();
    const sessionId = typeof paidSessionId === "function" ? paidSessionId() : "";
    try {
      const url = new URL(event.currentTarget.href);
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

  return (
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
}
