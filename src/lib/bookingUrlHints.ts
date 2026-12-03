import { normalizedZip } from "@/lib/markets";

export const NEIGHBORHOOD_CORRIDORS = {
  "woodward-park": { slug: "woodward-park", zip: "93720", label: "Woodward Park" },
  "copper-river": { slug: "copper-river", zip: "93730", label: "Copper River" },
  "harlan-ranch": { slug: "harlan-ranch", zip: "93619", label: "Harlan Ranch" },
  "tesoro-viejo": { slug: "tesoro-viejo", zip: "93636", label: "Tesoro Viejo" },
  "old-fig-garden": { slug: "old-fig-garden", zip: "93704", label: "Old Fig Garden" },
  bullard: { slug: "bullard", zip: "93711", label: "Bullard" },
  clovis: { slug: "clovis", zip: "93611", label: "Clovis" },
} as const;

export type NeighborhoodCorridorSlug = keyof typeof NEIGHBORHOOD_CORRIDORS;

export const REFERRAL_WEEKDAYS = {
  mon: "Mondays",
  tue: "Tuesdays",
  wed: "Wednesdays",
  thu: "Thursdays",
  fri: "Fridays",
  sat: "Saturdays",
} as const;

export type ReferralWeekday = keyof typeof REFERRAL_WEEKDAYS;

export interface ReferralUrlHints {
  ref?: string;
  hood?: NeighborhoodCorridorSlug;
  day?: ReferralWeekday;
  explicitZip?: string;
  resolvedZip?: string;
  neighborhoodLabel?: string;
  dayLabel?: string;
}

type SearchParamsLike = {
  get(name: string): string | null;
};

const REFERRAL_STORAGE_KEY = "newstar:neighbor-referral:v1";

const WEEKDAY_ALIASES: Record<string, ReferralWeekday> = {
  mon: "mon",
  monday: "mon",
  mondays: "mon",
  tue: "tue",
  tues: "tue",
  tuesday: "tue",
  tuesdays: "tue",
  wed: "wed",
  weds: "wed",
  wednesday: "wed",
  wednesdays: "wed",
  thu: "thu",
  thur: "thu",
  thurs: "thu",
  thursday: "thu",
  thursdays: "thu",
  fri: "fri",
  friday: "fri",
  fridays: "fri",
  sat: "sat",
  saturday: "sat",
  saturdays: "sat",
};

const ZIP_TO_NEIGHBORHOOD_LABEL: Record<string, string> = {
  "93720": "Woodward Park",
  "93730": "Copper River",
  "93619": "Harlan Ranch",
  "93636": "Tesoro Viejo",
  "93704": "Old Fig Garden",
  "93711": "Bullard",
  "93611": "Clovis",
};

export function normalizeReferralCode(raw: unknown): string | undefined {
  if (typeof raw !== "string") return undefined;
  const cleaned = raw.trim().toUpperCase();
  if (!cleaned) return undefined;
  return /^NSC-[A-Z0-9][A-Z0-9_-]{0,31}$/.test(cleaned) ? cleaned : undefined;
}

export function normalizeNeighborhoodHood(raw: unknown): NeighborhoodCorridorSlug | undefined {
  if (typeof raw !== "string") return undefined;
  const slug = raw
    .trim()
    .toLowerCase()
    .replace(/[_\s]+/g, "-");
  if (!slug) return undefined;
  return Object.prototype.hasOwnProperty.call(NEIGHBORHOOD_CORRIDORS, slug)
    ? (slug as NeighborhoodCorridorSlug)
    : undefined;
}

export function normalizeReferralDay(raw: unknown): ReferralWeekday | undefined {
  if (typeof raw !== "string") return undefined;
  const key = raw.trim().toLowerCase();
  if (!key) return undefined;
  return Object.prototype.hasOwnProperty.call(WEEKDAY_ALIASES, key)
    ? WEEKDAY_ALIASES[key]
    : undefined;
}

export function zipForNeighborhoodHood(hood: unknown): string | undefined {
  const normalized = normalizeNeighborhoodHood(hood);
  return normalized ? NEIGHBORHOOD_CORRIDORS[normalized].zip : undefined;
}

export function neighborhoodLabelForHood(hood: unknown): string | undefined {
  const normalized = normalizeNeighborhoodHood(hood);
  return normalized ? NEIGHBORHOOD_CORRIDORS[normalized].label : undefined;
}

export function neighborhoodLabelForZip(zip: unknown): string | undefined {
  const clean = normalizedZip(zip);
  if (!clean) return undefined;
  const five = clean.slice(0, 5);
  return Object.prototype.hasOwnProperty.call(ZIP_TO_NEIGHBORHOOD_LABEL, five)
    ? ZIP_TO_NEIGHBORHOOD_LABEL[five]
    : undefined;
}

export function resolveZipWithNeighborhoodHint(
  explicitZip: unknown,
  hood: unknown,
): string | undefined {
  const cleanExplicit = normalizedZip(explicitZip);
  if (cleanExplicit) return cleanExplicit.slice(0, 5);
  return zipForNeighborhoodHood(hood);
}

function toParamsReader(
  input: SearchParamsLike | string | null | undefined,
): SearchParamsLike | null {
  if (!input) return null;
  if (typeof input === "string") return new URLSearchParams(input);
  return input;
}

