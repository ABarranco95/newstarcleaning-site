import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import vm from "node:vm";
import ts from "typescript";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const require = createRequire(import.meta.url);
const read = (path) => readFileSync(path, "utf8");
function load(path, imports = {}) {
  const exports = {};
  const output = ts.transpileModule(read(path), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;
  vm.runInNewContext(
    output,
    {
      exports,
      URL,
      URLSearchParams,
      require: (name) => {
        if (name in imports) return imports[name];
        assert(["react", "react/jsx-runtime", "next/image", "next/link"].includes(name), `unexpected dependency ${name}`);
        return require(name);
      },
    },
    { filename: path },
  );
  return exports;
}

// Market config reads build-time public env; an empty env keeps the 559 fallback.
const markets = {};
vm.runInNewContext(
  ts.transpileModule(read("src/lib/markets.ts"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText,
  { exports: markets, URL, process: { env: {} } },
);
const context = load("src/lib/homeQuoteContext.ts");
const homeSession = load("src/lib/homeSessionContext.ts");
const pricingEngine = load("src/lib/fresnoPricingEngine.ts");
const cleaningScope = load("src/lib/cleaningScope.ts", {
  "@/lib/fresnoPricingEngine": pricingEngine,
});
const urlHints = load("src/lib/bookingUrlHints.ts", { "@/lib/markets": markets });
const prefill = load("src/lib/bookingPrefill.ts", { "@/lib/bookingUrlHints": urlHints });
const siteContext = load("src/lib/siteQuoteContext.ts", {
  "@/lib/homeQuoteContext": context,
  "@/lib/markets": markets,
});

const navImports = (pathname, search) => {
  const navigation = {
    usePathname: () => pathname,
    useSearchParams: () => new URLSearchParams(search),
  };
  return {
    "next/navigation": navigation,
    "@/lib/homeQuoteContext": context,
    "@/lib/homeSessionContext": homeSession,
    "@/lib/cleaningScope": cleaningScope,
    "@/lib/siteQuoteContext": siteContext,
    "@/lib/markets": markets,
    "@/lib/bookingUrlHints": urlHints,
    "@/lib/bookingPrefill": prefill,
    "@/lib/quoteDraft": { useBookingHome: () => null },
  };
};

const bookingServiceNames = {
  "standard-cleaning": "Standard recurring cleaning",
  "deep-cleaning": "Deep cleaning",
  "move-out-cleaning": "Move-in / move-out cleaning",
};

const cases = [
  { search: "", selected: "standard-cleaning" },
  { search: "service=deep-cleaning&city=Clovis&utm_source=original", selected: "deep-cleaning" },
  {
    search: "nsc_service=move-out-cleaning&nsc_city=Madera&nsc_frequency=monthly&utm_source=original",
    selected: "move-out-cleaning",
  },
  { search: "service=Standard+recurring+cleaning&city=Fresno", selected: "standard-cleaning" },
];

for (const item of cases) {
  const imports = navImports("/", item.search);
  const expected = context.homeQuoteParams(item.search);
  const Portal = load("src/components/BookingPortalLink.tsx", {
    ...imports,
    "@/lib/attribution": {
      readFirstPaidTouch: () => null,
      captureFirstPaidTouch: () => ({}),
    },
    "@/lib/conversionTracking": {
      trackFunnelEvent() {},
      paidSessionId: () => "11111111-1111-4111-8111-111111111111",
    },
    "@/lib/submissionId": { createSubmissionId: () => "test-handoff" },
  }).default;

  for (const configured of [null, "https://booking.example.test/book"]) {
    const Services = load("src/components/HomeServices.tsx", {
      ...imports,
      "@/components/BookingPortalLink": { default: Portal },
      "@/lib/bookingPortal": { resolveDirectBookingUrl: () => configured },
    }).default;
    const html = renderToStaticMarkup(createElement(Services, { initialSearch: item.search }));
    assert(html.includes("<table") && html.includes("data-service-comparison-matrix"), "HomeServices renders a v2 comparison table");
    assert(!html.includes('class="home-service-row"'), "HomeServices removes the old 3-card SaaS triplet");
    for (const floor of ["from $165", "from $235", "from $325"]) {
      assert(html.includes(floor), `HomeServices renders published residential floor ${floor}`);
    }
    const links = [...html.matchAll(/<a[^>]*href="([^"]+)"/g)].map(
      (m) => new URL(m[1].replaceAll("&amp;", "&"), "https://newstarcleaning.com"),
    );
    assert.equal(links.length, 6);
    for (const [index, slug] of ["standard-cleaning", "deep-cleaning", "move-out-cleaning"].entries()) {
      const [action, scope] = links.slice(index * 2, index * 2 + 2);
      assert.equal(action.pathname, configured ? "/book" : "/book-now");
      assert.equal(
        action.searchParams.get(configured ? "nsc_service" : "service"),
        configured ? bookingServiceNames[slug] : slug,
      );
      assert.equal(scope.pathname, `/services/${slug}`);
      assert.equal(scope.hash, "#whats-included");
      for (const key of ["city", "frequency", "utm_source"]) {
        assert.equal(
          action.searchParams.get(configured && key !== "utm_source" ? `nsc_${key}` : key),
          expected.get(key),
        );
      }
    }
  }

  const QuoteLink = load("src/components/HomeQuoteLink.tsx", imports).default;
  const quoteHtml = renderToStaticMarkup(createElement(QuoteLink, { className: "test" }, "Request a quote"));
  const quote = new URL(quoteHtml.match(/href="([^"]+)"/)[1].replaceAll("&amp;", "&"), "https://newstarcleaning.com");
  assert.equal(quote.pathname, "/book-now");
}

// Fresno area pages keep linking each tier to its shared service page.
{
  const imports = navImports("/cleaning-services-clovis", "frequency=monthly&utm_source=original");
  const Portal = load("src/components/BookingPortalLink.tsx", {
    ...imports,
    "@/lib/attribution": { readFirstPaidTouch: () => null, captureFirstPaidTouch: () => ({}) },
    "@/lib/conversionTracking": {
      trackFunnelEvent() {},
      paidSessionId: () => "11111111-1111-4111-8111-111111111111",
    },
    "@/lib/submissionId": { createSubmissionId: () => "test-handoff" },
  }).default;
  const Services = load("src/components/HomeServices.tsx", {
    ...imports,
    "@/components/BookingPortalLink": { default: Portal },
    "@/lib/bookingPortal": { resolveDirectBookingUrl: () => null },
  }).default;
  const html = renderToStaticMarkup(
    createElement(Services, {
      defaultCity: "Clovis",
      initialSearch: "frequency=monthly&utm_source=original",
    }),
  );
  const scopes = [...html.matchAll(/<a[^>]*href="([^"]+)"/g)]
    .map((m) => new URL(m[1].replaceAll("&amp;", "&"), "https://newstarcleaning.com"))
    .filter((url) => url.hash === "#whats-included");
  assert.equal(scopes.length, 3);
  for (const [index, slug] of ["standard-cleaning", "deep-cleaning", "move-out-cleaning"].entries()) {
    assert.equal(scopes[index].pathname, `/services/${slug}`);
  }
}

for (const item of [
  { pathname: "/services/deep-cleaning", search: "", service: "Deep cleaning", city: null },
  { pathname: "/move-out-cleaning-fresno", search: "", service: "Move-in / move-out cleaning", city: "Fresno" },
]) {
  const imports = navImports(item.pathname, item.search);
  const Portal = load("src/components/BookingPortalLink.tsx", {
    ...imports,
    "@/lib/attribution": { readFirstPaidTouch: () => null, captureFirstPaidTouch: () => ({}) },
    "@/lib/conversionTracking": {
      trackFunnelEvent() {},
      paidSessionId: () => "11111111-1111-4111-8111-111111111111",
    },
    "@/lib/submissionId": { createSubmissionId: () => "test-handoff" },
  }).default;
  const BookingLink = load("src/components/HomeBookingContextLink.tsx", {
    ...imports,
    "@/components/BookingPortalLink": { default: Portal },
  }).default;
  const html = renderToStaticMarkup(
    createElement(BookingLink, {
      baseUrl: "https://booking.example.test/book",
      onDark: false,
      placement: "mobile",
    }),
  );
  assert(html.includes(">Book online</a>"), "SSR HomeBookingContextLink renders single-node Book online anchor");
  const href = new URL(html.match(/href="([^"]+)"/)[1].replaceAll("&amp;", "&"));
  assert.equal(href.searchParams.get("nsc_service"), item.service);
  assert.equal(href.searchParams.get("nsc_city"), item.city);
}

// Query-driven service normalization on `/` resolves cleanly via siteQuoteParams & bookingServiceName.
{
  const query = siteContext.siteQuoteParams("/", "service=Standard+recurring+cleaning&city=Clovis");
  assert.equal(context.bookingServiceName(query.get("service")), "Standard recurring cleaning");
  assert.equal(query.get("city"), "Clovis");
}

for (const route of ["/services/commercial-cleaning", "/services/post-construction-cleaning", "/commercial-quote"]) {
  const imports = navImports(route, "");
  const QuoteLink = load("src/components/HomeQuoteLink.tsx", imports).default;
  const BookingLink = load("src/components/HomeBookingContextLink.tsx", {
    ...imports,
    "@/components/BookingPortalLink": () => createElement("a", null, "unsafe"),
  }).default;
  assert.equal(
    renderToStaticMarkup(createElement(BookingLink, { baseUrl: "https://example.com/book", onDark: false, placement: "hero" })),
    "",
  );
  const headerWalkthrough = renderToStaticMarkup(
    createElement(BookingLink, { baseUrl: "https://example.com/book", onDark: false, placement: "header" }),
  );
  const mobileWalkthrough = renderToStaticMarkup(
    createElement(BookingLink, { baseUrl: "https://example.com/book", onDark: false, placement: "mobile" }),
  );
  assert(
    headerWalkthrough.includes("Request walkthrough") &&
      (headerWalkthrough.includes("#quote") || headerWalkthrough.includes("/commercial-quote")),
    "commercial header renders walkthrough link instead of dead slot",
  );
  assert(
    mobileWalkthrough.includes("Walkthrough") &&
      (mobileWalkthrough.includes("#quote") || mobileWalkthrough.includes("/commercial-quote")),
    "commercial mobile renders walkthrough link instead of dead slot",
  );
  assert(
    renderToStaticMarkup(createElement(QuoteLink, { className: "test" }, "Quote")).includes("/commercial-quote"),
    "commercial HomeQuoteLink routes to /commercial-quote",
  );
}
for (const service of ["post-construction", "Office / commercial cleaning"]) {
  assert(
    siteContext.siteQuoteHref("/", new URLSearchParams({ service, city: "Clovis" }).toString()).startsWith("/commercial-quote?"),
    `commercial query intent (${service}) routes to /commercial-quote`,
  );
}

const home = read("src/app/page.tsx");
const services = read("src/components/HomeServices.tsx");
assert(
  home.includes("<GoogleRating") &&
    home.includes("<HomeServices") &&
    home.includes("<UnifiedPriceEstimator") &&
    home.includes("<UnifiedCleaningChecklist") &&
    home.includes("<FaqSchema") &&
    home.includes('data-work-photo="hero"') &&
    home.includes("aspect-[4/5]") &&
    !home.includes('fetchPriority="high"') &&
    !home.includes("preload") &&
    home.includes("width={1536}") &&
    home.includes("height={2048}"),
  "homepage renders v3 photo-first hero with explicit dimensions, UnifiedPriceEstimator, UnifiedCleaningChecklist, reviews, services table, and FaqSchema",
);
assert(
  !home.includes("<figcaption") && !home.includes("<TrustStrip") && !home.includes("/illustrations/cleaning-"),
  "homepage renders zero photo captions, zero 4-stat virtue strips, and zero clip-art illustrations",
);
assert(
  (home.match(/moon-haze/g) || []).length === 1 &&
    home.includes("ns-moon-haze-stage") &&
    home.includes("rounded-[14px] border border-hairline bg-paper"),
  "homepage renders Moon haze exactly once as the closing mat framing a paper sheet",
);
assert(
  !/blur-3xl|line-clamp|RealWorkGallery|QuotePathPanel|BeforeAfterCarousel|shadow-soft|shadow-elev|rounded-full/.test(home) &&
    !/rounded-full|\/illustrations\/cleaning-/.test(services),
  "homepage and HomeServices stay free of legacy visual slop and pill radii",
);
assert(
  home.includes("business.googleMapsUrl") && !home.includes("googleReviewUrl"),
  "homepage links the canonical Google Maps profile URL rather than the review write-dialog",
);
for (const hubPath of [
  "/cleaning-services-fresno",
  "/cleaning-services-clovis",
  "/cleaning-services-madera",
  "/cleaning-services-north-fresno",
  "/cleaning-services-woodward-park",
  "/cleaning-services-fig-garden",
  "/cleaning-services-tower-district",
  "/service-areas",
  "/blog/house-cleaning-cost-fresno",
  "/blog/deep-cleaning-cost-fresno",
  "/blog/move-out-cleaning-cost-fresno",
  "/services/commercial-cleaning",
  "/services/post-construction-cleaning",
]) {
  assert(home.includes(hubPath), `homepage silo links ${hubPath}`);
}

const business = load("src/lib/business.ts").business;
assert(
  home.includes('id="areas"') && ["Fresno", "Clovis", "Madera"].every((city) => business.cities.includes(city)),
  "homepage renders local coverage silo for Fresno, Clovis, and Madera",
);
assert(
  existsSync("src/app/cleaning-services-madera/page.tsx") &&
    read("src/lib/serviceAreas.ts").includes('slug: "madera"'),
  "Madera hub route and serviceAreas registry entry exist",
);
assert(home.includes("Empty cabinet, drawer, and closet interiors are included"));
assert(home.includes("are optional") && home.includes("promise a deposit return"));
for (const path of ["src/app/page.tsx", "src/components/HomeHeader.tsx", "src/components/HomeFooter.tsx"]) {
  assert(read(path).includes("<HomeQuoteLink"), `${path} preserves known quote context`);
}
assert(
  services.includes('query.set("service", slug)') && services.includes('query.delete("nsc_service")'),
  "each tier carries its own service without stale alias intent",
);
const booking = read("src/components/HomeBookingContextLink.tsx");
assert(
  booking.includes('const resolvedService = home?.service || bookingServiceName(query.get("service"))') &&
    booking.includes("service={resolvedService}"),
  "HomeBookingContextLink preserves resolved residential service context",
);
for (const key of ["city", "frequency"]) {
  assert(booking.includes(`${key}={query.get("${key}")`));
}

console.log(
  `Homepage-reference checks passed: ${cases.length} tier/quote contexts in configured and fallback modes, v2 comparison table with $165/$235/$325 floors, SSR hero calculator & 4:5 uncaptioned photo, 7-hub + 3-guide + canonical GBP silo, and single Moon haze closing stage.`,
);
