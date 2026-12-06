import { readFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";
import ts from "typescript";

const root = process.cwd();
const paidPage = readFileSync(path.join(root, "src/app/google-ads/GoogleAdsLandingPageClient.tsx"), "utf8");
const houseBlock = paidPage.slice(paidPage.indexOf("  house: {"), paidPage.indexOf("  move: {"));
const failures = [];
const passes = [];

function assert(condition, message) {
  (condition ? passes : failures).push(message);
}

assert(paidPage.includes('type PaidIntent = "house" | "move" | "deep" | "recurring" | "postConstruction"'), "paid intent contract includes generic house separately from recurring");
for (const intent of ["house", "recurring", "deep", "move", "postConstruction", "commercial"]) {
  assert(paidPage.includes(`${intent}: {`), `paid page defines ${intent} configuration`);
}
assert(paidPage.includes('return "house";'), "missing or unknown paid service falls back to generic house intent");
assert(!paidPage.includes('return "move";\n}'), "missing or unknown service never defaults to move intent");
assert(paidPage.includes('normalizedService.includes("recurring")'), "recurring intent requires an explicit recurring signal");
assert(!paidPage.includes('normalizedService.includes("standard") return "recurring"'), "generic standard/house intent is not silently routed to recurring");
assert(paidPage.includes('serviceDefault: "Not sure yet"'), "generic house form state remains neutral");
assert(
  paidPage.includes("House cleaning in ${city}") &&
    !paidPage.includes("without the guesswork"),
  "generic house headline matches the paid search service and dynamic city",
);
// Approved L1 price anchors replace the earlier no-price policy. Check the
// exact scoped copy on the rendered form, not merely the presence of a price.
for (const rejectedPhrase of ["normal-condition", "1/1", "without the guesswork"]) {
  assert(!houseBlock.toLowerCase().includes(rejectedPhrase), `generic house copy rejects operator jargon: ${rejectedPhrase}`);
}
assert(paidPage.includes("Reliable recurring house cleaning for"), "recurring headline remains distinct and professional");
assert(
  paidPage.includes('"near-me": "Fresno-area"') &&
    paidPage.includes('(value || "near-me")') &&
    paidPage.includes(': "near-me";'),
  "missing or unknown city uses the factual Fresno-area label instead of silently claiming Fresno",
);
assert(paidPage.includes('serviceDefault: "Deep cleaning"'), "deep intent form state matches its scope");
assert(paidPage.includes('serviceDefault: "Move-in / move-out cleaning"'), "move intent form state matches its scope");
assert(
  paidPage.includes("empty cabinet, drawer, and closet interiors") &&
    paidPage.includes("Inside the oven and refrigerator") &&
    !paidPage.includes("appliance & cabinet interiors are add-ons"),
  "move intent includes empty-cabinet scope",
);
assert(
  paidPage.includes('serviceDefault: "Post-construction cleaning"') &&
    paidPage.includes("not demo waste") &&
    paidPage.includes("a return visit is quoted separately"),
  "post-construction intent states hauling exclusion and return-visit pricing honestly",
);
assert(
  paidPage.includes("shower-detail-before.webp") &&
    paidPage.includes("vent-detail-before.webp") &&
    paidPage.includes("oven-interior-before.webp") &&
    paidPage.includes("tub-surround-before.webp") &&
    paidPage.includes("refrigerator-full-before.webp") &&
    paidPage.includes("refrigerator-detail-before.webp") &&
    paidPage.includes("Six real before-and-after results") &&
    paidPage.includes("BeforeAfterGallery"),
  "residential paid intents retain six real before-and-after proof pairs",
);
for (const removedBloat of ["PricingGuide", "SectionCard", "scopeBullets", "addonBullets", "boundaryBullets", "heroBullets"]) {
  assert(!paidPage.includes(removedBloat), `paid page removes obsolete text-wall structure: ${removedBloat}`);
}

// Execute the real page and resolver with inert form/tracking boundaries.
// No browser, build, lead submission, or external API is used by this matrix.
const require = createRequire(import.meta.url);
const jsx = require("react/jsx-runtime");
const marketsModule = { exports: {} };
vm.runInNewContext(ts.transpileModule(readFileSync(path.join(root, "src/lib/markets.ts"), "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, { exports: marketsModule.exports, module: marketsModule, URL, process: { env: {} } });
const photosModule = { exports: {} };
vm.runInNewContext(ts.transpileModule(readFileSync(path.join(root, "src/lib/realWorkPhotos.ts"), "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText, { exports: photosModule.exports, module: photosModule });
const reviewsModule = { exports: {} };
vm.runInNewContext(ts.transpileModule(readFileSync(path.join(root, "src/lib/googleReviews.ts"), "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText, { exports: reviewsModule.exports, module: reviewsModule });
const businessModule = { exports: {} };
vm.runInNewContext(ts.transpileModule(readFileSync(path.join(root, "src/lib/business.ts"), "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText, { exports: businessModule.exports, module: businessModule });
let params = new URLSearchParams();
const boundary = (name) => (props) => jsx.jsx("test-boundary", { ...props, "data-boundary": name });
const compiled = ts.transpileModule(`${paidPage}\nexports.routingTest = { detectIntent, INTENT_CONFIG };`, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  reportDiagnostics: true,
});
assert(!(compiled.diagnostics || []).some((item) => item.category === ts.DiagnosticCategory.Error), "paid page transpiles without syntax errors");
const runtimeModule = { exports: {} };
vm.runInNewContext(compiled.outputText, {
  exports: runtimeModule.exports,
  module: runtimeModule,
  process: { env: {} },
  require: (name) => {
    if (name === "react/jsx-runtime") return jsx;
    if (name === "react") return {
      useMemo: (fn) => fn(), useRef: (current) => ({ current }), useEffect: () => {},
      // Exercise the sticky CTA visible branch as well as the regular render.
      useState: (initial) => [initial === false ? true : initial, () => {}],
    };
    if (name === "next/navigation") return { useSearchParams: () => params };
    if (name === "next/image") return boundary("Image");
    if (name.startsWith("@/components/")) return boundary(name.split("/").at(-1));
    if (name === "@/lib/attribution") return { captureFirstPaidTouch: () => {} };
    if (name === "@/lib/conversionTracking") return { trackFunnelEvent: () => {} };
    // Like the other tracking boundaries, exercise this effect in the local browser run.
    if (name === "./usePaidDropOffTracking") return { usePaidDropOffTracking: () => {} };
    if (name === "@/lib/realWorkPhotos") return photosModule.exports;
    if (name === "@/lib/googleReviews") return reviewsModule.exports;
    if (name === "@/lib/markets") return marketsModule.exports;
    if (name === "@/lib/business") return businessModule.exports;
    throw new Error(`Unexpected paid dependency: ${name}`);
  },
});
const { detectIntent, INTENT_CONFIG } = runtimeModule.exports.routingTest;
const render = (service, frequency = "", directBookingUrl = "https://booking.example.test/", city = "clovis", lane = null) => {
  params = new URLSearchParams({ ...(lane ? { lane } : {}), service: service || "", frequency, city, gclid: "regression-only" });
  const nodes = [];
  const text = [];
  function visit(node) {
    if (node == null || typeof node === "boolean") return;
    if (Array.isArray(node)) return node.forEach(visit);
    if (typeof node !== "object") { text.push(String(node)); return; }
    if (typeof node.type === "function") return visit(node.type(node.props));
    nodes.push(node);
    visit(node.props?.children);
  }
  visit(runtimeModule.exports.default({ directBookingUrl, lane, service, frequency, city: params.get("city") }));
  return { nodes, text: text.join(" "), forms: nodes.filter((node) => /QuoteForm$/.test(node.props?.["data-boundary"] || "")) };
};
const commercialAliases = ["Office / commercial cleaning", "commercial-cleaning", "commercial", "office", "commercial cleaning", "office-cleaning", "  OFFICE CLEANING  ", "recurring office cleaning", "commercial deep cleaning"];
const expectedPriceLines = {
  deep: "See your deep-cleaning price for your ZIP and home. Total confirmed before you book.",
  move: "See your move-in/out price for your ZIP and home. Total confirmed before you book.",
  house: "See your house-cleaning price for your ZIP and home. Total confirmed before you book.",
  recurring: "See your recurring cleaning price for your ZIP and home. Total confirmed before you book.",
};
const expectedDefaultHeadlines = {
  deep: "Deep house cleaning in Fresno, Clovis & Madera",
  move: "Move-out & move-in cleaning in Fresno, Clovis & Madera",
  house: "House cleaning in Fresno, Clovis & Madera",
  recurring: "Reliable recurring house cleaning for Fresno, Clovis & Madera homes.",
};
const expectedClovisHeadlines = {
  deep: "Deep house cleaning in Clovis",
  move: "Move-out & move-in cleaning in Clovis",
  house: "House cleaning in Clovis",
  recurring: "Reliable recurring house cleaning for Clovis homes.",
};
const expectedDecisionReviews = { deep: "daumdatta", move: "merle-f", house: "merle-f", recurring: "daisy-m" };
for (const intent of Object.keys(INTENT_CONFIG)) {
  assert(INTENT_CONFIG[intent].priceLine === expectedPriceLines[intent], `${intent}: service-specific ZIP pricing instructions, never hardcoded prices`);
  const result = render(intent);
  assert(!/\$50|\d+%|\boff your\b|included free|ends Oct|72 hours/i.test(result.text), `${intent}: no money-off, free-add-on or urgency promise`);
  assert(!Object.hasOwn(result.forms[0].props, "offer") && !Object.hasOwn(result.forms[0].props, "recurringOffer"), `${intent}: no incentive props can reach intake`);
}
for (const [intent, priceLine] of Object.entries(expectedPriceLines)) {
  const defaultResult = render(intent, "", "https://booking.example.test/", "");
  assert(defaultResult.nodes.find((node) => node.type === "h1")?.props.children === expectedDefaultHeadlines[intent], `${intent}: default service-area H1`);
  const result = render(intent);
  const form = result.forms[0];
  assert(result.nodes.find((node) => node.type === "h1")?.props.children === expectedClovisHeadlines[intent], `${intent}: exact dynamic city H1`);
  const hero = result.nodes.find((node) => node.type === "section" && node.props["aria-labelledby"] === "paid-title");
  assert(!JSON.stringify(hero).includes('"data-boundary":"BookingPortalLink"'), `${intent}: no competing self-book exit in the hero or form`);
  assert(form.props.title === "See your price & book", `${intent}: residential card heading is booking-first ("See your price & book")`);
  assert(form.props.subtitle === priceLine && form.props.compact === true, `${intent}: approved price replaces the subtitle on the compact one-step form`);
  assert(form.props.submitLabel === "Text me this quote", `${intent}: approved price-first submit label`);
  assert(result.text.includes("Text (559) 785-2822") && result.text.includes("Mon-Sat 8am-6pm · $0 today"), `${intent}: visible hero SMS pill and hours + $0 today reassurance`);
  assert(result.text.includes("Included every visit") && result.text.includes("+$45") && result.text.includes("+$35") && result.text.includes("24-hour make-it-right promise"), `${intent}: zero-surprise scope summary renders above FAQ`);
  const call = form.props.submitAlternative;
  assert(call?.type === "a" && call.props.href === "tel:+1" + "559" + "785" + "2822" && call.props["data-phone-location"] === "paid_quote_submit" && !call.props.onClick, `${intent}: secondary call uses the customer number and existing delegated tel tracker without a duplicate click handler`);
  const proof = form.props.decisionProof;
  const reviewId = expectedDecisionReviews[intent];
  const existingReview = reviewsModule.exports.reviewsFor(intent === "house" ? "home" : intent === "recurring" ? "standard" : intent).find((review) => review.id === reviewId);
  assert(proof?.type === "figure" && proof.props["data-review-id"] === reviewId && existingReview?.excerpt.every((part) => existingReview.text.includes(part)), `${intent}: decision proof comes from a verbatim review already on this variant`);
  const remaining = render(intent).nodes.find((node) => node.props?.["data-boundary"] === "ReviewCards")?.props.reviews;
  assert(remaining?.length === 2 && remaining.every((review) => review.id !== reviewId), `${intent}: the moved review is not duplicated in the lower review strip`);
}
for (const alias of commercialAliases) {
  for (const frequency of ["", "recurring", "weekly", "biweekly", "bi-weekly", "monthly"]) {
    const result = render(alias, frequency);
    const form = result.forms[0];
    const label = `${alias} / ${frequency || "no frequency"}`;
    assert(detectIntent(alias, frequency) === "commercial", `${label}: commercial outranks residential frequency/deep signals`);
    assert(result.forms.length === 1 && form?.props["data-boundary"] === "CommercialQuoteForm" && form.props.source === "google-ads" && form.props.defaultService === "Office / commercial cleaning" && !form.props.directBookingUrl, `${label}: paid proposal form with known service and no booking URL`);
    assert(!result.nodes.some((node) => node.props?.["data-boundary"] === "BookingPortalLink" || /\/photos\/|\/illustrations\//.test(node.props?.src || "") || /book-now|booking\.example/.test(node.props?.href || "")), `${label}: zero residential imagery or self-book exits`);
    assert(result.text.includes("Commercial cleaning proposals for Clovis workplaces.") && result.text.includes("Review your written proposal") && !/\$\d|clean home|homes\.|You choose the date|Get my quote|Before you book|Pick a date|book online|floors\./i.test(result.text), `${label}: proposal-only headline, process, closing and sticky copy`);
  }
}
assert(INTENT_CONFIG.commercial.proofOrder.length === 0 && !("priceContext" in INTENT_CONFIG.commercial), "commercial config carries no residential photo mapping or price anchor");
for (const [service, frequency, expected] of [[null, "", "house"], ["unknown", "", "house"], ["standard-cleaning", "", "house"], ["standard-cleaning", "weekly", "recurring"], ["recurring-cleaning", "", "recurring"], ["deep-cleaning", "monthly", "deep"], ["move-out-cleaning", "weekly", "move"]]) {
  const result = render(service, frequency);
  const form = result.forms[0];
  assert(detectIntent(service, frequency) === expected && form?.props["data-boundary"] === "QuickQuoteForm" && form.props.source === "google-ads" && form.props.paidSearch === true && form.props.extended === true && form.props.defaultService === INTENT_CONFIG[expected].serviceDefault && form.props.landingCity === "Clovis" && form.props.directBookingUrl === "https://booking.example.test/", `${service || "missing"} / ${frequency}: preserves residential intent and paid form props`);
  assert(result.nodes.filter((node) => node.props?.["data-boundary"] === "BookingPortalLink").length === 1 && result.nodes.filter((node) => /\/photos\/real-work\/paid\//.test(node.props?.src || "")).length === 12, `${service || "missing"} / ${frequency}: keeps only the lower booking exit and all six proof pairs`);
  const photoName = expected === "deep" ? "glass-shower-freestanding-tub-new-star.webp" : expected === "move" ? "dining-kitchen-turnover-new-star.webp" : "kitchen-island-clean-new-star.webp";
  const photo = [...photosModule.exports.bathroomResultPhotos, ...photosModule.exports.emptyHomeResultPhotos, ...photosModule.exports.homeResultPhotos].find((item) => item.src.endsWith(`/${photoName}`));
  assert(result.nodes.filter((node) => node.props?.src === photo.src && node.props?.alt === photo.alt).length === 1, `${expected}: one genuine intent-matched hero photo with approved alt text`);
  assert(result.nodes.filter((node) => node.props?.["data-boundary"] === "BookingPortalLink").every((node) => node.props.ctaLocation === "paid_closing" && node.props.label === "Book online" && node.props.service !== "Not sure yet" && (expected !== "house" || node.props.service === "Standard recurring cleaning") && node.props.frequency === (expected === "recurring" && ["weekly", "biweekly", "monthly"].includes(frequency) ? frequency : undefined)), `${expected}: lower date-selection exit retains valid bookable service and matching frequency`);
  const gallery = result.nodes.find((node) => node.props?.id === "paid-proof-gallery");
  assert(gallery?.props.role === "region" && gallery.props.tabIndex === 0 && gallery.props["aria-label"] && typeof gallery.props.onKeyDown === "function" && result.nodes.filter((node) => node.type === "button" && node.props["aria-controls"] === "paid-proof-gallery").length === 2, `${expected}: gallery exposes focus, keyboard handler, label and two controls`);
  const scrollCalls = [];
  let prevented = 0;
  gallery.props.ref.current = { clientWidth: 400, scrollBy: (options) => scrollCalls.push(options.left) };
  for (const key of ["ArrowRight", "ArrowLeft", "Tab"]) gallery.props.onKeyDown({ key, preventDefault: () => { prevented += 1; } });
  for (const control of result.nodes.filter((node) => node.type === "button" && node.props["aria-controls"] === "paid-proof-gallery")) control.props.onClick();
  assert(prevented === 2 && scrollCalls.join(",") === "344,-344,-344,344", `${expected}: arrow keys and both buttons execute scrolling without trapping Tab`);
  assert(result.text.includes("Cleaning doesn’t remove every stain or sign of wear") && result.text.includes("Oven and fridge interiors are optional extras"), `${expected}: visible photo caption preserves stain/wear limits and optional appliance scope`);
  assert(!render(service, frequency, null).nodes.some((node) => node.props?.["data-boundary"] === "BookingPortalLink"), `${expected}: missing booking configuration removes the lower exit`);
}
const project = render("post-construction-cleaning", "weekly");
assert(detectIntent("post-construction-cleaning", "weekly") === "postConstruction" && project.forms[0]?.props["data-boundary"] === "CommercialQuoteForm" && project.forms[0].props.defaultService === "Post-construction cleaning" && project.forms[0].props.defaultCity === "Clovis" && !project.forms[0].props.directBookingUrl && !project.nodes.some((node) => node.props?.["data-boundary"] === "BookingPortalLink" || /\/photos\/|\/illustrations\//.test(node.props?.src || "")), "post-construction uses the dedicated walkthrough proposal form with city carryover and no residential booking/proof");
assert(project.text.includes("Review your written proposal") && project.text.includes("Request a proposal") && project.text.includes("Before we propose the work.") && !/\$\d|You choose the date|Get my quote|Before you book|Price before booking/.test(project.text), "post-construction process, trust, FAQ and sticky stay proposal-only");
assert(INTENT_CONFIG.postConstruction.proofOrder.length === 0 && !("priceContext" in INTENT_CONFIG.postConstruction), "post-construction has no residential photo mapping or price anchor");
for (const frequency of ["", "weekly", "biweekly", "monthly", "bi-weekly", "recurring", "WEEKLY", "  Bi-Weekly  ", " MONTHLY ", "unknown"]) {
  const bookingLinks = render("recurring-cleaning", frequency).nodes.filter((node) => node.props?.["data-boundary"] === "BookingPortalLink");
  const normalized = frequency.trim().toLowerCase().replace(/^bi-weekly$/, "biweekly");
  assert(bookingLinks.length === 1 && bookingLinks.every((node) => node.props.frequency === (["weekly", "biweekly", "monthly"].includes(normalized) ? normalized : undefined)), `recurring booking frequency ${frequency || "missing"}: explicit aliases become canonical, never forced`);
}
for (const [laneValue, serviceValue, expectedIntent] of [
  ["move-out", null, "move"],
  ["move-out", "move-out", "move"],
  ["deep", null, "deep"],
  ["deep", "deep", "deep"],
  ["house", null, "house"],
  ["house", "standard", "house"],
  ["commercial", null, "commercial"],
  ["commercial", "commercial", "commercial"],
]) {
  assert(detectIntent(serviceValue, "", laneValue) === expectedIntent, `?lane=${laneValue} (service=${serviceValue || "none"}) resolves cleanly to ${expectedIntent}`);
  const laneRendered = render(serviceValue, "", "https://booking.example.test/", "fresno", laneValue);
  assert(laneRendered.forms.length === 1, `?lane=${laneValue} renders single primary intake form`);
}

for (const intent of Object.keys(INTENT_CONFIG)) assert(INTENT_CONFIG[intent].faqs.length === 2, `${intent}: exactly two scoped FAQs`);
assert(paidPage.includes("captureFirstPaidTouch({") && paidPage.includes("if (!hasTrackedLandingView.current)") && paidPage.includes('trackFunnelEvent("paid_landing_view"') && paidPage.includes('trackFunnelEvent("quote_cta_click"'), "first-touch and once-only paid attribution guards remain intact");

// Synthetic transport only: production browser proof records the real totals.
const priceModule = { exports: {} };
const sizeModule = { exports: {} };
vm.runInNewContext(ts.transpileModule(readFileSync(path.join(root, "src/lib/paidHomeSize.ts"), "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, { exports: sizeModule.exports, module: sizeModule });
let quoteReply = { ok: true, body: { totalPrice: 34567, frequencyTotals: { BIWEEKLY: 31050 } } };
const priceCalls = [];
vm.runInNewContext(ts.transpileModule(readFileSync(path.join(root, "src/lib/usePaidPriceRange.ts"), "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText + "\nexports.testPrice = { buildRequest, fetchPrice, formatPrice };", {
  exports: priceModule.exports, module: priceModule, Intl, process: { env: {} },
  require: (name) => { if (name === "react") return {}; if (name === "@/lib/paidHomeSize") return sizeModule.exports; if (name === "@/lib/markets") return marketsModule.exports; throw new Error(name); },
  fetch: async (url, init) => { priceCalls.push({ url, ...init, body: JSON.parse(init.body) }); return { ok: quoteReply.ok, json: async () => quoteReply.body }; },
});
const priceTest = priceModule.exports.testPrice;
const priceInput = { enabled: true, service: "Deep cleaning", bedrooms: "4", bathrooms: "2.5", sqft: "" };
const quoteRequest = priceTest.buildRequest(priceInput);
assert(quoteRequest.serviceType === "DEEP" && quoteRequest.beds === 4 && quoteRequest.baths === 2 && quoteRequest.halfBaths === 1 && !("sqft" in quoteRequest), "live price request splits half baths and omits unknown size");
assert(priceTest.buildRequest({ ...priceInput, service: "Not sure yet", sqft: "1500-1999" }).serviceType === "STANDARD" && priceTest.buildRequest({ ...priceInput, sqft: "1500-1999" }).sqft === 1500 && priceTest.buildRequest({ ...priceInput, sqft: "1500-1999" }, "high").sqft === 1999, "house price uses STANDARD; normal uses band minimum and dusty uses maximum");
assert(sizeModule.exports.PAID_HOME_SIZES.filter(size => size.max !== null).map(size => size.max).join() === "999,1499,1999,2499,2999,3499,3999,4499,4999,5499", "size choices follow all ten Apex residential pricing tiers");
assert(sizeModule.exports.paidLeadHomeSize("4000-4499") === "3500-4999" && sizeModule.exports.paidLeadHomeSize("5000-5499") === "5000-9999" && sizeModule.exports.paidLeadHomeSize("larger") === "", "lead size uses existing Apex bands, never a fabricated exact measurement");
for (const change of [{ enabled: false }, { bedrooms: "" }, { bedrooms: "6+" }, { bathrooms: "4+" }, { sqft: "99" }, { sqft: "1800.5" }, { sqft: "20001" }, { service: "Office / commercial cleaning" }]) {
  assert(priceTest.buildRequest({ ...priceInput, ...change }) === null, `no guessed price for unsupported/incomplete input ${JSON.stringify(change)}`);
}
const priceSignal = new AbortController().signal;
const priced = await priceTest.fetchPrice(quoteRequest, "normal", priceSignal);
assert(priced.total === 34567 && priced.biweekly === 31050 && priceTest.formatPrice(priced.total) === "$345" && priceTest.formatPrice(priced.total, "high") === "$346" && priceTest.formatPrice(priced.biweekly, "nearest") === "$311", "engine cents stay intact; display rounds low down, high up and biweekly to nearest whole dollar");
const sent = priceCalls.at(-1);
assert(sent.url === "https://book.newstarcleaning.com/api/public/quote" && sent.credentials === "omit" && sent.signal === priceSignal && sent.body.condition === "normal" && sent.body.frequency === "ONE_TIME" && sent.body.propertyType === "house" && sent.body.addons.length === 0 && sent.body.hasPets === false, "browser quote transport uses explicit one-time defaults, shared cancellation and no credentials");
const moveRequest = priceTest.buildRequest({ ...priceInput, service: "Move-in / move-out cleaning" });
quoteReply.body = { totalPrice: 50000, moveOutPackages: { essentials: 42500 } };
assert((await priceTest.fetchPrice(moveRequest, "dusty", priceSignal)).total === 42500 && priceCalls.at(-1).body.condition === "dusty", "Move range prefers engine Essentials for the requested condition");
quoteReply.body = { totalPrice: 50000 };
assert((await priceTest.fetchPrice(moveRequest, "normal", priceSignal)).total === 50000, "Move supports older quote responses without packages");
quoteReply = { ok: false, body: { code: "CUSTOM_QUOTE_REQUIRED" } };
assert(await priceTest.fetchPrice(quoteRequest, "normal", priceSignal) === "custom", "custom-size API response is not mistaken for a price");
for (const reply of [{ ok: false, body: { error: "unavailable" } }, { ok: true, body: { totalPrice: null } }, { ok: true, body: { totalPrice: -1 } }, { ok: true, body: { totalPrice: "34500" } }]) {
  quoteReply = reply;
  let rejected = false;
  try { await priceTest.fetchPrice(quoteRequest, "normal", priceSignal); } catch { rejected = true; }
  assert(rejected, "bad quote responses cannot render fabricated prices");
}

// Fresno / Clovis / Madera allowlist + large-home onlineBookingBlocked handling.
assert(sizeModule.exports.representativeBookableSqft("under-1000") === "850" && sizeModule.exports.representativeBookableSqft("1500-1999") === "1500" && sizeModule.exports.representativeBookableSqft("3500-3999") === undefined, "representative bookable sqft maps under-1000 to 850 and withholds online self-booking at 3,500+ sqft");
assert(marketsModule.exports.isServiceZip("93720") && marketsModule.exports.isServiceZip("93619") && marketsModule.exports.isServiceZip("93637") && marketsModule.exports.isServiceZip("93650"), "instant service ZIP allowlist covers Fresno, Clovis, Madera and Pinedale");
assert(!marketsModule.exports.isServiceZip("93622") && marketsModule.exports.isNearbyAssistedZip("93622") && !marketsModule.exports.isServiceZip("95118") && !marketsModule.exports.isNearbyAssistedZip("95118"), "outer 936xx towns route to assisted quotes while non-area ZIPs stay out of area");
assert(priceTest.buildRequest({ ...priceInput, zip: "93622" }) === null && priceTest.buildRequest({ ...priceInput, zip: "95118" }) === null, "outer 936xx and out-of-area ZIPs never request instant online pricing");
const fresnoZipRequest = priceTest.buildRequest({ ...priceInput, zip: "93711" });
assert(fresnoZipRequest.zip === "93711" && !("market" in fresnoZipRequest), "typed Fresno ZIP wins so Apex resolves ZIP coverage");
for (const body of [{ totalPrice: 66000 }, { totalPrice: 66000, market: "southbay" }, { code: "unsupported_area", market: "unsupported" }]) {
  quoteReply = { ok: true, body };
  let rejected = false;
  try { await priceTest.fetchPrice(fresnoZipRequest, "normal", priceSignal); } catch { rejected = true; }
  assert(rejected, "ZIP pricing rejects unattested or non-Fresno responses");
}
quoteReply = { ok: true, body: { totalPrice: 38600, market: "fresno" } };
assert((await priceTest.fetchPrice(fresnoZipRequest, "normal", priceSignal)).market === "fresno", "attested Fresno engine result is accepted");
quoteReply = { ok: true, body: { market: "fresno", onlineBookingBlocked: true, priceRange: { low: 46000, high: 58000 } } };
const blockedLarge = await priceTest.fetchPrice(fresnoZipRequest, "normal", priceSignal);
assert(blockedLarge.onlineBookingBlocked === true && blockedLarge.total === 46000 && blockedLarge.rangeHigh === 58000, "large-home onlineBookingBlocked + priceRange responses preserve range while blocking online self-booking");

if (failures.length) {
  console.error("Paid intent routing verification failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("Paid intent routing checks passed:");
for (const pass of passes) console.log(`- ${pass}`);
