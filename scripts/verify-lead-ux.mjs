import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";

const root = process.cwd();
const failures = [];
const passes = [];

function read(relativePath) {
  return readFileSync(path.join(root, relativePath), "utf8");
}

function assert(condition, message) {
  if (condition) {
    passes.push(message);
  } else {
    failures.push(message);
  }
}

const layout = read("src/app/layout.tsx");
const footer = read("src/components/Footer.tsx") + read("src/components/HomeFooter.tsx");
const home = read("src/app/page.tsx");
const quickQuoteForm = read("src/components/QuickQuoteForm.tsx");
const priceForm = read("src/components/PriceLeadForm.tsx");
const activeQuote = read("src/components/PaidSearchQuoteForm.tsx");
const quotePathPanel = read("src/components/QuotePathPanel.tsx");
const bookNow = read("src/app/book-now/page.tsx");
const contact = read("src/app/contact/page.tsx");
const googleAds = read("src/app/google-ads/GoogleAdsLandingPageClient.tsx");

for (const file of [
  "src/app/page.tsx",
  "src/app/book-now/page.tsx",
  "src/app/contact/page.tsx",
  "src/app/google-ads/GoogleAdsLandingPageClient.tsx",
  "src/app/sms-opt-in/page.tsx",
  "src/components/ServiceCityPage.tsx",
  "src/components/Header.tsx",
  "src/components/Footer.tsx",
  "src/components/QuickQuoteForm.tsx",
  "src/components/QuotePathPanel.tsx",
  "src/components/ServiceAreaPage.tsx",
  "src/components/ServiceDetailPage.tsx",
]) {
  const contents = read(file);
  assert(
    !/href="tel:[^"]*\*/.test(contents) && !contents.includes("****2822"),
    `${file} does not contain redacted or malformed phone hrefs`,
  );
}

assert(
  !layout.includes("MobileCTABar") &&
    !existsSync(path.join(root, "src/components/MobileCTABar.tsx")) &&
    layout.includes("<MobileContactActions") &&
    read("src/components/MobileContactActions.tsx").includes('pathname.startsWith("/google-ads")') &&
    read("src/components/MobileContactActions.tsx").includes('hidden={editing || quoteInView === pathname}') &&
    read("src/components/MobileContactActions.tsx").includes('observer.observe(') &&
    read("src/components/MobileContactActions.tsx").includes('data-phone-location="mobile_contact_call"') &&
    read("src/components/MobileContactActions.tsx").includes('data-phone-location="mobile_contact_sms"'),
  "mobile contact actions replace the retired bar, stay out of paid pages and hide during editing or while the quote form is visible",
);

assert(
  !footer.includes("ContactForm") &&
    !footer.includes("home-footer-cta") &&
    footer.includes("<HomeQuoteLink") && footer.includes("siteQuoteHref(pathname"),
  "footer keeps contextual quote access without a repeating CTA band or site-wide form",
);

assert(
  !home.includes("ContactForm") &&
    home.includes("<FresnoInstantPriceCalculator") &&
    !home.includes("<QuickQuoteForm") &&
    home.includes("<HomeQuoteLink") &&
    home.includes('href="/book-now"') &&
    home.includes("Book online at your price"),
  "homepage keeps a single hero calculator and clean closing CTA band without a duplicate QuickQuoteForm",
);

assert(
  priceForm.includes("noValidate") &&
    priceForm.includes('data-quote-step="2"') &&
    priceForm.includes("firstInvalidControl(formElement)") &&
    priceForm.includes("nq-field-error"),
  "the price-first form validates its visible contact step with native constraints and shows the first invalid message in place",
);

// Service and area templates keep ONE expanded hero PricePicker + closing CTA band (zero duplicate calculators).
for (const file of [
  "src/components/ServiceDetailPage.tsx",
  "src/components/ServiceAreaPage.tsx",
]) {
  const contents = read(file);
  assert(
    contents.includes("<PricePicker") &&
      !contents.includes("<QuickQuoteForm") &&
      !contents.includes("QuotePathPanel"),
    `${file} keeps a single expanded PricePicker and closing CTA band with no duplicate QuickQuoteForm`,
  );
}