export function parseReferralUrlHints(
  input: SearchParamsLike | string | null | undefined,
): ReferralUrlHints {
  const params = toParamsReader(input);
  if (!params) return {};

  const ref = normalizeReferralCode(params.get("ref") ?? params.get("nsc_ref"));
  const hood = normalizeNeighborhoodHood(params.get("hood") ?? params.get("nsc_hood"));
  const day = normalizeReferralDay(params.get("day") ?? params.get("nsc_day"));
  const rawExplicitZip = normalizedZip(params.get("zip") ?? params.get("nsc_zip"));
  const explicitZip = rawExplicitZip ? rawExplicitZip.slice(0, 5) : undefined;
  const resolvedZip = explicitZip ?? zipForNeighborhoodHood(hood);
  const neighborhoodLabel =
    (hood ? NEIGHBORHOOD_CORRIDORS[hood].label : undefined) ??
    neighborhoodLabelForZip(resolvedZip);
  const dayLabel = day ? REFERRAL_WEEKDAYS[day] : undefined;

  return {
    ...(ref ? { ref } : {}),
    ...(hood ? { hood } : {}),
    ...(day ? { day } : {}),
    ...(explicitZip ? { explicitZip } : {}),
    ...(resolvedZip ? { resolvedZip } : {}),
    ...(neighborhoodLabel ? { neighborhoodLabel } : {}),
    ...(dayLabel ? { dayLabel } : {}),
  };
}

export function readStoredReferralUrlHints(): Pick<ReferralUrlHints, "ref" | "hood" | "day"> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage?.getItem(REFERRAL_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const ref = normalizeReferralCode(parsed?.ref);
    if (!ref) return {};
    const hood = normalizeNeighborhoodHood(parsed?.hood);
    const day = normalizeReferralDay(parsed?.day);
    return {
      ref,
      ...(hood ? { hood } : {}),
      ...(day ? { day } : {}),
    };
  } catch {
    return {};
  }
}

export function resolveReferralUrlHints(
  input: SearchParamsLike | string | null | undefined,
  overrides?: {
    ref?: string | null;
    hood?: string | null;
    day?: string | null;
    explicitZip?: string | null;
  },
): ReferralUrlHints {
  const fromUrl = parseReferralUrlHints(input);
  const stored = readStoredReferralUrlHints();

  const overrideRef = normalizeReferralCode(overrides?.ref);
  const overrideHood = normalizeNeighborhoodHood(overrides?.hood);
  const overrideDay = normalizeReferralDay(overrides?.day);
  const overrideZipRaw = normalizedZip(overrides?.explicitZip);
  const overrideZip = overrideZipRaw ? overrideZipRaw.slice(0, 5) : undefined;

  // If the current URL or explicit props supply a fresh NSC-* code, do not mix
  // stale hood/day values from an earlier stored referral touch.
  const hasFreshRef = Boolean(overrideRef || fromUrl.ref);
  const ref = overrideRef ?? fromUrl.ref ?? stored.ref;
  const hood = overrideHood ?? fromUrl.hood ?? (hasFreshRef ? undefined : stored.hood);
  const day = overrideDay ?? fromUrl.day ?? (hasFreshRef ? undefined : stored.day);
  const explicitZip = overrideZip ?? fromUrl.explicitZip;
  const resolvedZip = explicitZip ?? zipForNeighborhoodHood(hood);
  const neighborhoodLabel =
    (hood ? NEIGHBORHOOD_CORRIDORS[hood].label : undefined) ??
    neighborhoodLabelForZip(resolvedZip);
  const dayLabel = day ? REFERRAL_WEEKDAYS[day] : undefined;

  return {
    ...(ref ? { ref } : {}),
    ...(hood ? { hood } : {}),
    ...(day ? { day } : {}),
    ...(explicitZip ? { explicitZip } : {}),
    ...(resolvedZip ? { resolvedZip } : {}),
    ...(neighborhoodLabel ? { neighborhoodLabel } : {}),
    ...(dayLabel ? { dayLabel } : {}),
  };
}

export function captureReferralUrlHints(
  input?: SearchParamsLike | string | null,
): ReferralUrlHints {
  const source =
    input !== undefined
      ? input
      : typeof window !== "undefined"
        ? window.location.search
        : null;
  const fromUrl = parseReferralUrlHints(source);

  if (fromUrl.ref && typeof window !== "undefined") {
    try {
      window.sessionStorage?.setItem(
        REFERRAL_STORAGE_KEY,
        JSON.stringify({
          ref: fromUrl.ref,
          ...(fromUrl.hood ? { hood: fromUrl.hood } : {}),
          ...(fromUrl.day ? { day: fromUrl.day } : {}),
        }),
      );
    } catch {
      // Storage unavailability never blocks URL-hint resolution.
    }
  }

  return resolveReferralUrlHints(source);
}

export function applyReferralHintsToSearchParams(
  params: URLSearchParams,
  hints: {
    ref?: string | null;
    hood?: string | null;
    day?: string | null;
  },
): void {
  for (const key of ["ref", "nsc_ref", "hood", "nsc_hood", "day", "nsc_day"]) {
    params.delete(key);
  }
  const cleanRef = normalizeReferralCode(hints.ref);
  const cleanHood = normalizeNeighborhoodHood(hints.hood);
  const cleanDay = normalizeReferralDay(hints.day);

  if (cleanRef) params.set("ref", cleanRef);
  if (cleanHood) params.set("hood", cleanHood);
  if (cleanDay) params.set("day", cleanDay);
}

export function formatNeighborInviteBadge(input: {
  ref?: string | null;
  hood?: string | null;
  zip?: string | null;
}): string | null {
  const code = normalizeReferralCode(input.ref);
  if (!code) return null;
  const hood = normalizeNeighborhoodHood(input.hood);
  const label =
    (hood ? NEIGHBORHOOD_CORRIDORS[hood].label : undefined) ??
    neighborhoodLabelForZip(input.zip) ??
    "Fresno, Clovis & Madera";
  return `${label} Neighbor Invite Applied: $25 off your first cleaning (Code ${code}, $165/$235/$325 minimum respected)`;
}
