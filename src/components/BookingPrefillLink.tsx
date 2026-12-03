"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import BookingPortalLink from "@/components/BookingPortalLink";
import {
  resolveReferralUrlHints,
  resolveZipWithNeighborhoodHint,
} from "@/lib/bookingUrlHints";
import {
  bookingAttributionSnapshot,
  bookableUrlSqft,
  buildPaidBookingTargetUrl,
  mapUrlBookingAddons,
  navigatePaidBookingSameTab,
  shouldNavigateSameTabOnMobile,
  startBookingPrefill,
  type BookingPrefillPayload,
  type PrefillSendStatus,
} from "@/lib/bookingPrefill";

const messages: Record<PrefillSendStatus, string> = {
  waiting: "Booking opened in a new tab. Waiting for that tab to request your details. If nothing arrives, continue there without them.",
  sent: "Details sent to the booking tab, but receipt is not confirmed. Check that tab before entering them again.",
  applied: "The booking tab received your details. Review them there, then choose your date and check the current price. Nothing is booked yet.",
  review: "The booking tab received your details for review. Your existing draft was not replaced. Choose what to keep in that tab.",
  rejected: "The booking tab could not use these details. You can still book online and enter them yourself.",
  blocked: "Your browser did not open the booking tab. Allow popups to try again, or use the ordinary booking link below.",
  unsupported: "This booking destination does not support private detail carryover. Use the booking link below; your details will not be sent.",
  unavailable: "Detail carryover is unavailable in this browser. Use the ordinary booking link below.",
  cancelled: "Detail carryover stopped. Check the booking tab; details already received there are not removed.",
};

type NonPiiBookingHints = Readonly<{
  service?: string;
  zip?: string;
  sqft?: string;
  bedrooms?: string;
  bathrooms?: string;
  frequency?: string;
  addons?: string;
}>;

function extractNonPiiHints(snapshot: BookingPrefillPayload | null): NonPiiBookingHints {
  if (!snapshot) return Object.freeze({});
  return Object.freeze({
    service: snapshot.service,
    zip: snapshot.zip,
    sqft: bookableUrlSqft(snapshot.squareFeet),
    bedrooms: snapshot.bedrooms && /^\d+$/.test(snapshot.bedrooms.trim()) ? snapshot.bedrooms.trim() : undefined,
    bathrooms: snapshot.bathrooms && /^\d+(?:\.5)?$/.test(snapshot.bathrooms.trim()) ? snapshot.bathrooms.trim() : undefined,
    frequency: snapshot.frequency || "one-time",
    addons: mapUrlBookingAddons(snapshot.moveOutAddons),
  });
}

