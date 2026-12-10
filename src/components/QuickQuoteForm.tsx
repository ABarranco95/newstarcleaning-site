"use client";

import { type ReactNode } from "react";
import PaidSearchQuoteForm from "@/components/PaidSearchQuoteForm";

type QuickQuoteFormProps = {
  title?: string;
  subtitle?: string;
  source?: string;
  defaultCity?: string;
  landingCity?: string;
  defaultService?: string;
  compact?: boolean;
  extended?: boolean;
  paidSearch?: boolean;
  submitAlternative?: ReactNode;
  decisionProof?: ReactNode;
  submitLabel?: string;
  stickyPaidCta?: boolean;
  paidFlow?: boolean;
  onStickyPaidClick?: () => void;
  directBookingUrl?: string | null;
};

/**
 * Pure Flow A quote form wrapper for organic pages (/contact, service pages, etc.).
 * Zero automated dollar prices and zero /book bypass links.
 */
export default function QuickQuoteForm({
  title,
  subtitle,
  source = "organic_website",
  defaultCity,
  landingCity,
  defaultService,
  paidSearch = false,
  decisionProof,
}: QuickQuoteFormProps) {
  return (
    <PaidSearchQuoteForm
      id="quote"
      endpoint={paidSearch ? "/api/google-ads-lead" : "/api/lead"}
      source={source}
      defaultService={defaultService}
      landingCity={landingCity || defaultCity}
      title={title}
      subtitle={subtitle}
      decisionProof={decisionProof}
    />
  );
}