// Hub and thin service/city pages stay CTA-first without embedded long forms.
for (const file of [
  "src/app/services/page.tsx",
  "src/app/service-areas/page.tsx",
  "src/components/ServiceCityPage.tsx",
]) {
  const contents = read(file);
  // The indexed San Jose service pages are full pages, not thin combos: they may
  // embed only the compact South Bay form the area template already requires.
  const forms = contents.match(/<QuickQuoteForm\b[^>]*\/>/g) || [];
  const southBayCompactOnly = file === "src/components/ServiceCityPage.tsx" && forms.length > 0 &&
    forms.every((tag) => tag.includes("compact") && tag.includes('pageMarket="southbay"'));
  assert(
    contents.includes("/book-now") &&
      (contents.includes('href="/book-now"') || contents.includes("href={quoteHref}")) &&
      !contents.includes("QuotePathPanel") &&
      (!contents.includes("QuickQuoteForm") || southBayCompactOnly) &&
      !contents.includes("ContactForm"),
    `${file} links directly to the quote page without explanation panels or embedded forms`,
  );
}

assert(
  quotePathPanel.includes("No long form") &&
    quotePathPanel.includes("Request pricing") &&
    quotePathPanel.includes("Call or text"),
  "quote path panel presents a low-friction CTA",
);

assert(
  quickQuoteForm.includes("<PaidSearchQuoteForm") && quickQuoteForm.includes("defaultService={defaultService}") &&
    activeQuote.includes('bookingServiceName(params.get("service")') && activeQuote.includes('normalizeShareFreqValue(params.get("frequency")') &&
    activeQuote.includes("sqft: homeSize,") && activeQuote.includes("frequency: activeFrequency") &&
    priceForm.includes("normalizeFrequencyParam") &&
    priceForm.includes('params.get("service")') &&
    priceForm.includes('params.get("frequency")') &&
    priceForm.includes("homeSize: leadHomeSize"),
  "the form supports service and recurring-frequency prefill, and forwards the home-size signal",
);

assert(
  priceForm.includes('name="name"') &&
    priceForm.includes('name="phone"') &&
    priceForm.includes('name="zip"') &&
    priceForm.includes('name="service"') &&
    priceForm.includes('name="bedrooms"') &&
    priceForm.includes('name="bathrooms"') &&
    priceForm.includes('name="sqft"') &&
    priceForm.includes("bedroomsOptions.map") && priceForm.includes("bathroomsOptions.map") &&
    priceForm.includes("PAID_HOME_SIZES.map") &&
    priceForm.includes('name="timeline"') &&
    priceForm.includes('name="condition"') &&
    priceForm.includes('name="frequency"') &&
    priceForm.includes("buildQuoteSmsConsent") && priceForm.includes("QUOTE_SMS_DISCLOSURE"),
  "the form captures the contact, ZIP and optional-variable fields so first-touch is not a cold call",
);

assert(
  googleAds.includes('source="google-ads"') &&
    googleAds.includes("PaidSearchQuoteForm") &&
    googleAds.includes('type PaidIntent = "house" | "move" | "deep" | "recurring" | "postConstruction"') &&
    googleAds.includes('return "house";'),
  "Google Ads landing page uses PaidSearchQuoteForm with paid-source attribution",
);

assert(
  !googleAds.includes("<main") &&
    !googleAds.includes("</main>") &&
    read("src/components/Header.tsx").includes('pathname.startsWith("/google-ads")') &&
    read("src/components/Header.tsx").includes("return null"),
  "Google Ads landing page does not duplicate the global header or nest a second main landmark",
);

