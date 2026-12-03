import { readFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const page = readFileSync(path.join(root, "src/app/google-ads/GoogleAdsLandingPageClient.tsx"), "utf8");
const marker = readFileSync(path.join(root, "src/app/google-ads/page.tsx"), "utf8");
const css = readFileSync(path.join(root, "src/app/google-ads/paid-reference.css"), "utf8");
const sticky = readFileSync(path.join(root, "src/components/PaidQuoteStickyCTA.tsx"), "utf8");
const lpTemplate = readFileSync(path.join(root, "src/app/lp/PaidOfferLandingTemplate.tsx"), "utf8");
const form = readFileSync(path.join(root, "src/components/PriceLeadForm.tsx"), "utf8");
const failures = [];
const passes = [];

function assert(condition, message) {
  (condition ? passes : failures).push(message);
}

const componentStart = page.indexOf("export default function GoogleAdsLandingPageClient");
const renderStart = page.indexOf("  return (", componentStart);
const render = page.slice(renderStart);
const intentConfig = page.slice(page.indexOf("const INTENT_CONFIG"), page.indexOf("function normalizeCity"));
const directSectionCount = (render.match(/<section\b/g) || []).length;
const questionCount = (intentConfig.match(/question:/g) || []).length;

assert(
  marker.includes('data-paid-layout-version="photo-led-v5-continuity"') && marker.includes('import "./paid-reference.css"'),
  "paid page exposes photo-led continuity marker and loads paid-only CSS",
);
assert(
  css.includes(".paid-hero-story {") &&
    css.includes("display: contents;") &&
    css.includes(".paid-hero-form {") &&
    css.includes("order: 2;") &&
    css.includes(".paid-hero-media {") &&
    css.includes("order: 3;") &&
    css.includes("display: grid;") &&
    !page.includes("lg:row-span-2"),
  "coherent desktop story column replaces stretched rows; mobile form precedes real-work photography",
);
assert(
  css.includes("width: 156px") && css.includes("width: 190px") && page.includes("/brand/nsc-lockup-horizontal-reverse.svg"),
  "paid header uses approved homepage logo asset and responsive widths",
);
assert(
  sticky.includes("window.visualViewport") &&
    sticky.includes("editingField || keyboardOpen") &&
    sticky.includes("fixed inset-x-0 bottom-0") &&
    sticky.includes("h-12") &&
    css.includes("env(safe-area-inset-bottom"),
  "mobile sticky CTA dock is fixed at bottom with >=48px tap targets, respects keyboard/input focus and safe area",
);
assert(
  !css.includes("9999px") &&
    !page.includes("rounded-full") &&
    !lpTemplate.includes("rounded-full") &&
    !sticky.includes("rounded-full"),
  "v2 paid CSS and components contain zero 9999px or rounded-full pill radii",
);
assert(
  !page.includes("ns-moon-haze-stage") && !lpTemplate.includes("ns-moon-haze-stage"),
  "zero Moon haze surface on any paid route (/google-ads or /lp/*)",
);
assert(
  !page.includes("<TrustStrip") && !lpTemplate.includes("<TrustStrip"),
  "retired TrustStrip 4-stat bar removed from /google-ads and /lp/*",
);
assert(
  !page.includes("<figcaption") && !lpTemplate.includes("<figcaption"),
  "hero real-work photography on /google-ads and /lp/* renders uncaptioned (0 <figcaption>)",
);
assert(
  page.includes('aria-label="Six New Star before-and-after cleaning results"') &&
    page.includes("grid-cols-1 gap-6 sm:grid-cols-2") &&
    !page.includes("snap-mandatory") &&
    !page.includes("Swipe to see all six results") &&
    !page.includes("No stock photography") &&
    !page.includes("paid-proof-controls"),
  "proof gallery stacks cleanly without horizontal swipe strip, arrow buttons, or banned process/stock copy",
);
assert(page.includes("BeforeAfterGallery") && page.includes("ProcessStrip"), "paid page uses proof and process components");
assert(
  !page.includes("Mon-Sat 8am-6pm") &&
    !lpTemplate.includes("Mon-Sat 8am-6pm") &&
    page.includes("business.hoursDisplay") &&
    lpTemplate.includes("business.hoursDisplay"),
  "paid pages use canonical business.hoursDisplay instead of hardcoded Saturday 6pm hours",
);
assert(
  directSectionCount === 2,
  `paid render has two direct sections instead of stacked content walls (found ${directSectionCount})`,
);
assert(
  questionCount >= 14 && questionCount <= 18,
  `seven paid intents carry 2 to 3 concise FAQs each (found ${questionCount} questions)`,
);
for (const asset of [
  "shower-detail-before.webp",
  "shower-detail-after.webp",
  "oven-interior-before.webp",
  "oven-interior-after.webp",
  "vent-detail-before.webp",
  "vent-detail-after.webp",
  "tub-surround-before.webp",
  "tub-surround-after.webp",
  "refrigerator-full-before.webp",
  "refrigerator-full-after.webp",
  "refrigerator-detail-before.webp",
  "refrigerator-detail-after.webp",
]) {
  assert(page.includes(asset), `paid gallery includes ${asset}`);
}
for (const rejected of [
  "PricingGuide",
  "SectionCard",
  "scopeBullets",
  "addonBullets",
  "boundaryBullets",
  "heroBullets",
  "text-[4.6rem]",
]) {
  assert(!page.includes(rejected), `paid page excludes bloated legacy pattern: ${rejected}`);
}
assert(!form.includes("Prefer to talk?"), "paid form contains no competing call box");
assert(page.includes('<div id="booking-form"'), "paid hero wrapper owns the quote anchor and sticky-observer target");
assert(!form.includes('id="booking-form"'), "paid form does not duplicate the hero quote anchor ID");
assert(form.includes("Add details (optional)"), "form keeps optional details quiet and explicit");
assert(form.includes("quote_details_open"), "optional details are disclosed only on an explicit open");
assert(
  page.includes("<InteractiveScopeExplorer") &&
    page.includes('intentKey === "deep" ? "DEEP" : intentKey === "move" ? "MOVE_OUT" : "STANDARD"'),
  "paid landing mounts intent-matched InteractiveScopeExplorer without increasing direct section walls",
);
assert(
  page.includes("<PaidQuoteStickyCTA") && lpTemplate.includes("<PaidQuoteStickyCTA"),
  "both /google-ads and /lp/* routes mount PaidQuoteStickyCTA mobile dock",
);

if (failures.length) {
  console.error("Paid page density verification failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("Paid page density checks passed:");
for (const pass of passes) console.log(`- ${pass}`);
