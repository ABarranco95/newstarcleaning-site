import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import ts from "typescript";
import { jsx } from "react/jsx-runtime";

const source = readFileSync("src/components/BookingPortalLink.tsx", "utf8");
const emitted = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2020 },
}).outputText;
const runtimeModule = { exports: {} };
let params = new URLSearchParams();
let stored = {};
let sequence = 0;
const events = [];
let knownHome = null;
const genericTransfers = [];
const genericMobileAssigned = [];
let genericMobileMode = false;
const marketsModule = { exports: {} };
vm.runInNewContext(ts.transpileModule(readFileSync("src/lib/markets.ts", "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, { module: marketsModule, exports: marketsModule.exports, URL, process: { env: {} } });
const homeQuoteContextModule = { exports: {} };
vm.runInNewContext(ts.transpileModule(readFileSync("src/lib/homeQuoteContext.ts", "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, { module: homeQuoteContextModule, exports: homeQuoteContextModule.exports, URLSearchParams });
const urlHintsModule = { exports: {} };
let sessionStore = new Map();
const referralWindow = {
  get innerWidth() { return genericMobileMode ? 390 : 1280; },
  crypto: { randomUUID: () => "44444444-4444-4444-8444-444444444444" },
  location: {
    origin: "https://newstarcleaning.com",
    pathname: "/google-ads",
    search: "",
    assign: (nextUrl) => genericMobileAssigned.push(nextUrl),
  },
  localStorage: { getItem: () => null },
  sessionStorage: {
    getItem: (key) => sessionStore.get(key) ?? null,
    setItem: (key, val) => sessionStore.set(key, String(val)),
  },
};
vm.runInNewContext(ts.transpileModule(readFileSync("src/lib/bookingUrlHints.ts", "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, {
  module: urlHintsModule,
  exports: urlHintsModule.exports,
  URL,
  URLSearchParams,
  window: referralWindow,
  require(name) {
    if (name === "@/lib/markets") return marketsModule.exports;
    throw new Error(`Unexpected bookingUrlHints dependency: ${name}`);
  },
});
const genericPrefillModule = { exports: {} };
vm.runInNewContext(ts.transpileModule(readFileSync("src/lib/bookingPrefill.ts", "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, {
  module: genericPrefillModule,
  exports: genericPrefillModule.exports,
  URL,
  URLSearchParams,
  require(name) {
    if (name === "@/lib/bookingUrlHints") return urlHintsModule.exports;
    throw new Error(`Unexpected bookingPrefill dependency: ${name}`);
  },
});
vm.runInNewContext(emitted, {
  module: runtimeModule,
  exports: runtimeModule.exports,
  URL,
  window: referralWindow,
  require(name) {
    if (name === "react/jsx-runtime") return { jsx, jsxs: jsx };
    if (name === "react") return {
      useMemo: (fn) => fn(),
      useEffect() {},
      useRef: (current) => ({ current }),
      useState: (initial) => [typeof initial === "function" ? initial() : initial, () => {}],
    };
    if (name === "next/link") return { default: "Link", __esModule: true };
    if (name === "next/navigation") return { useSearchParams: () => params };
    if (name === "@/lib/attribution") return { readFirstPaidTouch: () => stored, captureFirstPaidTouch: () => stored };
    if (name === "@/lib/conversionTracking") return { trackFunnelEvent: (event, payload) => events.push({ event, payload }), paidSessionId: () => "11111111-1111-4111-8111-111111111111" };
    if (name === "@/lib/submissionId") return { createSubmissionId: () => `handoff-test-${++sequence}` };
    if (name === "@/lib/markets") return marketsModule.exports;
    if (name === "@/lib/quoteDraft") return { useBookingHome: () => knownHome };
    if (name === "@/lib/homeQuoteContext") return homeQuoteContextModule.exports;
    if (name === "@/lib/bookingPrefill") return {
      ...genericPrefillModule.exports,
      startBookingPrefill: (_win, destination, snapshot) => {
        genericTransfers.push({ destination, snapshot });
        return () => {};
      },
    };
    if (name === "@/lib/bookingUrlHints") return urlHintsModule.exports;
    if (name === "@/components/MarketProvider") return { useMarket: (id) => marketsModule.exports.markets[id || "fresno"] };
    throw new Error(`Unexpected booking-link dependency: ${name}`);
  },
});
const render = runtimeModule.exports.default;
let checks = 0;
function check(condition, message) { assert(condition, message); checks++; }

// An explicit booking CTA must not send the visitor or attribution to a foreign host.
for (const baseUrl of ['https://booking.example.test/book', 'https://book.sevenoakscleaning.com/book', 'https://book.newstarcleaning.com/other', 'http://book.newstarcleaning.com/book', 'not-a-url']) {
  const link = render({ baseUrl, service: 'Deep cleaning', zip: '93720' });
  check(link.props.href === '/#quote' && !link.props.onClick, 'Unapproved destination must remain on the local quote path without transmitting data');
}
const clean = render({ baseUrl: 'https://book.newstarcleaning.com/book?phone=excluded&name=excluded&email=excluded&nsc_ht=excluded#excluded' });
check(!clean.props.href.includes('excluded'), 'configured query strings may not carry customer data, an old token or fragment');
for (const [service, city, frequency] of [
  ["Deep cleaning", "Clovis", undefined],
  ["Move-in / move-out cleaning", "Fresno", undefined],
  ["Standard recurring cleaning", "Madera", "bi-weekly"],
  [undefined, undefined, undefined],
]) {
  params = new URLSearchParams("utm_source=google&gclid=current-test&name=DO_NOT_FORWARD&phone=DO_NOT_FORWARD&email=DO_NOT_FORWARD");
  stored = { gclid: "stored-test", utm_campaign: "saved-test", fbclid: "saved-social-test" };
  const anchor = render({ baseUrl: "https://book.newstarcleaning.com/book", service, city, frequency, sourcePage: "/google-ads", ctaLocation: "test" });
  const url = new URL(anchor.props.href);
  check(anchor.type === "a" && !anchor.props.target, "booking uses an ordinary same-tab anchor; modifier-click remains browser-native");
  check(url.pathname === "/book" && url.origin === "https://book.newstarcleaning.com", "configured booking destination is unchanged");
  check(url.searchParams.get("gclid") === "current-test" && url.searchParams.get("utm_campaign") === "saved-test" && url.searchParams.get("fbclid") === "saved-social-test", "current campaign attribution wins, missing first-touch values survive");
  check(url.searchParams.get("nsc_service") === (service || null) && url.searchParams.get("nsc_city") === (city || null) && url.searchParams.get("nsc_frequency") === (frequency || null), "service/city/frequency are carried exactly, not guessed");
  check(!["name", "phone", "email", "nsc_handoff"].some((key) => url.searchParams.has(key)), "personal query values are excluded; handoff is not minted at render time");
  const event = { currentTarget: { href: anchor.props.href } };
  const before = events.length;
  anchor.props.onClick(event);
  const clicked = new URL(event.currentTarget.href);
  check(clicked.searchParams.get("nsc_handoff") === events.at(-1).payload.handoffId, "navigation and handoff event share the click-time correlation ID");
  check(events.length === before + 2 && events.at(-2).event === "booking_cta_click" && events.at(-1).event === "booking_handoff_started", "one click emits diagnostic click/start events only, never booking completion");
  check(clicked.searchParams.get("nsc_service") === (service || null) && clicked.searchParams.get("gclid") === "current-test", "click-time stamping preserves known context and attribution");
}
const portalModule = { exports: {} };
params = new URLSearchParams("zip=93711&market=fresno");
const regionalLink = render({ baseUrl: "https://book.newstarcleaning.com/book?zip=93711", service: "Deep cleaning", zip: "93720", sqft: "1500", bedrooms: "3", bathrooms: "2" });
const regionalUrl = new URL(regionalLink.props.href);
check(["zip", "nsc_zip"].every(key => regionalUrl.searchParams.get(key) === "93720") && ["market", "nsc_market"].every(key => regionalUrl.searchParams.get(key) === "fresno") && regionalUrl.searchParams.get("nsc_sqft") === "1500" && regionalUrl.searchParams.get("nsc_beds") === "3" && regionalUrl.searchParams.get("nsc_baths") === "2", "explicit ZIP, home size, and Fresno market reach ordinary booking URLs in canonical and legacy hint fields");
const bookingEnv = { NEXT_PUBLIC_DIRECT_BOOKING_URL: "" };
vm.runInNewContext(ts.transpileModule(readFileSync("src/lib/bookingPortal.ts", "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText, { module: portalModule, exports: portalModule.exports, URL, process: { env: bookingEnv } });
for (const [configured, expected] of [
  ["https://apex-crm-abarranco95-s-team.vercel.app/book?utm_source=site#schedule", "https://book.newstarcleaning.com/book?utm_source=site#schedule"],
  ["https://apex-crm-abarranco95-s-team.vercel.app/book/", "https://book.newstarcleaning.com/book/"],
  ["https://book.newstarcleaning.com/book", "https://book.newstarcleaning.com/book"],
  ["https://booking.example.test/book?source=custom", "https://booking.example.test/book?source=custom"],
  ["https://apex-crm-abarranco95-s-team.vercel.app/custom", "https://apex-crm-abarranco95-s-team.vercel.app/custom"],
  ["", null], ["http://booking.example.test/book", null],
  ["https://fixture-user:fixture-pass@booking.example.test/book", null],
  ["https://newstarcleaning.bookingkoala.com/book", null],
]) {
  bookingEnv.NEXT_PUBLIC_DIRECT_BOOKING_URL = configured;
  check(portalModule.exports.resolveDirectBookingUrl() === expected, "known Apex wizard uses verified branded host; other configuration and safety guards remain intact");
}

const form = readFileSync("src/components/PriceLeadForm.tsx", "utf8");
const organicPage = ts.createSourceFile("book-now/page.tsx", readFileSync("src/app/book-now/page.tsx", "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
const organicForms = [];
const duplicateQuickQuote = [];
function collectOrganicForms(node) {
  if ((ts.isJsxSelfClosingElement(node) || ts.isJsxOpeningElement(node)) && node.tagName.getText(organicPage) === "PricePicker") organicForms.push(node);
  if ((ts.isJsxSelfClosingElement(node) || ts.isJsxOpeningElement(node)) && node.tagName.getText(organicPage) === "QuickQuoteForm") duplicateQuickQuote.push(node);
  ts.forEachChild(node, collectOrganicForms);
}
collectOrganicForms(organicPage);
check(organicForms.length === 1 && duplicateQuickQuote.length === 0 && organicForms.every(node => node.attributes.properties.some(attr =>
  ts.isJsxAttribute(attr) && attr.name.getText(organicPage) === "directBookingUrl" && attr.initializer &&
  ts.isJsxExpression(attr.initializer) && attr.initializer.expression?.getText(organicPage) === "directBookingUrl"
)), "book-now renders a single hero PricePicker carrying directBookingUrl without a duplicate QuickQuoteForm");
// Success-card carryover now uses a frozen, accepted in-memory snapshot, not
// the ordinary link's URL-context props. Execute the actual snapshot contract
// rather than pinning the retired submittedFrequency hook/source string.
const prefillModule = { exports: {} };
vm.runInNewContext(ts.transpileModule(readFileSync("src/lib/bookingPrefill.ts", "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText, {
  module: prefillModule,
  exports: prefillModule.exports,
  URL,
  URLSearchParams,
  require(name) {
    if (name === "@/lib/bookingUrlHints") return urlHintsModule.exports;
    throw new Error(`Unexpected bookingPrefill dependency: ${name}`);
  },
});
for (const frequency of ["weekly", "bi-weekly", "monthly"]) {
  const submitted = { service: "Standard recurring cleaning", frequency, city: "Clovis", sqft: "1500-1999" };
  const snapshot = prefillModule.exports.acceptedPrefillSnapshot(submitted, true, true);
  check(snapshot.frequency === frequency && Object.isFrozen(snapshot), "accepted recurring frequency survives in the frozen private snapshot");
  submitted.frequency = "changed-after-submit";
  check(snapshot.frequency === frequency, "later form edits cannot change accepted recurring frequency");
  check(prefillModule.exports.acceptedPrefillSnapshot(submitted, false, true) === null, "unaccepted request cannot yield a carryover snapshot");
}
check(form.includes("acceptedPrefillSnapshot({ ...formForSnapshot, ...location }, true, false)") && form.includes("acceptedSnapshot: apexAccepted ? submittedSnapshot : null"), "success snapshot comes from the submitted customer/location closure and is acceptance-gated");
check(form.includes("<BookingPrefillLink baseUrl={resolvedBookingUrl} snapshot={sent.acceptedSnapshot}") && form.includes("onRelease={() => setSent((current) => current ? { ...current, acceptedSnapshot: null } : current)}"), "success card passes frequency privately and releases the snapshot after transfer");
check(form.includes("Request a walkthrough") && form.includes("Get a quote") && form.includes("Text me this quote") && !form.includes("Get my price"), "the lead submit describes a quote request, not instant pricing");
check(form.includes("data.metadata?.apex?.success === true") && form.includes("buildQuoteSmsConsent(smsOptIn, postedContactPreference, source)"), "Apex acceptance and optional-consent contract remain in place");

const prefill = prefillModule.exports;
const regionalSnapshot = prefill.acceptedPrefillSnapshot({ service: "Deep cleaning", zip: "93720", market: "fresno", city: "Clovis" }, true, false);
check(regionalSnapshot.zip === "93720" && regionalSnapshot.market === "fresno" && !regionalSnapshot.city && prefill.validPayload(regionalSnapshot), "ZIP/market survive privately without promoting a campaign city to the customer's address");
const emptyMove = prefill.acceptedPrefillSnapshot({ service: "Move-in / move-out cleaning", moveOutAddons: [] }, true, true);
check(Array.isArray(emptyMove.moveOutAddons) && emptyMove.moveOutAddons.length === 0 && Object.isFrozen(emptyMove.moveOutAddons), "explicit empty Move extras survive as a frozen Essentials selection");
check(!Object.hasOwn(prefill.acceptedPrefillSnapshot({ service: "Move-in / move-out cleaning" }, true, true), "moveOutAddons"), "omitted Move extras remain omitted, not silently changed to Essentials");
const attributionInput = Object.fromEntries(prefill.BOOKING_ATTRIBUTION_FIELDS.map(field => [field, ` ${field}-fixture `]));
const attribution = prefill.bookingAttributionSnapshot({ ...attributionInput, name: "excluded", smsConsent: "excluded", totalPrice: "1", capturedAt: "excluded" });
check(Object.keys(attribution).sort().join() === prefill.BOOKING_ATTRIBUTION_FIELDS.slice().sort().join() && attribution.fbclid === "fbclid-fixture" && Object.isFrozen(attribution), "booking attribution includes Apex's exact allowlist (including fbclid), never identity, consent, price or capture metadata");
check(Object.values(attribution).every(value => !value.startsWith(" ") && !value.endsWith(" ")), "booking attribution trims values");
check(Object.keys(prefill.bookingAttributionSnapshot({ gclid: "x".repeat(513), utm_source: "  ", firstReferrer: "x".repeat(2049), nsinternal: 1 })).length === 0, "blank, non-string and overlength attribution is dropped, not truncated");
check(prefill.bookingAttributionSnapshot({ gclid: "x".repeat(512), firstLandingPage: "x".repeat(2048) }).firstLandingPage.length === 2048, "Apex's attribution boundary lengths survive");
check(prefill.validPayload({ service: "Deep cleaning", ...attribution }) && !prefill.validPayload({ service: "Deep cleaning", price: "1" }) && !prefill.validPayload({ gclid: 123 }), "transport accepts string attribution without accepting arbitrary authority or non-string fields");

// Execute each paid click with the real allowlist; transport is an inert
// boundary here. Browser proof separately exercises real origin/nonce/ACK.
let paidInternal = false;
let paidCustomSearch = "";
let storageInternal = false;
let storageBlocked = false;
const transfers = [];
const paidModule = { exports: {} };
vm.runInNewContext(ts.transpileModule(readFileSync("src/components/PaidPriceBookingButton.tsx", "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2020 },
}).outputText, {
  module: paidModule, exports: paidModule.exports, URL, URLSearchParams,
  window: { location: { origin: "https://newstarcleaning.com", pathname: "/google-ads", get search() { return paidCustomSearch || (paidInternal ? "?nsinternal=1" : ""); } }, localStorage: { getItem() { if (storageBlocked) throw new Error("blocked"); return storageInternal ? "1" : null; } } },
  require(name) {
    if (name === "react/jsx-runtime") return { jsx, jsxs: jsx };
    if (name === "react") return { useEffect() {}, useRef: current => ({ current }), useState: initial => [typeof initial === "function" ? initial() : initial, () => {}] };
    if (name === "@/lib/bookingPrefill") return { ...prefill, startBookingPrefill: (_win, destination, snapshot) => { transfers.push({ destination, snapshot }); return () => {}; } };
    if (name === "@/lib/attribution") return { captureFirstPaidTouch: () => ({ ...attributionInput, name: "excluded" }) };
    if (name === "@/lib/conversionTracking") return { paidSessionId: () => "11111111-1111-4111-8111-111111111111", completedHome: () => ({}), trackFunnelEvent: (event, payload) => events.push({ event, payload }) };
    if (name === "@/lib/bookingUrlHints") return urlHintsModule.exports;
    throw new Error(`Unexpected paid booking dependency: ${name}`);
  },
});
for (const service of ["Deep cleaning", "Standard recurring cleaning", "Move-in / move-out cleaning"]) {
  for (const mode of ["external", "url", "storage", "blocked-storage"]) {
    paidInternal = mode === "url" || mode === "blocked-storage";
    storageInternal = mode === "storage";
    storageBlocked = mode === "blocked-storage";
    const tree = paidModule.exports.default({ baseUrl: "https://book.newstarcleaning.com/book?name=excluded&gclid=excluded", service, bedrooms: "3", bathrooms: "2", squareFeet: "1500", zip: "93720", primary: true });
    const button = tree.props.children[0];
    const count = transfers.length;
    check(button.props.type === "button" && button.props.className.includes("qf-submit") && JSON.stringify(button.props.children).includes("Pick your day & exact price") && transfers.length === count, "priced booking is the primary non-submit action with exact range-honest label; rendering does not open booking");
    button.props.onClick();
    const { destination, snapshot } = transfers.at(-1);
    const url = new URL(destination);
    const allowedUrlKeys = ["nsinternal", "zip", "nsc_zip", "market", "nsc_market", "nsc_service", "nsc_sqft", "nsc_beds", "nsc_baths", "nsc_frequency", "gclid", "gbraid", "wbraid", "fbclid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "funnelSessionId"];
    check(transfers.length === count + 1 && url.searchParams.get("nsinternal") === (mode === "external" ? null : "1") && url.searchParams.get("zip") === "93720" && url.searchParams.get("nsc_zip") === "93720" && url.searchParams.get("nsc_sqft") === "1500" && url.searchParams.get("nsc_beds") === "3" && url.searchParams.get("nsc_baths") === "2" && url.searchParams.get("nsc_frequency") === "one-time" && url.searchParams.get("nsc_service") === service && url.searchParams.get("market") === "fresno" && url.searchParams.get("gclid") === "gclid-fixture" && url.searchParams.get("fbclid") === "fbclid-fixture" && url.searchParams.get("funnelSessionId") === "11111111-1111-4111-8111-111111111111" && [...url.searchParams.keys()].every(key => allowedUrlKeys.includes(key)) && !["name", "phone", "email", "smsConsent"].some(key => url.searchParams.has(key)), "explicit click carries all 6 deterministic nsc_* home hints, allowlisted attribution (incl. fbclid) and internal exclusion, never PII");
    check(snapshot.service === service && snapshot.squareFeet === "1500" && snapshot.frequency === "one-time" && snapshot.condition === "normal" && snapshot.gclid === "gclid-fixture" && snapshot.fbclid === "fbclid-fixture" && !snapshot.name && !snapshot.smsConsent, "paid prefill keeps home pricing defaults and allowlisted attribution only");
    check(snapshot.funnelSessionId === "11111111-1111-4111-8111-111111111111", "paid prefill carries the originating journey session");
    check(snapshot.zip === "93720" && snapshot.market === "fresno" && prefill.validPayload(snapshot), "paid private prefill carries the priced ZIP/market in an accepted wire shape");
    check(service === "Move-in / move-out cleaning" ? Array.isArray(snapshot.moveOutAddons) && snapshot.moveOutAddons.length === 0 : !Object.hasOwn(snapshot, "moveOutAddons"), "Move alone explicitly requests Essentials with empty extras");
    check(events.at(-1).event === "booking_cta_click" && events.at(-1).payload.ctaLocation === "paid_live_price", "paid click retains the diagnostic funnel event, not a lead conversion");
  }
}
const assignedUrls = [];
const mobilePaidModule = { exports: {} };
vm.runInNewContext(ts.transpileModule(readFileSync("src/components/PaidPriceBookingButton.tsx", "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2020 },
}).outputText, {
  module: mobilePaidModule, exports: mobilePaidModule.exports, URL, URLSearchParams,
  window: {
    innerWidth: 390,
    crypto: { randomUUID: () => "22222222-2222-4222-8222-222222222222" },
    location: { origin: "https://newstarcleaning.com", pathname: "/google-ads", search: "", assign: (nextUrl) => assignedUrls.push(nextUrl) },
    localStorage: { getItem: () => null },
  },
  require(name) {
    if (name === "react/jsx-runtime") return { jsx, jsxs: jsx };
    if (name === "react") return { useEffect() {}, useRef: current => ({ current }), useState: initial => [typeof initial === "function" ? initial() : initial, () => {}] };
    if (name === "@/lib/bookingPrefill") return prefill;
    if (name === "@/lib/attribution") return { captureFirstPaidTouch: () => ({ ...attributionInput, name: "excluded" }) };
    if (name === "@/lib/conversionTracking") return { paidSessionId: () => "11111111-1111-4111-8111-111111111111", completedHome: () => ({}), trackFunnelEvent: (event, payload) => events.push({ event, payload }) };
    if (name === "@/lib/bookingUrlHints") return urlHintsModule.exports;
    throw new Error(`Unexpected paid booking dependency: ${name}`);
  },
});
const mobileTree = mobilePaidModule.exports.default({ baseUrl: "https://book.newstarcleaning.com/book", service: "Deep cleaning", bedrooms: "4", bathrooms: "2.5", squareFeet: "2000", zip: "93720", primary: true });
mobileTree.props.children[0].props.onClick();
check(assignedUrls.length === 1, "mobile viewport navigates in the same tab via window.location.assign instead of opening a fragile _blank popup");
const mobileUrl = new URL(assignedUrls[0]);
check(mobileUrl.searchParams.get("nsc_beds") === "4" && mobileUrl.searchParams.get("nsc_baths") === "2.5" && mobileUrl.searchParams.get("nsc_sqft") === "2000" && mobileUrl.searchParams.get("nsc_zip") === "93720" && mobileUrl.searchParams.get("nsc_service") === "Deep cleaning" && mobileUrl.searchParams.get("nsc_frequency") === "one-time" && mobileUrl.searchParams.get("nsc_handoff") === "22222222-2222-4222-8222-222222222222" && !mobileUrl.searchParams.has("nsc_prefill"), "mobile same-tab handoff carries all 6 deterministic nsc_* home hints + handoff correlation without a dead opener nonce");

// Verify Step-2 success card BookingPrefillLink carries non-PII nsc_* + mapped nsc_addons
// in BOTH startBookingPrefill targetUrl AND the fallback BookingPortalLink (even after onRelease).
const prefillLinkTransfers = [];
const prefillLinkAssigned = [];
let prefillLinkMobile = false;
let prefillLinkSearch = "";
const prefillLinkModule = { exports: {} };
vm.runInNewContext(ts.transpileModule(readFileSync("src/components/BookingPrefillLink.tsx", "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
}).outputText, {
  module: prefillLinkModule,
  exports: prefillLinkModule.exports,
  URL,
  process: { env: { NEXT_PUBLIC_BOOKING_PREFILL_ENABLED: "true" } },
  window: {
    get innerWidth() { return prefillLinkMobile ? 390 : 1280; },
    crypto: { randomUUID: () => "33333333-3333-4333-8333-333333333333" },
    location: {
      origin: "https://newstarcleaning.com",
      pathname: "/google-ads",
      get search() { return prefillLinkSearch; },
      assign: (nextUrl) => prefillLinkAssigned.push(nextUrl),
    },
  },
  require(name) {
    if (name === "react/jsx-runtime") return { jsx, jsxs: jsx };
    if (name === "react") return {
      Suspense: ({ children }) => children,
      useEffect() {},
      useRef: (current) => ({ current }),
      useState: (initial) => [typeof initial === "function" ? initial() : initial, () => {}],
    };
    if (name === "@/components/BookingPortalLink") return { default: (props) => render(props), __esModule: true };
    if (name === "@/lib/bookingUrlHints") return urlHintsModule.exports;
    if (name === "@/lib/bookingPrefill") return {
      ...prefill,
      startBookingPrefill: (_win, destination, snap, onStatus) => {
        prefillLinkTransfers.push({ destination, snapshot: snap });
        onStatus("sent");
        return () => {};
      },
    };
    throw new Error(`Unexpected BookingPrefillLink dependency: ${name}`);
  },
});
const submittedLeadSnapshot = Object.freeze({
  ...prefill.acceptedPrefillSnapshot({
    name: "Sarah Private",
    phone: "559-555-0199",
    email: "sarah@example.invalid",
    city: "Fresno",
    zip: "93720",
    market: "fresno",
    service: "Move-in / move-out cleaning",
    frequency: "one-time",
    bedrooms: "4",
    bathrooms: "2.5",
    sqft: "2000-2499",
    moveOutAddons: ["Inside oven", "Inside refrigerator", "Heavy Blind Cleaning"],
  }, true, true),
  gclid: "step2-gclid",
  fbclid: "step2-fbclid",
  funnelSessionId: "11111111-1111-4111-8111-111111111111",
});
let released = false;
const prefillCard = prefillLinkModule.exports.default({
  baseUrl: "https://book.newstarcleaning.com/book",
  snapshot: submittedLeadSnapshot,
  onRelease: () => { released = true; },
});
const prefillChildren = [prefillCard.props.children].flat();
const prefillButton = prefillChildren[0];
const fallbackPortalElement = prefillChildren.at(-1).props.children;
const fallbackAnchor = fallbackPortalElement.type(fallbackPortalElement.props);
const fallbackUrl = new URL(fallbackAnchor.props.href);
check(
  fallbackUrl.searchParams.get("nsc_service") === "Move-in / move-out cleaning" &&
  fallbackUrl.searchParams.get("nsc_zip") === "93720" &&
  fallbackUrl.searchParams.get("nsc_beds") === "4" &&
  fallbackUrl.searchParams.get("nsc_baths") === "2.5" &&
  fallbackUrl.searchParams.get("nsc_sqft") === "2000" &&
  fallbackUrl.searchParams.get("nsc_frequency") === "one-time" &&
  fallbackUrl.searchParams.get("nsc_addons") === "inside_oven,inside_fridge" &&
  !["name", "phone", "email", "nsc_city"].some((key) => fallbackUrl.searchParams.has(key)),
  "Step-2 fallback BookingPortalLink carries non-PII home hints + mapped oven/fridge nsc_addons without PII",
);
prefillButton.props.onClick();
check(released === true && prefillLinkTransfers.length === 1, "desktop Step-2 prefill launches with full snapshot and releases PII after send");
const step2DesktopUrl = new URL(prefillLinkTransfers[0].destination);
check(
  step2DesktopUrl.searchParams.get("nsc_service") === "Move-in / move-out cleaning" &&
  step2DesktopUrl.searchParams.get("nsc_zip") === "93720" &&
  step2DesktopUrl.searchParams.get("nsc_beds") === "4" &&
  step2DesktopUrl.searchParams.get("nsc_baths") === "2.5" &&
  step2DesktopUrl.searchParams.get("nsc_sqft") === "2000" &&
  step2DesktopUrl.searchParams.get("nsc_frequency") === "one-time" &&
  step2DesktopUrl.searchParams.get("nsc_addons") === "inside_oven,inside_fridge" &&
  step2DesktopUrl.searchParams.get("gclid") === "step2-gclid" &&
  step2DesktopUrl.searchParams.get("fbclid") === "step2-fbclid" &&
  !["name", "phone", "email", "city", "nsc_city", "smsConsent"].some((key) => step2DesktopUrl.searchParams.has(key)),
  "Step-2 startBookingPrefill targetUrl includes non-PII nsc_* hints + mapped nsc_addons + attribution so stripped opener/Referer still hydrates /book",
);
prefillLinkMobile = true;
let mobileReleased = false;
const mobilePrefillCard = prefillLinkModule.exports.default({
  baseUrl: "https://book.newstarcleaning.com/book",
  snapshot: submittedLeadSnapshot,
  onRelease: () => { mobileReleased = true; },
});
[mobilePrefillCard.props.children].flat()[0].props.onClick();
check(mobileReleased === true && prefillLinkAssigned.length === 1, "mobile Step-2 prefill releases PII and navigates same-tab cleanly");
const step2MobileUrl = new URL(prefillLinkAssigned[0]);
check(
  step2MobileUrl.searchParams.get("nsc_beds") === "4" &&
  step2MobileUrl.searchParams.get("nsc_baths") === "2.5" &&
  step2MobileUrl.searchParams.get("nsc_sqft") === "2000" &&
  step2MobileUrl.searchParams.get("nsc_zip") === "93720" &&
  step2MobileUrl.searchParams.get("nsc_addons") === "inside_oven,inside_fridge" &&
  step2MobileUrl.searchParams.get("nsc_handoff") === "33333333-3333-4333-8333-333333333333" &&
  !["name", "phone", "email", "nsc_prefill"].some((key) => step2MobileUrl.searchParams.has(key)),
  "mobile Step-2 same-tab navigation carries all non-PII hints + mapped nsc_addons with zero PII",
);

check(form.includes("Text me this quote") && /<PaidPriceBookingButton[^>]*\sprimary\b/.test(form) && !form.includes("primary={false}"), "the price step offers booking as the primary action and text as the outline action");

// --- Same-Street Neighbor Drop (?ref=NSC-...&hood=...&day=...) Carryover & Corridor ZIP Mapping ---
const hints = urlHintsModule.exports;
const expectedCorridors = [
  ["woodward-park", "93720", "Woodward Park"],
  ["copper-river", "93730", "Copper River"],
  ["harlan-ranch", "93619", "Harlan Ranch"],
  ["tesoro-viejo", "93636", "Tesoro Viejo"],
  ["old-fig-garden", "93704", "Old Fig Garden"],
  ["bullard", "93711", "Bullard"],
  ["clovis", "93611", "Clovis"],
];
for (const [slug, expectedZip, expectedLabel] of expectedCorridors) {
  const parsed = hints.parseReferralUrlHints(`?ref=nsc-sara-2525&hood=${slug}&day=thu`);
  check(
    parsed.ref === "NSC-SARA-2525" &&
    parsed.hood === slug &&
    parsed.day === "thu" &&
    parsed.resolvedZip === expectedZip &&
    parsed.neighborhoodLabel === expectedLabel &&
    hints.formatNeighborInviteBadge({ ref: parsed.ref, hood: parsed.hood, zip: parsed.resolvedZip }) ===
      `${expectedLabel} Neighbor Invite Applied: $25 off your first cleaning (Code NSC-SARA-2525)`,
    `hood=${slug} maps deterministically to ${expectedZip} (${expectedLabel}) and renders exact Neighbor Invite badge`,
  );
  // Explicit zip param always overrides hood fallback while preserving hood/ref/day.
  const explicitOverride = hints.parseReferralUrlHints(`?ref=NSC-TEST-99&hood=${slug}&zip=93704&day=mon`);
  check(
    explicitOverride.explicitZip === "93704" && explicitOverride.resolvedZip === "93704" && explicitOverride.hood === slug,
    `explicit zip=93704 takes precedence over hood=${slug} fallback`,
  );
}
for (const dayCode of ["mon", "tue", "wed", "thu", "fri", "sat"]) {
  check(hints.normalizeReferralDay(dayCode) === dayCode, `referral weekday ${dayCode} validates cleanly`);
}
check(
  hints.normalizeReferralCode("INVALID-25") === undefined &&
  hints.normalizeReferralCode("<script>alert(1)</script>") === undefined &&
  hints.normalizeReferralDay("sun") === undefined &&
  hints.formatNeighborInviteBadge({ ref: "NOT-NSC", hood: "woodward-park" }) === null,
  "malformed referral codes and unsupported days fail closed",
);

// BookingPortalLink carries ref/hood/day straight to book.newstarcleaning.com/book and maps hood -> zip when zip omitted
sessionStore.clear();
params = new URLSearchParams("ref=nsc-sara-2525&hood=woodward-park&day=thu");
const neighborPortalAnchor = render({
  baseUrl: "https://book.newstarcleaning.com/book",
  service: "Deep cleaning",
  sourcePage: "/cleaning-services-woodward-park",
  ctaLocation: "neighbor_test",
});
const neighborPortalUrl = new URL(neighborPortalAnchor.props.href);
check(
  neighborPortalUrl.searchParams.get("ref") === "NSC-SARA-2525" &&
  neighborPortalUrl.searchParams.get("hood") === "woodward-park" &&
  neighborPortalUrl.searchParams.get("day") === "thu" &&
  neighborPortalUrl.searchParams.get("zip") === "93720" &&
  neighborPortalUrl.searchParams.get("nsc_zip") === "93720",
  "BookingPortalLink maps hood=woodward-park -> 93720 and passes ref, hood, and day straight through",
);
const neighborClickEvent = { currentTarget: { href: neighborPortalAnchor.props.href } };
neighborPortalAnchor.props.onClick(neighborClickEvent);
const clickedNeighborUrl = new URL(neighborClickEvent.currentTarget.href);
check(
  clickedNeighborUrl.searchParams.get("ref") === "NSC-SARA-2525" &&
  clickedNeighborUrl.searchParams.get("hood") === "woodward-park" &&
  clickedNeighborUrl.searchParams.get("day") === "thu" &&
  clickedNeighborUrl.searchParams.get("zip") === "93720" &&
  Boolean(clickedNeighborUrl.searchParams.get("nsc_handoff")),
  "BookingPortalLink click stamping preserves ref, hood, day, and mapped 93720 alongside nsc_handoff",
);

// Session carryover across internal navigation when next page URL has no query params
referralWindow.location.search = "?ref=NSC-COPPER-25&hood=copper-river&day=tue";
hints.captureReferralUrlHints();
referralWindow.location.search = "";
params = new URLSearchParams("");
const afterInternalNavAnchor = render({
  baseUrl: "https://book.newstarcleaning.com/book",
  service: "Standard recurring cleaning",
  sourcePage: "/book-now",
  ctaLocation: "internal_nav_test",
});
const navClickEvent = { currentTarget: { href: afterInternalNavAnchor.props.href } };
afterInternalNavAnchor.props.onClick(navClickEvent);
const afterNavUrl = new URL(navClickEvent.currentTarget.href);
check(
  afterNavUrl.searchParams.get("ref") === "NSC-COPPER-25" &&
  afterNavUrl.searchParams.get("hood") === "copper-river" &&
  afterNavUrl.searchParams.get("day") === "tue" &&
  afterNavUrl.searchParams.get("zip") === "93730" &&
  afterNavUrl.searchParams.get("nsc_zip") === "93730",
  "sessionStorage referral carryover preserves ref, hood, day, and mapped 93730 across internal navigation",
);
sessionStore.clear();

// PaidPriceBookingButton + BookingPrefillLink carry ref, hood, day + mapped ZIP straight to /book while keeping postMessage payload Apex-valid
paidInternal = false;
paidCustomSearch = "?ref=NSC-HARLAN-25&hood=harlan-ranch&day=fri";
const referralPaidTree = paidModule.exports.default({
  baseUrl: "https://book.newstarcleaning.com/book",
  service: "Deep cleaning",
  bedrooms: "4",
  bathrooms: "2.5",
  squareFeet: "2000",
  primary: true,
});
referralPaidTree.props.children[0].props.onClick();
const { destination: referralPaidDest, snapshot: referralPaidSnap } = transfers.at(-1);
const referralPaidUrl = new URL(referralPaidDest);
check(
  referralPaidUrl.searchParams.get("ref") === "NSC-HARLAN-25" &&
  referralPaidUrl.searchParams.get("hood") === "harlan-ranch" &&
  referralPaidUrl.searchParams.get("day") === "fri" &&
  referralPaidUrl.searchParams.get("zip") === "93619" &&
  referralPaidUrl.searchParams.get("nsc_zip") === "93619" &&
  referralPaidSnap.zip === "93619" &&
  prefill.validPayload(referralPaidSnap),
  "PaidPriceBookingButton maps hood=harlan-ranch -> 93619, carries ref/hood/day in booking URL, and keeps Apex postMessage payload valid",
);
paidCustomSearch = "";

prefillLinkMobile = false;
prefillLinkSearch = "?ref=NSC-TESORO-25&hood=tesoro-viejo&day=wed";
const referralStep2Snapshot = Object.freeze({
  ...prefill.acceptedPrefillSnapshot({
    name: "Neighbor Test",
    phone: "559-555-0188",
    service: "Deep cleaning",
    frequency: "one-time",
    bedrooms: "3",
    bathrooms: "2",
    sqft: "1500-1999",
    market: "fresno",
  }, true, false),
});
const referralStep2Card = prefillLinkModule.exports.default({
  baseUrl: "https://book.newstarcleaning.com/book",
  snapshot: referralStep2Snapshot,
  onRelease: () => {},
});
[referralStep2Card.props.children].flat()[0].props.onClick();
const step2ReferralUrl = new URL(prefillLinkTransfers.at(-1).destination);
check(
  step2ReferralUrl.searchParams.get("ref") === "NSC-TESORO-25" &&
  step2ReferralUrl.searchParams.get("hood") === "tesoro-viejo" &&
  step2ReferralUrl.searchParams.get("day") === "wed" &&
  step2ReferralUrl.searchParams.get("zip") === "93636" &&
  step2ReferralUrl.searchParams.get("nsc_zip") === "93636" &&
  prefill.validPayload(prefillLinkTransfers.at(-1).snapshot),
  "Step-2 BookingPrefillLink carries ref/hood/day + mapped 93636 straight to /book",
);
prefillLinkSearch = "";

// --- Stranded t_2eed2223 upgrade: PricePicker edits (useBookingHome) carry into BookingPortalLink while keeping 27017ca attribution + mobile same-tab handoff ---
const draftModule = { exports: {} };
vm.runInNewContext(ts.transpileModule(readFileSync("src/lib/quoteDraft.ts", "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, {
  module: draftModule,
  exports: draftModule.exports,
  require(name) {
    if (name === "react") return { useSyncExternalStore: (_sub, read) => read() };
    throw new Error(`Unexpected quoteDraft dependency: ${name}`);
  },
});
const draft = draftModule.exports;
check(draft.readBookingHome() === null, "default sample 3/2 home does not count as entered before visitor edits");
draft.updateQuoteDraft({ service: "Deep cleaning", zip: "93720", bedrooms: "4", bathrooms: "2.5", size: "2000-2499" });
knownHome = draft.readBookingHome();
stored = { fbclid: "meta-fbclid-123", utm_medium: "paid_social" };
params = new URLSearchParams("gclid=test-gclid");
const editedAnchor = render({ baseUrl: "https://book.newstarcleaning.com/book", city: "Madera" });
const editedHref = new URL(editedAnchor.props.href);
check(
  editedHref.searchParams.get("nsc_beds") === "4" &&
  editedHref.searchParams.get("nsc_baths") === "2.5" &&
  editedHref.searchParams.get("nsc_sqft") === "2000" &&
  editedHref.searchParams.get("nsc_zip") === "93720" &&
  editedHref.searchParams.get("fbclid") === "meta-fbclid-123" &&
  !editedHref.searchParams.has("nsc_city"),
  "edited PricePicker home flows into BookingPortalLink href with fbclid/attribution intact and ZIP beating city hint",
);
let preventedDesktop = false;
editedAnchor.props.onClick({ preventDefault() { preventedDesktop = true; } });
const carriedDesktop = genericTransfers.at(-1);
const carriedDesktopUrl = new URL(carriedDesktop.destination);
check(
  preventedDesktop &&
  carriedDesktop.snapshot.bedrooms === "4" &&
  carriedDesktop.snapshot.bathrooms === "2.5" &&
  carriedDesktop.snapshot.squareFeet === "2000-2499" &&
  carriedDesktop.snapshot.zip === "93720" &&
  carriedDesktopUrl.searchParams.get("fbclid") === "meta-fbclid-123" &&
  carriedDesktopUrl.searchParams.get("nsc_beds") === "4",
  "desktop BookingPortalLink carries edited home via startBookingPrefill + buildPaidBookingTargetUrl",
);
genericMobileMode = true;
editedAnchor.props.onClick({ preventDefault() {} });
const carriedMobileUrl = new URL(genericMobileAssigned.at(-1));
check(
  carriedMobileUrl.searchParams.get("nsc_beds") === "4" &&
  carriedMobileUrl.searchParams.get("nsc_baths") === "2.5" &&
  carriedMobileUrl.searchParams.get("nsc_sqft") === "2000" &&
  carriedMobileUrl.searchParams.get("nsc_zip") === "93720" &&
  carriedMobileUrl.searchParams.get("fbclid") === "meta-fbclid-123" &&
  carriedMobileUrl.searchParams.get("nsc_handoff") === "44444444-4444-4444-8444-444444444444",
  "mobile BookingPortalLink navigates same-tab via shouldNavigateSameTabOnMobile with edited home + fbclid intact",
);
genericMobileMode = false;
const noTransferAnchor = render({ baseUrl: "https://book.newstarcleaning.com/book", transferHomeDetails: false });
const noTransferUrl = new URL(noTransferAnchor.props.href);
check(!noTransferUrl.searchParams.has("nsc_beds") && !noTransferUrl.searchParams.has("nsc_zip"), "transferHomeDetails=false escape hatch skips quoteDraft carryover");
knownHome = null;

console.log(`Booking continuity: ${checks}/${checks} checks passed (inert module tests; no network or live booking).`);