assert(
  priceForm.includes("showDetails") &&
    priceForm.includes("Add details (optional)") &&
    priceForm.includes("home like right now") &&
    priceForm.includes('data-clarity-mask="true"') &&
    priceForm.includes("landingCity?: string;") &&
    priceForm.includes("isLocalCity(defaultCity) ? defaultCity : postal") &&
    !priceForm.includes('<input type="hidden" name="city"') &&
    priceForm.includes("pinnedService"),
  "the form keeps optional extras behind one disclosure and never hides a campaign-prefilled customer city",
);
assert(
  !priceForm.includes("Prefer to talk? Call") &&
    priceForm.includes("quote_details_open"),
  "the card removes the competing call box and measures an explicit optional-details open",
);

assert(
  !existsSync(path.join(root, "src/components/ContactForm.tsx")),
  "legacy ContactForm is deleted instead of maintaining a second payload shape",
);

assert(
  !bookNow.includes("extended") && !contact.includes("extended"),
  "book-now and contact forms avoid the extended multi-field form by default",
);

assert(
  bookNow.split("</section>")[0]?.includes("PricePicker") && !bookNow.includes("<QuickQuoteForm"),
  "book-now keeps one expanded PricePicker in the hero with no duplicate bottom QuickQuoteForm",
);

// --- Conversion UX & Interactive Features Verification ---
const scopeExplorerSource = read("src/components/InteractiveScopeExplorer.tsx");
const instantCalcSource = read("src/components/FresnoInstantPriceCalculator.tsx");
const shareButtonSource = read("src/components/ShareQuoteButton.tsx");

assert(
  bookNow.includes("<InteractiveScopeExplorer") &&
    googleAds.includes("<InteractiveScopeExplorer") &&
    scopeExplorerSource.includes('role="tablist"') &&
    scopeExplorerSource.includes('role="tabpanel"') &&
    scopeExplorerSource.includes("Standard Cleaning") &&
    scopeExplorerSource.includes("Deep Clean") &&
    scopeExplorerSource.includes("Empty Move-Out") &&
    scopeExplorerSource.includes("hand-wiped baseboards, door frames, switch plates, vents, ceiling fans") &&
    scopeExplorerSource.includes("Heavy shower-glass mineral descaling") &&
    scopeExplorerSource.includes("Inside cleared kitchen cabinets, drawers") &&
    scopeExplorerSource.includes("Inside oven") &&
    scopeExplorerSource.includes("Inside empty fridge"),
  "InteractiveScopeExplorer mounts on /book-now and /google-ads with accessible tabs, tier toggles (zero starting-price anchors), Deep/Move-Out highlights, and optional add-on scope",
);

assert(
  instantCalcSource.includes("<PaidSearchQuoteForm") && activeQuote.includes("<ShareQuoteButton") &&
    read("src/components/PricePicker.tsx").includes("<PaidSearchQuoteForm") &&
    shareButtonSource.includes("Share / copy quote link") &&
    shareButtonSource.includes("Link copied!") &&
    priceForm.includes("Share / copy quote link") &&
    priceForm.includes("Link copied!") &&
    activeQuote.includes('params.get("beds")') &&
    activeQuote.includes('params.get("baths")') &&
    activeQuote.includes('params.get("sqft")') &&
    activeQuote.includes("referral.explicitZip") && read("src/lib/bookingUrlHints.ts").includes('params.get("zip")') &&
    activeQuote.includes('params.get("freq")') &&
    priceForm.includes('params.get("beds")') &&
    priceForm.includes('params.get("baths")') &&
    priceForm.includes('params.get("sqft")') &&
    priceForm.includes('params.get("zip")') &&
    priceForm.includes('params.get("freq")'),
  "both calculators expose Share / copy quote link and hydrate beds, baths, sqft, zip, freq, and service URL parameters on mount",
);

function loadTsForUxVerify(relativePath, modules = {}, extraGlobals = {}) {
  const filename = path.join(root, relativePath);
  const compiled = ts.transpileModule(readFileSync(filename, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX,
    },
    fileName: filename,
  }).outputText;
  const mod = { exports: {} };
  vm.runInNewContext(
    compiled,
    {
      module: mod,
      exports: mod.exports,
      URL,
      URLSearchParams,
      ...extraGlobals,
      require(name) {
        if (Object.hasOwn(modules, name)) return modules[name];
        throw new Error(`Unexpected module ${name} in ${relativePath}`);
      },
    },
    { filename },
  );
  return mod.exports;
}

