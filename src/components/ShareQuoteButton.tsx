"use client";

import { useEffect, useRef, useState } from "react";
import { shareOrCopyQuoteLink, type ShareQuoteUrlInput } from "@/lib/quoteShare";

export interface ShareQuoteButtonProps {
  service: string;
  beds: string | number;
  baths: string | number;
  sqft: string | number;
  zip?: string;
  freq?: string;
  refCode?: string;
  hood?: string;
  day?: string;
  className?: string;
}

export default function ShareQuoteButton({
  service,
  beds,
  baths,
  sqft,
  zip,
  freq,
  refCode,
  hood,
  day,
  className,
}: ShareQuoteButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null && typeof window !== "undefined") {
        window.clearTimeout(timerRef.current);
      }
    },
    [],
  );

  const handleClick = async () => {
    const baseHref = typeof window !== "undefined" ? window.location.href : "https://newstarcleaning.com/";
    const payload: ShareQuoteUrlInput = {
      baseHref,
      service,
      beds,
      baths,
      sqft,
      zip,
      freq,
      ref: refCode,
      hood,
      day,
    };
    const result = await shareOrCopyQuoteLink(payload);
    if (result.outcome === "copied" || result.outcome === "shared") {
      setCopied(true);
      if (typeof window !== "undefined") {
        if (timerRef.current !== null) window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => setCopied(false), 2600);
      }
    }
  };

  return (
    <button
      type="button"
      data-testid="share-quote-button"
      onClick={() => {
        void handleClick();
      }}
      className={
        className ??
        "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-[6px] border border-line-strong bg-cream-2 px-2.5 py-1 text-xs font-semibold text-primary transition-colors hover:border-primary hover:bg-selected"
      }
    >
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-3.5 w-3.5 shrink-0"
      >
        {copied ? (
          <path d="M16.5 5.5 8.25 13.75 4 9.5" />
        ) : (
          <>
            <path d="M10 3v9.5" />
            <path d="m6.5 6.5 3.5-3.5 3.5 3.5" />
            <path d="M4.5 11.5v4a1.5 1.5 0 0 0 1.5 1.5h8a1.5 1.5 0 0 0 1.5-1.5v-4" />
          </>
        )}
      </svg>
      <span role="status" aria-live="polite">
        {copied ? "Link copied!" : "Share / copy quote link"}
      </span>
    </button>
  );
}
