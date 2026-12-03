"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { mergeAttributionForSubmission, sanitizeReferrer } from "@/lib/attribution";
import { paidSessionId, trackFunnelEvent, trackLeadConversion } from "@/lib/conversionTracking";
import { createSubmissionId } from "@/lib/submissionId";
import { buildQuoteSmsConsent, QUOTE_SMS_DISCLOSURE } from "@/lib/quoteSmsConsent";
import {
  replyWindowExpectation,
  serviceAreaToday,
  specificDeadlineError,
} from "@/lib/assistedIntakeValidation";
import { business as BUSINESS } from "@/lib/business";

// Commercial and post-construction work is quoted from a walkthrough or
// photo/plan review, never self-booked. Split into two fast steps so mobile
// buyers are not hit by a 14-field wall while Apex still receives complete
// scope, property category, size, schedule/deadline, attribution, and contact preference.

type CommercialFormState = {
  name: string;
  phone: string;
  email: string;
  organization: string;
  service: string;
  propertyType: string;
  city: string;
  sqft: string;
  commercialFrequency: string;
  timeline: string;
  deadline: string;
  scope: string;
  walkthroughPreference: string;
  contactPreference: string;
  quoteWebsiteUrl: string;
};

type FieldErrorMap = Partial<Record<keyof CommercialFormState, string>>;

export type CommercialQuoteFormProps = {
  title?: string;
  subtitle?: string;
  source?: string;
  defaultService?: string;
  defaultCity?: string;
};

const PHONE_PATTERN = "[0-9\\(\\)\\+\\-\\s.]{10,}";
const PHONE_REGEX = /^[0-9()+\-\s.]{10,}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const services = ["Office / commercial cleaning", "Post-construction cleaning"];

const propertyTypes = [
  "Office",
  "Retail or storefront",
  "Medical or dental office",
  "Group home or recovery residence",
  "Restaurant or food service",
  "Warehouse or industrial",
  "Apartment or HOA common areas",
  "New construction or renovation",
  "Other",
];

const sqftOptions = [
  "under-1000",
  "1000-1499",
  "1500-1999",
  "2000-2499",
  "2500-2999",
  "3000-3499",
  "3500-4999",
  "5000-9999",
  "10000-19999",
  "20000+",
];

const sqftLabels: Record<string, string> = {
  "under-1000": "Under 1,000",
  "1000-1499": "1,000-1,499",
  "1500-1999": "1,500-1,999",
  "2000-2499": "2,000-2,499",
  "2500-2999": "2,500-2,999",
  "3000-3499": "3,000-3,499",
  "3500-4999": "3,500-4,999",
  "5000-9999": "5,000-9,999",
  "10000-19999": "10,000-19,999",
  "20000+": "20,000+",
};

const COMMERCIAL_SCOPE_CHIPS = [
  "Offices & desks",
  "Restrooms",
  "Breakroom / kitchen",
  "Entry glass & reception",
  "Floors & trash",
];

const PROJECT_SCOPE_CHIPS = [
  "Final dust removal",
  "Kitchen & bathrooms",
  "Interior windows & tracks",
  "Cabinets & fixtures",
  "Finished floors",
];

const fieldClass = "qf-input min-h-[48px] text-[16px] lg:text-[18px]";

function normalizeServiceParam(value: string | null): string {
  if (!value) return "";
  const normalized = value.trim().toLowerCase();
  if (normalized.includes("post-construction") || normalized.includes("post construction")) {
    return "Post-construction cleaning";
  }
  if (normalized.includes("commercial") || normalized.includes("office")) {
    return "Office / commercial cleaning";
  }
  return "";
}

function normalizeCityParam(value: string | null): string {
  if (!value) return "";
  const trimmed = value.trim();
  if (!trimmed || trimmed.toLowerCase() === "near-me") return "";
  const labels: Record<string, string> = {
    fresno: "Fresno",
    clovis: "Clovis",
    madera: "Madera",
    "north-fresno": "North Fresno",
    "woodward-park": "Woodward Park",
    "fig-garden": "Fig Garden",
    "tower-district": "Tower District",
  };
  const key = trimmed.toLowerCase().replace(/[ _]+/g, "-");
  return labels[key] || trimmed;
}