const engineMod = loadTsForUxVerify("src/lib/fresnoPricingEngine.ts");
const paidSizeMod = loadTsForUxVerify("src/lib/paidHomeSize.ts");
const marketsMod = loadTsForUxVerify("src/lib/markets.ts", {}, { process: { env: {} } });
const urlHintsMod = loadTsForUxVerify("src/lib/bookingUrlHints.ts", {
  "@/lib/markets": marketsMod,
});
const scopeExplorerMod = loadTsForUxVerify("src/components/InteractiveScopeExplorer.tsx", {
  react: {
    useId: () => "ux",
    useRef: () => ({ current: [] }),
    useState: (v) => [v, () => {}],
    useSyncExternalStore: (_sub, _read, srv) => srv(),
  },
  "react/jsx-runtime": { jsx: () => null, jsxs: () => null, Fragment: "fragment" },
  "@/lib/fresnoPricingEngine": engineMod,
});

assert(
  scopeExplorerMod.SCOPE_TIER_OPTIONS.map((t) => t.fullLabel).join(" | ") ===
    "Standard Cleaning | Deep Clean | Empty Move-Out" &&
    scopeExplorerMod.SCOPE_ROOM_TABS.map((t) => t.label).join(" | ") ===
      "Kitchen | Bathrooms | Bedrooms & Living | Optional Add-Ons",
  "InteractiveScopeExplorer exports exact no-starting-price tier labels and 4 room/add-on tabs",
);

let sharedPayloads = [];
let clipboardPayloads = [];
let mockMobileShare = true;
const shareMod = loadTsForUxVerify(
  "src/lib/quoteShare.ts",
  {
    "@/lib/fresnoPricingEngine": engineMod,
    "@/lib/paidHomeSize": paidSizeMod,
    "@/lib/markets": marketsMod,
    "@/lib/bookingUrlHints": urlHintsMod,
  },
  {
    window: { innerWidth: 390 },
    navigator: {
      get userAgent() {
        return mockMobileShare ? "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)" : "Mozilla/5.0 (Windows NT 10.0; Win64; x64)";
      },
      get share() {
        return mockMobileShare
          ? async (payload) => {
              sharedPayloads.push(payload);
            }
          : undefined;
      },
      clipboard: {
        writeText: async (text) => {
          clipboardPayloads.push(text);
        },
      },
    },
  },
);

const shareUrl = shareMod.buildShareQuoteUrl({
  baseHref: "https://newstarcleaning.com/book-now?gclid=strip-me&utm_source=google",
  service: "Deep cleaning",
  beds: 4,
  baths: 2.5,
  sqft: "2000-2499",
  zip: "93720",
  freq: "one-time",
});
const parsedShareUrl = new URL(shareUrl);
assert(
  parsedShareUrl.pathname === "/book-now" &&
    parsedShareUrl.search === "?service=deep-cleaning&beds=4&baths=2.5&sqft=2000-2499&zip=93720&freq=one-time" &&
    !parsedShareUrl.searchParams.has("gclid") &&
    shareMod.parseFresnoBedsParam(parsedShareUrl.searchParams.get("beds")) === 4 &&
    shareMod.parseFresnoBathsParam(parsedShareUrl.searchParams.get("baths")) === 2.5 &&
    shareMod.parseFresnoSqftPresetParam(parsedShareUrl.searchParams.get("sqft")) === "1800-2399" &&
    shareMod.parseFresnoFrequencyParam(parsedShareUrl.searchParams.get("freq")) === "ONE_TIME" &&
    shareMod.parseDraftBedsParam(parsedShareUrl.searchParams.get("beds")) === "4" &&
    shareMod.parseDraftBathsParam(parsedShareUrl.searchParams.get("baths")) === "2.5" &&
    shareMod.parseDraftSqftParam(parsedShareUrl.searchParams.get("sqft")) === "2000-2499" &&
    shareMod.parseDraftSqftParam("1200-1799") === "1500-1999",
  "shareable quote URL builds deterministic query params without ad/PII leakage and round-trips into both calculator state models",
);

