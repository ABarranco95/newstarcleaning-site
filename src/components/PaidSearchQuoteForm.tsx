"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { mergeAttributionForSubmission, sanitizeReferrer } from "@/lib/attribution";
import ShareQuoteButton from "@/components/ShareQuoteButton";
import { applyReferralHintsToSearchParams, captureReferralUrlHints, type ReferralUrlHints } from "@/lib/bookingUrlHints";
import { business as BUSINESS } from "@/lib/business";
import { funnelDestination, paidSessionId, trackFunnelEvent, trackLeadConversion } from "@/lib/conversionTracking";
import { bookingServiceName } from "@/lib/homeQuoteContext";
import { normalizedZip } from "@/lib/markets";
import { normalizeShareFreqValue, parseDraftSqftParam } from "@/lib/quoteShare";
import { buildQuoteSmsConsent, QUOTE_SMS_DISCLOSURE } from "@/lib/quoteSmsConsent";
import { createSubmissionId } from "@/lib/submissionId";
import "./flow-a-quote.css";

type PaidServiceValue =
  | "Move-in / move-out cleaning"
  | "Deep cleaning"
  | "Standard recurring cleaning";

type PaidBuildupValue =
  | "mostly-maintained"
  | "some-buildup-needs-detail"
  | "heavy-buildup-pet-hair-neglected";

const SERVICE_OPTIONS: ReadonlyArray<{ value: PaidServiceValue; label: string }> = [
  { value: "Standard recurring cleaning", label: "Standard" },
  { value: "Deep cleaning", label: "Deep Clean" },
  { value: "Move-in / move-out cleaning", label: "Move-Out" },
];

const SERVICE_BADGE_LABELS: Record<PaidServiceValue, string> = {
  "Standard recurring cleaning": "Standard cleaning",
  "Deep cleaning": "Deep cleaning",
  "Move-in / move-out cleaning": "Move-in / move-out",
};

const FREQUENCY_OPTIONS: ReadonlyArray<{ value: string; label: string }> = [
  { value: "one-time", label: "One-time" },
  { value: "weekly", label: "Weekly" },
  { value: "bi-weekly", label: "Biweekly" },
  { value: "monthly", label: "Monthly" },
];

const BEDROOM_OPTIONS = ["1", "2", "3", "4", "5", "6+"] as const;
const BATHROOM_OPTIONS = ["1", "1.5", "2", "2.5", "3", "3.5", "4", "4.5", "5+"] as const;
const EXACT_BEDROOM_OPTIONS = [6, 7, 8, 9, 10] as const;
const EXACT_BATHROOM_OPTIONS = [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10] as const;

const SQFT_OPTIONS: ReadonlyArray<{ value: string; label: string }> = [
  { value: "under-1000", label: "Under 1,000 sq ft" },
  { value: "1000-1499", label: "1,000 - 1,499 sq ft" },
  { value: "1500-1999", label: "1,500 - 1,999 sq ft" },
  { value: "2000-2499", label: "2,000 - 2,499 sq ft" },
  { value: "2500-2999", label: "2,500 - 2,999 sq ft" },
  { value: "3000-3499", label: "3,000 - 3,499 sq ft" },
  { value: "3500-4999", label: "3,500 - 4,999 sq ft" },
  { value: "5000-9999", label: "5,000+ sq ft" },
];

const BUILDUP_OPTIONS: ReadonlyArray<{ value: PaidBuildupValue; shortLabel: string }> = [
  { value: "mostly-maintained", shortLabel: "Maintained" },
  { value: "some-buildup-needs-detail", shortLabel: "Normal buildup" },
  { value: "heavy-buildup-pet-hair-neglected", shortLabel: "Extra detail / pets" },
];

const DEFAULT_HEADING = "Get your exact flat-rate quote";
const DEFAULT_STEP1_SUBTEXT = "$0 due today · All supplies included · Pay after the clean";
const DEFAULT_STEP2_SUBTEXT =
  "I'll text or call you from (559) 785-2822 shortly with your firm flat-rate price.";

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
  metadata?: { apex?: { success?: boolean } };
};

type SentQuoteState = {
  firstName: string;
  service: PaidServiceValue;
  bedrooms: string;
  bathrooms: string;
};

