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

// The retired second market has no source/routes; verify the current local inventory.
const serviceAreas = read("src/lib/serviceAreas.ts");
const sitemap = read("src/app/sitemap.ts");
const serviceCityPage = read("src/components/ServiceCityPage.tsx");
const schemaMarkup = read("src/components/SchemaMarkup.tsx");
const serviceAreaPage = read("src/components/ServiceAreaPage.tsx");
const serviceDetailPage = read("src/components/ServiceDetailPage.tsx");
const commercialServicePage = read("src/components/CommercialServicePage.tsx");
const servicesHub = read("src/app/services/page.tsx");
const postConstructionPage = read("src/app/services/post-construction-cleaning/page.tsx");
const commercialCleaningPage = read("src/app/services/commercial-cleaning/page.tsx");
const business = read("src/lib/business.ts");
const contactPage = read("src/app/contact/page.tsx");
const serviceAreasHub = read("src/app/service-areas/page.tsx");
const marketAreas = read("src/components/MarketAreas.tsx");
const header = read("src/components/Header.tsx") + read("src/components/HomeHeader.tsx");
const footer = read("src/components/Footer.tsx") + read("src/components/HomeFooter.tsx");
const robots = read("src/app/robots.ts");
const neighborhoodSlugs = ["north-fresno", "tower-district", "fig-garden", "woodward-park"];
const neighborhoodPages = neighborhoodSlugs.map((slug) => read(`src/app/cleaning-services-${slug}/page.tsx`));

const areaSlugs = [
  ...serviceAreas.matchAll(/slug:\s*"([^"]+)"/g),
].map((match) => match[1]);
const uniqueAreaSlugs = new Set(areaSlugs);
const expectedAreaSlugs = ["fresno", "clovis", "madera", ...neighborhoodSlugs];

assert(
  areaSlugs.length === uniqueAreaSlugs.size && areaSlugs.length === expectedAreaSlugs.length,
  `service area data has exactly ${areaSlugs.length} honest local pages`,
);

const removedAreaSlugs = ["sanger", "selma", "kingsburg", "reedley", "visalia", "tulare", "hanford", "lemoore"];

assert(
  expectedAreaSlugs.every((slug) => uniqueAreaSlugs.has(slug)) &&
    areaSlugs.every((slug) => expectedAreaSlugs.includes(slug)),
  "service area data contains only Fresno, Clovis, Madera and the four Fresno neighborhoods",
);

for (const slug of removedAreaSlugs) {
  assert(!uniqueAreaSlugs.has(slug), `out-of-range city removed from service area data: ${slug}`);
  assert(!existsSync(path.join(root, `src/app/cleaning-services-${slug}/page.tsx`)), `out-of-range city page removed: ${slug}`);
  assert(!footer.includes(`cleaning-services-${slug}`), `footer does not link out-of-range city: ${slug}`);
}


for (const field of [
  "localProof",
  "homeProfiles",
  "commonJobs",
  "bookingNote",
]) {
  const count = (serviceAreas.match(new RegExp(`\\n\\s{4}${field}:`, "g")) ?? [])
    .length;
  assert(count === areaSlugs.length, `${field} is present for every local page`);
}

for (const slug of areaSlugs) {
  assert(
    existsSync(path.join(root, `src/app/cleaning-services-${slug}/page.tsx`)),
    `indexable city page exists for ${slug}`,
  );
}

const cityServiceContent = read("src/lib/serviceCityPages.ts");
const cityServiceContentCities = [
  ...cityServiceContent.matchAll(/citySlug:\s*"([^"]+)"/g),
].map((match) => match[1]);
const cityServiceContentServices = [
  ...cityServiceContent.matchAll(/serviceSlug:\s*"([^"]+)"/g),
].map((match) => match[1]);
const indexedCitySlugs = [
  "fresno",
  "clovis",
  "madera",
  "north-fresno",
  "woodward-park",
  "fig-garden",
  "tower-district",
];
const indexedServiceSlugs = ["standard-cleaning", "deep-cleaning", "move-out-cleaning"];
const cityServicePairs = new Set(
  cityServiceContentCities.map((city, index) => `${cityServiceContentServices[index]}-${city}`),
);
const blogPostsSource = read("src/lib/blogPosts.ts");
const blogSlugCount = [...blogPostsSource.matchAll(/slug:\s*"([^"]+)"/g)].length;
const buyerIntentMoneySlugs = [
  "pricing",
  "apartment-cleaning-fresno",
  "maid-service-fresno",
  "airbnb-cleaning-fresno",
];
const expectedSitemapUrlCount = 15 + expectedAreaSlugs.length + indexedServiceSlugs.length + cityServicePairs.size + blogSlugCount;