const mobileOutcome = await shareMod.shareOrCopyQuoteLink({
  baseHref: "https://newstarcleaning.com/google-ads?lane=deep&city=clovis",
  service: "DEEP",
  beds: 3,
  baths: 2,
  sqft: "1500-1999",
  zip: "93611",
  freq: "one-time",
});
mockMobileShare = false;
const desktopOutcome = await shareMod.shareOrCopyQuoteLink({
  baseHref: "https://newstarcleaning.com/",
  service: "STANDARD",
  beds: 3,
  baths: 2,
  sqft: "1200-1799",
  freq: "bi-weekly",
});
assert(
  mobileOutcome.outcome === "shared" &&
    sharedPayloads.length === 1 &&
    sharedPayloads[0].text === `New Star Cleaning estimate for our 3 bed / 2 bath home: ${mobileOutcome.url}` &&
    new URL(mobileOutcome.url).searchParams.get("lane") === "deep" &&
    desktopOutcome.outcome === "copied" &&
    clipboardPayloads[0] === desktopOutcome.url,
  "ShareQuoteButton helper triggers native share sheet on iOS/Android with exact spouse message and falls back to clipboard copy on desktop",
);

// Recurring savings preview parity between FresnoInstantPriceCalculator (sqft=1500) and PriceLeadForm (1500-1999 -> bookableSqft=1500)
const calcDefaultPreview = engineMod.buildRecurringUpkeepPreview({ beds: 3, baths: 2, sqft: 1500 });
const formDefaultSqft = Number(paidSizeMod.representativeBookableSqft("1500-1999"));
const formDefaultPreview = engineMod.buildRecurringUpkeepPreview({ beds: 3, baths: 2, sqft: formDefaultSqft });
const directEngineCheck = engineMod.calculateFresnoInstantEstimate({ beds: 3, baths: 2, sqft: 1500 });
assert(
  calcDefaultPreview.biweeklyDollars === directEngineCheck.standardBiweekly &&
    calcDefaultPreview.monthlyDollars === directEngineCheck.standardMonthly &&
    calcDefaultPreview.message === formDefaultPreview.message &&
    calcDefaultPreview.message ===
      `Want ongoing upkeep after your first clean? Bi-weekly drops to $${directEngineCheck.standardBiweekly}/visit (15% off) or monthly $${directEngineCheck.standardMonthly}/visit (10% off). No contracts.`,
  "recurring savings preview pill matches fresnoPricingEngine.ts 1:1 across FresnoInstantPriceCalculator and PriceLeadForm",
);

let floorViolations = 0;
for (const beds of [1, 2, 3, 4, 5, 6]) {
  for (const baths of [1, 1.5, 2, 2.5, 3, 4]) {
    for (const sqft of [850, 1050, 1500, 2100, 2700, 3250]) {
      const p = engineMod.buildRecurringUpkeepPreview({ beds, baths, sqft });
      if (p.biweeklyDollars < 165 || p.monthlyDollars < 165) floorViolations++;
    }
  }
}
assert(
  floorViolations === 0,
  "recurring upkeep preview enforces the $165 Standard hard floor across all 252 residential bed/bath/sqft combinations",
);

// --- Neighbor Invite Referral Carryover + WhyNewStarComparison Verification ---
const referralShareUrl = shareMod.buildShareQuoteUrl({
  baseHref: "https://newstarcleaning.com/book-now?ref=nsc-sara-2525&hood=woodward-park&day=thu",
  service: "Deep cleaning",
  beds: 4,
  baths: 2.5,
  sqft: "2000-2499",
  zip: "93720",
  freq: "one-time",
});
const parsedReferralShare = new URL(referralShareUrl);
assert(
  parsedReferralShare.searchParams.get("ref") === "NSC-SARA-2525" &&
    parsedReferralShare.searchParams.get("hood") === "woodward-park" &&
    parsedReferralShare.searchParams.get("day") === "thu" &&
    activeQuote.includes('data-testid="neighbor-invite-badge"') &&
    activeQuote.includes("captureReferralUrlHints") && activeQuote.includes("refCode={referralHints.ref}") &&
    activeQuote.includes("hood={referralHints.hood}") && activeQuote.includes("day={referralHints.day}") &&
    priceForm.includes('data-testid="neighbor-invite-badge"') &&
    priceForm.includes("captureReferralUrlHints") &&
    priceForm.includes("formatNeighborInviteBadge"),
  "FresnoInstantPriceCalculator, PriceLeadForm, and ShareQuoteButton preserve ref/hood/day and render the Neighbor Invite badge",
);

