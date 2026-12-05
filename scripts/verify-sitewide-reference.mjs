import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import vm from "node:vm";
import ts from "typescript";
import sharp from "sharp";

const read = (file) => readFileSync(file, "utf8");
function load(file, imports = {}) {
  const exports = {};
  vm.runInNewContext(
    ts.transpileModule(read(file), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    }).outputText,
    {
      exports,
      URLSearchParams,
      require: (name) => {
        assert(name in imports, `unexpected dependency ${name}`);
        return imports[name];
      },
    },
  );
  return exports;
}

const home = load("src/lib/homeQuoteContext.ts");
const markets = {};
vm.runInNewContext(
  ts.transpileModule(read("src/lib/markets.ts"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText,
  { exports: markets, URL, process: { env: {} } },
);
const { siteQuoteParams, siteQuoteHref } = load("src/lib/siteQuoteContext.ts", {
  "@/lib/homeQuoteContext": home,
  "@/lib/markets": markets,
});
const cities = {
  fresno: "Fresno",
  clovis: "Clovis",
  madera: "Madera",
  "north-fresno": "North Fresno",
  "tower-district": "Tower District",
  "fig-garden": "Fig Garden",
  "woodward-park": "Woodward Park",
};
const services = ["standard-cleaning", "deep-cleaning", "move-out-cleaning"];
let cases = 0;
for (const [slug, city] of Object.entries(cities)) {
  const incoming =
    "nsc_service=deep-cleaning&nsc_city=Other&utm_source=original&gclid=preserved&nsc_frequency=monthly";
  const area = siteQuoteParams(`/cleaning-services-${slug}`, incoming);
  assert.equal(area.get("city"), city);
  assert.equal(area.get("service"), "deep-cleaning");
  assert.equal(area.get("frequency"), "monthly");
  cases++;
  for (const service of services) {
    const query = siteQuoteParams(`/${service}-${slug}`, incoming);
    assert.equal(query.get("service"), service);
    assert.equal(query.get("city"), city);
    assert.equal(query.get("utm_source"), "original");
    assert.equal(query.get("gclid"), "preserved");
    assert(!query.has("nsc_service") && !query.has("nsc_city"));
    cases++;
  }
}
for (const service of services) {
  const result = new URL(
    siteQuoteHref(`/services/${service}`, "service=wrong&city=Clovis&utm_source=original"),
    "https://newstarcleaning.com",
  );
  assert.equal(result.pathname, "/book-now");
  assert.equal(result.searchParams.get("service"), service);
  assert.equal(result.searchParams.get("city"), "Clovis");
  cases++;
}
for (const routePath of [
  "/services/commercial-cleaning",
  "/services/post-construction-cleaning",
  "/commercial-quote",
]) {
  const href = new URL(
    siteQuoteHref(routePath, "city=Clovis&service=deep-cleaning&utm_source=original"),
    "https://newstarcleaning.com",
  );
  assert.equal(href.pathname, "/commercial-quote");
  assert(home.isBusinessCleaning(href.searchParams.get("service")));
  assert.equal(href.searchParams.get("city"), "Clovis");
  cases++;
}
for (const query of ["service=post-construction", "nsc_service=commercial"]) {
  assert(siteQuoteHref("/", query).startsWith("/commercial-quote?"));
  cases++;
}
for (const component of ["Header", "Footer"]) {
  const source = read(`src/components/${component}.tsx`);
  assert(source.includes('pathname.startsWith("/google-ads")') && source.includes("return null"));
  assert(source.includes(`<Home${component}`));
}

const layoutSource = read("src/app/layout.tsx");
assert(layoutSource.includes('import "./nsc-tokens.css"'));
assert(layoutSource.includes('import "./site-reference.css"'));
assert(layoutSource.includes("MonaSansVF.woff2"));
assert(!layoutSource.includes("newsreader-latin-700-normal.woff2"), "layout removes retired Newsreader");
assert(!layoutSource.includes("source-sans-3-latin-wght-normal.woff2"), "layout removes retired Source Sans 3");
assert(!layoutSource.includes("Plus_Jakarta_Sans"), "layout removes Plus_Jakarta_Sans");

const bookingLinkSource = read("src/components/HomeBookingContextLink.tsx");
assert(
  bookingLinkSource.includes('const label = "Book online"'),
  "header CTA renders Book online as a single unbroken text node",
);
assert(
  !bookingLinkSource.includes("useSearchParams"),
  "HomeBookingContextLink avoids SSR useSearchParams CSR bailout",
);
assert(existsSync("scripts/verify-deslop.mjs"), "verify-deslop.mjs exists");

const routes = [
  "about",
  "book-now",
  "contact",
  "commercial-quote",
  "services",
  "service-areas",
  "blog",
  "blog/[slug]",
  "checklist",
  "privacy",
  "terms",
  "sms-opt-in",
  "[serviceCity]",
];
for (const route of routes) {
  const source = read(
    route === "[serviceCity]" ? "src/components/ServiceCityPage.tsx" : `src/app/${route}/page.tsx`,
  );
  assert(source.includes('className="site-reference"'), `${route}: active reference layout`);
  assert(
    !/blur-3xl|line-clamp|shadow-elev|shadow-soft/.test(source),
    `${route}: no old decorative/text-hiding stack`,
  );
}
const quote = read("src/app/book-now/page.tsx");
assert(!quote.includes("By submitting this form, you consent to receive"));
assert(
  quote.includes("<UnifiedPriceEstimator") &&
    quote.includes("organic_quote_page") &&
    !quote.includes("<QuickQuoteForm"),
);
for (const name of ["double-vanity-detail-new-star"]) {
  const photoPath = `public/photos/real-work/${name}.webp`;
  assert(existsSync(photoPath));
  const meta = await sharp(photoPath).metadata();
  assert.equal(meta.format, "webp");
  assert(meta.width <= 1600);
  assert(!meta.exif && !meta.xmp && !meta.iptc, `${name}: no EXIF/GPS/private metadata`);
}
const priceForm = read("src/components/PriceLeadForm.tsx");
const readyActions = priceForm.slice(
  priceForm.indexOf("    if (!ready) return null;"),
  priceForm.indexOf('  if (step === "sent" && sent)'),
);
assert.match(
  readyActions,
  /<a\s+href=\{BUSINESS\.phoneHref\}[^>]*data-phone-location=\{paidSearch \? "paid_live_price" : "organic_live_price"\}[^>]*>\s*Call\s*<\/a>/,
  "ready-price actions expose a semantic call link with paid/organic attribution",
);
const { business } = load("src/lib/business.ts");
assert.equal(
  business.facebookUrl,
  "https://www.facebook.com/people/New-Star-Cleaning/61588657059106/",
  "schema uses New Star Cleaning's own Facebook Page",
);
console.log(
  `Site-wide checks passed: ${cases} route/context cases; ${routes.length} route families; v2 local fonts & SSR Book online header; shared paid shell boundary; metadata-free photographs; ready-price call attribution; Facebook identity.`,
);