assert(
  cityServiceContentCities.length === 21 &&
    cityServicePairs.size === 21 &&
    cityServiceContentCities.every((slug) => indexedCitySlugs.includes(slug)) &&
    cityServiceContentServices.length === 21 &&
    cityServiceContentServices.every((slug) => indexedServiceSlugs.includes(slug)) &&
    [...cityServicePairs].every((combo) => existsSync(path.join(root, `src/app/${combo}/page.tsx`))),
  "unique local content and route wrappers exist for all twenty-one city and Fresno neighborhood service pages",
);

assert(
  sitemap.includes("indexableServiceCityPaths") &&
    sitemap.includes("...cityServicePages") &&
    !sitemap.includes("COMBO_CITY_SLUGS") &&
    sitemap.includes("/pricing") &&
    sitemap.includes("/maid-service-fresno") &&
    sitemap.includes("/apartment-cleaning-fresno") &&
    sitemap.includes("/airbnb-cleaning-fresno") &&
    expectedSitemapUrlCount === 68,
  "the sitemap lists all twenty-one content-backed Service×Area pages and four buyer-intent money routes within the 68 total indexed URLs",
);

const llmsTxt = read("public/llms.txt");
const llmsCountClaim = /(\d[\d,]*)\s*\+?\s*(?:five-star\s+|5-star\s+|google\s+|customer\s+|verified\s+|happy\s+)*reviews?\b/i;
assert(
  llmsTxt.includes("68 total sitemap URLs") &&
    !llmsTxt.includes("\u2014") &&
    !llmsCountClaim.test(llmsTxt) &&
    !/\$55|\$65|\/PH\b/i.test(llmsTxt) &&
    buyerIntentMoneySlugs.every((slug) => llmsTxt.includes(`https://newstarcleaning.com/${slug}`)),
  "public/llms.txt indexes all four buyer-intent money routes within 68 sitemap URLs with zero review counts, hourly rates, or em dashes",
);

for (const slug of buyerIntentMoneySlugs) {
  assert(
    sitemap.includes(`/${slug}`),
    `buyer-intent money route is included in sitemap: /${slug}`,
  );
  const routeFile = path.join(root, `src/app/${slug}/page.tsx`);
  if (existsSync(routeFile)) {
    const src = read(`src/app/${slug}/page.tsx`);
    assert(
      /className="[^"]*\bsite-reference\b/.test(src) &&
        src.includes("FAQPage") &&
        src.includes("BreadcrumbSchema") &&
        !/streetAddress|postalCode|GeoCoordinates|\u2014/.test(src),
      `buyer-intent money route /${slug} meets site-reference, FAQPage, BreadcrumbSchema, and zero-address/em-dash contracts`,
    );
  }
}

assert(
  sitemap.includes("/services") && sitemap.includes("/service-areas"),
  "organic services and service-area hubs are included in the XML sitemap",
);

assert(
  /robots:\s*content\s*\?\s*\{\s*index:\s*true,\s*follow:\s*true\s*\}\s*:\s*\{\s*index:\s*false,\s*follow:\s*true\s*\}/.test(
    serviceCityPage,
  ) &&
    serviceCityPage.includes('<ServiceCityLocalCopy section="intro"') &&
    serviceCityPage.includes('<ServiceCityLocalCopy section="faqs"') &&
    serviceCityPage.includes("FAQPage") &&
    !sitemap.includes("...sanJoseServices") &&
    !sitemap.includes("${service.slug}-san-jose"),
  "only service-city pages with dedicated local content index and emit FAQPage schema",
);

assert(
  schemaMarkup.includes('"@type": "AggregateRating"') &&
    schemaMarkup.includes('ratingValue: "5.0"') &&
    schemaMarkup.includes("reviewCount: String(googleRating.reviewCount)") &&
    business.includes('yelpUrl: "https://www.yelp.com/biz/new-star-cleaning-fresno"') &&
    schemaMarkup.includes("business.yelpUrl"),
  "LocalBusiness JSON-LD reads aggregateRating from googleRating.ts and includes canonical Yelp sameAs identity",
);

