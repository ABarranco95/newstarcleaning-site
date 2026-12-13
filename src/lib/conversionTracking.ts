"use client";

import { captureFirstPaidTouch, readFirstPaidTouch } from "@/lib/attribution";

export type FunnelEventName =
  | "landing_view"
  | "price_view"
  | "paid_landing_view"
  | "quote_cta_click"
  | "quote_form_start"
  | "quote_step_complete"
  | "quote_details_open"
  | "quote_submit_attempt"
  | "quote_validation_error"
  | "lead_submit_accepted"
  | "lead_submit_failed"
  | "booking_cta_click"
  | "booking_handoff_started"
  | "website_phone_click"
  | "website_text_click"
  | "field_focus"
  | "field_complete"
  | "section_view"
  | "sticky_cta_click"
  | "page_exit";

export type FunnelEventPayload = {
  source?: string;
  service?: string;
  city?: string;
  page?: string;
  intent?: string;
  lane?: string;
  leadType?: string;
  ctaLocation?: string;
  validationField?: string;
  phoneLocation?: string;
  handoffId?: string;
  field?: string;
  section?: string;
  lastField?: string;
  maxScrollPct?: number;
  secondsOnPage?: number;
  home?: { beds?: number; baths?: number; sqft?: number; zip?: string; service?: string; priceLowCents?: number; priceHighCents?: number };
};

type FunnelVisitContext = {
  paid: boolean;
  device: "phone" | "desktop";
  internal: boolean;
};

