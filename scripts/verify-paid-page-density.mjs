import { readFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const page = readFileSync(path.join(root, "src/app/google-ads/GoogleAdsLandingPageClient.tsx"), "utf8");
const marker = readFileSync(path.join(root, "src/app/google-ads/page.tsx"), "utf8");
const css = readFileSync(path.join(root, "src/app/google-ads/paid-reference.css"), "utf8");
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

assert(marker.includes('data-paid-layout-version="photo-led-v5-continuity"') && marker.includes('import "./paid-reference.css"'), "paid page exposes photo-led continuity marker and loads paid-only CSS");
assert(css.includes(".paid-hero-story { display: contents;") && css.includes(".paid-hero-form { order: 2;") && css.includes(".paid-hero-media { order: 3;") && css.includes(".paid-hero-story { display: grid;") && !page.includes("lg:row-span-2"), "coherent desktop story column replaces stretched rows; mobile form precedes new photography");
assert(css.includes("width: 156px") && css.includes("width: 190px") && page.includes("/brand/nsc-lockup-horizontal-reverse.svg"), "paid header uses approved homepage logo asset and responsive widths");
assert(page.includes("window.visualViewport") && page.includes("!editing && !keyboardOpen") && css.includes("env(safe-area-inset-bottom"), "sticky CTA respects active inputs, visual viewport keyboard and safe area");
assert(page.includes('aria-label="Six New Star before-and-after cleaning results"') && page.includes('tabIndex={0}') && css.includes(".paid-proof-gallery:focus-visible"), "proof rail is named, keyboard-focusable and visibly focused");
assert(page.includes("BeforeAfterGallery") && page.includes("ProcessStrip"), "paid page uses proof and process components");
assert(page.includes("snap-mandatory") && page.includes("Swipe to see all six results"), "mobile proof uses a compact six-result swipe gallery");
assert(page.includes("getBoundingClientRect().bottom <= 0") && page.includes('addEventListener("scroll"'), "mobile sticky CTA stays hidden while the quote form is visible");
assert(directSectionCount === 2, `paid render has two direct sections instead of stacked content walls (found ${directSectionCount})`);
assert(questionCount >= 12 && questionCount <= 18, `paid intents stay tight at 2-3 FAQs each (found ${questionCount} questions)`);
for (const asset of [
  "shower-pan-before.webp",
  "shower-pan-after.webp",
  "luxury-bath-before.webp",
  "luxury-bath-after.webp",
  "moveout-kitchen-before.webp",
  "moveout-kitchen-after.webp",
  "oven-interior-before.webp",
  "oven-interior-after.webp",
  "fridge-interior-before.webp",
  "fridge-interior-after.webp",
  "ac-vent-before.webp",
  "ac-vent-after.webp",
]) {
  assert(page.includes(`/images/before-after/${asset}`), `paid gallery includes /images/before-after/${asset}`);
}
for (const rejected of [
  "PricingGuide",
  "SectionCard",
  "scopeBullets",
  "addonBullets",
  "boundaryBullets",
  "heroBullets",
  "WhyNewStarComparison",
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

if (failures.length) {
  console.error("Paid page density verification failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("Paid page density checks passed:");
for (const pass of passes) console.log(`- ${pass}`);
