import { existsSync, readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const require = createRequire(import.meta.url);
const root = process.cwd();
const failures = [];
const passes = [];

// Default expectation is `false` until GBP support case 1-0569000042138 completes
// and Angel explicitly approves the Shaw switch.
const EXPECTED_SHAW_LIVE_DEFAULT = process.env.SHAW_EXPECT_LIVE === "1";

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

function listFiles(dir, matcher = /\.(ts|tsx|json)$/) {
  return readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((entry) => {
    const rel = path.join(dir, entry.name);
    if (entry.isDirectory()) return listFiles(rel, matcher);
    return matcher.test(entry.name) ? [rel] : [];
  });
}

function loadTsModule(relativePath, imports = {}, sourceTransform = null) {
  const rawSource = read(relativePath);
  const source = sourceTransform ? sourceTransform(rawSource) : rawSource;
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX,
      target: ts.ScriptTarget.ES2022,
    },
    fileName: relativePath,
  }).outputText;

  const exports = {};
  const moduleObj = { exports };
  vm.runInNewContext(
    transpiled,
    {
      exports,
      module: moduleObj,
      require: (specifier) => {
        if (specifier in imports) return imports[specifier];
        if (specifier === "react" || specifier === "react/jsx-runtime") {
          return require(specifier);
        }
        throw new Error(`Unmocked import "${specifier}" in ${relativePath}`);
      },
    },
    { filename: relativePath },
  );
  return moduleObj.exports;
}

function extractJsonLdObjects(html) {
  const matches = [
    ...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi),
  ];
  return matches.map((match) => JSON.parse(match[1]));
}

// 1. Service-area & route inventory checks
const serviceAreasSource = read("src/lib/serviceAreas.ts");
const sitemapSource = read("src/app/sitemap.ts");
const robotsSource = read("src/app/robots.ts");
const llmsTxt = read("public/llms.txt");
const googleRatingSource = read("src/lib/googleRating.ts");
const schemaMarkupSource = read("src/components/SchemaMarkup.tsx");
const googleMapEmbedSource = read("src/components/GoogleMapEmbed.tsx");
const mapEmbedSource = read("src/components/MapEmbed.tsx");
const serviceCityPageSource = read("src/components/ServiceCityPage.tsx");
const serviceAreaPageSource = read("src/components/ServiceAreaPage.tsx");
const serviceDetailPageSource = read("src/components/ServiceDetailPage.tsx");
const commercialServicePageSource = read("src/components/CommercialServicePage.tsx");
const contactPageSource = read("src/app/contact/page.tsx");

const neighborhoodSlugs = ["north-fresno", "tower-district", "fig-garden", "woodward-park"];
const expectedAreaSlugs = ["fresno", "clovis", "madera", ...neighborhoodSlugs];
const removedAreaSlugs = [
  "sanger",
  "selma",
  "kingsburg",
  "reedley",
  "visalia",
  "tulare",
  "hanford",
  "lemoore",
  "san-jose",
];