type FunnelDataLayerEvent = {
  event: FunnelEventName;
  lead_source: string;
  page_path?: string;
  service?: string;
  city?: string;
  intent?: string;
  lane?: string;
  lead_type?: string;
  cta_location?: string;
  validation_field?: string;
  phone_location?: string;
  handoff_id?: string;
  field?: string;
  section?: string;
  last_field?: string;
  max_scroll_pct?: number;
  seconds_on_page?: number;
  paid: boolean;
  device: "phone" | "desktop";
  internal: boolean;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

const googleTagManagerConfigured = Boolean(process.env.NEXT_PUBLIC_GTM_ID);
const googleAnalyticsId = process.env.NEXT_PUBLIC_GA_ID;
const googleAdsConversionId = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID;
const googleAdsLeadConversionLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_CONVERSION_LABEL;
const googleAdsPhoneConversionLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_PHONE_CONVERSION_LABEL;
// Two click actions Angel creates in Google Ads: Click-to-call and Click-to-text.
// Empty labels mean nothing fires, so the site ships before the Ads UI does.
// Click-to-call goes in as a Secondary action: Calls from website stays the
// primary call conversion, so bidding never counts one tap twice.
const googleAdsCallClickLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_CLICK_CONVERSION_LABEL;
const googleAdsTextClickLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_TEXT_CLICK_CONVERSION_LABEL;
const gtmGoogleAdsFormConfigured = process.env.NEXT_PUBLIC_GTM_GOOGLE_ADS_FORM_CONVERSION_CONFIGURED === "true";
const gtmGoogleAdsPhoneConfigured = process.env.NEXT_PUBLIC_GTM_GOOGLE_ADS_PHONE_CONVERSION_CONFIGURED === "true";
const clarityProjectId = process.env.NEXT_PUBLIC_CLARITY_ID?.trim();
const validClarityProjectId =
  clarityProjectId && /^[a-z0-9]{4,32}$/i.test(clarityProjectId)
    ? clarityProjectId
    : undefined;
// Public URL only. No intake secret or customer form field belongs in a beacon.
export function funnelDestination(): string | undefined {
  if (typeof window === "undefined") return undefined;
  const origin = window.location.origin;
  if (origin === "https://newstarcleaning.com" || origin === "https://www.newstarcleaning.com") return "https://book.newstarcleaning.com";
  // Unbranded previews have no verified tenant. Keep both pricing and telemetry off.
  return undefined;
}
const paidServices = new Set([
  "Standard recurring cleaning", "Deep cleaning", "Move-in / move-out cleaning",
  "Post-construction cleaning", "Office / commercial cleaning", "Not sure yet",
]);
const paidCities = new Set([
  "Fresno",
  "North Fresno",
  "Clovis",
  "Madera",
  "Madera Ranchos",
  "Tesoro Viejo",
  "Riverstone",
  "Copper River",
  "Harlan Ranch",
  "Old Fig Garden",
  "Fig Garden",
  "Woodward Park",
  "Sunnyside",
  "Loma Vista",
  "Tarpey Village",
  "Tower District",
  "Fresno-area",
]);
const paidIntents = new Set(["house", "move", "deep", "recurring", "postConstruction", "commercial"]);
const paidFields = new Set([
  "city", "bedrooms", "bathrooms", "name", "phone", "contactPreference", "smsOptIn",
  "requestedDate", "server_validation", "rate_limited", "server_error", "network", "unknown",
]);
const paidFunnelEvents = new Set<FunnelEventName>([
  "landing_view",
  "price_view",
  "paid_landing_view", "quote_cta_click", "quote_form_start", "quote_step_complete",
  "quote_details_open", "quote_submit_attempt", "quote_validation_error", "lead_submit_accepted",
  "lead_submit_failed",
  "booking_cta_click", "booking_handoff_started",
  "website_phone_click", "website_text_click", "field_focus", "field_complete",
  "section_view", "sticky_cta_click", "page_exit",
]);

const paidFormFields = new Set([
  "city", "service", "bedrooms", "bathrooms", "name", "phone", "email",
  "contactPreference", "smsOptIn", "timeline", "requestedDate", "sqft", "condition",
  "frequency", "message", "moveOutScopeConfirmed", "moveOutAddons", "organization",
  "propertyType", "commercialFrequency", "deadline", "scope", "walkthroughPreference",
]);
const paidSections = new Set([
  "hero",
  "calculator",
  "form",
  "scope",
  "offer",
  "proof",
  "comparison",
  "reviews",
  "faq",
  "footer",
]);
let internalVisit = false;
let fallbackSessionId: string | undefined;
let clarityBoundSessionId: string | undefined;
let clarityRetryScheduled = false;

export function isPaidFormField(field: string): boolean {
  return paidFormFields.has(field);
}

function bindClaritySession(sessionId: string, context: FunnelVisitContext) {
  if (typeof window === "undefined" || clarityBoundSessionId === sessionId) return;

  const apply = (): boolean => {
    if (clarityBoundSessionId === sessionId) return true;
    if (typeof window.clarity !== "function") return false;
    try {
      window.clarity("identify", sessionId, sessionId);
      window.clarity("set", "apex_session_id", sessionId);
      window.clarity("set", "traffic_type", context.paid ? "paid" : "organic");
      clarityBoundSessionId = sessionId;
      return true;
    } catch {
      return false;
    }
  };

  if (apply() || clarityRetryScheduled) return;
  clarityRetryScheduled = true;

  const retry = () => {
    if (apply() && typeof window.removeEventListener === "function") {
      window.removeEventListener("load", retry);
    }
  };

  if (typeof window.setTimeout === "function") {
    window.setTimeout(() => {
      clarityRetryScheduled = false;
      retry();
    }, 1500);
  } else {
    clarityRetryScheduled = false;
  }
  if (typeof window.addEventListener === "function") {
    window.addEventListener("load", retry, { once: true });
  }
}

function funnelVisitContext(): FunnelVisitContext {
  const attribution = captureFirstPaidTouch() || readFirstPaidTouch();
  const medium = attribution?.utm_medium?.trim().toLowerCase();
  internalVisit ||= new URLSearchParams(window.location.search).get("nsinternal") === "1";
  try {
    internalVisit ||= window.localStorage.getItem("ns_internal") === "1";
    if (internalVisit) window.localStorage.setItem("ns_internal", "1");
  } catch {
    // Keep the current visit tagged even when browser storage is blocked.
  }
  return {
    paid: Boolean(
      attribution?.gclid ||
        attribution?.gbraid ||
        attribution?.wbraid ||
        attribution?.fbclid ||
        medium === "cpc" ||
        medium === "ppc" ||
        medium === "paid" ||
        medium === "paid_search" ||
        medium === "paid-search" ||
        medium === "paid_social" ||
        medium === "paid-social" ||
        medium === "paid_retarget" ||
        medium === "paid-retarget",
    ),
    device: window.innerWidth < 768 ? "phone" : "desktop",
    internal: internalVisit,
  };
}

export function paidSessionId(): string {
  const key = "nsc_paid_funnel_session";
  try {
    const existing = window.sessionStorage.getItem(key);
    if (existing && /^[0-9a-f-]{36}$/i.test(existing)) {
      fallbackSessionId = existing;
      return existing;
    }
  } catch {
    // Restricted storage falls back to in-memory session id below.
  }
  fallbackSessionId ||= window.crypto.randomUUID();
  try {
    window.sessionStorage.setItem(key, fallbackSessionId);
  } catch {
    // Keep the stable module-scoped id even when setItem throws.
  }
  return fallbackSessionId;
}

function funnelAttribution(): Record<string, string> {
  const touch = captureFirstPaidTouch() || readFirstPaidTouch();
  const result: Record<string, string> = {};
  let searchParams: URLSearchParams | undefined;
  try {
    searchParams = new URLSearchParams(window.location.search);
  } catch {
    // Ignore malformed search strings.
  }
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "gbraid", "wbraid", "fbclid"] as const) {
    const value = touch?.[key] ?? searchParams?.get(key)?.trim();
    if (typeof value === "string" && value.length > 0 && value.length <= 200) result[key] = value;
  }
  if (validClarityProjectId) result.clarityProjectId = validClarityProjectId;
  try { const host = new URL(touch?.firstReferrer || document.referrer).hostname; if (host) result.referrerHost = host; } catch { /* no raw URL */ }
  return result;
}

