import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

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

const services = read("src/lib/services.ts");
const checklist = read("src/app/checklist/page.tsx");
const serviceDetailPage = read("src/components/ServiceDetailPage.tsx");
const serviceCityPage = read("src/components/ServiceCityPage.tsx");
const servicesHub = read("src/app/services/page.tsx");
const quickQuoteForm = read("src/components/PriceLeadForm.tsx");
const layout = read("src/app/layout.tsx");
const home = read("src/app/page.tsx");
const googleAds = read("src/app/google-ads/GoogleAdsLandingPageClient.tsx");
const blogPosts = read("src/lib/blogPosts.ts");
const terms = read("src/app/terms/page.tsx");
const header = read("src/components/Header.tsx") + read("src/components/HomeHeader.tsx");
const footer = read("src/components/Footer.tsx") + read("src/components/HomeFooter.tsx");
const nextConfig = read("next.config.ts");
const deepPage = read("src/app/services/deep-cleaning/page.tsx");
const moveOutPage = read("src/app/services/move-out-cleaning/page.tsx");

for (const token of [
  "availableAddOns",
  "notIncluded",
  "scopeNotes",
  "serviceLimitations",
  "clientPrepChecklist",
]) {
  assert(services.includes(token), `services data exposes ${token}`);
}

for (const requiredCopy of [
  "Laundry, folding, ironing, or changing linens",
  "Washing dishes, loading dishwashers",
  "Organizing, decluttering",
  "Making beds",
  "Add-ons must be requested before the appointment",
]) {
  assert(
    services.includes(requiredCopy),
    `services data names scope boundary: ${requiredCopy}`,
  );
}

assert(
  checklist.includes("serviceLimitations") &&
    checklist.includes("clientPrepChecklist") &&
    checklist.includes("FAQPage") &&
    checklist.includes("BreadcrumbSchema") &&
    checklist.includes("Laundry, dishes, bed making, organizing, packing, moving furniture, and restoration") &&
    checklist.includes("<summary>Not included</summary>"),
  "checklist page renders scope, prep, exclusions, breadcrumbs, and FAQ schema",
);

assert(
  serviceDetailPage.includes("<UnifiedCleaningChecklist") &&
    serviceDetailPage.includes("scopeNotes") &&
    serviceDetailPage.includes("clientPrepChecklist") &&
    serviceDetailPage.includes("/checklist"),
  "service detail pages render UnifiedCleaningChecklist, scope notes, prep checklist, and checklist link",
);

assert(
  serviceCityPage.includes("availableAddOns") &&
    serviceCityPage.includes("notIncluded") &&
    serviceCityPage.includes("/checklist"),
  "service-city pages repeat add-ons, exclusions, and checklist link",
);

assert(
  ["Laundry", "dishes", "organizing", "bed making", "not included"].every(term => servicesHub.includes(term)) &&
    servicesHub.includes("/checklist"),
  "services hub explains add-on boundaries and links checklist",
);

assert(
  quickQuoteForm.includes("Post-construction cleaning") &&
    quickQuoteForm.includes("Office / commercial cleaning") &&
    !quickQuoteForm.includes("Vacation rental / Airbnb cleaning"),
  "QuickQuoteForm exposes the scoped project/commercial options without adding vacation-rental work",
);

assert(
  !existsSync(path.join(root, "src/components/ContactForm.tsx")),
  "the retired ContactForm no longer exists to carry unsupported options",
);

assert(
  !layout.includes("maid service Clovis"),
  "metadata keywords avoid maid-service positioning",
);

const oldRiskyClaims = [
  "cleaning includes the inside of an empty oven",
  "cleaning includes an empty oven",
  "Beds made",
  "Laundry (wash/dry/fold)",
  "Get Your Full Deposit Back",
  "Get Your Deposit Back",
  "Deposit-back-quality",
  "Get your deposit back or start fresh",
  "Every surface deep-scrubbed",
  "Inside appliances & cabinets",
  "Full property cleaning",
  "inspection-grade move-in/move-out",
  "top-to-bottom clean",
];

for (const [fileName, contents] of [
  ["home", home],
  ["google ads", googleAds],
  ["blog posts", blogPosts],
  ["checklist", checklist],
  ["services hub", servicesHub],
  ["service areas", read("src/components/ServiceAreaPage.tsx")],
  ["deep page", deepPage],
  ["move-out page", moveOutPage],
  ["quick quote form", quickQuoteForm],
  ["services data", services],
]) {
  const matched = oldRiskyClaims.filter((claim) => contents.includes(claim));
  assert(matched.length === 0, `${fileName} has no old risky claims`);
}

assert(
  blogPosts.includes("move-out-cleaning-checklist-before-inspection") &&
    !blogPosts.includes('slug: "move-out-cleaning-checklist-get-your-deposit-back"') &&
    nextConfig.includes("/blog/move-out-cleaning-checklist-get-your-deposit-back") &&
    nextConfig.includes("/blog/move-out-cleaning-checklist-before-inspection"),
  "move-out blog was renamed and old URL redirects",
);

assert(
  terms.includes("New Star Cleaning is a cleaning service") &&
    terms.includes("we do not provide laundry") &&
    terms.includes("Move-in and move-out cleaning does not determine"),
  "terms include service-scope exclusions and deposit disclaimer",
);

assert(
  header.includes('href="/checklist"') && footer.includes('"/checklist"'),
  "header and footer link the service checklist",
);

assert(
  deepPage.includes("from $235") &&
    !deepPage.toLowerCase().includes("inside oven included") &&
    moveOutPage.includes("from $325") &&
    moveOutPage.includes("cleared cabinets, drawers, closets") &&
    services.includes("Oven and refrigerator interiors available as add-ons") &&
    !moveOutPage.toLowerCase().includes("same-week") &&
    !moveOutPage.toLowerCase().includes("deposit back"),
  "service metadata avoids base-scope overpromises",
);

if (failures.length) {
  console.error("Service scope verification failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("Service scope checks passed:");
for (const pass of passes) console.log(`- ${pass}`);
