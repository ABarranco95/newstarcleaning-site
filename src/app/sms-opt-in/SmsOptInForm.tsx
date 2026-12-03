"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { createSubmissionId } from "@/lib/submissionId";

type FormState = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  smsConsent: boolean;
  company: string;
};

const initialFormState: FormState = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  smsConsent: false,
  company: "",
};

const fieldClass =
  "block w-full min-h-[48px] rounded-[10px] border border-slate bg-paper px-4 py-3 text-base text-ink placeholder:text-slate outline-none transition-colors focus:border-navy lg:text-lg";

function FieldLabel({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-sm font-bold text-ink">
      {children}
    </label>
  );
}

export default function SmsOptInForm() {
  const [formData, setFormData] = useState<FormState>(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");
  // Reused on retry so Apex can replay-dedupe; regenerated after acceptance.
  const submissionIdRef = useRef("");
  const submitInFlightRef = useRef(false);

  const updateField = (field: keyof FormState, value: string | boolean) => {
    setFormData((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitInFlightRef.current) return;
    submitInFlightRef.current = true;
    setIsSubmitting(true);
    setError("");

    try {
      if (!submissionIdRef.current) submissionIdRef.current = createSubmissionId();
      const response = await fetch("/api/sms-opt-in", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          submissionId: submissionIdRef.current,
          page: window.location.pathname,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.details?.[0] || data?.error || "Failed to submit SMS opt-in");
      }

      setIsSuccess(true);
      submissionIdRef.current = "";
      setFormData(initialFormState);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong. Please try again or call us directly.",
      );
    } finally {
      submitInFlightRef.current = false;
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="rounded-[14px] border border-hairline bg-band p-6 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-[10px] border border-hairline bg-paper text-success">
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="font-bold text-ink">You are opted in</h3>
        <p className="mt-2 text-base leading-relaxed text-slate lg:text-lg">
          We received your SMS consent and will use this number for cleaning service updates.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} data-clarity-mask="true" className="space-y-4">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="sms-company">Company</label>
        <input
          id="sms-company"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          value={formData.company}
          onChange={(event) => updateField("company", event.target.value)}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <FieldLabel htmlFor="firstName">
            First name <span className="text-navy">*</span>
          </FieldLabel>
          <input
            type="text"
            id="firstName"
            name="firstName"
            required
            minLength={2}
            value={formData.firstName}
            onChange={(event) => updateField("firstName", event.target.value)}
            placeholder="Your first name"
            className={fieldClass}
          />
        </div>
        <div>
          <FieldLabel htmlFor="lastName">
            Last name <span className="text-navy">*</span>
          </FieldLabel>
          <input
            type="text"
            id="lastName"
            name="lastName"
            required
            value={formData.lastName}
            onChange={(event) => updateField("lastName", event.target.value)}
            placeholder="Your last name"
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <FieldLabel htmlFor="phone">
          Phone number <span className="text-navy">*</span>
        </FieldLabel>
        <input
          type="tel"
          id="phone"
          name="phone"
          required
          minLength={10}
          pattern="[0-9\(\)\+\-\s.]{10,}"
          value={formData.phone}
          onChange={(event) => updateField("phone", event.target.value)}
          placeholder="Your mobile number"
          className={fieldClass}
        />
      </div>

      <div>
        <FieldLabel htmlFor="email">Email address</FieldLabel>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={(event) => updateField("email", event.target.value)}
          placeholder="you@example.com"
          className={fieldClass}
        />
      </div>

      <div className="rounded-[10px] border border-hairline bg-band p-4">
        <label className="flex min-h-[44px] cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            name="smsConsent"
            required
            checked={formData.smsConsent}
            onChange={(event) => updateField("smsConsent", event.target.checked)}
            className="mt-1 h-5 w-5 shrink-0 rounded-[6px] border-slate accent-navy"
          />
          <span className="text-sm leading-relaxed text-slate">
            I agree to receive automated SMS/text messages from{" "}
            <strong className="font-bold text-ink">New Star Cleaning LLC</strong> at the phone
            number provided. Messages may include appointment confirmations, reminders, and
            service updates. Message frequency varies. Message and data rates may apply.
            Consent is not a condition of purchase. Reply <strong>STOP</strong> to opt out at
            any time. Reply <strong>HELP</strong> for assistance.
          </span>
        </label>
        <p className="mt-2 pl-8 text-sm leading-relaxed text-slate">
          View our{" "}
          <Link
            href="/privacy"
            className="inline-flex min-h-[44px] items-center font-bold text-navy underline underline-offset-4"
          >
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link
            href="/terms"
            className="inline-flex min-h-[44px] items-center font-bold text-navy underline underline-offset-4"
          >
            Terms of Service
          </Link>
          .
        </p>
      </div>

      {error ? (
        <div className="rounded-[10px] border border-danger bg-paper p-3 text-sm font-bold text-danger">
          {error}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Submitting" : "Opt in to text updates"}
      </button>
    </form>
  );
}
