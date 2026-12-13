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
  const [status, setStatus] = useState<"copied" | "shared" | null>(null);
  const [manualLink, setManualLink] = useState("");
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
    setManualLink(result.outcome === "failed" ? result.url : "");
    if (result.outcome === "copied" || result.outcome === "shared") {
      setStatus(result.outcome);
      if (typeof window !== "undefined") {
        if (timerRef.current !== null) window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => setStatus(null), 2600);
      }
    } else {
      setStatus(null);
    }
  };

  return (
    <>
      <button
        type="button"
        data-testid="share-quote-button"
        onClick={() => {
          void handleClick();
        }}
        className={
          className ??
          "inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md border border-hairline bg-paper px-3 py-1.5 text-sm font-semibold text-primary transition-[border-color,background-color,transform] duration-120 hover:border-primary hover:bg-selected active:scale-[0.985]"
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
          {status ? (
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
          {status === "copied" ? "Link copied!" : status === "shared" ? "Link shared" : manualLink ? "Copy the link below" : "Share / copy quote link"}
        </span>
      </button>
      {manualLink && (
        <label className="qf-label mt-2 block">
          Copy this quote link manually
          <input className="qf-input" type="url" value={manualLink} readOnly onFocus={(event) => event.currentTarget.select()} />
        </label>
      )}
    </>
  );
}