export function completedHome(form: Record<string, unknown>, low?: number, high?: number): FunnelEventPayload["home"] {
  const number = (value: unknown, max: number) => typeof value === "string" && /^\d+(\.5)?$/.test(value) && Number(value) <= max ? Number(value) : undefined;
  return {
    beds: number(form.bedrooms, 10), baths: number(form.bathrooms, 15),
    sqft: typeof form.sqft === "string" && /^\d+$/.test(form.sqft) && Number(form.sqft) >= 100 && Number(form.sqft) <= 20000 ? Number(form.sqft) : undefined,
    zip: typeof form.city === "string" && /^\d{5}$/.test(form.city) ? form.city : undefined,
    service: ({ "Deep cleaning": "DEEP", "Standard recurring cleaning": "STANDARD", "Move-in / move-out cleaning": "MOVE_OUT" } as Record<string, string>)[String(form.service)],
    priceLowCents: low, priceHighCents: high,
  };
}

function sendPaidFunnelEvent(name: FunnelEventName, payload: FunnelEventPayload, context: FunnelVisitContext) {
  const validPath = /^\/(?:[a-z0-9-]+\/)*[a-z0-9-]*$/;
  const pagePath = payload.page && validPath.test(payload.page) ? payload.page : window.location.pathname;
  const apexFunnelUrl = funnelDestination();
  if (!apexFunnelUrl || !validPath.test(pagePath) || !paidFunnelEvents.has(name)) return;
  try {
    // Exact fields only. The city input can contain ZIP/address/free text, so
    // unrecognized values never leave the browser as telemetry.
    const body = JSON.stringify({
      eventName: name,
      page: pagePath,
      serviceIntent: payload.service && paidServices.has(payload.service) ? payload.service : undefined,
      city: payload.city && paidCities.has(payload.city) ? payload.city : undefined,
      intent: payload.intent && paidIntents.has(payload.intent) ? payload.intent : undefined,
      step: name === "quote_step_complete" && /^step_[123]$/.test(payload.ctaLocation ?? "") ? Number(payload.ctaLocation!.slice(-1)) : undefined,
      field: name === "quote_validation_error" || name === "lead_submit_failed"
        ? payload.validationField && paidFields.has(payload.validationField) ? payload.validationField : "unknown"
        : (name === "field_focus" || name === "field_complete") && payload.field && isPaidFormField(payload.field) ? payload.field : undefined,
      ...context,
      section: name === "section_view" && payload.section && paidSections.has(payload.section) ? payload.section : undefined,
      lastField: name === "page_exit" ? payload.lastField && isPaidFormField(payload.lastField) ? payload.lastField : "none" : undefined,
      maxScrollPct: name === "page_exit" && Number.isFinite(payload.maxScrollPct)
        ? Math.round(Math.min(100, Math.max(0, payload.maxScrollPct!)) / 10) * 10 : undefined,
      secondsOnPage: name === "page_exit" && Number.isFinite(payload.secondsOnPage)
        ? Math.min(600, Math.max(0, Math.round(payload.secondsOnPage!))) : undefined,
      sessionId: paidSessionId(),
      attribution: funnelAttribution(),
      home: name === "price_view" && payload.home
        ? { priceLowCents: payload.home.priceLowCents, priceHighCents: payload.home.priceHighCents }
        : ["quote_step_complete", "booking_cta_click", "booking_handoff_started"].includes(name) ? payload.home : undefined,
      occurredAt: new Date().toISOString(),
    });
    const url = `${apexFunnelUrl}/api/public/funnel-events`;
    // text/plain is CORS-safelisted: no preflight to lose a navigation beacon.
    if (!navigator.sendBeacon?.(url, new Blob([body], { type: "text/plain" }))) {
      void fetch(url, { method: "POST", body, keepalive: true, headers: { "Content-Type": "text/plain" } }).catch(() => {});
    }
  } catch {
    // Measurement must never interrupt a quote or conversion.
  }
}

