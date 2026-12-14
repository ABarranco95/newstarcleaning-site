"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { mergeAttributionForSubmission, sanitizeReferrer } from "@/lib/attribution";
import { business } from "@/lib/business";
import { paidSessionId, trackFunnelEvent, trackLeadConversion } from "@/lib/conversionTracking";
import { createSubmissionId } from "@/lib/submissionId";
import "./holiday-exit-modal.css";

const SHOWN_SESSION_KEY = "nsc_holiday_exit_shown_v1";
const SUBMITTED_SESSION_KEY = "nsc_quote_submitted_v1";
const DESKTOP_ARM_DELAY_MS = 3500;
const MOBILE_IDLE_TRIGGER_MS = 40000;

const EXCLUDED_PATH_PREFIXES = [
  "/privacy",
  "/terms",
  "/sms-opt-in",
  "/commercial-quote",
  "/services/commercial-cleaning",
  "/services/post-construction-cleaning",
  "/lp/post-construction",
  "/google-ads",
];

const TRACKING_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
] as const;

type ContactParseResult =
  | { kind: "phone"; phone: string }
  | { kind: "email"; email: string }
  | { kind: "invalid" };

function parseContactInput(raw: string): ContactParseResult {
  const trimmed = raw.trim();
  if (!trimmed) return { kind: "invalid" };

  if (trimmed.includes("@")) {
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
    return valid ? { kind: "email", email: trimmed.toLowerCase() } : { kind: "invalid" };
  }

  const digits = trimmed.replace(/\D/g, "");
  if (digits.length === 10 || (digits.length === 11 && digits.startsWith("1"))) {
    return { kind: "phone", phone: trimmed };
  }

  return { kind: "invalid" };
}

function inferServiceFromPath(pathname: string, serviceParam: string | null): string {
  const combined = `${pathname} ${serviceParam ?? ""}`.toLowerCase();
  if (combined.includes("move-out") || combined.includes("move")) {
    return "Move-in / move-out cleaning";
  }
  if (combined.includes("deep")) {
    return "Deep cleaning";
  }
  return "Deep or move-out cleaning";
}

function inferCityFromPath(pathname: string, cityParam: string | null): string {
  const combined = `${pathname} ${cityParam ?? ""}`.toLowerCase();
  if (combined.includes("clovis")) return "Clovis";
  if (combined.includes("madera")) return "Madera";
  if (combined.includes("north-fresno")) return "North Fresno";
  if (combined.includes("woodward-park")) return "Woodward Park";
  if (combined.includes("fig-garden")) return "Fig Garden";
  if (combined.includes("tower-district")) return "Tower District";
  return "Fresno";
}

function isInputFocused(): boolean {
  if (typeof document === "undefined") return false;
  const active = document.activeElement;
  if (!active) return false;
  return active.matches("input, textarea, select, [contenteditable='true']");
}