assert(
  neighborhoodSlugs.every((slug, index) =>
    uniqueAreaSlugs.has(slug) &&
    neighborhoodPages[index].includes(`canonical: "/cleaning-services-${slug}"`) &&
    neighborhoodPages[index].includes("<ServiceAreaPage area={area} />") &&
    marketAreas.includes(serviceAreas.match(new RegExp(`slug: "${slug}",\\s*name: "([^"]+)"`))[1]),
  ) &&
    serviceAreaPage.includes("FAQPage") && serviceAreaPage.includes("BreadcrumbSchema") &&
    serviceAreaPage.includes("<PricePicker") && !serviceAreaPage.includes("<QuickQuoteForm") &&
    serviceAreaPage.includes("defaultCity={area.name}") &&
    sitemap.includes("...cityPages") && sitemap.includes("serviceAreas.map"),
  "four Fresno neighborhood pages have canonicals, single hero PricePicker, hub links, schema and sitemap entries",
);

// Service-area address only, per the owner's address-removal request.
assert(
  business.includes('addressLocality: "Fresno"') &&
    business.includes('addressRegion: "CA"') &&
    [business, schemaMarkup, contactPage, serviceAreaPage, serviceDetailPage].every(
      (source) => !/streetAddress|postalCode|GeoCoordinates/.test(source),
    ) &&
    schemaMarkup.includes('...business.address') &&
    contactPage.includes('<ContactSchema />') &&
    schemaMarkup.includes('areaServed: businessAreaServed') &&
    schemaMarkup.includes('const businessDetails = {') &&
    schemaMarkup.includes('...businessDetails') &&
    schemaMarkup.includes('data-market-schema="fresno"'),
  "structured data uses Fresno, CA and service areas without a street address, ZIP or location pin",
);

// Approved proof policy: recorded reviews + dated rating, no review links (verify:trust-proof).
assert(
  serviceAreaPage.includes("{area.localContent}") &&
    serviceAreaPage.includes("<GoogleRating") &&
    serviceAreaPage.includes('<ReviewCards topic="home"') &&
    !serviceAreaPage.includes("business.googleMapsUrl") &&
    serviceAreaPage.includes("areaFaqs.map") &&
    serviceAreaPage.includes("FAQPage") &&
    serviceAreaPage.includes("BreadcrumbSchema") &&
    serviceAreaPage.includes("homeProfiles") &&
    serviceAreaPage.includes("commonJobs") &&
    serviceAreaPage.includes("bookingNote"),
  "service-area pages render recorded review proof without profile links, local FAQs, breadcrumbs, and route notes",
);

assert(
  serviceDetailPage.includes("BreadcrumbSchema") &&
    serviceDetailPage.includes("/services") &&
    serviceDetailPage.includes("FAQPage"),
  "service detail pages include service breadcrumbs and visible FAQ schema",
);

assert(
  servicesHub.includes("Compare services") &&
    servicesHub.includes("ItemList") &&
    servicesHub.includes("/services/standard-cleaning") &&
    servicesHub.includes("/service-areas"),
  "services hub links service details and service-area hub",
);

assert(
  postConstructionPage.includes("Post-Construction Cleaning") &&
    commercialCleaningPage.includes("Office & Commercial Cleaning") &&
    commercialServicePage.includes("FAQPage") &&
    commercialServicePage.includes("BreadcrumbSchema") &&
    servicesHub.includes("/services/post-construction-cleaning") &&
    servicesHub.includes("/services/commercial-cleaning") &&
    sitemap.includes("/services/post-construction-cleaning") &&
    sitemap.includes("/services/commercial-cleaning"),
  "commercial and post-construction pages have scope, schema, hub links, and sitemap entries",
);

assert(
  serviceAreasHub.includes("<MarketAreas directory />") &&
    serviceAreasHub.includes("<ServiceAreasSchema />") &&
    marketAreas.includes("North Fresno") && marketAreas.includes("Tower District") && marketAreas.includes("Fig Garden") && marketAreas.includes("Woodward Park") &&
    marketAreas.includes("business.cities.map") &&
    marketAreas.includes("ItemList") &&
    marketAreas.includes("/cleaning-services-") &&
    marketAreas.includes("serviceAreas.map"),
  "service-area hub links local city and neighborhood pages",
);

