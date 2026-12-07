"use client";

import { useEffect, useRef, useState } from "react";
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
import { captureFirstPaidTouch } from "@/lib/attribution";
import { completedHome, paidSessionId, trackFunnelEvent } from "@/lib/conversionTracking";
import {
  resolveReferralUrlHints,
  resolveZipWithNeighborhoodHint,
} from "@/lib/bookingUrlHints";

const messages: Record<PrefillSendStatus, string> = {
  waiting: "Booking opened in a new tab. Waiting to transfer your home details.",
  sent: "Home details sent. Check the booking tab for your price.",
  applied: "Home details received. Review your size, condition and price in the booking tab. Nothing is booked yet.",
  review: "You have an existing booking draft. Review the new home details in the booking tab before continuing.",
  rejected: "The booking tab could not use your home details. Review them there before continuing.",
  blocked: "Your browser blocked the new tab. Use the direct link below to continue booking.",
  unsupported: "Home-detail transfer is unavailable. Use the direct booking link below or request your price by text.",
  unavailable: "Home-detail transfer is unavailable. Use the direct booking link below or request your price by text.",
  cancelled: "Home-detail transfer stopped. Nothing was booked or submitted.",
};

export default function PaidPriceBookingButton({
  baseUrl,
  service,
  bedrooms,
  bathrooms,
  squareFeet,
  zip,
  frequency,
  refCode,
  hood,
  day,
  primary = false,
  source = "google-ads",
  ctaLocation = "paid_live_price",
  priceLowCents,
  priceHighCents,
}: {
  baseUrl: string;
  service: "Deep cleaning" | "Standard recurring cleaning" | "Move-in / move-out cleaning";
  bedrooms: string;
  bathrooms: string;
  squareFeet: string;
  zip?: string;
  frequency?: string;
  refCode?: string;
  hood?: string;
  day?: string;
  primary?: boolean;
  source?: string;
  ctaLocation?: string;
  priceLowCents?: number;
  priceHighCents?: number;
}) {
  const [destination] = useState<string | null>(() => {
    try {
      const url = new URL(baseUrl);
      if (
        allowedPrefillPair(window.location.origin, url.origin) &&
        ["/book", "/book/"].includes(url.pathname) &&
        !url.username &&
        !url.password
      ) {
        return `${url.origin}/book`;
      }
    } catch {
      /* Unsupported destinations fail closed. */
    }
    return null;
  });
  const [status, setStatus] = useState<PrefillSendStatus | null>(null);
  const [fallbackHref, setFallbackHref] = useState<string | null>(null);
  const cancelRef = useRef<(() => void) | null>(null);
  useEffect(() => () => {
    cancelRef.current?.();
  }, []);

  if (!destination) return null;
  const pending = status === "waiting" || status === "sent";
  const showDirectFallback = Boolean(
    fallbackHref && (status === "blocked" || status === "unsupported" || status === "unavailable"),
  );
  return (
    <div className="mt-2" data-paid-booking>
      <button
        type="button"
        disabled={pending}
        className={
          primary
            ? "qf-submit w-full disabled:cursor-wait disabled:opacity-60"
            : "flex min-h-12 w-full items-center justify-center rounded-md border border-primary bg-paper px-4 py-3 text-center text-sm font-semibold text-primary transition-colors hover:bg-selected focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-wait disabled:opacity-60"
        }
        onClick={() => {
          cancelRef.current?.();
          let internal = new URLSearchParams(window.location.search).get("nsinternal") === "1";
          try {
            internal ||= window.localStorage.getItem("ns_internal") === "1";
          } catch {
            /* URL flag still works without storage. */
          }
          const attribution = bookingAttributionSnapshot({
            ...captureFirstPaidTouch(),
            funnelSessionId: paidSessionId(),
            ...(internal ? { nsinternal: "1" } : {}),
          });
          const referral = resolveReferralUrlHints(window.location.search, {
            ref: refCode,
            hood,
            day,
            explicitZip: zip,
          });
          const effectiveZip = resolveZipWithNeighborhoodHint(zip, referral.hood);
          const snapshot: BookingPrefillPayload = Object.freeze({
            service,
            bedrooms,
            bathrooms,
            squareFeet,
            ...(effectiveZip ? { zip: effectiveZip } : {}),
            market: "fresno",
            frequency: frequency || "one-time",
            condition: "normal",
            ...(service === "Move-in / move-out cleaning" ? { moveOutAddons: Object.freeze([]) } : {}),
            ...attribution,
          });
          const targetUrl = buildPaidBookingTargetUrl(destination, {
            service,
            bedrooms,
            bathrooms,
            squareFeet,
            zip: effectiveZip,
            frequency,
            ref: referral.ref,
            hood: referral.hood,
            day: referral.day,
            internal,
            attribution,
          });
          setFallbackHref(targetUrl);
          if (shouldNavigateSameTabOnMobile(window)) {
            const handoffId = navigatePaidBookingSameTab(window, targetUrl);
            try {
              trackFunnelEvent("booking_cta_click", {
                source,
                service,
                page: window.location.pathname,
                ctaLocation,
                home: completedHome(
                  { service, bedrooms, bathrooms, sqft: squareFeet, city: effectiveZip || "" },
                  priceLowCents,
                  priceHighCents,
                ),
              });
              trackFunnelEvent("booking_handoff_started", {
                source,
                service,
                page: window.location.pathname,
                handoffId: handoffId || undefined,
                home: completedHome(
                  { service, bedrooms, bathrooms, sqft: squareFeet, city: effectiveZip || "" },
                  priceLowCents,
                  priceHighCents,
                ),
              });
            } catch {
              /* Analytics must not interrupt the synchronous handoff. */
            }
            return;
          }
          cancelRef.current = startBookingPrefill(window, targetUrl, snapshot, setStatus);
          try {
            trackFunnelEvent("booking_cta_click", {
              source,
              service,
              page: window.location.pathname,
              ctaLocation,
              home: completedHome(
                { service, bedrooms, bathrooms, sqft: squareFeet, city: effectiveZip || "" },
                priceLowCents,
                priceHighCents,
              ),
            });
          } catch {
            /* Analytics must not interrupt the synchronous handoff. */
          }
        }}
      >
        Pick your day &amp; exact price
      </button>
      <p className="mt-2 text-sm leading-5 text-slate">
        Choose your open day, exact home size, and optional add-ons next. $0 charged today.
      </p>
      {status ? (
        <p role="status" className="mt-1 text-sm leading-5 text-slate">
          {messages[status]}
        </p>
      ) : null}
      {showDirectFallback && fallbackHref ? (
        <a
          href={fallbackHref}
          className="mt-2 inline-flex min-h-11 w-full items-center justify-center rounded-md border border-primary bg-paper px-4 py-2 text-sm font-semibold text-primary hover:bg-selected"
        >
          Continue to online booking
        </a>
      ) : null}
    </div>
  );
}