export default function HolidayExitOfferModal() {
  const pathname = usePathname() || "/";
  const searchParams = useSearchParams();
  const titleId = useId();
  const inputId = useId();

  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const submissionIdRef = useRef<string>("");
  const submittedInSessionRef = useRef<boolean>(false);

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [contact, setContact] = useState<string>("");
  const [honeypot, setHoneypot] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [sentChannel, setSentChannel] = useState<"sms" | "email" | null>(null);

  const laneParam = searchParams?.get("lane")?.toLowerCase() ?? "";
  const serviceParam = searchParams?.get("service")?.toLowerCase() ?? "";
  const cityParam = searchParams?.get("city") ?? null;

  const isExcludedRoute =
    EXCLUDED_PATH_PREFIXES.some((prefix) => pathname.startsWith(prefix)) ||
    laneParam.includes("commercial") ||
    laneParam.includes("post") ||
    serviceParam.includes("commercial") ||
    serviceParam.includes("post-construction");

  const markShown = useCallback(() => {
    try {
      window.sessionStorage.setItem(SHOWN_SESSION_KEY, "1");
    } catch {
      // Storage may be disabled in private browsing.
    }
  }, []);

  const hasAlreadyShownOrSubmitted = useCallback((): boolean => {
    if (submittedInSessionRef.current) return true;
    try {
      if (window.sessionStorage.getItem(SUBMITTED_SESSION_KEY) === "1") return true;
      if (window.sessionStorage.getItem(SHOWN_SESSION_KEY) === "1") return true;
    } catch {
      // Fall back to in-memory state.
    }
    return false;
  }, []);

  const openModal = useCallback(() => {
    if (isExcludedRoute || hasAlreadyShownOrSubmitted()) return;
    // Do not put a second lead form over an active price or callback request.
    if (document.querySelector('[data-flow-a-form="true"][data-active-step="2"], [data-flow-a-form="true"]:focus-within')) return;
    if (isInputFocused()) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    markShown();
    setIsOpen(true);

    trackFunnelEvent("section_view", {
      source: "holiday_exit_offer",
      service: inferServiceFromPath(pathname, serviceParam),
      city: inferCityFromPath(pathname, cityParam),
      page: pathname,
      section: "offer",
    });
  }, [cityParam, hasAlreadyShownOrSubmitted, isExcludedRoute, markShown, pathname, serviceParam]);

  const closeModal = useCallback(() => {
    markShown();
    setIsOpen(false);
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    document.documentElement.style.overflow = "";
    previousFocusRef.current?.focus({ preventScroll: true });
  }, [markShown]);

  // Sync React state with native <dialog> showModal() and scroll lock.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      document.documentElement.style.overflow = "hidden";
      window.setTimeout(() => {
        inputRef.current?.focus({ preventScroll: true });
      }, 40);
    } else {
      if (dialog.open) {
        dialog.close();
      }
      document.documentElement.style.overflow = "";
    }

    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]);

  // Listen for lead submissions from any form on the site so we never nag converters.
  useEffect(() => {
    const onLeadSubmitted = () => {
      submittedInSessionRef.current = true;
      setIsOpen(false);
    };
    window.addEventListener("nsc:lead-submitted", onLeadSubmitted);
    return () => window.removeEventListener("nsc:lead-submitted", onLeadSubmitted);
  }, []);

  // Exit-intent listeners: desktop top-viewport mouseout + mobile quick upward scroll / 40s idle.
  useEffect(() => {
    if (isExcludedRoute || isOpen) return;
    if (hasAlreadyShownOrSubmitted()) return;

    let armed = false;
    const armTimer = window.setTimeout(() => {
      armed = true;
    }, DESKTOP_ARM_DELAY_MS);

    const isMobileViewport = () =>
      window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches;

    const handleMouseOut = (event: MouseEvent) => {
      if (!armed || isMobileViewport()) return;
      if (event.relatedTarget !== null) return;
      if (event.clientY > 12) return;
      openModal();
    };

    // Mobile quick upward scroll detector (classic back-button / URL bar reach).
    let maxScrollY = window.scrollY;
    let lastScrollY = window.scrollY;
    let lastScrollTime = Date.now();
    let upwardTravel = 0;

    const handleScroll = () => {
      if (!armed || !isMobileViewport()) return;
      const now = Date.now();
      const currentY = window.scrollY;
      if (currentY > maxScrollY) {
        maxScrollY = currentY;
      }

      const deltaY = lastScrollY - currentY;
      const elapsed = now - lastScrollTime;

      if (deltaY > 0 && elapsed < 350) {
        upwardTravel += deltaY;
      } else {
        upwardTravel = deltaY > 0 ? deltaY : 0;
      }

      lastScrollY = currentY;
      lastScrollTime = now;

      if (maxScrollY >= 320 && upwardTravel >= 140) {
        openModal();
      }
    };

    // Mobile 40-second idle leave signal.
    const idleTimer = window.setTimeout(() => {
      if (isMobileViewport()) {
        openModal();
      }
    }, MOBILE_IDLE_TRIGGER_MS);

    document.addEventListener("mouseout", handleMouseOut);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.clearTimeout(armTimer);
      window.clearTimeout(idleTimer);
      document.removeEventListener("mouseout", handleMouseOut);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [hasAlreadyShownOrSubmitted, isExcludedRoute, isOpen, openModal]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const parsed = parseContactInput(contact);
    if (parsed.kind === "invalid") {
      setError("Enter a 10-digit mobile number or a valid email address.");
      inputRef.current?.focus({ preventScroll: true });
      return;
    }

    setError("");
    setIsSubmitting(true);

    const inferredService = inferServiceFromPath(pathname, serviceParam);
    const inferredCity = inferCityFromPath(pathname, cityParam);

    const queryTracking: Record<string, string> = {};
    const params = new URLSearchParams(window.location.search);
    for (const key of TRACKING_KEYS) {
      const value = params.get(key);
      if (value) queryTracking[key] = value;
    }
    const referrer = sanitizeReferrer(document.referrer);
    if (referrer) queryTracking.firstReferrer = referrer;

    const attribution = mergeAttributionForSubmission({
      ...queryTracking,
      firstLandingPage: pathname,
      firstReferrer: document.referrer,
      landingService: inferredService,
      landingCity: inferredCity,
    });

    if (!submissionIdRef.current) {
      submissionIdRef.current = createSubmissionId();
    }

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Holiday Offer Visitor",
          ...(parsed.kind === "phone" ? { phone: parsed.phone } : { email: parsed.email }),
          city: inferredCity,
          service: inferredService,
          source: "holiday_exit_offer",
          sourceForm: "holiday_exit_offer",
          bookingIntent: "holiday_exit_offer",
          contactPreference: parsed.kind === "phone" ? "text" : "email",
          message: `Requested $30 off holiday deep or move-out clean from ${pathname} (tag: holiday_exit_offer).`,
          quoteWebsiteUrl: honeypot,
          submissionId: submissionIdRef.current,
          page: pathname,
          submittedAt: new Date().toISOString(),
          funnelSessionId: paidSessionId(),
          ...queryTracking,
          ...attribution,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        filtered?: boolean;
        metadata?: { apex?: { success?: boolean } };
      };

      if (!response.ok) {
        throw new Error(
          typeof data.error === "string" && data.error
            ? data.error
            : "Could not save your holiday offer. Please try again or call (559) 785-2822.",
        );
      }

      const apexAccepted = data.filtered !== true && data.metadata?.apex?.success === true;
      if (data.filtered !== true && !apexAccepted) {
        throw new Error(
          "Could not confirm your holiday offer right now. Please try again or call (559) 785-2822.",
        );
      }

      try {
        window.sessionStorage.setItem(SUBMITTED_SESSION_KEY, "1");
        window.sessionStorage.setItem(SHOWN_SESSION_KEY, "1");
        window.dispatchEvent(new Event("nsc:lead-submitted"));
      } catch {
        // Storage access is optional.
      }

      if (apexAccepted) {
        trackLeadConversion({
          source: "holiday_exit_offer",
          service: inferredService,
          city: inferredCity,
          page: pathname,
          leadType: "holiday_exit_offer",
        });
      }

      setSentChannel(parsed.kind === "email" ? "email" : "sms");
      setContact("");
      submissionIdRef.current = "";
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong. Call or text (559) 785-2822 and mention the $30 holiday offer.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isExcludedRoute) return null;

  return (
    <dialog
      ref={dialogRef}
      className="ns-exit-dialog"
      aria-labelledby={titleId}
      data-testid="holiday-exit-offer-modal"
      onCancel={(event) => {
        event.preventDefault();
        closeModal();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          closeModal();
        }
      }}
    >
      <div className="ns-exit-card">
        {sentChannel ? (
          <div>
            <div className="ns-exit-header">
              <span className="ns-exit-success-badge">
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-4 w-4"
                >
                  <path d="m4.5 10.5 3.5 3.5 7.5-8" />
                </svg>
                <span>$30 holiday offer reserved</span>
              </span>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close holiday offer"
                className="ns-exit-close"
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  aria-hidden="true"
                  className="h-5 w-5"
                >
                  <path d="M5 5l10 10M15 5 5 15" />
                </svg>
              </button>
            </div>
            <h2 id={titleId} className="ns-exit-title">
              Got it. Your $30 holiday discount is locked in.
            </h2>
            <p className="ns-exit-sub">
              {sentChannel === "email"
                ? "Got it. We'll send your holiday discount over shortly and apply it to your quote."
                : "Got it. We'll text your holiday discount over shortly and apply it to your quote."}
            </p>
            <div className="ns-exit-success-actions">
              <button
                type="button"
                onClick={closeModal}
                className="ns-exit-submit sm:w-auto sm:flex-1"
              >
                Back to page
              </button>
              <a
                href={business.phoneHref}
                data-phone-location="holiday_exit_offer_call"
                className="ns-exit-phone"
              >
                Call {business.phoneDisplay}
              </a>
            </div>
          </div>
        ) : (
          <div>
            <div className="ns-exit-header">
              <span className="ns-exit-kicker">Holiday cleaning special</span>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close holiday offer"
                className="ns-exit-close"
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  aria-hidden="true"
                  className="h-5 w-5"
                >
                  <path d="M5 5l10 10M15 5 5 15" />
                </svg>
              </button>
            </div>

            <h2 id={titleId} className="ns-exit-title">
              Before you go: take $30 off your holiday deep or move-out clean.
            </h2>
            <p className="ns-exit-sub">
              Drop your mobile number or email and we&apos;ll text your holiday discount right over and apply it to your quote.
            </p>

            <form onSubmit={handleSubmit} noValidate className="ns-exit-form">
              <div className="sr-only" aria-hidden="true">
                <label htmlFor={`${inputId}-website`}>Website</label>
                <input
                  id={`${inputId}-website`}
                  type="text"
                  name="quoteWebsiteUrl"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(event) => setHoneypot(event.target.value)}
                />
              </div>

              <div>
                <label htmlFor={inputId} className="ns-exit-label">
                  Mobile number or email
                </label>
                <input
                  ref={inputRef}
                  id={inputId}
                  name="contact"
                  type="text"
                  inputMode="email"
                  autoComplete="tel email"
                  data-clarity-mask="true"
                  placeholder="(559) 555-0199 or you@email.com"
                  value={contact}
                  onChange={(event) => {
                    setContact(event.target.value);
                    if (error) setError("");
                  }}
                  aria-invalid={error ? "true" : undefined}
                  className="ns-exit-input"
                />
              </div>

              {error ? (
                <p role="alert" className="ns-exit-error">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={isSubmitting}
                className="ns-exit-submit"
              >
                {isSubmitting ? "Sending your holiday deal..." : "Text Me My Holiday Deal"}
              </button>
            </form>

            <div className="ns-exit-foot">
              <p className="ns-exit-meta">Fresno, Clovis &amp; Madera · $0 due today</p>
              <button
                type="button"
                onClick={closeModal}
                className="ns-exit-dismiss"
              >
                No thanks
              </button>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
