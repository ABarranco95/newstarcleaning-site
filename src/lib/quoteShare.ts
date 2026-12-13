import {
  FRESNO_SQFT_PRESETS,
  normalizeFresnoServiceParam,
  type FresnoFrequency,
  type FresnoResidentialService,
} from "@/lib/fresnoPricingEngine";
import { isLocalCity } from "@/lib/markets";
import { PAID_HOME_SIZES } from "@/lib/paidHomeSize";
import {
  applyReferralHintsToSearchParams,
  parseReferralUrlHints,
} from "@/lib/bookingUrlHints";

export interface ShareQuoteUrlInput {
  baseHref: string;
  service: string;
  beds: string | number;
  baths: string | number;
  sqft: string | number;
  zip?: string;
  freq?: string;
  ref?: string;
  hood?: string;
  day?: string;
}

export type ShareQuoteOutcome = "shared" | "copied" | "cancelled" | "failed";

const SERVICE_SLUG_BY_RESIDENTIAL: Record<FresnoResidentialService, string> = {
  STANDARD: "standard-cleaning",
  DEEP: "deep-cleaning",
  MOVE_OUT: "move-out-cleaning",
};

const FRESNO_BED_VALUES = [1, 2, 3, 4, 5, 6] as const;
const FRESNO_BATH_VALUES = [1, 1.5, 2, 2.5, 3, 3.5, 4] as const;
const DRAFT_BED_VALUES = ["1", "2", "3", "4", "5", "6+"] as const;
const DRAFT_BATH_VALUES = ["1", "1.5", "2", "2.5", "3", "3.5", "4+"] as const;

export function toCanonicalServiceSlug(raw: string): string {
  const normalized = normalizeFresnoServiceParam(raw, "STANDARD");
  return SERVICE_SLUG_BY_RESIDENTIAL[normalized];
}

export function normalizeShareFreqValue(raw: string | null | undefined): string {
  if (!raw) return "";
  const cleaned = raw.trim().toLowerCase().replace(/_/g, "-");
  if (cleaned === "weekly") return "weekly";
  if (cleaned === "biweekly" || cleaned === "bi-weekly") return "bi-weekly";
  if (cleaned === "monthly") return "monthly";
  if (cleaned === "one-time" || cleaned === "onetime") return "one-time";
  return "";
}

export function parseFresnoFrequencyParam(
  raw: string | null | undefined,
): FresnoFrequency | null {
  const normalized = normalizeShareFreqValue(raw);
  if (normalized === "weekly") return "WEEKLY";
  if (normalized === "bi-weekly") return "BIWEEKLY";
  if (normalized === "monthly") return "MONTHLY";
  if (normalized === "one-time") return "ONE_TIME";
  return null;
}

export function parseFresnoBedsParam(raw: string | null | undefined): number | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed === "6+") return 6;
  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed) || parsed < 1) return null;
  const rounded = Math.min(6, Math.max(1, Math.round(parsed)));
  return FRESNO_BED_VALUES.includes(rounded as (typeof FRESNO_BED_VALUES)[number])
    ? rounded
    : null;
}

export function parseFresnoBathsParam(raw: string | null | undefined): number | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed === "4+") return 4;
  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed) || parsed < 1) return null;
  if (parsed >= 4) return 4;
  const snapped = Math.round(parsed * 2) / 2;
  return FRESNO_BATH_VALUES.includes(snapped as (typeof FRESNO_BATH_VALUES)[number])
    ? snapped
    : null;
}

export function parseFresnoSqftPresetParam(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim().toLowerCase();
  if (!trimmed) return null;

  const directPreset = FRESNO_SQFT_PRESETS.find((preset) => preset.id === trimmed);
  if (directPreset) return directPreset.id;

  const paidBandMap: Record<string, string> = {
    "under-1000": "under-1200",
    "1000-1499": "1200-1799",
    "1500-1999": "1200-1799",
    "2000-2499": "1800-2399",
    "2500-2999": "2400-2999",
    "3000-3499": "3000-3499",
    "3500-3999": "3500-plus",
    "4000-4499": "3500-plus",
    "4500-4999": "3500-plus",
    "5000-5499": "3500-plus",
    larger: "3500-plus",
  };
  if (paidBandMap[trimmed]) return paidBandMap[trimmed];

  if (/^\d+$/.test(trimmed)) {
    const numeric = Number(trimmed);
    if (numeric < 100) return null;
    for (const preset of FRESNO_SQFT_PRESETS) {
      if (preset.max !== null && numeric <= preset.max) return preset.id;
    }
    return "3500-plus";
  }

  return null;
}

export function parseDraftBedsParam(raw: string | null | undefined): string {
  if (!raw) return "";
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if ((DRAFT_BED_VALUES as readonly string[]).includes(trimmed)) return trimmed;
  if (/^\d+$/.test(trimmed)) {
    const n = Number(trimmed);
    if (n >= 6) return "6+";
    if (n >= 1 && n <= 5) return String(n);
  }
  return "";
}