export type PaidSearchQuoteFormProps = {
  id?: string;
  onlinePricing?: boolean;
  secondaryAnchorId?: string;
  endpoint?: "/api/google-ads-lead" | "/api/lead";
  source?: string;
  sourceForm?: string;
  bookingIntent?: string;
  defaultService?: string;
  lockService?: boolean;
  defaultFrequency?: string;
  defaultZip?: string;
  isRecurringLane?: boolean;
  landingCity?: string;
  lane?: string;
  offer?: string;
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
  return normalizeShareFreqValue(value) || (isRecurringLane ? "bi-weekly" : "");
}

function sharedHomeSize(value: string | null): string | undefined {
  const normalized = value?.trim().toLowerCase();
  if (SQFT_OPTIONS.some((option) => option.value === normalized)) return normalized;
  const band = parseDraftSqftParam(normalized);
  if (["3500-3999", "4000-4499", "4500-4999"].includes(band)) return "3500-4999";
  if (band === "5000-5499" || band === "larger") return "5000-9999";
  return SQFT_OPTIONS.find((option) => option.value === band)?.value;
}

function parseZipInput(value: string): string | undefined {
  const direct = normalizedZip(value);
  if (direct && direct.length >= 5) return direct.slice(0, 5);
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
  id = "quote",
  onlinePricing = false,
  secondaryAnchorId,
  endpoint = "/api/google-ads-lead",
  source = "google-ads",
  sourceForm,
  bookingIntent,
  defaultService,
  lockService = false,
  defaultFrequency,
  defaultZip = "",
  isRecurringLane = false,
  landingCity,
  lane,
  offer,
  title = DEFAULT_HEADING,
}: PaidSearchQuoteFormProps) {
  const uid = useId();
  const field = (name: string) => `${uid}-${name}`;

  const [step, setStep] = useState<1 | 2>(1);
  const [serviceUnlocked, setServiceUnlocked] = useState<boolean>(false);
  const [notesOpen, setNotesOpen] = useState<boolean>(false);
  const [service, setService] = useState<PaidServiceValue>(() => resolveInitialService(defaultService));
  const [frequency, setFrequency] = useState<string>(() =>
    normalizeInitialFrequency(defaultFrequency, isRecurringLane),
  );
  const [bedrooms, setBedrooms] = useState<string>("3");
  const [bathrooms, setBathrooms] = useState<string>("2");
  const [homeSize, setHomeSize] = useState<string>(onlinePricing ? "" : "1500-1999");
  const [buildup, setBuildup] = useState<PaidBuildupValue | "">(onlinePricing ? "" : "some-buildup-needs-detail");
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [zipInput, setZipInput] = useState<string>(defaultZip);
  const [message, setMessage] = useState<string>("");
  const [smsOptIn, setSmsOptIn] = useState<boolean>(false);
  const [quoteWebsiteUrl, setQuoteWebsiteUrl] = useState<string>("");
  const [tracking, setTracking] = useState<Record<string, string>>({});
  const [referralHints, setReferralHints] = useState<ReferralUrlHints>({});
  const [bookingOrigin, setBookingOrigin] = useState<string>();
  const [exactBeds, setExactBeds] = useState("");
  const [exactBaths, setExactBaths] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [sent, setSent] = useState<SentQuoteState | null>(null);

  const cardRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const quoteHeadingRef = useRef<HTMLHeadingElement>(null);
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
    if (onlinePricing) {
      const firstTouch = mergeAttributionForSubmission(captured);
      for (const key of TRACKING_KEYS) {
        const value = firstTouch[key];
        if (value && !captured[key]) captured[key] = value;
      }
      captured.funnelSessionId = paidSessionId();
      if (params.get("nsinternal") === "1") captured.nsinternal = "1";
    }
    setBookingOrigin(funnelDestination());
    setTracking(captured);

    const referral = captureReferralUrlHints(params);
    setReferralHints(referral);
    const urlService = bookingServiceName(params.get("service") || params.get("nsc_service"));
    const selectedService = SERVICE_OPTIONS.find((option) => option.value === urlService);
    if (!lockService && selectedService) setService(selectedService.value);
    const urlFrequency = normalizeShareFreqValue(params.get("frequency") || params.get("freq") || params.get("nsc_frequency") || params.get("nsc_freq"));
    if (urlFrequency) setFrequency(urlFrequency);
    const urlBeds = params.get("beds") || params.get("bedrooms") || params.get("nsc_beds") || "";
    const urlBaths = params.get("baths") || params.get("bathrooms") || params.get("nsc_baths") || "";
    const bedChoice = BEDROOM_OPTIONS.find((option) => option === urlBeds);
    const bathChoice = BATHROOM_OPTIONS.find((option) => option === urlBaths);
    if (bedChoice) setBedrooms(bedChoice);
    else if (EXACT_BEDROOM_OPTIONS.some((count) => String(count) === urlBeds)) {
      setBedrooms("6+");
      setExactBeds(urlBeds);
    }
    if (bathChoice) setBathrooms(bathChoice);
    else if (EXACT_BATHROOM_OPTIONS.some((count) => String(count) === urlBaths)) {
      setBathrooms("5+");
      setExactBaths(urlBaths);
    }
    const urlSize = sharedHomeSize(params.get("sqft") || params.get("size") || params.get("nsc_sqft"));
    if (urlSize) setHomeSize(urlSize);
    // A referral neighborhood belongs to the inviter, not necessarily this home.
    const urlZip = [referral.explicitZip, parseZipInput(defaultZip)].find((value) => /^\d{5}$/.test(value || ""));
    if (urlZip) setZipInput(urlZip);
  }, [defaultZip, lockService, onlinePricing]);

  const currentPage = () => (typeof window !== "undefined" ? window.location.pathname : "/google-ads");
  const activeFrequency = service === "Standard recurring cleaning" ? frequency || (onlinePricing ? "one-time" : "") : "";

  const trackFormStart = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    trackFunnelEvent("quote_form_start", {
      source,
      service,
      city: zipInput.trim(),
      page: currentPage(),
    });
  };

  const markInvalid = (control: FormControl) => {
    const messages: Record<string, string> = {
      homeSize: "Select an approximate square footage range.",
      condition: "Select current buildup so we can price it accurately.",
      name: "Enter your first name.",
      phone: "Enter a 10-digit mobile number.",
      zip: "Enter a 5-digit ZIP code.",
    };
    const nextMessage = messages[control.name] || control.validationMessage || "Check this field.";
    setFieldErrors((current) => ({ ...current, [control.name]: nextMessage }));
    control.setAttribute("aria-invalid", "true");
    control.scrollIntoView?.({ behavior: "smooth", block: "center" });
    control.focus({ preventScroll: true });
    trackFunnelEvent("quote_validation_error", {
      source,
      service,
      city: zipInput.trim(),
      page: currentPage(),
      validationField: control.name || "unknown",
    });
  };

  const clearFieldError = (fieldName: string, control?: FormControl) => {
    if (!fieldErrors[fieldName]) return;
    if (control && !control.checkValidity()) return;
    setFieldErrors((current) => {
      const next = { ...current };
      delete next[fieldName];
      return next;
    });
    if (fieldName === "condition") {
      formRef.current?.querySelectorAll('input[name="condition"]').forEach((radio) => radio.removeAttribute("aria-invalid"));
    } else {
      control?.removeAttribute("aria-invalid");
    }
  };

  const handleStepOneContinue = () => {
    trackFormStart();
    if (!onlinePricing) {
      if (!homeSize) {
        const sizeEl = formRef.current?.querySelector<HTMLSelectElement>('select[name="homeSize"]');
        if (sizeEl) markInvalid(sizeEl);
        return;
      }
      if (!buildup) {
        const firstRadio = formRef.current?.querySelector<HTMLInputElement>('input[name="condition"]');
        if (firstRadio) markInvalid(firstRadio);
        return;
      }
    }
    trackFunnelEvent("quote_step_complete", {
      source,
      service,
      city: zipInput.trim(),
      page: currentPage(),
      ...(lane ? { lane } : {}),
      ctaLocation: "step_1",
    });
    setStep(2);
    window.requestAnimationFrame(() => {
      cardRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
      quoteHeadingRef.current?.focus({ preventScroll: true });
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitInFlightRef.current) return;

    if (step === 1) {
      handleStepOneContinue();
      return;
    }

    if (!onlinePricing && (!homeSize || !buildup)) {
      setStep(1);
      window.requestAnimationFrame(handleStepOneContinue);
      return;
    }
    const invalid = firstInvalidControl(event.currentTarget);
    if (invalid) {
      markInvalid(invalid);
      return;
    }

    const digits = phone.replace(/\D/g, "");
    if (digits.length !== 10 && !(digits.length === 11 && digits.startsWith("1"))) {
      const input = event.currentTarget.querySelector<HTMLInputElement>('input[name="phone"]');
      if (input) markInvalid(input);
      return;
    }
    const parsedZip = parseZipInput(zipInput);
    if (!parsedZip) {
      const zipEl = event.currentTarget.querySelector<HTMLInputElement>('input[name="zip"]');
      if (zipEl) markInvalid(zipEl);
      return;
    }

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();
    const resolvedCity = parsedZip;
    const contactPreference = smsOptIn ? "text" : "";

    trackFunnelEvent("quote_submit_attempt", {
      source,
      service,
      city: resolvedCity,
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

      const requestInit: RequestInit = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          phone: trimmedPhone,
          city: resolvedCity,
          zip: parsedZip,
          market: "fresno",
          service,
          bedrooms: exactBeds || bedrooms,
          bathrooms: exactBaths || bathrooms,
          homeSize,
          sqft: homeSize,
          condition: buildup,
          ...(activeFrequency ? { frequency: activeFrequency } : {}),
          ...(lane ? { lane } : {}),
          ...(offer && service === "Deep cleaning" ? { offer } : {}),
          ...(trimmedMessage ? { message: trimmedMessage } : {}),
          contactPreference,
          smsConsent: buildQuoteSmsConsent(smsOptIn, contactPreference, source),
          consentText: QUOTE_SMS_DISCLOSURE,
          quoteWebsiteUrl,
          submissionId: submissionIdRef.current,
          source,
          sourceForm: sourceForm || (endpoint === "/api/lead" ? "organic-flow-a-quote-form" : "google-ads-quote-form"),
          page: currentPage(),
          submittedAt: new Date().toISOString(),
          bookingIntent: bookingIntent || (endpoint === "/api/lead" ? "organic-quote-request" : "paid-search-quote-request"),
          funnelSessionId: paidSessionId(),
          ...(nsinternal ? { nsinternal } : {}),
          ...tracking,
          ...attribution,
        }),
      };

      const response = await (endpoint === "/api/google-ads-lead"
        ? fetch("/api/google-ads-lead", requestInit)
        : fetch(endpoint, requestInit)
      ).catch(() => {
        try {
          trackFunnelEvent("lead_submit_failed", {
            source,
            service,
            city: resolvedCity,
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
            city: resolvedCity,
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
            city: resolvedCity,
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
        try {
          window.sessionStorage.setItem("nsc_quote_submitted_v1", "1");
          window.dispatchEvent(new Event("nsc:lead-submitted"));
        } catch {
          // Storage access is optional.
        }
        trackLeadConversion({
          source,
          service,
          city: resolvedCity,
          page: currentPage(),
          ...(lane ? { lane } : {}),
          leadType: "quote_request",
        });
      }

      const firstWord = trimmedName.split(/\s+/)[0] || trimmedName;

      setSent({
        firstName: firstWord,
        service,
        bedrooms: exactBeds || bedrooms,
        bathrooms: exactBaths || bathrooms,
      });
      submissionIdRef.current = "";
      setHomeSize("");
      setBuildup("");
      setName("");
      setPhone("");
      setZipInput("");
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
    const bedsLabel = `${sent.bedrooms} ${sent.bedrooms === "1" ? "bed" : "beds"}`;
    const bathsLabel = `${sent.bathrooms} ${sent.bathrooms === "1" ? "bath" : "baths"}`;

    return (
      <div
        id={id}
        data-paid-search={endpoint === "/api/google-ads-lead" ? "true" : undefined}
        data-flow-a-form="true"
        data-quote-layout="paid-flow-a"
        className="qf paid-flow-form"
      >
        {secondaryAnchorId && secondaryAnchorId !== id ? (
          <span id={secondaryAnchorId} aria-hidden="true" />
        ) : null}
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
            Got it, thanks {sent.firstName}.
          </h2>
          <p className="nq-sent-next">
            We have your {bedsLabel} / {bathsLabel} details and will text or call you from{" "}
            {BUSINESS.phoneDisplay} shortly to confirm a couple quick details and give you a firm
            price.
          </p>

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
              setStep(1);
              setHomeSize(onlinePricing ? "" : "1500-1999");
              setBuildup(onlinePricing ? "" : "some-buildup-needs-detail");
              setNotesOpen(false);
              setFieldErrors({});
              setError("");
            }}
          >
            Send another request
          </button>
        </div>
      </div>
    );
  }

  // The callback needs size and condition. The wizard asks for its own exact inputs.
  const sizeControl = (
    <div className="paid-specs-sqft min-w-0">
      <label className="qf-label" htmlFor={field("homeSize")}>
        Approx. sq ft
      </label>
      <select
        id={field("homeSize")}
        name="homeSize"
        required
        className="qf-input"
        value={homeSize}
        onChange={(event) => {
          trackFormStart();
          setHomeSize(event.target.value);
          clearFieldError("homeSize", event.target);
        }}
        aria-describedby={fieldErrors.homeSize ? field("homeSize-error") : undefined}
      >
        <option value="">Select sq ft</option>
        {SQFT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {fieldErrors.homeSize ? (
        <p className="nq-field-error" id={field("homeSize-error")}>
          {fieldErrors.homeSize}
        </p>
      ) : null}
    </div>
  );
  const conditionControl = (
    <fieldset
      className="mt-2.5"
      aria-describedby={fieldErrors.condition ? field("condition-error") : undefined}
    >
      <legend className="qf-label">Current buildup</legend>
      <div className="paid-buildup-pills">
        {BUILDUP_OPTIONS.map((option) => (
          <label
            key={option.value}
            className="paid-buildup-chip"
            data-selected={buildup === option.value ? "true" : undefined}
          >
            <input
              type="radio"
              name="condition"
              value={option.value}
              required
              checked={buildup === option.value}
              onChange={(event) => {
                trackFormStart();
                setBuildup(option.value);
                clearFieldError("condition", event.currentTarget);
              }}
            />
            <span>{option.shortLabel}</span>
          </label>
        ))}
      </div>
      {fieldErrors.condition ? (
        <p className="nq-field-error" id={field("condition-error")}>
          {fieldErrors.condition}
        </p>
      ) : null}
    </fieldset>
  );
  const sqftLabel = SQFT_OPTIONS.find((item) => item.value === homeSize)?.label;

  // Pass exact, non-private choices only. Never convert a size range into a price input.
  const priceBeds = bedrooms.endsWith("+") ? exactBeds : bedrooms;
  const priceBaths = bathrooms.endsWith("+") ? exactBaths : bathrooms;
  const booking = new URLSearchParams();
  booking.set("nsc_service", service);
  booking.set("nsc_market", "fresno");
  booking.set("nsc_frequency", activeFrequency || "one-time");
  booking.set("nsc_beds", priceBeds);
  booking.set("nsc_baths", priceBaths);
  const knownZip = /^\d{5}$/.test(zipInput) ? zipInput : undefined;
  if (knownZip) booking.set("nsc_zip", knownZip);
  applyReferralHintsToSearchParams(booking, referralHints);
  for (const key of TRACKING_KEYS) {
    if (tracking[key] && tracking[key].length <= 512) booking.set(key, tracking[key]);
  }
  if (tracking.funnelSessionId) booking.set("funnelSessionId", tracking.funnelSessionId);
  if (tracking.nsinternal === "1") booking.set("nsinternal", "1");
  const priceLink = bookingOrigin && priceBeds && priceBaths ? `${bookingOrigin}/book?${booking}` : undefined;
  const headingText =
    onlinePricing ? "Your cleaning details" : title === "Tell us a little about the house" ? DEFAULT_HEADING : title;
  const showLockedPill = lockService && !serviceUnlocked;

  return (
    <div
      ref={cardRef}
      id={id}
      data-paid-search={endpoint === "/api/google-ads-lead" ? "true" : undefined}
      data-flow-a-form="true"
      data-quote-layout="paid-flow-a"
      data-active-step={step}
      className={`qf paid-flow-form${onlinePricing ? " paid-price-path" : ""}`}
    >
      {secondaryAnchorId && secondaryAnchorId !== id ? (
        <span id={secondaryAnchorId} aria-hidden="true" />
      ) : null}
      <div className="qf-head paid-quote-head">
        <div className="paid-quote-head-row">
          <h2 ref={quoteHeadingRef} tabIndex={-1} id={field("heading")}>{step === 1 ? headingText : "Where should we send your quote?"}</h2>
          {!onlinePricing && <span className="paid-step-pill">Step {step} of 2</span>}
        </div>
        {(!onlinePricing || step === 2) && <p>{step === 2 ? DEFAULT_STEP2_SUBTEXT : DEFAULT_STEP1_SUBTEXT}</p>}
        {referralHints.ref && <p data-testid="neighbor-invite-badge">Neighbor Invite: code {referralHints.ref}</p>}
      </div>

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

        <div data-quote-step="1" className={step === 1 ? "block" : "hidden"}>
          {showLockedPill ? (
            <div className="paid-inline-scope">
              <span className="paid-inline-scope-text">
                <strong>{SERVICE_BADGE_LABELS[service]}</strong> selected
              </span>
              <button
                type="button"
                className="paid-inline-scope-change"
                onClick={() => setServiceUnlocked(true)}
              >
                Switch service
              </button>
            </div>
          ) : (
            <fieldset className="ns-price-services">
              <legend className="qf-label">Service</legend>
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
          )}

          {(isRecurringLane || (endpoint === "/api/lead" && (!onlinePricing || Boolean(frequency)))) && service === "Standard recurring cleaning" ? (
            <div className="mt-2.5">
              <label className="qf-label" htmlFor={field("frequency")}>How often?</label>
              <select id={field("frequency")} name="frequency" className="qf-input" value={activeFrequency}
                onChange={(event) => { trackFormStart(); setFrequency(event.target.value); }}>
                {!onlinePricing && !isRecurringLane && <option value="">Select frequency (optional)</option>}
                {FREQUENCY_OPTIONS.map((option) => (
                  <option value={option.value} key={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
          ) : null}

          <div className={`paid-specs-grid mt-2.5${onlinePricing ? " paid-layout-pair" : ""}`}>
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
                  setExactBeds("");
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
                  setExactBaths("");
                }}
              >
                {BATHROOM_OPTIONS.map((count) => (
                  <option key={count} value={count}>
                    {count} {count === "1" ? "Bath" : "Baths"}
                  </option>
                ))}
              </select>
            </div>
            {!onlinePricing && sizeControl}
          </div>
          {!onlinePricing && conditionControl}

          <div className="qf-actions mt-3.5">
            {onlinePricing && (
              <>
                {bedrooms.endsWith("+") && <label className="qf-label">Exact bedrooms for online pricing
                  <select className="qf-input" value={exactBeds} onChange={(event) => setExactBeds(event.target.value)}>
                    <option value="">Choose bedrooms</option>
                    {EXACT_BEDROOM_OPTIONS.map(count => <option key={count}>{count}</option>)}
                  </select>
                </label>}
                {bathrooms.endsWith("+") && <label className="qf-label">Exact bathrooms for online pricing
                  <select className="qf-input" value={exactBaths} onChange={(event) => setExactBaths(event.target.value)}>
                    <option value="">Choose bathrooms</option>
                    {EXACT_BATHROOM_OPTIONS.map(count => <option key={count}>{count}</option>)}
                  </select>
                </label>}
                {priceLink ? <a className="qf-submit paid-book-now" href={priceLink}
                  onClick={(click) => {
                    const handoffId = createSubmissionId();
                    const target = new URL(priceLink);
                    target.searchParams.set("nsc_handoff", handoffId);
                    click.currentTarget.href = target.toString();
                    const event = { source, service, page: currentPage(), ctaLocation: "paid_home_to_booking", handoffId,
                      home: {
                        beds: Number(priceBeds), baths: Number(priceBaths),
                      },
                    };
                    trackFunnelEvent("booking_cta_click", event);
                    trackFunnelEvent("booking_handoff_started", event);
                  }}>
                  <span>Continue to pricing</span>
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 12h16M13 5l7 7-7 7" />
                  </svg>
                </a> : <button type="button" className="qf-submit paid-book-now" disabled>Continue to pricing</button>}
                <p className="paid-choice-note" aria-live="polite">{!bookingOrigin ? "Online pricing is unavailable on this page." : priceLink ? "Next: contact details, ZIP and home size. See your price before adding a card." : "Choose exact counts for pricing. Over 10? Request a phone quote below."}</p>
              </>
            )}
            {onlinePricing ? (
              <button type="button" className="paid-request" onClick={handleStepOneContinue}>
                Request a phone quote instead
              </button>
            ) : (
              <>
                <button type="button" className="qf-submit" onClick={handleStepOneContinue}>
                  Next: Get My Flat-Rate Quote
                </button>
                <p className="paid-step-reassure">
                  Takes 30 seconds · Local &amp; insured Fresno crew · No spam
                </p>
              </>
            )}
          </div>
        </div>

        <div data-quote-step="2" className={step === 2 ? "block" : "hidden"}>
          <div className="paid-step-summary">
            <span className="paid-step-summary-text">
              <strong>{SERVICE_BADGE_LABELS[service]}</strong> · {priceBeds || bedrooms}{" "}
              {bedrooms === "1" ? "Bed" : "Beds"} · {priceBaths || bathrooms}{" "}
              {bathrooms === "1" ? "Bath" : "Baths"}
              {!onlinePricing && sqftLabel ? ` · ${sqftLabel}` : ""}
              {activeFrequency ? ` · ${FREQUENCY_OPTIONS.find((item) => item.value === activeFrequency)?.label}` : ""}
            </span>
            <button
              type="button"
              className="paid-inline-scope-change"
              onClick={() => {
                setStep(1);
                window.requestAnimationFrame(() => {
                  cardRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
                  quoteHeadingRef.current?.focus({ preventScroll: true });
                });
              }}
            >
              Edit
            </button>
          </div>

          {onlinePricing && (
            <>
              <div className="mt-3">{sizeControl}</div>
              {conditionControl}
            </>
          )}

          <div className="paid-contact-grid mt-3">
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
                placeholder="First name"
                className="qf-input"
                value={name}
                onChange={(event) => {
                  trackFormStart();
                  setName(event.target.value);
                  clearFieldError("name", event.target);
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
                  clearFieldError("phone", event.target);
                }}
                aria-describedby={fieldErrors.phone ? field("phone-error") : undefined}
              />
              {fieldErrors.phone ? (
                <p className="nq-field-error" id={field("phone-error")}>
                  {fieldErrors.phone}
                </p>
              ) : null}
            </div>

            <div className="paid-contact-zip min-w-0">
              <label className="qf-label" htmlFor={field("zip")}>
                ZIP
              </label>
              <input
                id={field("zip")}
                name="zip"
                type="text"
                required
                pattern="[0-9]{5}(-[0-9]{4})?"
                title="Enter a 5-digit ZIP code"
                inputMode="numeric"
                autoComplete="postal-code"
                enterKeyHint="done"
                maxLength={10}
                placeholder="93720"
                className="qf-input"
                value={zipInput}
                onChange={(event) => {
                  trackFormStart();
                  setZipInput(event.target.value);
                  clearFieldError("zip", event.target);
                }}
                aria-describedby={fieldErrors.zip ? field("zip-error") : undefined}
              />
              {fieldErrors.zip ? (
                <p className="nq-field-error" id={field("zip-error")}>
                  {fieldErrors.zip}
                </p>
              ) : null}
            </div>
          </div>

          <div className="mt-2.5">
            {notesOpen ? (
              <div>
                <label className="qf-label" htmlFor={field("message")}>
                  Room notes or extras<span className="qf-optional">Optional</span>
                </label>
                <input
                  id={field("message")}
                  name="message"
                  type="text"
                  maxLength={240}
                  enterKeyHint="done"
                  placeholder="Pets, glass showers, inside oven/fridge, preferred day..."
                  className="qf-input"
                  value={message}
                  onChange={(event) => {
                    trackFormStart();
                    setMessage(event.target.value);
                  }}
                />
              </div>
            ) : (
              <button
                type="button"
                className="paid-notes-toggle"
                onClick={() => setNotesOpen(true)}
              >
                + Add room notes or extras (optional)
              </button>
            )}
          </div>

          <div className="mt-2.5">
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
                  Text me my quote for faster reply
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

          <div role="alert" className="qf-error mt-2.5" hidden={!error}>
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

          <div className="qf-actions mt-3.5">
            <button type="submit" className="qf-submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Request my flat-rate quote"}
            </button>
          </div>
        </div>
      </form>
      {endpoint === "/api/lead" && (
        <div className="mt-3">
          <ShareQuoteButton
            service={service}
            beds={priceBeds || bedrooms}
            baths={priceBaths || bathrooms}
            sqft={homeSize}
            zip={knownZip}
            freq={activeFrequency}
            refCode={referralHints.ref}
            hood={referralHints.hood}
            day={referralHints.day}
          />
        </div>
      )}
    </div>
  );
}