export default function BookingPrefillLink({ baseUrl, snapshot, onRelease }: {
  baseUrl: string;
  snapshot: BookingPrefillPayload | null;
  onRelease: () => void;
}) {
  // Retain strictly non-PII home hints so the fallback BookingPortalLink still
  // pre-populates home size/ZIP/service/add-ons after onRelease() clears PII.
  const [nonPiiHints] = useState<NonPiiBookingHints>(() => extractNonPiiHints(snapshot));
  const activeHints = snapshot ? extractNonPiiHints(snapshot) : nonPiiHints;
  const [status, setStatus] = useState<PrefillSendStatus | null>(null);
  const cancelRef = useRef<(() => void) | null>(null);
  useEffect(() => () => { cancelRef.current?.(); }, []);
  const pending = status === "waiting" || status === "sent";
  const sourcePage = typeof window !== "undefined" ? window.location.pathname : undefined;
  const ctaLocation =
    typeof window !== "undefined" && window.location.pathname.startsWith("/google-ads")
      ? "paid_success_card"
      : "quote_success";

  const resolvedOffer = (() => {
    if (typeof window === "undefined") return undefined;
    try {
      const parsed = new URL(window.location.search || "", window.location.origin);
      const val = parsed.searchParams.get("offer");
      return val === "first_deep_20" ? "first_deep_20" : undefined;
    } catch {
      return undefined;
    }
  })();

  // Private detail carryover needs the Apex booking-tab receiver. When disabled,
  // offer the attributed booking link carrying non-PII home hints.
  if (process.env.NEXT_PUBLIC_BOOKING_PREFILL_ENABLED !== "true") {
    return (
      <div className="mt-5">
        <Suspense fallback={<a href={baseUrl} className="home-button-secondary">Book online</a>}>
          <BookingPortalLink
            baseUrl={baseUrl}
            service={activeHints.service}
            frequency={activeHints.frequency}
            zip={activeHints.zip}
            sqft={activeHints.sqft}
            bedrooms={activeHints.bedrooms}
            bathrooms={activeHints.bathrooms}
            addons={activeHints.addons}
            offer={resolvedOffer}
            snapshot={snapshot}
            sourcePage={sourcePage}
            ctaLocation={ctaLocation}
            label="Book online"
            showIcon={false}
            className="home-button-secondary"
          />
        </Suspense>
      </div>
    );
  }
  return (
    <div className="mt-4">
      <button
        type="button"
        disabled={!snapshot || pending}
        onClick={() => {
          if (!snapshot) return;
          cancelRef.current?.();
          const attribution = bookingAttributionSnapshot(snapshot as Record<string, unknown>);
          const referral = resolveReferralUrlHints(
            typeof window !== "undefined" ? window.location.search : null,
            { explicitZip: snapshot.zip },
          );
          const resolvedZip = resolveZipWithNeighborhoodHint(snapshot.zip, referral.hood);
          const hydratedSnapshot: BookingPrefillPayload =
            resolvedZip && resolvedZip !== snapshot.zip
              ? Object.freeze({ ...snapshot, zip: resolvedZip })
              : snapshot;
          const targetUrl = buildPaidBookingTargetUrl(baseUrl, {
            service: hydratedSnapshot.service,
            bedrooms: hydratedSnapshot.bedrooms,
            bathrooms: hydratedSnapshot.bathrooms,
            squareFeet: hydratedSnapshot.squareFeet,
            zip: resolvedZip,
            frequency: hydratedSnapshot.frequency,
            moveOutAddons: hydratedSnapshot.moveOutAddons,
            ref: referral.ref,
            hood: referral.hood,
            day: referral.day,
            offer: resolvedOffer,
            internal: hydratedSnapshot.nsinternal === "1",
            attribution,
          });
          if (shouldNavigateSameTabOnMobile(window)) {
            onRelease();
            navigatePaidBookingSameTab(window, targetUrl);
            return;
          }
          // Synchronous user activation opens the tab; targetUrl carries non-PII
          // nsc_* fallback hints in case Referer/opener is stripped by the browser.
          cancelRef.current = startBookingPrefill(window, targetUrl, hydratedSnapshot, (next) => {
            setStatus(next);
            if (["sent", "applied", "review", "rejected", "cancelled"].includes(next)) onRelease();
          });
        }}
        className="inline-flex min-h-12 items-center justify-center rounded-xl bg-accent px-6 py-3 text-sm font-bold text-white transition hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
      >
        Continue booking with my details
      </button>
      <p className="mt-2 text-xs leading-relaxed text-ink-soft">Review your home details and price before booking. $0 charged today. Free cancel or reschedule up to 24 hours before (50% after).</p>
      {status ? <p role="status" className="mt-3 text-sm leading-relaxed text-ink-soft">{messages[status]}</p> : null}
      {pending ? <button type="button" onClick={() => cancelRef.current?.()} className="mt-3 min-h-10 text-sm font-semibold text-primary underline">Stop detail carryover</button> : null}
      <Suspense fallback={<a href={baseUrl} className="mt-3 block min-h-10 text-sm font-semibold text-primary underline">Book without transferring personal details</a>}>
        <BookingPortalLink
          baseUrl={baseUrl}
          service={activeHints.service}
          frequency={activeHints.frequency}
          zip={activeHints.zip}
          sqft={activeHints.sqft}
          bedrooms={activeHints.bedrooms}
          bathrooms={activeHints.bathrooms}
          addons={activeHints.addons}
          offer={resolvedOffer}
          sourcePage={sourcePage}
          ctaLocation={ctaLocation}
          transferHomeDetails={false}
          label="Book without transferring personal details"
          showIcon={false}
          className="mt-3 block min-h-10 text-sm font-semibold text-primary underline"
        />
      </Suspense>
    </div>
  );
}