const areaSlugs = [...serviceAreasSource.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
const uniqueAreaSlugs = new Set(areaSlugs);

assert(
  areaSlugs.length === uniqueAreaSlugs.size &&
    areaSlugs.length === expectedAreaSlugs.length &&
    expectedAreaSlugs.every((slug) => uniqueAreaSlugs.has(slug)),
  "service area registry contains exactly Fresno, Clovis, Madera, and the 4 approved Fresno neighborhoods",
);

for (const slug of removedAreaSlugs) {
  assert(
    !uniqueAreaSlugs.has(slug) &&
      !existsSync(path.join(root, `src/app/cleaning-services-${slug}/page.tsx`)),
    `out-of-area market excluded from service areas and routes: ${slug}`,
  );
}

for (const slug of expectedAreaSlugs) {
  assert(
    existsSync(path.join(root, `src/app/cleaning-services-${slug}/page.tsx`)),
    `city/neighborhood hub route exists for ${slug}`,
  );
}

// 2. Runtime load of L1 modules (default committed state)
const linkStub = {
  __esModule: true,
  default: ({ href, className, children }) =>
    createElement("a", { href, className }, children),
};

const businessMod = loadTsModule("src/lib/business.ts");
const ratingMod = loadTsModule("src/lib/googleRating.ts");
const schemaMod = loadTsModule("src/components/SchemaMarkup.tsx", {
  "@/lib/business": businessMod,
});
const breadcrumbMod = loadTsModule("src/components/BreadcrumbSchema.tsx");
const googleMapEmbedMod = loadTsModule("src/components/GoogleMapEmbed.tsx", {
  "@/lib/business": businessMod,
});
const mapEmbedMod = loadTsModule("src/components/MapEmbed.tsx", {
  "next/link": linkStub,
  "@/lib/business": businessMod,
});

// 3. Locked Fact #4: ZERO AggregateRating / reviewCount / ratingCount / numeric review claims
const ratingSchemaBanRegex = /\b(?:AggregateRating|aggregateRating|reviewCount|ratingCount)\b/;
const reviewCountTextRegex =
  /\b\d[\d,]*\s*\+?\s*(?:verified\s+|google\s+|five-star\s+|5-star\s+|customer\s+|happy\s+)*(?:reviews?|ratings?)\b/i;

const allSrcFiles = listFiles("src");
const filesWithRatingSchema = allSrcFiles.filter((rel) =>
  ratingSchemaBanRegex.test(read(rel)),
);

assert(
  filesWithRatingSchema.length === 0 &&
    !ratingSchemaBanRegex.test(llmsTxt) &&
    !("reviewCount" in ratingMod.googleRating) &&
    !("ratingCount" in ratingMod.googleRating),
  `zero AggregateRating, reviewCount, or ratingCount anywhere in src/ or public/llms.txt (found: ${filesWithRatingSchema.join(", ") || "none"})`,
);

assert(
  ratingMod.googleRating.score === "5.0" &&
    ratingMod.googleRating.ratingValue === "5.0" &&
    ratingMod.googleRating.rating === 5.0 &&
    ratingMod.googleRating.label === "5.0 Rated on Google" &&
    ratingMod.googleRating.clientProof === "hundreds of happy clients" &&
    !reviewCountTextRegex.test(googleRatingSource) &&
    !reviewCountTextRegex.test(schemaMarkupSource) &&
    !reviewCountTextRegex.test(llmsTxt),
  "googleRating.ts and public/llms.txt expose 5.0 rating and hundreds of happy clients with zero numeric review counts",
);

// 4. Root HouseCleaningService JSON-LD graph verification
const rootSchemaHtml = renderToStaticMarkup(createElement(schemaMod.default));
const rootJsonLdList = extractJsonLdObjects(rootSchemaHtml);
assert(
  rootJsonLdList.length === 1 && Array.isArray(rootJsonLdList[0]["@graph"]),
  "SchemaMarkup renders a single valid JSON-LD @graph script block",
);

const rootGraph = rootJsonLdList[0]["@graph"];
const orgNode = rootGraph.find((node) => node["@type"] === "Organization");
const webSiteNode = rootGraph.find((node) => node["@type"] === "WebSite");
const houseCleaningNodes = rootGraph.filter(
  (node) => node["@type"] === "HouseCleaningService",
);
const genericLocalBusinessNodes = rootGraph.filter(
  (node) => node["@type"] === "LocalBusiness",
);
const hcs = houseCleaningNodes[0];

assert(
  Boolean(orgNode) &&
    orgNode["@id"] === "https://newstarcleaning.com/#organization" &&
    Boolean(webSiteNode) &&
    webSiteNode["@id"] === "https://newstarcleaning.com/#website" &&
    houseCleaningNodes.length === 1 &&
    genericLocalBusinessNodes.length === 0 &&
    hcs["@id"] === "https://newstarcleaning.com/#localbusiness",
  "root @graph emits Organization, WebSite, and exactly 1 HouseCleaningService (#localbusiness) with 0 generic LocalBusiness nodes",
);

const servedCityNames = (hcs.areaServed ?? []).map((city) => city.name);
assert(
  hcs.name === "New Star Cleaning" &&
    hcs.telephone === "+1-559-785-2822" &&
    hcs.url === "https://newstarcleaning.com" &&
    hcs.priceRange === "$$" &&
    servedCityNames.length === 3 &&
    ["Fresno", "Clovis", "Madera"].every((city) => servedCityNames.includes(city)) &&
    hcs.sameAs.includes("https://www.yelp.com/biz/new-star-cleaning-fresno") &&
    hcs.sameAs.includes(businessMod.business.facebookUrl) &&
    !("aggregateRating" in hcs),
  "HouseCleaningService carries canonical NAP, Fresno/Clovis/Madera City areaServed, Yelp & Facebook sameAs, and 0 aggregateRating",
);

const offerItems = hcs.hasOfferCatalog?.itemListElement ?? [];
const residentialPrices = offerItems
  .filter((item) => item.priceSpecification)
  .map((item) => ({
    type: item.priceSpecification["@type"],
    minPrice: item.priceSpecification.minPrice,
    currency: item.priceSpecification.priceCurrency,
  }));
const commercialOffers = offerItems.filter((item) => !item.priceSpecification);

assert(
  offerItems.length === 5 &&
    residentialPrices.length === 3 &&
    residentialPrices.every(
      (p) => p.type === "UnitPriceSpecification" && p.currency === "USD",
    ) &&
    [165, 235, 325].every((floor) =>
      residentialPrices.some((p) => p.minPrice === floor),
    ) &&
    commercialOffers.length === 2 &&
    commercialOffers.every(
      (offer) =>
        typeof offer.description === "string" &&
        offer.description.length > 15 &&
        !/\$\d+/.test(offer.description),
    ),
  "OfferCatalog emits numeric UnitPriceSpecification floors ($165 / $235 / $325 USD) for residential tiers and walkthrough descriptions without fake dollar floors for commercial/post-construction",
);

// 5. Typed ServiceSchema, ContactSchema, FaqSchema, and BreadcrumbSchema helpers
const resServiceHtml = renderToStaticMarkup(
  createElement(schemaMod.ServiceSchema, {
    name: "Deep Cleaning",
    serviceType: "Deep house cleaning",
    description: "One-time deep house cleaning in Fresno, Clovis, and Madera.",
    url: "https://newstarcleaning.com/services/deep-cleaning",
    minPrice: 235,
  }),
);
const [resServiceJson] = extractJsonLdObjects(resServiceHtml);

const commServiceHtml = renderToStaticMarkup(
  createElement(schemaMod.ServiceSchema, {
    name: "Office & Commercial Cleaning",
    serviceType: "Commercial and office cleaning",
    description: "Walkthrough-based commercial cleaning, month-to-month, no long contracts.",
    url: "https://newstarcleaning.com/services/commercial-cleaning",
  }),
);
const [commServiceJson] = extractJsonLdObjects(commServiceHtml);

const contactHtml = renderToStaticMarkup(createElement(schemaMod.ContactSchema));
const [contactJson] = extractJsonLdObjects(contactHtml);

const faqHtml = renderToStaticMarkup(
  createElement(schemaMod.FaqSchema, {
    faqs: [{ question: "Do you bring supplies?", answer: "Yes, supplies and vacuums are included." }],
  }),
);
const [faqJson] = extractJsonLdObjects(faqHtml);

const breadcrumbHtml = renderToStaticMarkup(
  createElement(breadcrumbMod.default, {
    items: [
      { name: "Home", url: "https://newstarcleaning.com" },
      { name: "Services", url: "https://newstarcleaning.com/services" },
    ],
  }),
);
const [breadcrumbJson] = extractJsonLdObjects(breadcrumbHtml);

assert(
  resServiceJson["@type"] === "Service" &&
    resServiceJson.serviceType === "Deep house cleaning" &&
    resServiceJson.provider["@id"] === "https://newstarcleaning.com/#localbusiness" &&
    resServiceJson.offers?.priceSpecification?.["@type"] === "UnitPriceSpecification" &&
    resServiceJson.offers?.priceSpecification?.minPrice === 235 &&
    !("aggregateRating" in resServiceJson) &&
    commServiceJson["@type"] === "Service" &&
    commServiceJson.serviceType === "Commercial and office cleaning" &&
    commServiceJson.provider["@id"] === "https://newstarcleaning.com/#localbusiness" &&
    !commServiceJson.offers?.priceSpecification &&
    commServiceJson.offers?.description?.includes("month-to-month, no long contracts") &&
    !("aggregateRating" in commServiceJson) &&
    contactJson["@type"] === "ContactPage" &&
    contactJson.mainEntity["@id"] === "https://newstarcleaning.com/#localbusiness" &&
    faqJson["@type"] === "FAQPage" &&
    faqJson.mainEntity.length === 1 &&
    breadcrumbJson["@type"] === "BreadcrumbList" &&
    breadcrumbJson.itemListElement.length === 2,
  "ServiceSchema, ContactSchema, FaqSchema, and BreadcrumbSchema helpers emit valid typed JSON-LD with 0 aggregateRating nodes",
);

// 6. Locked Site-Copy Facts #1, #2, #5, #6 in llms.txt & SchemaMarkup.tsx
assert(
  llmsTxt.includes("Liability insured, certificate of insurance (COI) available on request.") &&
    llmsTxt.includes("month-to-month, no long contracts") &&
    llmsTxt.includes("5.0 Rated on Google") &&
    llmsTxt.includes("hundreds of happy clients") &&
    llmsTxt.includes("(559) 785-2822") &&
    llmsTxt.includes("$165") &&
    llmsTxt.includes("$235") &&
    llmsTxt.includes("$325") &&
    !/\b(?:Thimble|bonded|licensed|fully insured|guarantee)\b/i.test(llmsTxt) &&
    !/\$55-\$65\/PH/i.test(llmsTxt) &&
    !/\u2014|->|\u2192|\u2197/.test(llmsTxt) &&
    !/\u2014|->|\u2192|\u2197/.test(googleMapEmbedSource) &&
    !/\u2014|->|\u2192|\u2197/.test(mapEmbedSource),
  "llms.txt, SchemaMarkup, and map embeds enforce Locked Site-Copy Facts (COI wording, month-to-month no long contracts, 0 carrier/bonded/licensed/guarantee/rate claims, 0 arrows/em-dashes)",
);

// 7. Gated Shaw Ave Entity Switch: Default OFF (`false`) + 0 Shaw Leak + Toggle ON (`true`) Proof
const shawLeakRegex = /647|Shaw|93704|3858860756482309949/i;
const shawBusinessValueLeakRegex = /\b647\b|Shaw|\b93704\b|3858860756482309949/i;
const renderedGoogleMapOff = renderToStaticMarkup(createElement(googleMapEmbedMod.default));
const renderedMapOff = renderToStaticMarkup(createElement(mapEmbedMod.default));

assert(
  businessMod.shawEntityLive === EXPECTED_SHAW_LIVE_DEFAULT,
  `shawEntityLive in src/lib/business.ts matches expected state (${EXPECTED_SHAW_LIVE_DEFAULT})`,
);

if (!EXPECTED_SHAW_LIVE_DEFAULT) {
  assert(
    businessMod.business.googleMapsUrl ===
      "https://www.google.com/maps?cid=17160713985942079636" &&
      hcs.hasMap === "https://www.google.com/maps?cid=17160713985942079636" &&
      !("streetAddress" in hcs.address) &&
      !("postalCode" in hcs.address) &&
      !("geo" in hcs) &&
      renderedGoogleMapOff.includes("cid=17160713985942079636&amp;output=embed") &&
      renderedMapOff.includes("cid=17160713985942079636&amp;output=embed") &&
      !shawLeakRegex.test(rootSchemaHtml) &&
      !shawLeakRegex.test(contactHtml) &&
      !shawLeakRegex.test(renderedGoogleMapOff) &&
      !shawLeakRegex.test(renderedMapOff) &&
      !shawBusinessValueLeakRegex.test(
        JSON.stringify({ ...businessMod.business, shawEntityLive: undefined }),
      ) &&
      !shawLeakRegex.test(llmsTxt) &&
      !shawLeakRegex.test(googleMapEmbedSource) &&
      !shawLeakRegex.test(mapEmbedSource),
    "when shawEntityLive === false, 0 bytes of 647, Shaw, 93704, or 3858860756482309949 appear in rendered JSON-LD, map embeds, business object, or public/llms.txt",
  );
}

// In-memory toggle proof (`shawEntityLive = true`) without mutating disk
const businessOnMod = loadTsModule("src/lib/business.ts", {}, (src) =>
  src.replace(
    "export const shawEntityLive: boolean = false;",
    "export const shawEntityLive: boolean = true;",
  ),
);
const schemaOnMod = loadTsModule("src/components/SchemaMarkup.tsx", {
  "@/lib/business": businessOnMod,
});
const googleMapOnMod = loadTsModule("src/components/GoogleMapEmbed.tsx", {
  "@/lib/business": businessOnMod,
});
const mapOnMod = loadTsModule("src/components/MapEmbed.tsx", {
  "next/link": linkStub,
  "@/lib/business": businessOnMod,
});

const rootSchemaOnHtml = renderToStaticMarkup(createElement(schemaOnMod.default));
const [rootOnJson] = extractJsonLdObjects(rootSchemaOnHtml);
const hcsOn = rootOnJson["@graph"].find(
  (node) => node["@type"] === "HouseCleaningService",
);
const renderedGoogleMapOn = renderToStaticMarkup(createElement(googleMapOnMod.default));
const renderedMapOn = renderToStaticMarkup(createElement(mapOnMod.default));

assert(
  businessOnMod.shawEntityLive === true &&
    businessOnMod.business.googleMapsUrl ===
      "https://www.google.com/maps?cid=3858860756482309949" &&
    hcsOn.address["@type"] === "PostalAddress" &&
    hcsOn.address.streetAddress === "647 W Shaw Ave" &&
    hcsOn.address.addressLocality === "Fresno" &&
    hcsOn.address.addressRegion === "CA" &&
    hcsOn.address.postalCode === "93704" &&
    hcsOn.address.addressCountry === "US" &&
    hcsOn.geo["@type"] === "GeoCoordinates" &&
    hcsOn.geo.latitude === 36.8081802 &&
    hcsOn.geo.longitude === -119.8048803 &&
    hcsOn.hasMap === "https://www.google.com/maps?cid=3858860756482309949" &&
    hcsOn.sameAs.includes("https://www.google.com/maps?cid=3858860756482309949") &&
    Array.isArray(hcsOn.openingHoursSpecification) &&
    hcsOn.openingHoursSpecification.length === 2 &&
    hcsOn.openingHoursSpecification[0].opens === "08:00" &&
    hcsOn.openingHoursSpecification[0].closes === "18:00" &&
    hcsOn.openingHoursSpecification[1].dayOfWeek[0] === "Saturday" &&
    hcsOn.openingHoursSpecification[1].opens === "08:00" &&
    hcsOn.openingHoursSpecification[1].closes === "17:00" &&
    renderedGoogleMapOn.includes("cid=3858860756482309949&amp;output=embed") &&
    renderedGoogleMapOn.includes("647 W Shaw Ave, Fresno, CA 93704") &&
    renderedMapOn.includes("cid=3858860756482309949&amp;output=embed"),
  "toggling shawEntityLive === true atomically emits PostalAddress (647 W Shaw Ave, Fresno, CA 93704), GeoCoordinates, Mo-Fr 08:00-18:00 & Sa 08:00-17:00 hours, CID 3858860756482309949 hasMap/sameAs, and Shaw map embeds",
);

assert(
  existsSync(path.join(root, "SHAW-SWITCH-RUNBOOK.md")) &&
    read("SHAW-SWITCH-RUNBOOK.md").includes("1-0569000042138") &&
    read("SHAW-SWITCH-RUNBOOK.md").includes("3858860756482309949") &&
    read("SHAW-SWITCH-RUNBOOK.md").includes("shawEntityLive"),
  "SHAW-SWITCH-RUNBOOK.md documents the 3-gate pre-flight checklist and atomic switch procedure",
);

// 8. Sitemap & Robots runtime verification
const realWorkPhotosStub = new Proxy(
  {},
  {
    get: (_target, prop) => ({ src: `/photos/${String(prop)}.webp`, alt: String(prop) }),
  },
);
const serviceAreasMod = loadTsModule("src/lib/serviceAreas.ts", {
  "@/lib/realWorkPhotos": realWorkPhotosStub,
});
const servicesMod = loadTsModule("src/lib/services.ts");
const serviceCityPagesMod = loadTsModule("src/lib/serviceCityPages.ts", {
  "@/lib/realWorkPhotos": realWorkPhotosStub,
});
const blogPostsMod = loadTsModule("src/lib/blogPosts.ts");

const sitemapMod = loadTsModule("src/app/sitemap.ts", {
  "@/lib/business": businessMod,
  "@/lib/serviceAreas": serviceAreasMod,
  "@/lib/services": servicesMod,
  "@/lib/blogPosts": blogPostsMod,
  "@/lib/serviceCityPages": serviceCityPagesMod,
});
const robotsMod = loadTsModule("src/app/robots.ts");

const sitemapEntries = sitemapMod.default();
const sitemapUrls = sitemapEntries.map((entry) => entry.url);
const expectedSitemapCount =
  11 +
  serviceAreasMod.serviceAreas.length +
  servicesMod.services.length +
  serviceCityPagesMod.indexableServiceCityPaths.length +
  blogPostsMod.blogPosts.length;

assert(
  sitemapEntries.length === expectedSitemapCount &&
    sitemapUrls.includes("https://newstarcleaning.com") &&
    sitemapUrls.includes("https://newstarcleaning.com/services") &&
    sitemapUrls.includes("https://newstarcleaning.com/service-areas") &&
    sitemapUrls.includes("https://newstarcleaning.com/cleaning-services-fresno") &&
    sitemapUrls.every(
      (url) =>
        !url.includes("/lp/") &&
        !url.endsWith("/google-ads") &&
        !url.includes("/google-ads?") &&
        !url.endsWith("/commercial-quote") &&
        !url.endsWith("/sms-opt-in") &&
        !url.includes("/api/"),
    ) &&
    sitemapSource.includes('"/lp/"') &&
    sitemapSource.includes('"/google-ads"'),
  `sitemap.ts outputs all ${expectedSitemapCount} indexable organic URLs and excludes /lp/*, /google-ads, /commercial-quote, /sms-opt-in, and /api/*`,
);

const robotsConfig = robotsMod.default();
const robotRules = Array.isArray(robotsConfig.rules)
  ? robotsConfig.rules
  : [robotsConfig.rules];
const namedBots = robotRules.flatMap((rule) =>
  Array.isArray(rule.userAgent) ? rule.userAgent : [rule.userAgent],
);
const requiredCrawlers = [
  "*",
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Google-Extended",
];

assert(
  robotsConfig.sitemap === "https://newstarcleaning.com/sitemap.xml" &&
    requiredCrawlers.every((bot) => namedBots.includes(bot)) &&
    robotRules.every(
      (rule) =>
        rule.allow === "/" &&
        Array.isArray(rule.disallow) &&
        rule.disallow.includes("/api/"),
    ) &&
    robotsSource.includes("OAI-SearchBot"),
  "robots.ts allows Googlebot, Bingbot, and AI search crawlers while disallowing /api/ and advertising sitemap.xml",
);

// 9. Downstream template schema contracts remain intact
assert(
  contactPageSource.includes("ContactSchema") &&
    (serviceAreaPageSource.includes("BreadcrumbSchema") ||
      serviceAreaPageSource.includes("BreadcrumbList")) &&
    (serviceAreaPageSource.includes("FAQPage") ||
      serviceAreaPageSource.includes("FaqSchema")) &&
    (serviceDetailPageSource.includes("BreadcrumbSchema") ||
      serviceDetailPageSource.includes("BreadcrumbList")) &&
    (serviceDetailPageSource.includes("FAQPage") ||
      serviceDetailPageSource.includes("FaqSchema")) &&
    (commercialServicePageSource.includes("BreadcrumbSchema") ||
      commercialServicePageSource.includes("BreadcrumbList")) &&
    (serviceCityPageSource.includes("FAQPage") ||
      serviceCityPageSource.includes("FaqSchema")),
  "template pages retain ContactSchema, BreadcrumbSchema, and FAQPage structured data wiring",
);

if (failures.length) {
  console.error("SEO readiness failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`SEO readiness checks passed (${passes.length}/${passes.length}):`);
for (const pass of passes) console.log(`- ${pass}`);
