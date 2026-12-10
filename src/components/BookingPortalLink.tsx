"use client";

import Link from "next/link";
import Icon from "@/components/Icon";

export interface BookingPortalLinkProps {
  baseUrl?: string;
  service?: string;
  city?: string;
  frequency?: string;
  zip?: string;
  sqft?: string;
  bedrooms?: string;
  bathrooms?: string;
  addons?: string | readonly string[];
  handoffToken?: string;
  tier?: string;
  priceCents?: number;
  sourcePage?: string;
  ctaLocation?: string;
  label?: string;
  className?: string;
  showIcon?: boolean;
  onClick?: () => void;
  [key: string]: unknown;
}

/**
 * Pure Flow A routing safeguard: routes any legacy residential booking CTA
 * to the on-site Flow A quote form (/#quote) rather than an automated calculator.
 */
export default function BookingPortalLink({
  service,
  city,
  label = "Get a quote",
  className = "home-button",
  showIcon = false,
  onClick,
}: BookingPortalLinkProps) {
  const params = new URLSearchParams();
  if (service) params.set("service", service);
  if (city) params.set("city", city);
  const query = params.toString();
  const href = query ? `/?${query}#quote` : "/#quote";
  const safeLabel = /book online|see your price|see open times/i.test(label)
    ? "Get a quote"
    : label;

  return (
    <Link href={href} className={className} onClick={onClick}>
      <span>{safeLabel}</span>
      {showIcon ? <Icon name="arrow" /> : null}
    </Link>
  );
}