export const googleAdsConversionReadiness = {
  form: googleTagManagerConfigured
    ? gtmGoogleAdsFormConfigured
    : Boolean(googleAdsConversionId && googleAdsLeadConversionLabel),
  phone: googleTagManagerConfigured
    ? gtmGoogleAdsPhoneConfigured
    : Boolean(googleAdsConversionId && googleAdsPhoneConversionLabel),
  callClick: Boolean(googleAdsConversionId && googleAdsCallClickLabel),
  textClick: Boolean(googleAdsConversionId && googleAdsTextClickLabel),
};

/**
 * A tel:/sms: tap is a conversion action in Google Ads, not a funnel step.
 * No-op until Angel publishes the label for that action, so a missing label
 * can never inflate the account.
 */
function fireGoogleAdsClickConversion(label: string | undefined) {
  if (!googleAdsConversionId || !label || googleTagManagerConfigured) return;
  if (typeof window.gtag !== "function") return;
  window.gtag("event", "conversion", { send_to: `${googleAdsConversionId}/${label}` });
}

function funnelEvent(
  name: FunnelEventName,
  payload: FunnelEventPayload,
  context: FunnelVisitContext,
): FunnelDataLayerEvent {
  return {
    event: name,
    lead_source: payload.source || "website",
    page_path:
      payload.page ||
      (typeof window !== "undefined" ? window.location.pathname : undefined),
    service: payload.service || undefined,
    city: payload.city || undefined,
    intent: payload.intent || undefined,
    lane: payload.lane || undefined,
    lead_type: payload.leadType || undefined,
    cta_location: payload.ctaLocation || undefined,
    validation_field: payload.validationField || undefined,
    phone_location: payload.phoneLocation || undefined,
    handoff_id: payload.handoffId || undefined,
    field: payload.field && isPaidFormField(payload.field) ? payload.field : undefined,
    section: payload.section && paidSections.has(payload.section) ? payload.section : undefined,
    last_field: payload.lastField === "none" || (payload.lastField && isPaidFormField(payload.lastField)) ? payload.lastField : undefined,
    max_scroll_pct: payload.maxScrollPct,
    seconds_on_page: payload.secondsOnPage,
    ...context,
  };
}

export function trackFunnelEvent(
  name: FunnelEventName,
  payload: FunnelEventPayload = {},
) {
  if (typeof window === "undefined") return;

  const context = funnelVisitContext();
  bindClaritySession(paidSessionId(), context);
  const event = funnelEvent(name, payload, context);
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(event);

  sendPaidFunnelEvent(name, payload, context);

  // Journey steps are diagnostics: they stay in dataLayer and go to Apex, and
  // only GA4 gets them in Google. Google Ads receives real conversions
  // (quote accepted, click-to-call, click-to-text) and nothing else.
  if (!googleTagManagerConfigured && googleAnalyticsId && typeof window.gtag === "function") {
    window.gtag("event", name, { ...event, send_to: googleAnalyticsId });
  }
}

export function trackLeadConversion(payload: FunnelEventPayload = {}) {
  if (typeof window === "undefined") return;

  trackFunnelEvent("lead_submit_accepted", payload);

  if (!googleTagManagerConfigured && typeof window.gtag === "function") {
    if (googleAnalyticsId) {
      window.gtag("event", "generate_lead", {
        send_to: googleAnalyticsId,
        event_category: "Lead",
        event_label: payload.source || "website",
        lead_type: payload.leadType || "quote_request",
        service: payload.service || undefined,
        city: payload.city || undefined,
      });
    }

    if (googleAdsConversionId && googleAdsLeadConversionLabel) {
      window.gtag("event", "conversion", {
        send_to: `${googleAdsConversionId}/${googleAdsLeadConversionLabel}`,
      });
    }
  }

  if (typeof window.fbq === "function") {
    window.fbq("track", "Lead", {
      content_name: payload.leadType || "quote_request",
      content_category: payload.service || undefined,
      city: payload.city || undefined,
    });
  }
}

export function trackWebsitePhoneClick(payload: FunnelEventPayload = {}) {
  trackFunnelEvent("website_phone_click", payload);
  fireGoogleAdsClickConversion(googleAdsCallClickLabel);
}

export function trackWebsiteTextClick(payload: FunnelEventPayload = {}) {
  trackFunnelEvent("website_text_click", payload);
  fireGoogleAdsClickConversion(googleAdsTextClickLabel);
}