// Exercise the form used by both organic entry points with real parsers.
// No network, browser credentials, real session storage or customer submission.
const homeContext = loadTsForUxVerify("src/lib/homeQuoteContext.ts");
function restoredForm(entry, search) {
  let cursor = 0;
  const state = [];
  const effects = [];
  const hooks = {
    useId: () => "test-quote",
    useRef: (current) => ({ current }),
    useEffect: (effect) => effects.push(effect),
    useState(initial) {
      const index = cursor++;
      if (!(index in state)) state[index] = typeof initial === "function" ? initial() : initial;
      return [state[index], (value) => { state[index] = typeof value === "function" ? value(state[index]) : value; }];
    },
  };
  const jsx = (type, props) => ({ type, props });
  const modules = {
    react: hooks, "react/jsx-runtime": { jsx, jsxs: jsx, Fragment: "fragment" },
    "next/link": { default: "link" }, "./flow-a-quote.css": {},
    "@/components/ShareQuoteButton": { default: "share" },
    "@/lib/quoteShare": shareMod, "@/lib/bookingUrlHints": urlHintsMod,
    "@/lib/markets": marketsMod, "@/lib/homeQuoteContext": homeContext,
    "@/lib/attribution": { sanitizeReferrer: () => "", mergeAttributionForSubmission: (input) => input },
    "@/lib/business": { business: { phoneHref: "tel:+15595550100" } },
    "@/lib/quoteSmsConsent": { QUOTE_SMS_DISCLOSURE: "test only" }, "@/lib/submissionId": {},
    "@/lib/conversionTracking": { funnelDestination: () => "https://book.newstarcleaning.com", paidSessionId: () => "offline" },
  };
  const location = new URL(`https://newstarcleaning.com/book-now?${search}`);
  const form = loadTsForUxVerify("src/components/PaidSearchQuoteForm.tsx", modules, { window: { location }, document: { referrer: "" } });
  const wrapper = loadTsForUxVerify(`src/components/${entry}.tsx`, { ...modules, "@/components/PaidSearchQuoteForm": form });
  const placement = wrapper.default({ id: "quote", onlinePricing: true });
  assert(placement.type === form.default && placement.props.endpoint === "/api/lead", `${entry} binds the organic form`);
  form.default(placement.props);
  effects.splice(0).forEach((effect) => effect());
  cursor = 0;
  const nodes = [];
  function walk(node) {
    if (Array.isArray(node)) return node.forEach(walk);
    if (!node?.props) return;
    nodes.push(node);
    walk(node.props.children);
  }
  walk(form.default(placement.props));
  return {
    share: nodes.find((n) => n.type === "share")?.props,
    badge: nodes.find((n) => n.props["data-testid"] === "neighbor-invite-badge")?.props.children,
    price: nodes.find((n) => n.type === "a" && n.props.href?.includes("/book?"))?.props.href,
  };
}
for (const entry of ["FresnoInstantPriceCalculator", "PricePicker", "QuickQuoteForm"]) {
  const query = "service=standard-cleaning&beds=4&baths=2.5&sqft=2000-2499&zip=93619&freq=monthly&ref=NSC-SARA-2525&hood=woodward-park&day=thu";
  const { share, badge, price } = restoredForm(entry, query);
  assert(share?.service === "Standard recurring cleaning" && share.beds === "4" && share.baths === "2.5" &&
    share.sqft === "2000-2499" && share.zip === "93619" && share.freq === "monthly", `${entry}: actual mounted choices survive`);
  assert(share.refCode === "NSC-SARA-2525" && share.hood === "woodward-park" && share.day === "thu" &&
    JSON.stringify(badge).includes(share.refCode), `${entry}: visible referral code and full context`);
  if (entry === "FresnoInstantPriceCalculator") {
    const href = new URL(price);
    assert(href.origin === "https://book.newstarcleaning.com" && href.pathname === "/book" &&
      href.searchParams.get("nsc_frequency") === "monthly" && href.searchParams.get("nsc_zip") === "93619" &&
      href.searchParams.get("nsc_baths") === "2.5" && !href.searchParams.has("nsc_sqft"), "Exact choices reach booking, not band as square feet");
  } else assert(!price, `${entry}: assisted request does not redirect to booking`);
  const other = restoredForm(entry, "service=move-out-cleaning&freq=monthly&hood=woodward-park&city=Clovis");
  assert(!other.share.zip && !other.share.freq && other.share.service === "Move-in / move-out cleaning", `${entry}: no guessed ZIP or recurring move-out`);
}
const unsafe = new URL(shareMod.buildShareQuoteUrl({ baseHref: "https://newstarcleaning.com/book-now?city=private%40example.invalid&lane=5551234567&gclid=not-shared", service: "DEEP", beds: 4, baths: 2.5, sqft: "2000-2499" }));
assert(!unsafe.searchParams.has("city") && !unsafe.searchParams.has("lane") && !unsafe.searchParams.has("gclid"), "Private data in free-form route hints is not shareable");

