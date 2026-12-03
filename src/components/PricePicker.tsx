"use client";

import PriceLeadForm from "@/components/PriceLeadForm";

interface PricePickerProps {
  id: string;
  /** price_view source, unchanged from the old picker (organic_home_price, …) */
  source: string;
  /** the page's lead source, posted from both placements */
  leadSource?: string;
  service?: "Standard recurring cleaning" | "Deep cleaning" | "Move-in / move-out cleaning";
  /** hide the 3-service selector bar when mounted on a single-service page */
  lockService?: boolean;
  /** optional home-size defaults (e.g. apartment move-out guides) */
  defaultBedrooms?: string;
  defaultBathrooms?: string;
  defaultSize?: string;
  /** expand bedroom/bathroom/size controls on mobile (<768px) by default */
  expanded?: boolean;
  /** page default city, posted as `city` when the visitor never types one */
  defaultCity?: string;
  /** kept for callers; the price-first form no longer links out for a quote */
  quoteHref: string;
  /** optional direct booking URL forwarded explicitly */
  directBookingUrl?: string | null;
}

/**
 * Hero placement of the price-first lead form. Keeps the picker's id
 * (`price`), data-price-picker and data-has-zip contract.
 */
export default function PricePicker({
  id,
  source,
  leadSource,
  service,
  lockService,
  defaultBedrooms,
  defaultBathrooms,
  defaultSize,
  expanded = false,
  defaultCity,
  directBookingUrl,
}: PricePickerProps) {
  return (
    <PriceLeadForm
      placement="hero"
      id={id}
      source={leadSource || source}
      priceSource={source}
      service={service}
      lockService={lockService}
      defaultBedrooms={defaultBedrooms}
      defaultBathrooms={defaultBathrooms}
      defaultSize={defaultSize}
      defaultCity={defaultCity}
      directBookingUrl={directBookingUrl}
      expanded={expanded}
    />
  );
}