function initialForm(defaultService?: string, defaultCity?: string): CommercialFormState {
  return {
    name: "",
    phone: "",
    email: "",
    organization: "",
    service: defaultService || "",
    propertyType: "",
    city: defaultCity || "",
    sqft: "",
    commercialFrequency: "",
    timeline: "",
    deadline: "",
    scope: "",
    walkthroughPreference: "",
    contactPreference: "",
    quoteWebsiteUrl: "",
  };
}

function FieldLabel({
  htmlFor,
  children,
  required = false,
  optional = false,
}: {
  htmlFor: string;
  children: string;
  required?: boolean;
  optional?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="qf-label">
      {children}
      {required ? (
        <span className="text-[#AD1A2D]" aria-hidden="true">
          {" "}
          *
        </span>
      ) : null}
      {optional ? <span className="qf-optional">Optional</span> : null}
    </label>
  );
}

export default function CommercialQuoteForm({
  title = "Request a walkthrough",
  subtitle = "Tell us about the property or project. We confirm scope and availability before proposing work.",
  source = "organic_commercial_quote_page",
  defaultService,
  defaultCity,
}: CommercialQuoteFormProps) {
  const uid = useId();
  const fieldId = (name: string) => `${uid}-${name}`;

  const [formData, setFormData] = useState<CommercialFormState>(() =>
    initialForm(defaultService, defaultCity),
  );
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedScopes, setSelectedScopes] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [smsOptIn, setSmsOptIn] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedExpectation, setSubmittedExpectation] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrorMap>({});
  const [tracking, setTracking] = useState<Record<string, string>>({});

  const hasTrackedFormStart = useRef(false);
  const submissionIdRef = useRef("");
  const submitInFlightRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const stepTitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const capture: Record<string, string> = {};
    [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_content",
      "utm_term",
      "gclid",
      "gbraid",
      "wbraid",
      "fbclid",
    ].forEach((key) => {
      const value = params.get(key);
      if (value) capture[key] = value;
    });
    const referrer = sanitizeReferrer(document.referrer);
    if (referrer) capture.referrer = referrer;
    setTracking(capture);

    const service = normalizeServiceParam(params.get("service"));
    const city = normalizeCityParam(params.get("city") || params.get("zip"));
    if (service || city) {
      setFormData((current) => ({
        ...current,
        service: current.service || service,
        city: current.city || city,
      }));
    }
  }, []);

  const trackFormStart = () => {
    if (hasTrackedFormStart.current) return;
    hasTrackedFormStart.current = true;
    trackFunnelEvent("quote_form_start", {
      source,
      service: formData.service,
      city: formData.city,
      page: window.location.pathname,
    });
  };

  const clearFieldError = (field: keyof CommercialFormState) => {
    setFieldErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const updateField = (field: keyof CommercialFormState, value: string) => {
    trackFormStart();
    clearFieldError(field);
    if (field === "timeline" && value !== "specific-deadline") {
      clearFieldError("deadline");
    }
    if (field === "contactPreference" && (value === "call" || value === "email")) {
      setSmsOptIn(false);
    }
    if (field === "contactPreference" && value !== "email") {
      clearFieldError("email");
    }
    setFormData((current) => ({
      ...current,
      [field]: value,
      ...(field === "timeline" && value !== "specific-deadline" ? { deadline: "" } : {}),
    }));
  };

  const toggleScopeChip = (chip: string) => {
    trackFormStart();
    clearFieldError("scope");
    setSelectedScopes((current) =>
      current.includes(chip) ? current.filter((item) => item !== chip) : [...current, chip],
    );
  };

  const isProjectService = formData.service === "Post-construction cleaning";
  const needsDeadline = formData.timeline === "specific-deadline";
  const scopeChips = isProjectService ? PROJECT_SCOPE_CHIPS : COMMERCIAL_SCOPE_CHIPS;
  const combinedScope = [
    selectedScopes.length ? `Selected areas: ${selectedScopes.join(", ")}.` : "",
    formData.scope.trim(),
  ]
    .filter(Boolean)
    .join(" ");

  const focusStep = (target: 1 | 2, preserveError = false) => {
    setStep(target);
    if (!preserveError) setError("");
    window.setTimeout(() => {
      const container = containerRef.current;
      if (container && container.getBoundingClientRect().top < 0) {
        container.scrollIntoView({ block: "start" });
      }
      stepTitleRef.current?.focus({ preventScroll: true });
    }, 0);
  };

  const focusFieldByKey = (fieldKey: keyof CommercialFormState) => {
    window.setTimeout(() => {
      const el = document.getElementById(fieldId(fieldKey));
      if (el) {
        el.focus();
      }
    }, 0);
  };

  const validateStep1 = (): { errors: FieldErrorMap; firstField: keyof CommercialFormState | null } => {
    const errors: FieldErrorMap = {};
    const order: (keyof CommercialFormState)[] = [
      "service",
      "propertyType",
      "city",
      "sqft",
      "commercialFrequency",
      "timeline",
      "deadline",
    ];

    if (!formData.service.trim()) {
      errors.service = "Select the type of commercial or project cleaning needed.";
    }
    if (!formData.propertyType.trim()) {
      errors.propertyType = "Select the property category for this walkthrough.";
    }
    if (!formData.city.trim()) {
      errors.city = "Enter the property city or ZIP code in Fresno, Clovis, or Madera.";
    }
    if (!formData.sqft.trim()) {
      errors.sqft = "Select the approximate square footage.";
    }
    if (!formData.commercialFrequency.trim()) {
      errors.commercialFrequency = isProjectService
        ? "Select whether this is a one-time or phased build clean."
        : "Select how often the property needs service.";
    }
    if (!formData.timeline.trim()) {
      errors.timeline = "Select your preferred timeline.";
    } else if (formData.timeline === "specific-deadline") {
      const deadlineMsg = specificDeadlineError({
        timeline: formData.timeline,
        requestedDate: formData.deadline,
      });
      if (deadlineMsg) {
        errors.deadline = deadlineMsg;
      }
    }

    const firstField = order.find((key) => Boolean(errors[key])) ?? null;
    return { errors, firstField };
  };

  const validateStep2 = (): { errors: FieldErrorMap; firstField: keyof CommercialFormState | null } => {
    const errors: FieldErrorMap = {};
    const order: (keyof CommercialFormState)[] = ["name", "phone", "email", "scope"];

    if (formData.name.trim().length < 2) {
      errors.name = "Enter the primary site or billing contact name.";
    }

    const trimmedPhone = formData.phone.trim();
    const phoneDigits = trimmedPhone.replace(/\D/g, "");
    if (!trimmedPhone || !PHONE_REGEX.test(trimmedPhone) || phoneDigits.length < 10) {
      errors.phone =
        "Enter a valid 10-digit phone number so we can confirm your walkthrough time.";
    }

    const trimmedEmail = formData.email.trim();
    if (formData.contactPreference === "email" && !trimmedEmail) {
      errors.email = "Enter a valid email address so we can email your written proposal.";
    } else if (trimmedEmail && !EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = "Enter a valid email address for your written proposal.";
    }

    if (!combinedScope) {
      errors.scope = "Select at least one area to clean or add a short scope note.";
    }

    const firstField = order.find((key) => Boolean(errors[key])) ?? null;
    return { errors, firstField };
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitInFlightRef.current) return;
    setError("");

    if (step === 1) {
      const { errors, firstField } = validateStep1();
      if (firstField) {
        setFieldErrors(errors);
        setError("Check the highlighted fields below before continuing.");
        trackFunnelEvent("quote_validation_error", {
          source,
          service: formData.service,
          city: formData.city,
          page: window.location.pathname,
          validationField: firstField,
        });
        focusFieldByKey(firstField);
        return;
      }
      setFieldErrors({});
      trackFunnelEvent("quote_step_complete", {
        source,
        service: formData.service,
        city: formData.city,
        page: window.location.pathname,
        ctaLocation: "step_1",
      });
      focusStep(2);
      return;
    }

    const step1Check = validateStep1();
    if (step1Check.firstField) {
      setFieldErrors(step1Check.errors);
      setError("Check the highlighted property details before sending your request.");
      focusStep(1, true);
      focusFieldByKey(step1Check.firstField);
      return;
    }

    const step2Check = validateStep2();
    if (step2Check.firstField) {
      setFieldErrors(step2Check.errors);
      setError("Check the highlighted fields below before sending your request.");
      trackFunnelEvent("quote_validation_error", {
        source,
        service: formData.service,
        city: formData.city,
        page: window.location.pathname,
        validationField: step2Check.firstField,
      });
      focusFieldByKey(step2Check.firstField);
      return;
    }

    // Synchronous lock before any state or async work to prevent duplicate POSTs.
    submitInFlightRef.current = true;
    setFieldErrors({});
    setIsSubmitting(true);

    try {
      trackFunnelEvent("quote_submit_attempt", {
        source,
        service: formData.service,
        city: formData.city,
        page: window.location.pathname,
      });

      const attribution = mergeAttributionForSubmission({
        ...tracking,
        firstLandingPage: window.location.pathname,
        firstReferrer: document.referrer,
        landingService: formData.service,
      });
      if (!submissionIdRef.current) submissionIdRef.current = createSubmissionId();

      const messageLines = [
        combinedScope,
        formData.organization.trim() ? `Company/project: ${formData.organization.trim()}` : "",
        `Property category: ${formData.propertyType}`,
        formData.commercialFrequency ? `Commercial schedule: ${formData.commercialFrequency}` : "",
        formData.walkthroughPreference
          ? `Walkthrough preference: ${formData.walkthroughPreference}`
          : "",
        needsDeadline && formData.deadline.trim()
          ? `Deadline: ${formData.deadline.trim()}`
          : "",
      ].filter(Boolean);

      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          organization: formData.organization.trim(),
          service: formData.service,
          propertyType: formData.propertyType,
          city: formData.city.trim(),
          sqft: formData.sqft,
          homeSize: formData.sqft,
          frequency: formData.commercialFrequency,
          commercialFrequency: formData.commercialFrequency,
          timeline: formData.timeline,
          requestedDate: needsDeadline ? formData.deadline.trim() || undefined : undefined,
          contactPreference: formData.contactPreference,
          walkthroughPreference: formData.walkthroughPreference,
          message: messageLines.join("\n"),
          quoteWebsiteUrl: formData.quoteWebsiteUrl,
          ...tracking,
          ...attribution,
          source,
          sourceForm: source,
          funnelSessionId: paidSessionId(),
          nsinternal:
            new URLSearchParams(window.location.search).get("nsinternal") === "1" ? "1" : undefined,
          submissionId: submissionIdRef.current,
          page: window.location.pathname,
          submittedAt: new Date().toISOString(),
          smsConsent: buildQuoteSmsConsent(smsOptIn, formData.contactPreference, source),
          consentText: QUOTE_SMS_DISCLOSURE,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        metadata?: { apex?: { success?: boolean } };
        details?: unknown;
        filtered?: boolean;
      };

      if (!response.ok) {
        if (response.status === 400) {
          trackFunnelEvent("quote_validation_error", {
            source,
            service: formData.service,
            city: formData.city,
            page: window.location.pathname,
            validationField: "server_validation",
          });
        }
        const details = Array.isArray(data.details)
          ? (data.details[0] as string | undefined)
          : undefined;
        throw new Error(
          (typeof data.error === "string" ? data.error : undefined) ||
            details ||
            "Could not send your request.",
        );
      }

      if (data.filtered !== true && data.metadata?.apex?.success !== true) {
        throw new Error("We could not confirm your request. Please retry or call us directly.");
      }

      if (data.filtered !== true) {
        trackLeadConversion({
          source,
          service: formData.service,
          city: formData.city,
          page: window.location.pathname,
          leadType: "walkthrough_request",
        });
      }

      setSubmittedExpectation(replyWindowExpectation());
      setIsSuccess(true);
      submissionIdRef.current = "";
      setFormData(initialForm(defaultService, defaultCity));
      setSelectedScopes([]);
      setSmsOptIn(false);
      setFieldErrors({});
      setStep(1);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong. Please call us directly and we will help right away.",
      );
    } finally {
      submitInFlightRef.current = false;
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div ref={containerRef} className="qf qf-success">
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
        <h2>Request received</h2>
        <p>
          We will review the property or project details and reach out to set up the walkthrough or
          photo review before any pricing is confirmed.{" "}
          {submittedExpectation || replyWindowExpectation()}
        </p>
        <a
          href={BUSINESS.phoneHref}
          className="qf-success-call min-h-[44px]"
          data-phone-location="commercial_quote_success"
        >
          Urgent deadline? Call {BUSINESS.phoneDisplay}
        </a>
        <button
          type="button"
          onClick={() => {
            setSmsOptIn(false);
            setIsSuccess(false);
          }}
          className="qf-reset min-h-[44px]"
        >
          Send another request
        </button>
      </div>
    );
  }

  const activeStepErrors = Object.entries(fieldErrors) as [keyof CommercialFormState, string][];

  return (
    <div ref={containerRef} className="qf">
      <div className="qf-head mb-4">
        <h2>{title}</h2>
        {subtitle ? <p>{subtitle}</p> : null}
        <div className="qf-progress" data-steps="2" aria-hidden="true">
          <span data-done="true" />
          <span data-done={step === 2} />
        </div>
      </div>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        data-clarity-mask="true"
        onFocusCapture={trackFormStart}
      >
        <div className="hidden" aria-hidden="true">
          <label htmlFor={fieldId("quoteWebsiteUrl")}>Leave this blank</label>
          <input
            id={fieldId("quoteWebsiteUrl")}
            name="quoteWebsiteUrl"
            tabIndex={-1}
            autoComplete="off"
            value={formData.quoteWebsiteUrl}
            onChange={(event) => updateField("quoteWebsiteUrl", event.target.value)}
          />
        </div>

        <div data-quote-step="1" hidden={step !== 1}>
          <p ref={step === 1 ? stepTitleRef : undefined} tabIndex={-1} className="qf-step-title">
            Step 1 of 2 · <b>{isProjectService ? "The project" : "The property"}</b>
          </p>

          {error && step === 1 ? (
            <div
              role="alert"
              aria-live="assertive"
              className="qf-error mb-4 border-[#AD1A2D] text-[#AD1A2D]"
            >
              <p className="font-bold">{error}</p>
              {activeStepErrors.length > 0 ? (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                  {activeStepErrors.map(([key, msg]) => (
                    <li key={key}>{msg}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}

          <div className="qf-stack">
            <div className="qf-row qf-row-2">
              <div>
                <FieldLabel htmlFor={fieldId("service")} required>
                  Type of work
                </FieldLabel>
                <select
                  id={fieldId("service")}
                  name="service"
                  required
                  value={formData.service}
                  onChange={(event) => updateField("service", event.target.value)}
                  aria-invalid={Boolean(fieldErrors.service)}
                  aria-describedby={fieldErrors.service ? fieldId("service-error") : undefined}
                  className={fieldClass}
                >
                  <option value="">Select service</option>
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
                {fieldErrors.service ? (
                  <p id={fieldId("service-error")} className="nq-field-error text-[#AD1A2D]">
                    {fieldErrors.service}
                  </p>
                ) : null}
              </div>

              <div>
                <FieldLabel htmlFor={fieldId("propertyType")} required>
                  Property type
                </FieldLabel>
                <select
                  id={fieldId("propertyType")}
                  name="propertyType"
                  required
                  value={formData.propertyType}
                  onChange={(event) => updateField("propertyType", event.target.value)}
                  aria-invalid={Boolean(fieldErrors.propertyType)}
                  aria-describedby={
                    fieldErrors.propertyType ? fieldId("propertyType-error") : undefined
                  }
                  className={fieldClass}
                >
                  <option value="">Select property type</option>
                  {propertyTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {fieldErrors.propertyType ? (
                  <p id={fieldId("propertyType-error")} className="nq-field-error text-[#AD1A2D]">
                    {fieldErrors.propertyType}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="qf-row qf-row-2">
              <div>
                <FieldLabel htmlFor={fieldId("city")} required>
                  City or ZIP
                </FieldLabel>
                <input
                  id={fieldId("city")}
                  name="city"
                  type="text"
                  required
                  value={formData.city}
                  onChange={(event) => updateField("city", event.target.value)}
                  autoComplete="address-level2"
                  placeholder="e.g. Fresno, Clovis, or 93720"
                  aria-invalid={Boolean(fieldErrors.city)}
                  aria-describedby={fieldErrors.city ? fieldId("city-error") : undefined}
                  className={fieldClass}
                />
                {fieldErrors.city ? (
                  <p id={fieldId("city-error")} className="nq-field-error text-[#AD1A2D]">
                    {fieldErrors.city}
                  </p>
                ) : null}
              </div>

              <div>
                <FieldLabel htmlFor={fieldId("sqft")} required>
                  Approx. sq ft
                </FieldLabel>
                <select
                  id={fieldId("sqft")}
                  name="sqft"
                  required
                  value={formData.sqft}
                  onChange={(event) => updateField("sqft", event.target.value)}
                  aria-invalid={Boolean(fieldErrors.sqft)}
                  aria-describedby={fieldErrors.sqft ? fieldId("sqft-error") : undefined}
                  className={fieldClass}
                >
                  <option value="">Select size</option>
                  {sqftOptions.map((value) => (
                    <option key={value} value={value}>
                      {sqftLabels[value]}
                    </option>
                  ))}
                </select>
                {fieldErrors.sqft ? (
                  <p id={fieldId("sqft-error")} className="nq-field-error text-[#AD1A2D]">
                    {fieldErrors.sqft}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="qf-row qf-row-2">
              <div>
                <FieldLabel htmlFor={fieldId("commercialFrequency")} required>
                  {isProjectService ? "Project need" : "Frequency needed"}
                </FieldLabel>
                <select
                  id={fieldId("commercialFrequency")}
                  name="commercialFrequency"
                  required
                  value={formData.commercialFrequency}
                  onChange={(event) => updateField("commercialFrequency", event.target.value)}
                  aria-invalid={Boolean(fieldErrors.commercialFrequency)}
                  aria-describedby={
                    fieldErrors.commercialFrequency
                      ? fieldId("commercialFrequency-error")
                      : undefined
                  }
                  className={fieldClass}
                >
                  <option value="">Select frequency</option>
                  <option value="one-time">One-time project</option>
                  {!isProjectService ? (
                    <>
                      <option value="daily">Daily or nightly</option>
                      <option value="weekly">Weekly</option>
                      <option value="bi-weekly">Bi-weekly</option>
                      <option value="monthly">Monthly</option>
                      <option value="not-sure">Recurring, not sure how often</option>
                    </>
                  ) : (
                    <option value="phased">Phased (rough + final clean)</option>
                  )}
                </select>
                {fieldErrors.commercialFrequency ? (
                  <p
                    id={fieldId("commercialFrequency-error")}
                    className="nq-field-error text-[#AD1A2D]"
                  >
                    {fieldErrors.commercialFrequency}
                  </p>
                ) : null}
              </div>

              <div>
                <FieldLabel htmlFor={fieldId("timeline")} required>
                  Timeline
                </FieldLabel>
                <select
                  id={fieldId("timeline")}
                  name="timeline"
                  required
                  value={formData.timeline}
                  onChange={(event) => updateField("timeline", event.target.value)}
                  aria-invalid={Boolean(fieldErrors.timeline)}
                  aria-describedby={fieldErrors.timeline ? fieldId("timeline-error") : undefined}
                  className={fieldClass}
                >
                  <option value="">Select timing</option>
                  <option value="this-week">This week</option>
                  <option value="next-week">Next week</option>
                  <option value="specific-deadline">Specific deadline</option>
                  <option value="flexible">Flexible</option>
                </select>
                {fieldErrors.timeline ? (
                  <p id={fieldId("timeline-error")} className="nq-field-error text-[#AD1A2D]">
                    {fieldErrors.timeline}
                  </p>
                ) : null}
              </div>
            </div>

            {needsDeadline ? (
              <div>
                <FieldLabel htmlFor={fieldId("deadline")} required>
                  Needed by
                </FieldLabel>
                <input
                  id={fieldId("deadline")}
                  name="deadline"
                  type="date"
                  required
                  min={serviceAreaToday()}
                  value={formData.deadline}
                  onChange={(event) => updateField("deadline", event.target.value)}
                  aria-invalid={Boolean(fieldErrors.deadline)}
                  aria-describedby={
                    fieldErrors.deadline
                      ? `${fieldId("deadline-help")} ${fieldId("deadline-error")}`
                      : fieldId("deadline-help")
                  }
                  className={fieldClass}
                />
                <p id={fieldId("deadline-help")} className="qf-help">
                  Your target handoff or start date, not a confirmed booking. We confirm crew
                  availability with you in writing.
                </p>
                {fieldErrors.deadline ? (
                  <p id={fieldId("deadline-error")} className="nq-field-error text-[#AD1A2D]">
                    {fieldErrors.deadline}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="qf-actions">
            <button type="submit" className="qf-submit min-h-[48px]">
              Continue to contact
            </button>
          </div>
          <p className="qf-fine">
            <span>
              Next: who to send the walkthrough and written proposal to. No payment required.
            </span>
          </p>
        </div>

        <div data-quote-step="2" hidden={step !== 2}>
          <div className="nq-summary">
            <div>
              <p className="nq-summary-line">
                {formData.service || "Walkthrough"}, {formData.propertyType || "Property"},{" "}
                {sqftLabels[formData.sqft] || formData.sqft} sq ft · {formData.city}
              </p>
            </div>
            <button
              type="button"
              className="nq-edit min-h-[44px] min-w-[44px]"
              onClick={() => focusStep(1)}
            >
              Change
            </button>
          </div>

          <p ref={step === 2 ? stepTitleRef : undefined} tabIndex={-1} className="qf-step-title">
            Step 2 of 2 · <b>Contact &amp; scope</b>
          </p>

          {error && step === 2 ? (
            <div
              role="alert"
              aria-live="assertive"
              className="qf-error mb-4 border-[#AD1A2D] text-[#AD1A2D]"
            >
              <p className="font-bold">{error}</p>
              {activeStepErrors.length > 0 ? (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                  {activeStepErrors.map(([key, msg]) => (
                    <li key={key}>{msg}</li>
                  ))}
                </ul>
              ) : null}
              <div className="nq-error-actions">
                <a
                  href={BUSINESS.phoneHref}
                  className="qf-error-action min-h-[44px]"
                  data-phone-location="commercial_quote_error"
                >
                  Call {BUSINESS.phoneDisplay}
                </a>
              </div>
            </div>
          ) : null}

          <div className="qf-stack">
            <div className="qf-row qf-row-2">
              <div>
                <FieldLabel htmlFor={fieldId("name")} required>
                  Contact name
                </FieldLabel>
                <input
                  id={fieldId("name")}
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  value={formData.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  autoComplete="name"
                  placeholder="First and last name"
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? fieldId("name-error") : undefined}
                  className={fieldClass}
                />
                {fieldErrors.name ? (
                  <p id={fieldId("name-error")} className="nq-field-error text-[#AD1A2D]">
                    {fieldErrors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <FieldLabel htmlFor={fieldId("phone")} required>
                  Phone
                </FieldLabel>
                <input
                  id={fieldId("phone")}
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  required
                  pattern={PHONE_PATTERN}
                  title="Enter a 10-digit phone number"
                  value={formData.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                  autoComplete="tel"
                  placeholder="(559) 555-0100"
                  aria-invalid={Boolean(fieldErrors.phone)}
                  aria-describedby={fieldErrors.phone ? fieldId("phone-error") : undefined}
                  className={fieldClass}
                />
                {fieldErrors.phone ? (
                  <p id={fieldId("phone-error")} className="nq-field-error text-[#AD1A2D]">
                    {fieldErrors.phone}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="qf-row qf-row-2">
              <div>
                <FieldLabel
                  htmlFor={fieldId("email")}
                  required={formData.contactPreference === "email"}
                  optional={formData.contactPreference !== "email"}
                >
                  Email
                </FieldLabel>
                <input
                  id={fieldId("email")}
                  name="email"
                  type="email"
                  required={formData.contactPreference === "email"}
                  value={formData.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  autoComplete="email"
                  placeholder="For the written proposal"
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? fieldId("email-error") : undefined}
                  className={fieldClass}
                />
                {fieldErrors.email ? (
                  <p id={fieldId("email-error")} className="nq-field-error text-[#AD1A2D]">
                    {fieldErrors.email}
                  </p>
                ) : null}
              </div>

              <div>
                <FieldLabel htmlFor={fieldId("organization")} optional>
                  Company or project name
                </FieldLabel>
                <input
                  id={fieldId("organization")}
                  name="organization"
                  type="text"
                  value={formData.organization}
                  onChange={(event) => updateField("organization", event.target.value)}
                  autoComplete="organization"
                  placeholder="Business, builder, or property"
                  className={fieldClass}
                />
              </div>
            </div>

            <div>
              <FieldLabel htmlFor={fieldId("scope")} required={selectedScopes.length === 0}>
                {isProjectService ? "Project state and areas to clean" : "Areas that need cleaning"}
              </FieldLabel>
              <div className="nq-scope-chips" role="group" aria-label="Common areas to clean">
                {scopeChips.map((chip) => {
                  const pressed = selectedScopes.includes(chip);
                  return (
                    <button
                      key={chip}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => toggleScopeChip(chip)}
                      className="nq-scope-chip min-h-[44px]"
                    >
                      {pressed ? `Selected: ${chip}` : `+ ${chip}`}
                    </button>
                  );
                })}
              </div>
              <textarea
                id={fieldId("scope")}
                name="scope"
                required={selectedScopes.length === 0}
                rows={3}
                value={formData.scope}
                onChange={(event) => updateField("scope", event.target.value)}
                placeholder={
                  isProjectService
                    ? "Optional notes: construction stage, access hours, or special surfaces"
                    : "Optional notes: occupied hours, alarm/key access, or priority areas"
                }
                aria-invalid={Boolean(fieldErrors.scope)}
                aria-describedby={fieldErrors.scope ? fieldId("scope-error") : undefined}
                className={fieldClass}
              />
              {fieldErrors.scope ? (
                <p id={fieldId("scope-error")} className="nq-field-error text-[#AD1A2D]">
                  {fieldErrors.scope}
                </p>
              ) : null}
            </div>

            <div className="qf-row qf-row-2">
              <div>
                <FieldLabel htmlFor={fieldId("walkthroughPreference")} optional>
                  Scoping preference
                </FieldLabel>
                <select
                  id={fieldId("walkthroughPreference")}
                  name="walkthroughPreference"
                  value={formData.walkthroughPreference}
                  onChange={(event) => updateField("walkthroughPreference", event.target.value)}
                  className={fieldClass}
                >
                  <option value="">Select preference</option>
                  <option value="On-site walkthrough">On-site walkthrough</option>
                  <option value="Photos or plans first">Photos or plans first</option>
                  <option value="Either works">Either works</option>
                </select>
              </div>

              <div>
                <FieldLabel htmlFor={fieldId("contactPreference")} optional>
                  Best way to reach you
                </FieldLabel>
                <select
                  id={fieldId("contactPreference")}
                  name="contactPreference"
                  value={formData.contactPreference}
                  onChange={(event) => updateField("contactPreference", event.target.value)}
                  className={fieldClass}
                >
                  <option value="">Best way to reach you</option>
                  <option value="text">Text</option>
                  <option value="call">Call</option>
                  <option value="email">Email</option>
                  <option value="either">Any of these</option>
                </select>
              </div>
            </div>

            <div>
              {formData.contactPreference === "text" && !smsOptIn ? (
                <p className="nq-sms-callout" role="status">
                  Check the box below so we can text you, or choose Call or Email instead.
                </p>
              ) : null}
              <label htmlFor={fieldId("smsOptIn")} className="qf-consent mt-2 min-h-[44px]">
                <input
                  id={fieldId("smsOptIn")}
                  type="checkbox"
                  name="smsOptIn"
                  checked={
                    smsOptIn &&
                    formData.contactPreference !== "call" &&
                    formData.contactPreference !== "email"
                  }
                  disabled={
                    formData.contactPreference === "call" ||
                    formData.contactPreference === "email"
                  }
                  onChange={(event) => setSmsOptIn(event.target.checked)}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-primary"
                />
                <span>{QUOTE_SMS_DISCLOSURE}</span>
              </label>
            </div>
          </div>

          <div className="qf-actions">
            <button
              type="button"
              className="qf-back min-h-[48px] min-w-[44px]"
              onClick={() => focusStep(1)}
            >
              Back
            </button>
            <button type="submit" disabled={isSubmitting} className="qf-submit min-h-[48px]">
              {isSubmitting ? "Sending request" : "Request a walkthrough"}
            </button>
          </div>

          <p className="qf-fine">
            <span>
              We reply during 8 AM-8 PM PT using your contact preference. Without text permission,
              we call or email.{" "}
              <Link href="/privacy" target="_blank" rel="noopener">
                Privacy Policy
              </Link>
            </span>
          </p>
        </div>
      </form>
    </div>
  );
}