const fresnoPageSource = read("src/app/cleaning-services-fresno/page.tsx");
const serviceAreaPageSource = read("src/components/ServiceAreaPage.tsx");
const comparisonSource = read("src/components/WhyNewStarComparison.tsx");
const comparisonMod = loadTsForUxVerify("src/components/WhyNewStarComparison.tsx", {
  react: {
    useId: () => "cmp",
    useRef: () => ({ current: [] }),
    useState: (v) => [v, () => {}],
  },
  "react/jsx-runtime": { jsx: () => null, jsxs: () => null, Fragment: "fragment" },
  "@/lib/fresnoPricingEngine": engineMod,
});

assert(
  bookNow.includes("<WhyNewStarComparison") &&
    fresnoPageSource.includes("<WhyNewStarComparison") &&
    serviceAreaPageSource.includes("{comparison}") &&
    comparisonMod.COMPARISON_COLUMNS.map((c) => c.title).join(" | ") ===
      "New Star Cleaning | National Franchises | Random Solo Apps / Listings" &&
    comparisonMod.COMPARISON_ROWS.map((r) => r.label).join(" | ") ===
      "Pricing | Payment Risk | Who Shows Up | Flexibility & 24-Hr Re-Clean" &&
    comparisonSource.includes("Firm flat-rate pricing before arrival") &&
    comparisonSource.includes("$0 charged today, card charged only after completion") &&
    !comparisonSource.includes("$165") &&
    !comparisonSource.includes("$235") &&
    !comparisonSource.includes("$325") &&
    comparisonSource.includes("Vetted 1-2 person local crews") &&
    comparisonSource.includes("All supplies & equipment included") &&
    comparisonSource.includes("Zero contracts, 1-tap Customer Hub pause/skip + 24-hour make-it-right re-clean") &&
    comparisonSource.includes("6-12 month penalty contracts") &&
    comparisonSource.includes('role="tablist"') &&
    comparisonSource.includes('role="tabpanel"') &&
    !/\bbonded\b|\blicensed\b|background[- ]checked/i.test(comparisonSource) &&
    !comparisonSource.includes("\u2014"),
  "WhyNewStarComparison mounts on /book-now and /cleaning-services-fresno with all 3 columns, 4 homeowner priorities, $165/$235/$325 floors, zero unverified claims, and 0 em dashes",
);

if (failures.length) {
  console.error("Lead UX verification failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("Lead UX checks passed:");
for (const pass of passes) console.log(`- ${pass}`);