export function parseDraftBathsParam(raw: string | null | undefined): string {
  if (!raw) return "";
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if ((DRAFT_BATH_VALUES as readonly string[]).includes(trimmed)) return trimmed;
  const parsed = Number(trimmed);
  if (Number.isFinite(parsed) && parsed >= 4) return "4+";
  if (Number.isFinite(parsed) && parsed >= 1) {
    const snapped = String(Math.round(parsed * 2) / 2);
    if ((DRAFT_BATH_VALUES as readonly string[]).includes(snapped)) return snapped;
  }
  return "";
}

export function parseDraftSqftParam(raw: string | null | undefined): string {
  if (!raw) return "";
  const trimmed = raw.trim().toLowerCase();
  if (!trimmed) return "";
  if (trimmed === "not-sure") return "not-sure";

  const exactBand = PAID_HOME_SIZES.find((band) => band.value === trimmed);
  if (exactBand) return exactBand.value;

  const presetBandMap: Record<string, string> = {
    "under-1200": "1000-1499",
    "1200-1799": "1500-1999",
    "1800-2399": "2000-2499",
    "2400-2999": "2500-2999",
    "3000-3499": "3000-3499",
    "3500-plus": "3500-3999",
  };
  if (presetBandMap[trimmed]) return presetBandMap[trimmed];

  if (/^\d+$/.test(trimmed)) {
    const numeric = Number(trimmed);
    if (numeric < 100) return "";
    for (const band of PAID_HOME_SIZES) {
      if (band.max !== null && numeric <= band.max) return band.value;
    }
    return "larger";
  }

  return "";
}

/**
 * Builds a clean, PII-free shareable quote URL carrying
 * `?service=...&beds=...&baths=...&sqft=...&zip=...&freq=...` so a spouse or
 * partner opening the link sees the exact same home configuration immediately.
 */
export function buildShareQuoteUrl(input: ShareQuoteUrlInput): string {
  const current = new URL(input.baseHref || "https://newstarcleaning.com/", "https://newstarcleaning.com");
  const next = new URL(current.pathname, current.origin);

  const preservedLane = current.searchParams.get("lane");
  const preservedCity = current.searchParams.get("city");
  // Share service context, never arbitrary text smuggled into a location or lane.
  if (preservedLane && /^(?:standard|recurring|deep|move-in|move-out)(?:-cleaning)?$/.test(preservedLane)) {
    next.searchParams.set("lane", preservedLane);
  }
  if (preservedCity && /^[a-z]+(?:[ -][a-z]+)*$/i.test(preservedCity) && isLocalCity(preservedCity)) {
    next.searchParams.set("city", preservedCity);
  }

  next.searchParams.set("service", toCanonicalServiceSlug(input.service));
  next.searchParams.set("beds", String(input.beds).trim());
  next.searchParams.set("baths", String(input.baths).trim());
  next.searchParams.set("sqft", String(input.sqft).trim());

  const cleanZip = (input.zip || "").trim().match(/^\d{5}/)?.[0] || "";
  if (cleanZip) {
    next.searchParams.set("zip", cleanZip);
  }

  const cleanFreq = normalizeShareFreqValue(input.freq);
  if (cleanFreq) {
    next.searchParams.set("freq", cleanFreq);
  }

  const currentReferral = parseReferralUrlHints(current.searchParams);
  const resolvedRef = input.ref ?? currentReferral.ref;
  const resolvedHood = input.hood ?? (input.ref ? undefined : currentReferral.hood);
  const resolvedDay = input.day ?? (input.ref ? undefined : currentReferral.day);
  applyReferralHintsToSearchParams(next.searchParams, {
    ref: resolvedRef,
    hood: resolvedHood,
    day: resolvedDay,
  });

  return next.toString();
}

export function buildShareQuoteMessage(input: {
  beds: string | number;
  baths: string | number;
  url: string;
}): string {
  return `New Star Cleaning estimate for our ${String(input.beds).trim()} bed / ${String(input.baths).trim()} bath home: ${input.url}`;
}

function shouldUseNativeShare(): boolean {
  if (typeof navigator === "undefined" || typeof navigator.share !== "function") {
    return false;
  }
  const ua = navigator.userAgent || "";
  const mobileTouch =
    /Android|iPhone|iPad|iPod/i.test(ua) ||
    (typeof navigator.maxTouchPoints === "number" &&
      navigator.maxTouchPoints > 1 &&
      typeof window !== "undefined" &&
      window.innerWidth <= 1024);
  return mobileTouch;
}

async function writeUrlToClipboard(url: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(url);
      return true;
    } catch {
      // Fall through to textarea fallback below.
    }
  }
  if (typeof document === "undefined") return false;
  try {
    const textarea = document.createElement("textarea");
    textarea.value = url;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export async function shareOrCopyQuoteLink(
  input: ShareQuoteUrlInput,
): Promise<{ outcome: ShareQuoteOutcome; url: string; message: string }> {
  const url = buildShareQuoteUrl(input);
  const message = buildShareQuoteMessage({
    beds: input.beds,
    baths: input.baths,
    url,
  });

  if (shouldUseNativeShare()) {
    try {
      await navigator.share({
        title: "New Star Cleaning Estimate",
        text: message,
        url,
      });
      return { outcome: "shared", url, message };
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        return { outcome: "cancelled", url, message };
      }
      // Fall back to clipboard copy if share failed for another reason.
    }
  }

  const copied = await writeUrlToClipboard(url);
  return { outcome: copied ? "copied" : "failed", url, message };
}
