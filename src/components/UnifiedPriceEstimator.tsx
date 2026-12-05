"use client";

import Link from "next/link";
import { Suspense, useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import BookingPortalLink from "@/components/BookingPortalLink";
import ShareQuoteButton from "@/components/ShareQuoteButton";
import { captureFirstPaidTouch, mergeAttributionForSubmission } from "@/lib/attribution";
import { captureReferralUrlHints, formatNeighborInviteBadge, type ReferralUrlHints } from "@/lib/bookingUrlHints";
import { business } from "@/lib/business";
import { paidSessionId, trackFunnelEvent } from "@/lib/conversionTracking";
import { buildQuoteSmsConsent, QUOTE_SMS_DISCLOSURE } from "@/lib/quoteSmsConsent";
import { createSubmissionId } from "@/lib/submissionId";
import {
  calculateFresnoInstantEstimate,
  FRESNO_ADDON_CATALOG,
  normalizeFresnoServiceParam,
} from "@/lib/fresnoPricingEngine";
import {
  HOME_BATHS_MAX,
  HOME_BATHS_MIN,
  HOME_BEDS_MAX,
  HOME_BEDS_MIN,
  HOME_FREQUENCY_SLUG,
  HOME_SERVICE_PORTAL_NAME,
  HOME_SESSION_DEFAULTS,
  HOME_SQFT_MAX,
  HOME_SQFT_MIN,
  HOME_SQFT_STEP,
  readHomeSession,
  sanitizeHomeSession,
  subscribeHomeSession,
  writeHomeSession,
  type HomeSessionContext,
  type HomeSessionFrequency,
  type HomeSessionService,
} from "@/lib/homeSessionContext";
import "@/app/unified-estimator.css";

export interface UnifiedPriceEstimatorProps {
  id?: string;
  defaultService?: HomeSessionService;
  /** Page city (Fresno, Clovis, Madera, a neighborhood), passed to booking as nsc_city. */
  city?: string;
  directBookingUrl?: string | null;
  /** Analytics source for price_view and booking handoff. */
  source?: string;
  className?: string;
}

const SERVICE_TABS: ReadonlyArray<{ key: HomeSessionService; label: string }> = [
  { key: "STANDARD", label: "Standard" },
  { key: "DEEP", label: "Deep Clean" },
  { key: "MOVE_OUT", label: "Move-Out" },
];

const FREQUENCY_TABS: ReadonlyArray<{ key: HomeSessionFrequency; label: string }> = [
  { key: "ONE_TIME", label: "One-time" },
  { key: "WEEKLY", label: "Weekly" },
  { key: "BIWEEKLY", label: "Bi-weekly" },
  { key: "MONTHLY", label: "Monthly" },
];

const SQFT_TICKS = [1000, 2000, 3000, 4000, 5000] as const;

function sqftTierLabel(sqft: number): string {
  if (sqft <= 999) return "Under 1,000 sq ft tier";
  if (sqft <= 1499) return "1,000\u20131,499 sq ft tier";
  if (sqft <= 1999) return "1,500\u20131,999 sq ft tier";
  if (sqft <= 2499) return "2,000\u20132,499 sq ft tier";
  if (sqft <= 2999) return "2,500\u20132,999 sq ft tier";
  if (sqft <= 3499) return "3,000\u20133,499 sq ft tier";
  if (sqft <= 3999) return "3,500\u20133,999 sq ft tier";
  if (sqft <= 4499) return "4,000\u20134,499 sq ft tier";
  if (sqft <= 4999) return "4,500\u20134,999 sq ft tier";
  return "5,000\u20135,499 sq ft tier";
}

function sameHome(a: HomeSessionContext, b: HomeSessionContext): boolean {
  return (
    a.service === b.service &&
    a.beds === b.beds &&
    a.baths === b.baths &&
    a.sqft === b.sqft &&
    a.frequency === b.frequency &&
    a.zip === b.zip &&
    a.addons.join(",") === b.addons.join(",")
  );
}

function mergeHome(prev: HomeSessionContext, patch: Partial<HomeSessionContext>): HomeSessionContext {
  const next: HomeSessionContext = { ...prev };
  if (patch.service) next.service = patch.service;
  if (patch.beds !== undefined) next.beds = patch.beds;
  if (patch.baths !== undefined) next.baths = patch.baths;
  if (patch.sqft !== undefined) next.sqft = patch.sqft;
  if (patch.frequency) next.frequency = patch.frequency;
  if (patch.zip !== undefined) next.zip = patch.zip;
  if (patch.addons) next.addons = patch.addons;
  return sameHome(prev, next) ? prev : next;
}

// Deep links such as /book-now?service=deep-cleaning&beds=4 preset the estimator.
function readUrlHome(pinned?: HomeSessionService): Partial<HomeSessionContext> {
  if (typeof window === "undefined") return {};
  const q = new URLSearchParams(window.location.search);
  const pick = (...keys: string[]) => {
    for (const key of keys) {
      const value = q.get(key);
      if (value) return value;
    }
    return undefined;
  };
  const raw: Record<string, unknown> = {};
  const svc = pick("nsc_service", "service");
  if (svc && !pinned && /standard|recurring|deep|move/i.test(svc)) {
    raw.service = normalizeFresnoServiceParam(svc, "STANDARD");
  }
  const beds = pick("nsc_beds", "beds");
  if (beds) raw.beds = beds;
  const baths = pick("nsc_baths", "baths");
  if (baths) raw.baths = Math.floor(Number(baths));
  const sqft = pick("nsc_sqft", "sqft");
  if (sqft) raw.sqft = sqft;
  const freq = pick("nsc_frequency", "frequency", "freq")?.toLowerCase().replace(/[\s_-]/g, "");
  if (freq === "weekly") raw.frequency = "WEEKLY";
  else if (freq === "biweekly") raw.frequency = "BIWEEKLY";
  else if (freq === "monthly") raw.frequency = "MONTHLY";
  else if (freq === "onetime") raw.frequency = "ONE_TIME";
  const zip = pick("nsc_zip", "zip");
  if (zip) raw.zip = zip;
  return sanitizeHomeSession(raw);
}

function addonLabel(slug: string): string {
  const def = FRESNO_ADDON_CATALOG[slug];
  if (def) return def.shortName;
  return slug.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());
}

