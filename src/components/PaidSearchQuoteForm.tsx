"use client";

import Link from "next/link";
import { Suspense, useEffect, useId, useRef, useState, type ReactNode } from "react";
import BookingPortalLink from "@/components/BookingPortalLink";
import { mergeAttributionForSubmission, sanitizeReferrer } from "@/lib/attribution";
import { validHandoffToken } from "@/lib/bookingPrefill";
import { business as BUSINESS } from "@/lib/business";
import { paidSessionId, trackFunnelEvent, trackLeadConversion } from "@/lib/conversionTracking";
import { normalizedZip } from "@/lib/markets";
import { buildQuoteSmsConsent, QUOTE_SMS_DISCLOSURE } from "@/lib/quoteSmsConsent";
import { createSubmissionId } from "@/lib/submissionId";

type PaidServiceValue =
  | "Move-in / move-out cleaning"
  | "Deep cleaning"
  | "Standard recurring cleaning";

const SERVICE_OPTIONS: ReadonlyArray<{ value: PaidServiceValue; label: string }> = [
  { value: "Move-in / move-out cleaning", label: "Move-In / Move-Out" },
  { value: "Deep cleaning", label: "Deep Clean" },
  { value: "Standard recurring cleaning", label: "Standard Clean" },
];

const FREQUENCY_OPTIONS: ReadonlyArray<{ value: string; label: string }> = [
  { value: "weekly", label: "Weekly" },
  { value: "bi-weekly", label: "Biweekly" },
  { value: "monthly", label: "Monthly" },
  { value: "one-time", label: "One-time" },
];

const BEDROOM_OPTIONS = ["1", "2", "3", "4", "5", "6+"] as const;
const BATHROOM_OPTIONS = ["1", "1.5", "2", "2.5", "3", "3.5", "4", "4.5", "5+"] as const;

const SEND_FAILED_MESSAGE =
  "We couldn't send your request. Your details are still here, so you can try again, or call or text us directly.";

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

type FormControl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

type LeadResponse = {
  error?: string;
  details?: unknown;
  filtered?: boolean;
  handoffToken?: string;
  metadata?: { apex?: { success?: boolean } };
};

type SentQuoteState = {
  firstName: string;
  service: PaidServiceValue;
  bedrooms: string;
  bathrooms: string;
  city: string;
  zip?: string;
  frequency?: string;
  handoffToken?: string;
};

export type PaidSearchQuoteFormProps = {
  source?: string;
  defaultService?: string;
  defaultFrequency?: string;
  isRecurringLane?: boolean;
  landingCity?: string;
  bookingCity?: string;
  directBookingUrl?: string | null;
  title?: string;
  subtitle?: string;
  decisionProof?: ReactNode;
};

function resolveInitialService(defaultService?: string): PaidServiceValue {
  const normalized = (defaultService || "").trim().toLowerCase();
  if (normalized.includes("move")) return "Move-in / move-out cleaning";
  if (normalized.includes("deep")) return "Deep cleaning";
  return "Standard recurring cleaning";
}

function normalizeInitialFrequency(value?: string, isRecurringLane?: boolean): string {
  const normalized = (value || "").trim().toLowerCase().replace(/_/g, "-");
  if (normalized === "weekly") return "weekly";
  if (normalized === "biweekly" || normalized === "bi-weekly") return "bi-weekly";
  if (normalized === "monthly") return "monthly";
  if (normalized === "one-time" || normalized === "onetime") return "one-time";
  return isRecurringLane ? "bi-weekly" : "";
}

function extractZipFromCityInput(value: string): string | undefined {
  const direct = normalizedZip(value);
  if (direct) return direct.slice(0, 5);
  const match = value.match(/\b(\d{5})\b/);
  return match ? match[1] : undefined;
}

function firstInvalidControl(root: ParentNode | null): FormControl | null {
  if (!root) return null;
  const controls = root.querySelectorAll<FormControl>("input, select, textarea");
  for (const control of controls) {
    if (!control.disabled && !control.checkValidity()) return control;
  }
  return null;
}

