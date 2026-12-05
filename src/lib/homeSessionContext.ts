// Cross-route home context for the organic pages. One tab-scoped record in
// sessionStorage ("nsc-home-v1") keeps the visitor's service, home size,
// recurring choice, add-ons and ZIP in sync across the home page, service
// pages, city pages and /book-now so nobody is asked twice. It carries no
// identity, consent, price or booking authority.

export const HOME_SESSION_KEY = "nsc-home-v1";
export const HOME_SESSION_EVENT = "nsc-home-v1:change";

export type HomeSessionService = "STANDARD" | "DEEP" | "MOVE_OUT";
export type HomeSessionFrequency = "ONE_TIME" | "WEEKLY" | "BIWEEKLY" | "MONTHLY";

export interface HomeSessionContext {
  service: HomeSessionService;
  beds: number;
  baths: number;
  sqft: number;
  frequency: HomeSessionFrequency;
  addons: string[];
  zip: string;
}

export const HOME_BEDS_MIN = 0;
export const HOME_BEDS_MAX = 7;
export const HOME_BATHS_MIN = 1;
export const HOME_BATHS_MAX = 6;
export const HOME_SQFT_MIN = 600;
export const HOME_SQFT_MAX = 5400;
export const HOME_SQFT_STEP = 100;

// Fresno default home: 3 bed / 2 bath / 1,500 sq ft, one-time Standard.
export const HOME_SESSION_DEFAULTS: HomeSessionContext = {
  service: "STANDARD",
  beds: 3,
  baths: 2,
  sqft: 1500,
  frequency: "ONE_TIME",
  addons: [],
  zip: "",
};

const SERVICES: readonly HomeSessionService[] = ["STANDARD", "DEEP", "MOVE_OUT"];
const FREQUENCIES: readonly HomeSessionFrequency[] = ["ONE_TIME", "WEEKLY", "BIWEEKLY", "MONTHLY"];
const ADDON_SLUG = /^[a-z][a-z0-9_]{1,47}$/;

function clampInt(value: unknown, min: number, max: number): number | undefined {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) return undefined;
  return Math.min(max, Math.max(min, Math.round(n)));
}

/** Validates an untrusted record; unknown or out-of-range fields are dropped. */
export function sanitizeHomeSession(raw: unknown): Partial<HomeSessionContext> {
  if (!raw || typeof raw !== "object") return {};
  const r = raw as Record<string, unknown>;
  const out: Partial<HomeSessionContext> = {};
  if (typeof r.service === "string" && (SERVICES as readonly string[]).includes(r.service)) {
    out.service = r.service as HomeSessionService;
  }
  const beds = clampInt(r.beds, HOME_BEDS_MIN, HOME_BEDS_MAX);
  if (beds !== undefined) out.beds = beds;
  const baths = clampInt(r.baths, HOME_BATHS_MIN, HOME_BATHS_MAX);
  if (baths !== undefined) out.baths = baths;
  const sqft = clampInt(r.sqft, HOME_SQFT_MIN, HOME_SQFT_MAX);
  if (sqft !== undefined) out.sqft = sqft;
  if (typeof r.frequency === "string" && (FREQUENCIES as readonly string[]).includes(r.frequency)) {
    out.frequency = r.frequency as HomeSessionFrequency;
  }
  if (Array.isArray(r.addons)) {
    out.addons = Array.from(
      new Set(
        r.addons.filter((slug): slug is string => typeof slug === "string" && ADDON_SLUG.test(slug)),
      ),
    ).slice(0, 12);
  }
  if (typeof r.zip === "string") {
    const zip = r.zip.trim();
    if (/^\d{5}$/.test(zip)) out.zip = zip;
  }
  return out;
}

export function readHomeSession(): Partial<HomeSessionContext> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(HOME_SESSION_KEY);
    return raw ? sanitizeHomeSession(JSON.parse(raw)) : {};
  } catch {
    return {};
  }
}

/** Merges a patch into the stored record and tells same-tab listeners. */
export function writeHomeSession(patch: Partial<HomeSessionContext>): void {
  if (typeof window === "undefined") return;
  try {
    const next = { ...readHomeSession(), ...sanitizeHomeSession(patch) };
    window.sessionStorage.setItem(HOME_SESSION_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(HOME_SESSION_EVENT, { detail: next }));
  } catch {
    // Storage can be blocked; the estimator keeps working from memory.
  }
}

export function subscribeHomeSession(listener: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === HOME_SESSION_KEY) listener();
  };
  window.addEventListener(HOME_SESSION_EVENT, listener);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(HOME_SESSION_EVENT, listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** Booking-portal handoff values for the stored context. */
export const HOME_FREQUENCY_SLUG: Record<HomeSessionFrequency, string> = {
  ONE_TIME: "one-time",
  WEEKLY: "weekly",
  BIWEEKLY: "bi-weekly",
  MONTHLY: "monthly",
};

export const HOME_SERVICE_PORTAL_NAME: Record<HomeSessionService, string> = {
  STANDARD: "Standard recurring cleaning",
  DEEP: "Deep cleaning",
  MOVE_OUT: "Move-in / move-out cleaning",
};