for (const href of [
  "/services",
  "/services/standard-cleaning",
  "/services/deep-cleaning",
  "/services/move-out-cleaning",
  "/services/post-construction-cleaning",
  "/services/commercial-cleaning",
  "/service-areas",
]) {
  assert(footer.includes(`"${href}"`) && footer.includes("href={href}"), `footer links ${href}`);
}

for (const href of ["/services", "/service-areas"]) {
  assert(header.includes(`"${href}"`) && header.includes("href={link.href}"), `header links ${href}`);
}

const googleMapEmbed = read("src/components/GoogleMapEmbed.tsx");
assert(
  !googleMapEmbed.includes('"use client"') &&
    !googleMapEmbed.includes("'use client'") &&
    googleMapEmbed.includes("https://www.google.com/maps?q=New+Star+Cleaning+Fresno+CA&cid=17160713985942079636&output=embed") &&
    !googleMapEmbed.includes("\u2014") &&
    serviceAreaPage.includes("<GoogleMapEmbed") &&
    contactPage.includes("<GoogleMapEmbed"),
  "server-rendered GoogleMapEmbed embeds canonical CID 17160713985942079636 across all 7 service-area hubs and /contact",
);

const websiteSchema = read("src/components/WebSiteSchema.tsx");
const rootLayout = read("src/app/layout.tsx");
assert(
  !schemaMarkup.includes('"@type": "PriceSpecification"') &&
    !schemaMarkup.includes("startingPrice:") &&
    !serviceCityPage.includes('"@type": "PriceSpecification"') &&
    !serviceDetailPage.includes('"@type": "PriceSpecification"') &&
    websiteSchema.includes('"@type": "WebSite"') &&
    websiteSchema.includes("name: business.name") &&
    rootLayout.includes("<WebSiteSchema"),
  "Sitewide schema removes starting-price anchors and emits @type WebSite (New Star Cleaning) in root layout",
);

const blogPostPage = read("src/app/blog/[slug]/page.tsx");
const blogMetaTitles = [...blogPostsSource.matchAll(/metaTitle:\s*"([^"]+)"/g)].map((m) => m[1]);
const blogFaqBlocks = [...blogPostsSource.matchAll(/\n\s{4}faqs:\s*\[/g)].length;
const areaFaqBlocks = [...serviceAreas.matchAll(/\n\s{4}faqs:\s*\[/g)].length;
const wave4Slugs = [
  "house-cleaning-tesoro-viejo-riverstone-madera",
  "house-cleaning-madera-ranchos-bonadelle-ranchos",
  "house-cleaning-copper-river-fort-washington-fresno",
  "house-cleaning-harlan-ranch-loma-vista-clovis",
  "house-cleaning-sunnyside-tarpey-village-fresno",
  "house-cleaning-old-fig-garden-van-ness-extension",
  "molly-maid-merry-maids-alternative-fresno-clovis",
  "same-week-move-out-deep-cleaning-fresno-clovis",
];
assert(
  blogMetaTitles.length === blogSlugCount &&
    blogMetaTitles.every((title) => title.length <= 60 && !title.includes("\u2014")) &&
    blogPostsSource.includes('slug: "best-house-cleaners-fresno-clovis"') &&
    blogPostsSource.includes('slug: "janitorial-franchise-vs-local-commercial-cleaning-fresno"') &&
    wave4Slugs.every((slug) => blogPostsSource.includes(`slug: "${slug}"`)) &&
    !blogPostsSource.includes("\u2014") &&
    !cityServiceContent.includes("\u2014") &&
    !serviceAreas.includes("\u2014") &&
    areaFaqBlocks === expectedAreaSlugs.length &&
    blogPostPage.includes("title: { absolute: post.metaTitle }") &&
    blogFaqBlocks >= 17 &&
    blogPostPage.includes('"@type": "FAQPage"'),
  "all blog metaTitles stay within 60 characters, zero em dashes in blog/city-service/area content, all 7 area hubs carry explicit FAQs, and all 17 cost/commercial/comparison/corridor guides emit FAQPage JSON-LD",
);

assert(
  robots.includes('disallow: ["/api/"]') &&
    robots.includes("https://newstarcleaning.com/sitemap.xml"),
  "robots keeps APIs out of crawl while advertising the canonical sitemap",
);

if (failures.length) {
  console.error("SEO readiness failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("SEO readiness checks passed:");
for (const pass of passes) console.log(`- ${pass}`);