export default function PaidSearchQuoteForm({
  source = "google-ads",
  defaultService,
  defaultFrequency,
  isRecurringLane = false,
  landingCity,
  bookingCity,
  directBookingUrl = null,
  title = "Get Your Free Quote",
  subtitle = "Share a few quick details about your home and we'll call or text you shortly to get your quote dialed in.",
  decisionProof,
}: PaidSearchQuoteFormProps) {
  const uid = useId();
  const field = (name: string) => `${uid}-${name}`;

  const [service, setService] = useState<PaidServiceValue>(() => resolveInitialService(defaultService));
  const [frequency, setFrequency] = useState<string>(() =>
    normalizeInitialFrequency(defaultFrequency, isRecurringLane),
  );
  const [bedrooms, setBedrooms] = useState<string>("3");
  const [bathrooms, setBathrooms] = useState<string>("2");
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [cityInput, setCityInput] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [showNoteField, setShowNoteField] = useState<boolean>(false);
  const [smsOptIn, setSmsOptIn] = useState<boolean>(false);
  const [quoteWebsiteUrl, setQuoteWebsiteUrl] = useState<string>("");
  const [tracking, setTracking] = useState<Record<string, string>>({});
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [sent, setSent] = useState<SentQuoteState | null>(null);

  const formRef = useRef<HTMLFormElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const startedRef = useRef<boolean>(false);
  const submissionIdRef = useRef<string>("");
  const submitInFlightRef = useRef<boolean>(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const captured: Record<string, string> = {};
    for (const key of TRACKING_KEYS) {
      const value = params.get(key);
      if (value) captured[key] = value;
    }
    const referrer = sanitizeReferrer(document.referrer);
    if (referrer) captured.firstReferrer = referrer;
    setTracking(captured);
  }, []);

  const currentPage = () => (typeof window !== "undefined" ? window.location.pathname : "/google-ads");
  const activeFrequency = service === "Standard recurring cleaning" ? frequency : "";
  const extractedZip = extractZipFromCityInput(cityInput);

  const trackFormStart = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    trackFunnelEvent("quote_form_start", {
      source,
      service,
      city: cityInput.trim() || landingCity,
      page: currentPage(),
    });
  };

  const markInvalid = (control: FormControl) => {
    const messages: Record<string, string> = {
      name: "Enter your first name.",
      phone: "Enter a 10-digit mobile number.",
      city: "Enter your city or ZIP code.",
    };
    const nextMessage = messages[control.name] || control.validationMessage || "Check this field.";
    setFieldErrors((current) => ({ ...current, [control.name]: nextMessage }));
    control.setAttribute("aria-invalid", "true");
    control.focus({ preventScroll: true });
    trackFunnelEvent("quote_validation_error", {
      source,
      service,
      city: cityInput.trim() || landingCity,
      page: currentPage(),
      validationField: control.name || "unknown",
    });
  };

  const clearInvalid = (control: FormControl) => {
    if (!fieldErrors[control.name]) return;
    if (!control.checkValidity()) return;
    setFieldErrors((current) => {
      const next = { ...current };
      delete next[control.name];
      return next;
    });
    control.removeAttribute("aria-invalid");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitInFlightRef.current) return;

    const invalid = firstInvalidControl(event.currentTarget);
    if (invalid) {
      markInvalid(invalid);
      return;
    }

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedCity = cityInput.trim();
    const trimmedMessage = message.trim();
    const parsedZip = extractZipFromCityInput(trimmedCity);
    const contactPreference = smsOptIn ? "text" : "";

    trackFunnelEvent("quote_submit_attempt", {
      source,
      service,
      city: trimmedCity,
      page: currentPage(),
    });

    setIsSubmitting(true);
    setError("");

    try {
      submitInFlightRef.current = true;
      const attribution = mergeAttributionForSubmission({
        ...tracking,
        firstLandingPage: currentPage(),
        firstReferrer: document.referrer,
        landingService: service,
        landingCity,
      });

      if (!submissionIdRef.current) {
        submissionIdRef.current = createSubmissionId();
      }

      const nsinternal =
        new URLSearchParams(window.location.search).get("nsinternal") === "1" ? "1" : undefined;

      const response = await fetch("/api/google-ads-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          phone: trimmedPhone,
          city: trimmedCity,
          ...(parsedZip ? { zip: parsedZip } : {}),
          market: "fresno",
          service,
          bedrooms,
          bathrooms,
          ...(activeFrequency ? { frequency: activeFrequency } : {}),
          ...(trimmedMessage ? { message: trimmedMessage } : {}),
          contactPreference,
          smsConsent: buildQuoteSmsConsent(smsOptIn, contactPreference, source),
          consentText: QUOTE_SMS_DISCLOSURE,
          quoteWebsiteUrl,
          submissionId: submissionIdRef.current,
          source,
          sourceForm: "google-ads-quote-form",
          page: currentPage(),
          submittedAt: new Date().toISOString(),
          bookingIntent: "paid-search-quote-request",
          funnelSessionId: paidSessionId(),
          ...(nsinternal ? { nsinternal } : {}),
          ...tracking,
          ...attribution,
        }),
      }).catch(() => {
        try {
          trackFunnelEvent("lead_submit_failed", {
            source,
            service,
            city: trimmedCity,
            page: currentPage(),
            validationField: "network",
          });
        } catch {
          // Analytics errors must not affect submit recovery.
        }
        throw new Error(SEND_FAILED_MESSAGE);
      });

      const data = (await response.json().catch(() => ({}))) as LeadResponse;

      if (!response.ok) {
        try {
          trackFunnelEvent("lead_submit_failed", {
            source,
            service,
            city: trimmedCity,
            page: currentPage(),
            validationField:
              response.status === 429
                ? "rate_limited"
                : response.status === 400
                  ? "server_validation"
                  : response.status >= 500
                    ? "server_error"
                    : "unknown",
          });
        } catch {
          // Analytics errors must not affect submit recovery.
        }
        if (response.status === 400) {
          trackFunnelEvent("quote_validation_error", {
            source,
            service,
            city: trimmedCity,
            page: currentPage(),
            validationField: "server_validation",
          });
          const details = Array.isArray(data.details) ? (data.details[0] as string | undefined) : undefined;
          const errorMsg = typeof data.error === "string" ? data.error : undefined;
          throw new Error(errorMsg || details || SEND_FAILED_MESSAGE);
        }
        throw new Error(SEND_FAILED_MESSAGE);
      }

      // Fire conversion tracking ONLY when Apex accepted a real non-filtered lead.
      const apexAccepted = data.filtered !== true && data.metadata?.apex?.success === true;
      if (data.filtered !== true && !apexAccepted) {
        throw new Error(SEND_FAILED_MESSAGE);
      }

      if (apexAccepted) {
        trackLeadConversion({
          source,
          service,
          city: trimmedCity,
          page: currentPage(),
          leadType: "quote_request",
        });
      }

      const handoffToken =
        apexAccepted && validHandoffToken(data.handoffToken) ? data.handoffToken : undefined;
      const firstWord = trimmedName.split(/\s+/)[0] || "";

      setSent({
        firstName: firstWord,
        service,
        bedrooms,
        bathrooms,
        city: trimmedCity,
        zip: parsedZip,
        frequency: activeFrequency || undefined,
        handoffToken,
      });
      submissionIdRef.current = "";
      setName("");
      setPhone("");
      setCityInput("");
      setMessage("");
      setSmsOptIn(false);
      setQuoteWebsiteUrl("");
      setFieldErrors({});
      window.setTimeout(() => titleRef.current?.focus({ preventScroll: true }), 0);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : SEND_FAILED_MESSAGE);
    } finally {
      submitInFlightRef.current = false;
      setIsSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div
        id="quote"
        data-paid-search="true"
        data-quote-layout="paid-single-screen"
        className="qf paid-flow-form"
      >
        <div className="nq-sent" role="status" aria-live="polite">
          <div className="qf-success-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
              className="ns-icon"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <h2 ref={titleRef} tabIndex={-1}>
            {sent.firstName
              ? `Got it, ${sent.firstName}. We'll reach out shortly.`
              : "Got it. We'll reach out shortly."}
          </h2>
          <p className="nq-sent-next">
            We&apos;ll call or text you soon with a few quick questions about your home so we can give
            you an accurate quote and set aside the right time for the job.
          </p>

          {directBookingUrl ? (
            <div className="paid-sent-book">
              <p className="paid-sent-book-lead">Want to see your price and book right now?</p>
              <Suspense
                fallback={
                  <a href={directBookingUrl} className="paid-selfbook-btn">
                    See Your Price &amp; Book Online
                  </a>
                }
              >
                <BookingPortalLink
                  baseUrl={directBookingUrl}
                  sourcePage="/google-ads"
                  ctaLocation="paid_quote_confirmation"
                  service={sent.service}
                  bedrooms={sent.bedrooms}
                  bathrooms={sent.bathrooms}
                  zip={sent.zip}
                  city={!sent.zip ? sent.city : undefined}
                  frequency={sent.frequency}
                  handoffToken={sent.handoffToken}
                  label="See Your Price & Book Online"
                  className="paid-selfbook-btn"
                />
              </Suspense>
            </div>
          ) : null}

          <a
            href={BUSINESS.phoneHref}
            className="qf-success-call"
            data-phone-location="paid_quote_confirmation_call"
          >
            Questions? Call {BUSINESS.phoneDisplay}
          </a>
          <button
            type="button"
            className="qf-reset"
            onClick={() => {
              setSent(null);
              setError("");
            }}
          >
            Send another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      id="quote"
      data-paid-search="true"
      data-quote-layout="paid-single-screen"
      className="qf paid-flow-form"
    >
      <div className="qf-head paid-quote-head">
        <h2 id={field("heading")}>{title}</h2>
        <p>{subtitle}</p>
      </div>

      {directBookingUrl ? (
        <div className="paid-top-selfbook-strip">
          <span>Want your exact price now?</span>
          <Suspense
            fallback={
              <a href={directBookingUrl} className="paid-top-selfbook-link">
                See Your Price &amp; Book Online
              </a>
            }
          >
            <BookingPortalLink
              baseUrl={directBookingUrl}
              sourcePage="/google-ads"
              ctaLocation="paid_hero_top_book_online"
              service={service}
              bedrooms={bedrooms}
              bathrooms={bathrooms}
              zip={extractedZip}
              city={!extractedZip ? bookingCity : undefined}
              frequency={activeFrequency || undefined}
              label="See Your Price & Book Online"
              className="paid-top-selfbook-link"
              showIcon={true}
            />
          </Suspense>
        </div>
      ) : null}

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        aria-labelledby={field("heading")}
        data-clarity-mask="true"
        onFocusCapture={trackFormStart}
        className="paid-quote-form"
      >
        <div className="hidden" aria-hidden="true">
          <label htmlFor={field("quote-website-url")}>Leave this blank</label>
          <input
            id={field("quote-website-url")}
            name="quoteWebsiteUrl"
            tabIndex={-1}
            autoComplete="off"
            value={quoteWebsiteUrl}
            onChange={(event) => setQuoteWebsiteUrl(event.target.value)}
          />
        </div>

        <fieldset className="ns-price-services">
          <legend className="qf-label">Cleaning type</legend>
          <div className="ns-price-segments paid-service-segments">
            {SERVICE_OPTIONS.map((option) => (
              <label key={option.value}>
                <input
                  type="radio"
                  name="service"
                  value={option.value}
                  checked={service === option.value}
                  onChange={() => {
                    trackFormStart();
                    setService(option.value);
                  }}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {isRecurringLane && service === "Standard recurring cleaning" ? (
          <fieldset className="ns-price-services mt-3">
            <legend className="qf-label">How often?</legend>
            <div className="paid-freq-segments">
              {FREQUENCY_OPTIONS.map((option) => (
                <label key={option.value}>
                  <input
                    type="radio"
                    name="frequency"
                    value={option.value}
                    checked={frequency === option.value}
                    onChange={() => {
                      trackFormStart();
                      setFrequency(option.value);
                    }}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="min-w-0">
            <label className="qf-label" htmlFor={field("bedrooms")}>
              Bedrooms
            </label>
            <select
              id={field("bedrooms")}
              name="bedrooms"
              className="qf-input"
              value={bedrooms}
              onChange={(event) => {
                trackFormStart();
                setBedrooms(event.target.value);
              }}
            >
              {BEDROOM_OPTIONS.map((count) => (
                <option key={count} value={count}>
                  {count} {count === "1" ? "Bed" : "Beds"}
                </option>
              ))}
            </select>
          </div>
          <div className="min-w-0">
            <label className="qf-label" htmlFor={field("bathrooms")}>
              Bathrooms
            </label>
            <select
              id={field("bathrooms")}
              name="bathrooms"
              className="qf-input"
              value={bathrooms}
              onChange={(event) => {
                trackFormStart();
                setBathrooms(event.target.value);
              }}
            >
              {BATHROOM_OPTIONS.map((count) => (
                <option key={count} value={count}>
                  {count} {count === "1" ? "Bath" : "Baths"}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="min-w-0">
            <label className="qf-label" htmlFor={field("name")}>
              First name
            </label>
            <input
              id={field("name")}
              name="name"
              type="text"
              required
              minLength={2}
              autoComplete="given-name"
              enterKeyHint="next"
              placeholder="Your first name"
              className="qf-input"
              value={name}
              onChange={(event) => {
                trackFormStart();
                setName(event.target.value);
                clearInvalid(event.target);
              }}
              aria-describedby={fieldErrors.name ? field("name-error") : undefined}
            />
            {fieldErrors.name ? (
              <p className="nq-field-error" id={field("name-error")}>
                {fieldErrors.name}
              </p>
            ) : null}
          </div>

          <div className="min-w-0">
            <label className="qf-label" htmlFor={field("phone")}>
              Mobile number
            </label>
            <input
              id={field("phone")}
              name="phone"
              type="tel"
              required
              pattern="[0-9\(\)+\-\s.]{10,}"
              title="Enter a 10-digit mobile number"
              autoComplete="tel"
              inputMode="tel"
              enterKeyHint="next"
              placeholder="(559) 555-0123"
              className="qf-input"
              value={phone}
              onChange={(event) => {
                trackFormStart();
                setPhone(event.target.value);
                clearInvalid(event.target);
              }}
              aria-describedby={fieldErrors.phone ? field("phone-error") : undefined}
            />
            {fieldErrors.phone ? (
              <p className="nq-field-error" id={field("phone-error")}>
                {fieldErrors.phone}
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-3">
          <label className="qf-label" htmlFor={field("city")}>
            City or ZIP
          </label>
          <input
            id={field("city")}
            name="city"
            type="text"
            required
            autoComplete="address-level2"
            enterKeyHint="next"
            placeholder="Fresno, Clovis, Madera, or ZIP"
            className="qf-input"
            value={cityInput}
            onChange={(event) => {
              trackFormStart();
              setCityInput(event.target.value);
              clearInvalid(event.target);
            }}
            aria-describedby={fieldErrors.city ? field("city-error") : undefined}
          />
          {fieldErrors.city ? (
            <p className="nq-field-error" id={field("city-error")}>
              {fieldErrors.city}
            </p>
          ) : null}
        </div>

        <div className="mt-2.5">
          {showNoteField || message ? (
            <>
              <label className="qf-label" htmlFor={field("message")}>
                Anything we should know?<span className="qf-optional">Optional</span>
              </label>
              <input
                id={field("message")}
                name="message"
                type="text"
                enterKeyHint="done"
                placeholder="Pets, target day, oven/fridge, or areas to focus on"
                className="qf-input"
                value={message}
                onChange={(event) => {
                  trackFormStart();
                  setMessage(event.target.value);
                }}
              />
            </>
          ) : (
            <button
              type="button"
              className="paid-note-toggle"
              onClick={() => {
                trackFormStart();
                setShowNoteField(true);
              }}
            >
              + Add a quick note (pets, target day, oven/fridge)
            </button>
          )}
        </div>

        <div className="mt-3">
          <label className="qf-consent paid-sms-consent">
            <input
              type="checkbox"
              name="smsOptIn"
              checked={smsOptIn}
              onChange={(event) => {
                trackFormStart();
                setSmsOptIn(event.target.checked);
              }}
            />
            <span className="min-w-0">
              <strong className="block font-bold text-ink">
                Text me my quote (we&apos;ll call if unchecked)
              </strong>
              <span className="mt-0.5 block text-xs leading-snug text-slate">
                {QUOTE_SMS_DISCLOSURE}{" "}
                <Link href="/privacy" target="_blank" rel="noopener" className="underline">
                  Privacy
                </Link>
              </span>
            </span>
          </label>
        </div>

        <div role="alert" className="qf-error mt-3" hidden={!error}>
          {error ? (
            <>
              <p>{error}</p>
              <div className="nq-error-actions">
                <a
                  href={BUSINESS.phoneHref}
                  className="qf-error-action"
                  data-phone-location="paid_quote_error"
                >
                  Call {BUSINESS.phoneDisplay}
                </a>
                <a
                  href={BUSINESS.phoneHref.replace("tel:", "sms:")}
                  className="qf-error-action"
                >
                  Text us
                </a>
              </div>
            </>
          ) : null}
        </div>

        <div className="qf-actions mt-4">
          <button type="submit" className="qf-submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Get My Free Quote"}
          </button>
        </div>
      </form>

      {directBookingUrl ? (
        <div className="paid-selfbook-block">
          <div className="paid-path-divider" aria-hidden="true">
            <span>Or book online right now</span>
          </div>
          <Suspense
            fallback={
              <a href={directBookingUrl} className="paid-selfbook-btn">
                See Your Price &amp; Book Online
              </a>
            }
          >
            <BookingPortalLink
              baseUrl={directBookingUrl}
              sourcePage="/google-ads"
              ctaLocation="paid_hero_book_online"
              service={service}
              bedrooms={bedrooms}
              bathrooms={bathrooms}
              zip={extractedZip}
              city={!extractedZip ? bookingCity : undefined}
              frequency={activeFrequency || undefined}
              label="See Your Price & Book Online"
              className="paid-selfbook-btn"
            />
          </Suspense>
          <p className="paid-selfbook-note">
            See your exact price and open times straight in our online booking wizard. $0 due today.
          </p>
        </div>
      ) : null}

      {decisionProof}
    </div>
  );
}
