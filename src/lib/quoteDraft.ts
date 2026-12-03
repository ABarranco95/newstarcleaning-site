"use client";

import { useSyncExternalStore } from "react";

// Shared price-first draft. Both placements on one page read and write the same
// service, ZIP and home answers, so nobody is asked twice.
export type QuoteDraft = {
  service: string;
  zip: string;
  bedrooms: string;
  bathrooms: string;
  size: string;
};

const INITIAL: QuoteDraft = {
  service: "Standard recurring cleaning",
  zip: "",
  bedrooms: "3",
  bathrooms: "2",
  size: "1500-1999",
};

let draft: QuoteDraft = INITIAL;
let draftPath: string | null = null;
let homeEntered = false;
let formStartClaimed = false;
const listeners = new Set<() => void>();
const emittedPrices = new Set<string>();

function emit() {
  for (const listener of listeners) listener();
}

export function subscribeQuoteDraft(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export type QuoteDraftDefaults = Partial<
  Pick<QuoteDraft, "service" | "bedrooms" | "bathrooms" | "size">
>;

const initialDraftCache = new Map<string, QuoteDraft>();

// A service or cost-guide page pins its own defaults, so the server renders those
// values immediately instead of flashing Standard 3/2 until hydration.
function initialDraft(defaults?: string | QuoteDraftDefaults): QuoteDraft {
  const opts: QuoteDraftDefaults =
    typeof defaults === "string" ? { service: defaults } : defaults ?? {};
  const service = opts.service || INITIAL.service;
  const bedrooms = opts.bedrooms || INITIAL.bedrooms;
  const bathrooms = opts.bathrooms || INITIAL.bathrooms;
  const size = opts.size || INITIAL.size;
  if (
    service === INITIAL.service &&
    bedrooms === INITIAL.bedrooms &&
    bathrooms === INITIAL.bathrooms &&
    size === INITIAL.size
  ) {
    return INITIAL;
  }
  const cacheKey = `${service}|${bedrooms}|${bathrooms}|${size}`;
  let cached = initialDraftCache.get(cacheKey);
  if (!cached) {
    cached = { ...INITIAL, service, bedrooms, bathrooms, size };
    initialDraftCache.set(cacheKey, cached);
  }
  return cached;
}

export function readQuoteDraft(
  pathname: string,
  defaults?: string | QuoteDraftDefaults,
): QuoteDraft {
  return draftPath === pathname ? draft : initialDraft(defaults);
}

export function serverQuoteDraft(defaults?: string | QuoteDraftDefaults): QuoteDraft {
  return initialDraft(defaults);
}

/** First caller wins; page-level defaults (pinned service, ?zip=) apply once per page. */
export function ensureQuoteDraft(pathname: string, init: Partial<QuoteDraft>) {
  if (draftPath === pathname) return;
  draftPath = pathname;
  homeEntered = false;
  formStartClaimed = false;
  emittedPrices.clear();
  const next = { ...INITIAL };
  for (const key of Object.keys(init) as Array<keyof QuoteDraft>) {
    if (init[key]) next[key] = init[key] as string;
  }
  draft = next;
  emit();
}

export function updateQuoteDraft(patch: Partial<QuoteDraft>) {
  if (patch.zip !== undefined || patch.bedrooms !== undefined || patch.bathrooms !== undefined || patch.size !== undefined) {
    homeEntered = true;
  }
  draft = { ...draft, ...patch };
  emit();
}

// Only actual visitor edits establish a known home. The price tool's initial
// 3/2 sample must not become a personalized booking when nothing was entered.
export function readBookingHome(): QuoteDraft | null {
  return homeEntered ? draft : null;
}

export function useBookingHome(): QuoteDraft | null {
  return useSyncExternalStore(subscribeQuoteDraft, readBookingHome, () => null);
}

/** One price_view per distinct price per page load, across both placements. */
export function claimPriceView(key: string): boolean {
  if (!key || emittedPrices.has(key)) return false;
  emittedPrices.add(key);
  return true;
}

/** quote_form_start fires once per page load across both placements. */
export function claimFormStart(): boolean {
  if (formStartClaimed) return false;
  formStartClaimed = true;
  return true;
}

export function useQuoteDraft(
  pathname: string,
  defaults?: string | QuoteDraftDefaults,
): QuoteDraft {
  return useSyncExternalStore(
    subscribeQuoteDraft,
    () => readQuoteDraft(pathname, defaults),
    () => serverQuoteDraft(defaults),
  );
}
