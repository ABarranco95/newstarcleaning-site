import {
  applyReferralHintsToSearchParams,
  resolveZipWithNeighborhoodHint,
} from "@/lib/bookingUrlHints";

// Private customer details travel only in memory, after an accepted lead and
// an explicit click. Paid-price clicks may send home inputs and allowlisted attribution,
// without a lead. Keep this wire contract in sync with Apex booking-prefill.
export const PREFILL_CHANNEL = "nsc.booking-prefill.v1";
export const PREFILL_VERSION = 1;
export const PREFILL_PARAM = "nsc_prefill";
export const SITE_ORIGINS = ["https://newstarcleaning.com", "https://www.newstarcleaning.com"] as const;
export const BOOKING_ORIGINS = ["https://book.newstarcleaning.com", "https://apex-crm-abarranco95-s-team.vercel.app"] as const;
export const CUSTOMER_FIELDS = ["name", "email", "phone", "city", "zip", "market", "service", "frequency", "bedrooms", "bathrooms", "squareFeet", "propertyType", "condition", "message", "timeline", "requestedDate", "contactPreference"] as const;
export const BOOKING_ATTRIBUTION_FIELDS = ["gclid", "gbraid", "wbraid", "fbclid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "firstLandingPage", "firstReferrer", "nsinternal", "funnelSessionId"] as const;
export const URL_BOOKING_ATTRIBUTION_KEYS = ["gclid", "gbraid", "wbraid", "fbclid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "funnelSessionId"] as const;
type BookingAttribution = Partial<Record<typeof BOOKING_ATTRIBUTION_FIELDS[number], string>>;
export type BookingPrefillPayload = Readonly<Partial<Record<typeof CUSTOMER_FIELDS[number], string>> & BookingAttribution & { moveOutAddons?: readonly string[] }>;

/** Match Apex's attribution allowlist and limits; never spread a capture record. */
export function bookingAttributionSnapshot(record: Record<string, unknown>): Readonly<BookingAttribution> {
  const snapshot: BookingAttribution = {};
  for (const field of BOOKING_ATTRIBUTION_FIELDS) {
    const value = record[field];
    const max = field === "firstLandingPage" || field === "firstReferrer" ? 2048 : 512;
    if (typeof value === "string" && value.trim() && value.trim().length <= max) snapshot[field] = value.trim();
  }
  return Object.freeze(snapshot);
}
export type PrefillSendStatus = "waiting" | "sent" | "applied" | "review" | "rejected" | "blocked" | "unsupported" | "unavailable" | "cancelled";

export function loopbackOrigin(origin: string): boolean {
  try {
    const url = new URL(origin);
    return url.origin === origin && ["http:", "https:"].includes(url.protocol) && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  } catch { return false; }
}
export function allowedPrefillPair(siteOrigin: string, bookingOrigin: string): boolean {
  return (SITE_ORIGINS.some((o) => o === siteOrigin) && BOOKING_ORIGINS.some((o) => o === bookingOrigin)) ||
    (loopbackOrigin(siteOrigin) && loopbackOrigin(bookingOrigin));
}
export function validAttemptId(value: unknown): value is string {
  return typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}
export function validPayload(value: unknown): value is BookingPrefillPayload {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const obj = value as Record<string, unknown>;
  return Object.keys(obj).length > 0 && Object.entries(obj).every(([key, v]) =>
    key === "moveOutAddons" ? Array.isArray(v) && v.every((entry) => typeof entry === "string") :
      (CUSTOMER_FIELDS.some((field) => field === key) || BOOKING_ATTRIBUTION_FIELDS.some((field) => field === key)) && typeof v === "string");
}
export function isBookableIntake(service: string): boolean {
  return ["Standard recurring cleaning", "Deep cleaning", "Move-in / move-out cleaning"].includes(service);
}
/** Build from the accepted submission closure, NEVER response metadata/attribution. */
export function acceptedPrefillSnapshot(form: Record<string, unknown>, apexAccepted: boolean, customerCity: boolean): BookingPrefillPayload | null {
  if (!apexAccepted || typeof form.service !== "string" || !isBookableIntake(form.service)) return null;
  const snapshot: Partial<Record<typeof CUSTOMER_FIELDS[number], string>> & { moveOutAddons?: readonly string[] } = {};
  for (const field of CUSTOMER_FIELDS) {
    if (field === "city" && !customerCity) continue; // campaign/default city is not a home location
    if (field === "requestedDate" && form.timeline !== "specific-deadline") continue;
    const value = form[field === "squareFeet" ? "sqft" : field];
    if (typeof value === "string" && value.trim()) snapshot[field] = value;
  }
  if (Array.isArray(form.moveOutAddons) && form.moveOutAddons.every((v) => typeof v === "string")) {
    snapshot.moveOutAddons = Object.freeze([...form.moveOutAddons]);
  }
  return Object.freeze(snapshot);
}

/** Call synchronously from the customer's click; no await before window.open. */
export function startBookingPrefill(win: Window, destination: string, snapshot: BookingPrefillPayload, onStatus: (status: PrefillSendStatus) => void): () => void {
  let url: URL;
  try { url = new URL(destination); } catch { onStatus("unsupported"); return () => {}; }
  if (!allowedPrefillPair(win.location.origin, url.origin) || !["/book", "/book/"].includes(url.pathname) || url.username || url.password || !validPayload(snapshot)) {
    onStatus("unsupported"); return () => {};
  }
  let attemptId: string;
  try { attemptId = win.crypto.randomUUID(); } catch { onStatus("unavailable"); return () => {}; }
  url.searchParams.set(PREFILL_PARAM, attemptId);
  if (validAttemptId(snapshot.funnelSessionId)) url.searchParams.set("funnelSessionId", snapshot.funnelSessionId);
  let child: Window | null = null;
  let payload: BookingPrefillPayload | null = snapshot;
  let sent = false;
  let done = false;
  const cleanup = () => {
    done = true;
    payload = null;
    child = null;
    win.removeEventListener("message", receive);
    win.removeEventListener("pagehide", cancel);
  };
  const cancel = () => { if (!done) { cleanup(); onStatus("cancelled"); } };
  const receive = (event: MessageEvent) => {
    if (done || event.source !== child || event.origin !== url.origin || !child || child.closed) return;
    const data = event.data;
    if (!data || data.channel !== PREFILL_CHANNEL || data.version !== PREFILL_VERSION || data.attemptId !== attemptId) return;
    if (data.type === "request" && Object.keys(data).sort().join() === "attemptId,channel,type,version" && !sent && payload) {
      sent = true;
      try {
        child.postMessage({ channel: PREFILL_CHANNEL, version: PREFILL_VERSION, attemptId, type: "payload", payload }, url.origin);
        payload = null; // never resend, including after a lost ACK
        onStatus("sent");
      } catch { cleanup(); onStatus("unavailable"); }
    } else if (data.type === "ack" && sent && Object.keys(data).sort().join() === "attemptId,channel,status,type,version" && ["applied", "review", "rejected"].includes(data.status)) {
      const status = data.status as PrefillSendStatus;
      cleanup();
      onStatus(status);
    }
  };
  win.addEventListener("message", receive);
  win.addEventListener("pagehide", cancel);
  onStatus("waiting");
  try {
    child = win.open(url.toString(), "_blank");
    if (!child || child.closed) { cleanup(); onStatus("blocked"); }
  } catch { cleanup(); onStatus("blocked"); }
  return cancel;
}

const EXACT_URL_ADDON_MAP: Record<string, string> = {
  "Inside oven": "inside_oven",
  inside_oven: "inside_oven",
  "Inside refrigerator": "inside_fridge",
  inside_fridge: "inside_fridge",
};

export function mapUrlBookingAddons(addons?: readonly string[]): string | undefined {
  if (!Array.isArray(addons) || addons.length === 0) return undefined;
  const mapped = Array.from(
    new Set(
      addons.flatMap((item) => {
        const key = typeof item === "string" ? item.trim() : "";
        return Object.prototype.hasOwnProperty.call(EXACT_URL_ADDON_MAP, key)
          ? [EXACT_URL_ADDON_MAP[key]]
          : [];
      }),
    ),
  );
  return mapped.length > 0 ? mapped.join(",") : undefined;
}

export function bookableUrlSqft(value?: string): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  if (/^\d+$/.test(trimmed)) {
    const num = Number(trimmed);
    return num >= 100 && num < 3500 ? trimmed : undefined;
  }
  if (trimmed === "under-1000") return "850";
  const bandMatch = /^(\d{4})-\d{4}$/.exec(trimmed);
  if (bandMatch) {
    const min = Number(bandMatch[1]);
    if (min >= 1000 && min < 3500) return String(min);
  }
  return undefined;
}

const HANDOFF_TOKEN_PATTERN = /^[A-Za-z0-9._-]{20,1024}$/;

export function validHandoffToken(value: unknown): value is string {
  return typeof value === "string" && HANDOFF_TOKEN_PATTERN.test(value);
}

export function normalizeBookingTier(value: unknown): "complete" | "essentials" | undefined {
  if (typeof value !== "string") return undefined;
  const normalized = value.trim().toLowerCase();
  if (normalized === "complete" || normalized === "essentials") {
    return normalized;
  }
  return undefined;
}

export function buildPaidBookingTargetUrl(
  destination: string,
  input: {
    service?: string;
    bedrooms?: string;
    bathrooms?: string;
    squareFeet?: string;
    zip?: string;
    frequency?: string;
    moveOutAddons?: readonly string[];
    tier?: string;
    handoffToken?: string;
    ref?: string;
    hood?: string;
    day?: string;
    internal?: boolean;
    unlocked?: boolean;
    attribution?: Readonly<BookingAttribution>;
  },
): string {
  const url = new URL(destination);
  for (const key of [
    "zip",
    "nsc_zip",
    "market",
    "nsc_market",
    "nsc_service",
    "nsc_sqft",
    "nsc_beds",
    "nsc_baths",
    "nsc_frequency",
    "nsc_addons",
    "nsc_tier",
    "nsc_ht",
    "nsc_unlocked",
    "nsinternal",
    "ref",
    "nsc_ref",
    "hood",
    "nsc_hood",
    "day",
    "nsc_day",
    ...URL_BOOKING_ATTRIBUTION_KEYS,
  ]) {
    url.searchParams.delete(key);
  }
  const cleanZip = resolveZipWithNeighborhoodHint(input.zip, input.hood);
  if (cleanZip) {
    url.searchParams.set("zip", cleanZip);
    url.searchParams.set("nsc_zip", cleanZip);
  }
  applyReferralHintsToSearchParams(url.searchParams, {
    ref: input.ref,
    hood: input.hood,
    day: input.day,
  });
  url.searchParams.set("market", "fresno");
  url.searchParams.set("nsc_market", "fresno");
  if (input.unlocked) {
    url.searchParams.set("nsc_unlocked", "1");
  }
  if (validHandoffToken(input.handoffToken)) {
    url.searchParams.set("nsc_ht", input.handoffToken);
  } else {
    url.searchParams.delete("nsc_ht");
  }
  const normalizedTier = normalizeBookingTier(input.tier);
  if (normalizedTier) {
    url.searchParams.set("nsc_tier", normalizedTier);
  }
  if (input.service?.trim()) {
    url.searchParams.set("nsc_service", input.service.trim());
  }
  const resolvedSqft = bookableUrlSqft(input.squareFeet);
  if (resolvedSqft) {
    url.searchParams.set("nsc_sqft", resolvedSqft);
  }
  if (input.bedrooms?.trim() && /^\d+$/.test(input.bedrooms.trim())) {
    url.searchParams.set("nsc_beds", input.bedrooms.trim());
  }
  if (input.bathrooms?.trim() && /^\d+(?:\.5)?$/.test(input.bathrooms.trim())) {
    url.searchParams.set("nsc_baths", input.bathrooms.trim());
  }
  url.searchParams.set("nsc_frequency", input.frequency?.trim() || "one-time");
  const mappedAddons = mapUrlBookingAddons(input.moveOutAddons);
  if (mappedAddons) {
    url.searchParams.set("nsc_addons", mappedAddons);
  }
  if (input.attribution) {
    for (const key of URL_BOOKING_ATTRIBUTION_KEYS) {
      const value = input.attribution[key];
      if (value) url.searchParams.set(key, value);
    }
  }
  if (input.internal || input.attribution?.nsinternal === "1") {
    url.searchParams.set("nsinternal", "1");
  }
  return url.toString();
}

export function shouldNavigateSameTabOnMobile(win: Window): boolean {
  try {
    if (typeof win.location?.assign !== "function") return false;
    const narrowViewport = typeof win.innerWidth === "number" && win.innerWidth > 0 && win.innerWidth < 768;
    const coarsePointer = typeof win.matchMedia === "function" && Boolean(win.matchMedia("(pointer: coarse)")?.matches);
    return narrowViewport || coarsePointer;
  } catch {
    return false;
  }
}

export function navigatePaidBookingSameTab(win: Window, targetUrl: string): string {
  const url = new URL(targetUrl);
  let handoffId = "";
  try {
    handoffId = typeof win.crypto?.randomUUID === "function" ? win.crypto.randomUUID() : "";
  } catch {
    handoffId = "";
  }
  if (handoffId) url.searchParams.set("nsc_handoff", handoffId);
  win.location.assign(url.toString());
  return handoffId;
}
