"use client";

import PaidSearchQuoteForm from "@/components/PaidSearchQuoteForm";

interface PricePickerProps {
  id: string;
  source: string;
  leadSource?: string;
  service?: "Standard recurring cleaning" | "Deep cleaning" | "Move-in / move-out cleaning";
  defaultCity?: string;
  quoteHref: string;
  directBookingUrl?: string | null;
}

/**
 * Pure Flow A quote form placement for hero/page quote sections.
 * Preserves legacy #price / #quote anchors while eliminating automated calculator pricing.
 */
export default function PricePicker({
  id,
  source,
  leadSource,
  service,
  defaultCity,
}: PricePickerProps) {
  return (
    <PaidSearchQuoteForm
      id={id === "price" ? "quote" : id}
      secondaryAnchorId={id === "price" || id === "quote" ? "price" : "quote"}
      endpoint="/api/lead"
      source={leadSource || source}
      defaultService={service}
      landingCity={defaultCity}
    />
  );
}