function bookingFallbackHref(baseUrl: string, home: HomeSessionContext, city?: string): string {
  try {
    const url = new URL(baseUrl);
    const frequency = home.service === "MOVE_OUT" ? "ONE_TIME" : home.frequency;
    url.searchParams.set("nsc_service", HOME_SERVICE_PORTAL_NAME[home.service]);
    url.searchParams.set("nsc_beds", String(home.beds));
    url.searchParams.set("nsc_baths", String(home.baths));
    url.searchParams.set("nsc_sqft", String(home.sqft));
    url.searchParams.set("nsc_frequency", HOME_FREQUENCY_SLUG[frequency]);
    if (home.addons.length > 0) url.searchParams.set("nsc_addons", home.addons.join(","));
    if (home.zip) {
      url.searchParams.set("zip", home.zip);
      url.searchParams.set("nsc_zip", home.zip);
    }
    if (city) url.searchParams.set("nsc_city", city);
    url.searchParams.set("market", "fresno");
    url.searchParams.set("nsc_market", "fresno");
    return url.toString();
  } catch {
    return baseUrl;
  }
}

function Stepper({
  label,
  noun,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  noun: string;
  value: number;
  min: number;
  max: number;
  onChange: (next: number) => void;
}) {
  const labelId = useId();
  return (
    <div className="ue-cell" role="group" aria-labelledby={labelId}>
      <span className="ue-label" id={labelId}>
        {label}
      </span>
      <div className="ue-stepper">
        <button
          type="button"
          className="ue-step-btn"
          aria-label={`Fewer ${noun}`}
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M5 12h14" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" />
          </svg>
        </button>
        <output className="ue-step-value" aria-live="polite">
          {value}
        </output>
        <button
          type="button"
          className="ue-step-btn"
          aria-label={`More ${noun}`}
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default function UnifiedPriceEstimator({
  id = "price",
  defaultService,
  city,
  directBookingUrl,
  source = "unified_estimator",
  className,
}: UnifiedPriceEstimatorProps) {
  const pathname = usePathname() || "/";
  const sqftInputId = useId();
  const initial = useMemo<HomeSessionContext>(
    () => ({ ...HOME_SESSION_DEFAULTS, service: defaultService ?? HOME_SESSION_DEFAULTS.service }),
    [defaultService],
  );
  const [home, setHome] = useState<HomeSessionContext>(initial);
  const [sqftDraft, setSqftDraft] = useState<string | null>(null);
  const [recent, setRecent] = useState<boolean | null>(null);
  const [buildup, setBuildup] = useState<boolean | null>(null);
  const [referralHints, setReferralHints] = useState<ReferralUrlHints>({});
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadZip, setLeadZip] = useState("");
  const [leadSmsOptIn, setLeadSmsOptIn] = useState(false);
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadError, setLeadError] = useState("");
  const [leadSent, setLeadSent] = useState(false);
  const submissionIdRef = useRef<string | null>(null);
  const startedRef = useRef(false);
  const viewedRef = useRef(false);

  // Hydrate from the shared nsc-home-v1 record, then stay in sync with other
  // placements on the page and with the checklist.
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const capturedRef = captureReferralUrlHints();
      setReferralHints(capturedRef);
      const stored = readHomeSession();
      const fromUrl = readUrlHome(defaultService);
      setHome((prev) =>
        mergeHome(prev, {
          ...stored,
          ...fromUrl,
          ...(capturedRef.resolvedZip && !fromUrl.zip && !stored.zip ? { zip: capturedRef.resolvedZip } : {}),
          ...(defaultService ? { service: defaultService } : {}),
        }),
      );
      if (Object.keys(fromUrl).length > 0) writeHomeSession(fromUrl);
      if (defaultService && stored.service !== defaultService) {
        writeHomeSession({ service: defaultService });
      }
    });
    const unsubscribe = subscribeHomeSession(() => {
      setHome((prev) => mergeHome(prev, readHomeSession()));
    });
    return () => {
      window.cancelAnimationFrame(frame);
      unsubscribe();
    };
  }, [defaultService]);

  const portalName = HOME_SERVICE_PORTAL_NAME[home.service];

  useEffect(() => {
    if (viewedRef.current) return;
    viewedRef.current = true;
    trackFunnelEvent("price_view", {
      source,
      service: portalName,
      city: city || "Fresno",
      page: pathname,
    });
  }, [source, portalName, city, pathname]);

  const update = useCallback(
    (patch: Partial<HomeSessionContext>) => {
      if (!startedRef.current) {
        startedRef.current = true;
        trackFunnelEvent("quote_form_start", {
          source,
          service: portalName,
          city: city || "Fresno",
          page: pathname,
        });
      }
      setHome((prev) => mergeHome(prev, patch));
      writeHomeSession(patch);
    },
    [source, portalName, city, pathname],
  );

  const estimate = useMemo(
    () =>
      calculateFresnoInstantEstimate({
        beds: home.beds,
        baths: home.baths,
        sqft: home.sqft,
        serviceType: home.service,
      }),
    [home.beds, home.baths, home.sqft, home.service],
  );

  const recurringAllowed = home.service !== "MOVE_OUT";
  const activeFrequency: HomeSessionFrequency = recurringAllowed ? home.frequency : "ONE_TIME";
  const visitOne =
    home.service === "STANDARD"
      ? estimate.standardOneTime
      : home.service === "DEEP"
        ? estimate.deepClean
        : estimate.moveOut;
  const recurringRate =
    activeFrequency === "WEEKLY"
      ? estimate.standardWeekly
      : activeFrequency === "BIWEEKLY"
        ? estimate.standardBiweekly
        : activeFrequency === "MONTHLY"
          ? estimate.standardMonthly
          : null;
  const recurringPct =
    recurringRate !== null && estimate.standardOneTime > 0
      ? Math.round((1 - recurringRate / estimate.standardOneTime) * 100)
      : 0;
  const biweeklyPct =
    estimate.standardOneTime > 0
      ? Math.round((1 - estimate.standardBiweekly / estimate.standardOneTime) * 100)
      : 0;

  const sliderValue = Math.min(HOME_SQFT_MAX, Math.max(HOME_SQFT_MIN, home.sqft));
  const sliderPct = Math.round(((sliderValue - HOME_SQFT_MIN) / (HOME_SQFT_MAX - HOME_SQFT_MIN)) * 100);
  const sqftShown = sqftDraft ?? home.sqft.toLocaleString("en-US");

  const nudgeSqft = (delta: number) => {
    const snapped = Math.round(home.sqft / HOME_SQFT_STEP) * HOME_SQFT_STEP + delta;
    setSqftDraft(null);
    update({ sqft: Math.min(HOME_SQFT_MAX, Math.max(HOME_SQFT_MIN, snapped)) });
  };

  const bookingBase = directBookingUrl || null;
  const bookingFrequency = HOME_FREQUENCY_SLUG[activeFrequency];
  const ctaClass = "ue-cta";
  const ctaLabel = "Book this flat rate";
  const staticHref = bookingBase ? bookingFallbackHref(bookingBase, { ...home, frequency: activeFrequency }, city) : "/contact";

  const helperAnswered = recent !== null && buildup !== null;
  const needsDeep = recent === false || buildup === true;
  const recommended: HomeSessionService = needsDeep ? "DEEP" : "STANDARD";
  const neighborBadge = formatNeighborInviteBadge({
    ref: referralHints.ref,
    hood: referralHints.hood,
    zip: home.zip || referralHints.resolvedZip,
  });

  const handleQuoteSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (leadSubmitting) return;
    const trimmedName = leadName.trim();
    const digits = leadPhone.replace(/\D/g, "");
    const trimmedZip = (leadZip || home.zip || referralHints.resolvedZip || "").replace(/\D/g, "").slice(0, 5);
    if (trimmedName.length < 2) {
      setLeadError("Enter your name so we know who to reach.");
      return;
    }
    if (digits.length < 10) {
      setLeadError("Enter a 10-digit phone number so we can text your quote.");
      return;
    }
    setLeadSubmitting(true);
    setLeadError("");
    try {
      if (!submissionIdRef.current) submissionIdRef.current = createSubmissionId();
      const tracking = captureFirstPaidTouch();
      const attribution = mergeAttributionForSubmission({
        ...tracking,
        firstLandingPage: pathname,
        firstReferrer: typeof document !== "undefined" ? document.referrer : "",
        landingService: portalName,
        landingCity: city,
      });
      const nsinternal =
        typeof window !== "undefined" && new URLSearchParams(window.location.search).get("nsinternal") === "1"
          ? "1"
          : undefined;
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          phone: leadPhone.trim(),
          email: leadEmail.trim(),
          zip: trimmedZip,
          city: trimmedZip ? "" : city || "Fresno",
          market: "fresno",
          service: portalName,
          frequency: bookingFrequency,
          bedrooms: String(home.beds),
          bathrooms: String(home.baths),
          sqft: String(home.sqft),
          homeSize: `${home.sqft} sq ft`,
          message: `Flat-rate estimate viewed: $${visitOne}${recurringRate !== null ? ` (Visit 2+ $${recurringRate}/visit)` : ""}${home.addons.length ? `. Add-ons: ${home.addons.map(addonLabel).join(", ")}` : ""}.`,
          contactPreference: "text",
          source,
          sourceForm: source,
          ...tracking,
          ...attribution,
          funnelSessionId: paidSessionId(),
          nsinternal,
          submissionId: submissionIdRef.current,
          page: pathname,
          submittedAt: new Date().toISOString(),
          smsConsent: buildQuoteSmsConsent(leadSmsOptIn, "text", source),
          consentText: QUOTE_SMS_DISCLOSURE,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data?.ok === false) {
        throw new Error(data?.error || "We could not send that request right now. Call or text (559) 785-2822.");
      }
      setLeadSent(true);
      trackFunnelEvent("lead_submit_accepted", {
        source,
        service: portalName,
        city: trimmedZip || city || "Fresno",
        page: pathname,
      });
    } catch (err) {
      setLeadError(
        err instanceof Error ? err.message : "We could not send that request right now. Call or text (559) 785-2822.",
      );
    } finally {
      setLeadSubmitting(false);
    }
  };

  return (
    <div
      id={id}
      className={`ue${className ? ` ${className}` : ""}`}
      data-unified-estimator=""
      data-service={home.service}
      role="group"
      aria-label="Instant flat-rate price estimator"
    >
      {neighborBadge ? (
        <p className="ue-neighbor-badge" data-testid="neighbor-invite-badge" role="status">
          {neighborBadge}
        </p>
      ) : null}
      <div className="ue-tiers" role="group" aria-label="Cleaning type">
        {SERVICE_TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className="ue-tier"
            aria-pressed={home.service === tab.key}
            onClick={() => update({ service: tab.key })}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="ue-row">
        <Stepper
          label="Bedrooms"
          noun="bedrooms"
          value={home.beds}
          min={HOME_BEDS_MIN}
          max={HOME_BEDS_MAX}
          onChange={(beds) => update({ beds })}
        />
        <Stepper
          label="Bathrooms"
          noun="bathrooms"
          value={home.baths}
          min={HOME_BATHS_MIN}
          max={HOME_BATHS_MAX}
          onChange={(baths) => update({ baths })}
        />
      </div>

      <div className="ue-sqft">
        <div className="ue-sqft-head">
          <label className="ue-label" htmlFor={sqftInputId}>
            Approximate square footage
          </label>
          <span className="ue-pill">{sqftTierLabel(home.sqft)}</span>
        </div>
        <div className="ue-sqft-row">
          <button
            type="button"
            className="ue-nudge"
            aria-label="Decrease square feet by 100"
            onClick={() => nudgeSqft(-HOME_SQFT_STEP)}
          >
            -100
          </button>
          <div className="ue-sqft-field">
            <input
              id={sqftInputId}
              type="text"
              inputMode="numeric"
              autoComplete="off"
              value={sqftShown}
              onChange={(event) => {
                const digits = event.target.value.replace(/\D/g, "").slice(0, 5);
                setSqftDraft(digits);
                const n = Number(digits);
                if (digits && n >= HOME_SQFT_MIN && n <= HOME_SQFT_MAX) update({ sqft: n });
              }}
              onBlur={() => setSqftDraft(null)}
            />
            <span aria-hidden="true">sq ft</span>
          </div>
          <button
            type="button"
            className="ue-nudge"
            aria-label="Increase square feet by 100"
            onClick={() => nudgeSqft(HOME_SQFT_STEP)}
          >
            +100
          </button>
        </div>
        <div className="ue-slider-wrap">
          <input
            type="range"
            className="ue-slider"
            min={HOME_SQFT_MIN}
            max={HOME_SQFT_MAX}
            step={HOME_SQFT_STEP}
            value={sliderValue}
            aria-label="Slide to estimate square footage"
            aria-valuetext={`${home.sqft.toLocaleString("en-US")} square feet`}
            style={{ "--ue-pct": `${sliderPct}%` } as React.CSSProperties}
            onChange={(event) => {
              setSqftDraft(null);
              update({ sqft: Number(event.target.value) });
            }}
          />
          <div className="ue-ticks" aria-hidden="true">
            {SQFT_TICKS.map((tick) => (
              <span key={tick}>{tick === 5000 ? "5,000+" : tick.toLocaleString("en-US")}</span>
            ))}
          </div>
        </div>
        {home.sqft >= 3500 ? (
          <p className="ue-fine">
            Homes 3,500+ sq ft: <a href={business.phoneHref.replace("tel:", "sms:")}>text us photos</a> and we review your flat rate.
          </p>
        ) : null}
      </div>

      {recurringAllowed ? (
        <div className="ue-freq">
          <span className="ue-label" id={`${id}-freq-label`}>
            {home.service === "DEEP" ? "Keep it maintained after your deep clean" : "How often?"}
          </span>
          <div className="ue-freq-scroll" role="group" aria-labelledby={`${id}-freq-label`}>
            {FREQUENCY_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                className="ue-freq-btn"
                aria-pressed={activeFrequency === tab.key}
                onClick={() => update({ frequency: tab.key })}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <p className="ue-fine">
            {activeFrequency === "ONE_TIME"
              ? "Pick a schedule to see Visit 2+ savings. No contract."
              : "Visit 1 full price \u00b7 Recurring savings start Visit 2 \u00b7 No contract"}
          </p>
        </div>
      ) : null}

      {home.service !== "MOVE_OUT" ? (
        <details className="ue-helper">
          <summary>Not sure if you need Standard or Deep?</summary>
          <div className="ue-helper-body">
            <fieldset className="ue-q">
              <legend>Professionally cleaned in the last 30 days?</legend>
              <div className="ue-yn">
                <button type="button" aria-pressed={recent === true} onClick={() => setRecent(true)}>
                  Yes
                </button>
                <button type="button" aria-pressed={recent === false} onClick={() => setRecent(false)}>
                  No
                </button>
              </div>
            </fieldset>
            <fieldset className="ue-q">
              <legend>Showers, baseboards, or stove have visible buildup?</legend>
              <div className="ue-yn">
                <button type="button" aria-pressed={buildup === true} onClick={() => setBuildup(true)}>
                  Yes
                </button>
                <button type="button" aria-pressed={buildup === false} onClick={() => setBuildup(false)}>
                  No
                </button>
              </div>
            </fieldset>
            {helperAnswered ? (
              <div className="ue-rec" role="status">
                <p className="ue-rec-title">
                  {recommended === "DEEP" ? "A Deep Clean fits your home best." : "A Standard clean fits your home."}
                </p>
                <p className="ue-rec-copy">
                  {recommended === "DEEP"
                    ? biweeklyPct > 0
                      ? `Start with a Deep Reset ($${estimate.deepClean}), then keep it maintained bi-weekly at $${estimate.standardBiweekly}/visit (${biweeklyPct}% off).`
                      : `Start with a Deep Reset ($${estimate.deepClean}), then keep it maintained bi-weekly at $${estimate.standardBiweekly}/visit.`
                    : biweeklyPct > 0
                      ? `Keep it fresh bi-weekly at $${estimate.standardBiweekly}/visit (${biweeklyPct}% off) after your first clean.`
                      : `Keep it fresh bi-weekly at $${estimate.standardBiweekly}/visit after your first clean.`}
                </p>
                <div className="ue-rec-actions">
                  {home.service !== recommended ? (
                    <button type="button" onClick={() => update({ service: recommended })}>
                      {recommended === "DEEP" ? "Switch to Deep Clean" : "Switch to Standard"}
                    </button>
                  ) : null}
                  {activeFrequency !== "BIWEEKLY" ? (
                    <button type="button" onClick={() => update({ frequency: "BIWEEKLY" })}>
                      Add bi-weekly upkeep
                    </button>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>
        </details>
      ) : null}

      {home.addons.length > 0 ? (
        <p className="ue-addons">
          Add-ons carried to booking: {home.addons.map(addonLabel).join(", ")}. Priced there by quantity.
        </p>
      ) : null}

      <div className="ue-total">
        <div className="ue-price-block" aria-live="polite">
          <div className="ue-price-line">
            <span className="ue-price" data-testid="unified-estimator-price">
              ${visitOne}
            </span>
            <span className="ue-price-note">
              {recurringRate !== null ? "Visit 1 flat rate" : "flat rate"}
            </span>
          </div>
          {recurringRate !== null ? (
            <p className="ue-visit2">
              Visit 2+ ${recurringRate}/visit{recurringPct > 0 ? ` (${recurringPct}% off)` : ""}
            </p>
          ) : (
            <p className="ue-visit2">Est. crew time {estimate.hoursByService[home.service]}</p>
          )}
        </div>
        <div className="ue-cta-wrap">
          {bookingBase ? (
            <Suspense
              fallback={
                <a href={staticHref} className={ctaClass}>
                  {ctaLabel}
                </a>
              }
            >
              <BookingPortalLink
                baseUrl={bookingBase}
                service={portalName}
                beds={String(home.beds)}
                baths={String(home.baths)}
                sqft={String(home.sqft)}
                frequency={bookingFrequency}
                addons={home.addons}
                zip={home.zip || undefined}
                city={city}
                sourcePage={pathname}
                ctaLocation={source}
                label={ctaLabel}
                showIcon={false}
                className={ctaClass}
              />
            </Suspense>
          ) : (
            <Link href="/contact" className={ctaClass}>
              {ctaLabel}
            </Link>
          )}
        </div>
      </div>
      <div className="ue-foot-row">
        <p className="ue-fine ue-terms">
          $0 due today. Free cancel or reschedule up to 24 hours before (50% after).
        </p>
        <div className="ue-foot-actions">
          <button
            type="button"
            className="ue-text-quote-btn"
            data-testid="estimator-text-quote-toggle"
            aria-expanded={quoteOpen}
            onClick={() => {
              setQuoteOpen((prev) => !prev);
              setLeadError("");
            }}
          >
            {quoteOpen ? "Hide quote form" : "Text me this quote"}
          </button>
          <ShareQuoteButton
            service={home.service}
            beds={home.beds}
            baths={home.baths}
            sqft={home.sqft}
            zip={home.zip || referralHints.resolvedZip}
            freq={bookingFrequency}
            refCode={referralHints.ref}
            hood={referralHints.hood}
            day={referralHints.day}
            className="ue-share-btn"
          />
        </div>
      </div>

      {quoteOpen ? (
        <div className="ue-quote-drawer" data-clarity-mask="true">
          {leadSent ? (
            <p className="ue-quote-sent" role="status">
              Got it. We received your ${visitOne} {portalName.toLowerCase()} estimate and will follow up shortly during business hours.
            </p>
          ) : (
            <form className="ue-quote-form" onSubmit={handleQuoteSubmit} noValidate>
              <div className="ue-quote-grid">
                <label className="ue-quote-field">
                  <span>Your name</span>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    placeholder="First and last name"
                  />
                </label>
                <label className="ue-quote-field">
                  <span>Phone number</span>
                  <input
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    inputMode="tel"
                    required
                    value={leadPhone}
                    onChange={(e) => setLeadPhone(e.target.value)}
                    placeholder="(559) 555-0199"
                  />
                </label>
                <label className="ue-quote-field">
                  <span>ZIP code (optional)</span>
                  <input
                    type="text"
                    name="zip"
                    autoComplete="postal-code"
                    inputMode="numeric"
                    maxLength={5}
                    value={leadZip || home.zip}
                    onChange={(e) => setLeadZip(e.target.value.replace(/\D/g, "").slice(0, 5))}
                    placeholder="93720"
                  />
                </label>
                <label className="ue-quote-field">
                  <span>Email (optional)</span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </label>
              </div>
              <label className="ue-quote-consent">
                <input
                  type="checkbox"
                  checked={leadSmsOptIn}
                  onChange={(e) => setLeadSmsOptIn(e.target.checked)}
                />
                <span>{QUOTE_SMS_DISCLOSURE}</span>
              </label>
              {leadError ? (
                <p className="ue-quote-error" role="alert">
                  {leadError}
                </p>
              ) : null}
              <button type="submit" className="ue-quote-submit" disabled={leadSubmitting}>
                {leadSubmitting ? "Sending..." : `Send my $${visitOne} quote`}
              </button>
            </form>
          )}
        </div>
      ) : null}
    </div>
  );
}
