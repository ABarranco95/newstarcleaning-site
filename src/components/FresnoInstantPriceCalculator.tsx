"use client";

import PaidSearchQuoteForm from "@/components/PaidSearchQuoteForm";

export interface FresnoInstantPriceCalculatorProps {
  id?: string;
  defaultService?: "STANDARD" | "DEEP" | "MOVE_OUT";
  defaultCity?: string;
  directBookingUrl?: string | null;
  source?: string;
  compact?: boolean;
  onlinePricing?: boolean;
  offer?: "first_deep_20";
  lockService?: boolean;
}

function mapDefaultService(value?: "STANDARD" | "DEEP" | "MOVE_OUT"): string | undefined {
  if (value === "DEEP") return "Deep cleaning";
  if (value === "MOVE_OUT") return "Move-in / move-out cleaning";
  if (value === "STANDARD") return "Standard recurring cleaning";
  return undefined;
}

/**
 * Pure Flow A quote card (replaces legacy automated price calculator across organic pages).
 * Only opt-in placements offer the verified Apex handoff. No inline prices.
 */
export default function FresnoInstantPriceCalculator({
  id = "quote",
  defaultService,
  defaultCity,
  source = "organic_home_quote",
  onlinePricing = false,
  lockService = false,
}: FresnoInstantPriceCalculatorProps) {
  return (
    <PaidSearchQuoteForm
      id={id === "price" ? "quote" : id}
      secondaryAnchorId={id === "price" ? "price" : "quote"}
      endpoint="/api/lead"
      onlinePricing={onlinePricing}
      source={source}
      defaultService={mapDefaultService(defaultService)}
      lockService={lockService}
      landingCity={defaultCity}
    />
  );
}
