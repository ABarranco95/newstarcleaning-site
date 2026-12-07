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

export default function SmsOptInForm() {
  const [formData, setFormData] = useState<FormState>(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");
  const submittingLockRef = useRef(false);
  // Reused on retry so Apex can replay-dedupe; regenerated after acceptance.
  const submissionIdRef = useRef("");

  const updateField = (field: keyof FormState, value: string | boolean) => {
    setFormData((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingLockRef.current) return;
    submittingLockRef.current = true;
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
      submittingLockRef.current = false;
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div
        role="status"
        className="qf-success rounded-lg border border-hairline bg-band-subtle p-6 text-center"
      >
        <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-md border border-hairline bg-paper text-primary">
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.25} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-ink">You&apos;re opted in</h2>
        <p className="mt-2 text-base leading-relaxed text-slate">
          We received your SMS consent and will use this number for cleaning service updates.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} data-clarity-mask="true" className="qf-stack">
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

      <div className="qf-row qf-row-2">
        <div>
          <label htmlFor="firstName" className="qf-label">
            First name
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            required
            minLength={2}
            autoComplete="given-name"
            value={formData.firstName}
            onChange={(event) => updateField("firstName", event.target.value)}
            placeholder="Your first name"
            className="qf-input"
          />
        </div>
        <div>
          <label htmlFor="lastName" className="qf-label">
            Last name
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            required
            autoComplete="family-name"
            value={formData.lastName}
            onChange={(event) => updateField("lastName", event.target.value)}
            placeholder="Your last name"
            className="qf-input"
          />
        </div>
      </div>

      <div>
        <label htmlFor="phone" className="qf-label">
          Mobile phone number
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          required
          minLength={10}
          inputMode="tel"
          autoComplete="tel"
          value={formData.phone}
          onChange={(event) => updateField("phone", event.target.value)}
          placeholder="(559) 555-0142"
          className="qf-input tabular-nums"
        />
      </div>

      <div>
        <label htmlFor="email" className="qf-label">
          Email address <span className="qf-optional">(optional)</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          inputMode="email"
          autoComplete="email"
          value={formData.email}
          onChange={(event) => updateField("email", event.target.value)}
          placeholder="you@example.com"
          className="qf-input"
        />
      </div>

      <div className="rounded-md border border-hairline bg-band-subtle p-4">
        <label className="qf-consent">
          <input
            type="checkbox"
            name="smsConsent"
            required
            checked={formData.smsConsent}
            onChange={(event) => updateField("smsConsent", event.target.checked)}
            className="mt-0.5 h-5 w-5 rounded-sm border-slate accent-primary"
          />
          <span className="text-sm leading-relaxed text-slate">
            I agree to receive automated SMS/text messages from{" "}
            <strong className="text-ink">New Star Cleaning LLC</strong> at the phone number
            provided. Messages may include appointment confirmations, reminders, and service
            updates. Message frequency varies. Message and data rates may apply. Consent is not a
            condition of purchase. Reply <strong className="text-ink">STOP</strong> to opt out at
            any time. Reply <strong className="text-ink">HELP</strong> for assistance. View our{" "}
            <Link href="/privacy" className="font-bold text-primary underline">
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link href="/terms" className="font-bold text-primary underline">
              Terms of Service
            </Link>
            .
          </span>
        </label>
      </div>

      {error ? (
        <div role="alert" className="qf-error">
          {error}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="home-button w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Submitting..." : "Opt in to text updates"}
      </button>
    </form>
  );
}
