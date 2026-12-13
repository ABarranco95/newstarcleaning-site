import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import vm from "node:vm";
import ts from "typescript";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const require = createRequire(import.meta.url);
const read = (path) => readFileSync(path, "utf8");
function load(path, imports = {}, globals = {}) {
  const exports = {};
  const output = ts.transpileModule(read(path), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 } }).outputText;
  vm.runInNewContext(output, { exports, URL, URLSearchParams, ...globals, require: (name) => {
    if (name in imports) return imports[name];
    assert(["react", "react/jsx-runtime", "next/image", "next/link"].includes(name), `unexpected dependency ${name}`);
    return require(name);
  } }, { filename: path });
  return exports;
}
// Market config reads build-time public env; an empty env keeps the 559 fallback.
const markets = {};
vm.runInNewContext(ts.transpileModule(read("src/lib/markets.ts"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText, { exports: markets, URL, process: { env: {} } });
const context = load("src/lib/homeQuoteContext.ts");
const urlHints = load("src/lib/bookingUrlHints.ts", { "@/lib/markets": markets });
const prefill = load("src/lib/bookingPrefill.ts", { "@/lib/bookingUrlHints": urlHints });
const siteContext = load("src/lib/siteQuoteContext.ts", { "@/lib/homeQuoteContext": context, "@/lib/markets": markets });
const navImports = (pathname, search) => {
  const navigation = { usePathname: () => pathname, useSearchParams: () => new URLSearchParams(search) };
  return {
    "next/navigation": navigation,
    "@/lib/homeQuoteContext": context,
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
  { search: "nsc_service=move-out-cleaning&nsc_city=Madera&nsc_frequency=monthly&utm_source=original", selected: "move-out-cleaning" },
  { search: "service=Standard+recurring+cleaning&city=Fresno", selected: "standard-cleaning" },
];
for (const item of cases) {
  const imports = navImports("/", item.search);
  const expected = context.homeQuoteParams(item.search);
  const Portal = load("src/components/BookingPortalLink.tsx", { ...imports, "@/lib/attribution": { readFirstPaidTouch: () => null, captureFirstPaidTouch: () => ({}) }, "@/lib/conversionTracking": { trackFunnelEvent() {}, paidSessionId: () => "11111111-1111-4111-8111-111111111111" }, "@/lib/submissionId": { createSubmissionId: () => "test-handoff" } }).default;
  for (const configured of [null, "https://book.newstarcleaning.com/book"]) {
    const Services = load("src/components/HomeServices.tsx", { ...imports, "@/components/BookingPortalLink": { default: Portal }, "@/lib/bookingPortal": { resolveDirectBookingUrl: () => configured } }).default;
    const html = renderToStaticMarkup(createElement(Services));
    assert.equal((html.match(/class="home-service-row"/g) || []).length, 3);
    assert(!/\$\d/.test(html) && (html.match(/Priced for your ZIP and home\./g) || []).length === 3, "service rows show no typed price; each row is priced for the visitor's ZIP and home");
    const links = [...html.matchAll(/<a[^>]*href="([^"]+)"/g)].map((m) => new URL(m[1].replaceAll("&amp;", "&"), "https://newstarcleaning.com"));
    assert.equal(links.length, 6);
    for (const [index, slug] of ["standard-cleaning", "deep-cleaning", "move-out-cleaning"].entries()) {
      const [action, scope] = links.slice(index * 2, index * 2 + 2);
      assert.equal(action.origin, "https://newstarcleaning.com");
      assert.equal(action.pathname, "/book-now", "Get a quote always opens assisted intake, never checkout");
      assert.equal(action.hash, "#quote");
      assert.equal(action.searchParams.get("service"), slug);
      assert(!action.searchParams.has("nsc_service"));
      assert.equal(context.bookingServiceName(slug), bookingServiceNames[slug]);
      assert.equal(scope.pathname, `/services/${slug}`);
      assert.equal(scope.hash, "#whats-included");
      for (const key of ["city", "frequency", "utm_source"]) {
        assert.equal(action.searchParams.get(key), expected.get(key));
      }
    }
  }
  const QuoteLink = load("src/components/HomeQuoteLink.tsx", imports).default;
  const quoteHtml = renderToStaticMarkup(createElement(QuoteLink, { className: "test" }, "Request a quote"));
  const quote = new URL(quoteHtml.match(/href="([^"]+)"/)[1].replaceAll("&amp;", "&"), "https://newstarcleaning.com");
  for (const key of ["service", "city", "frequency", "utm_source"]) assert.equal(quote.searchParams.get(key), expected.get(key));
}
// Fresno area pages keep linking each row to its shared service page.
{
  const imports = navImports("/cleaning-services-clovis", "frequency=monthly&utm_source=original");
  const Portal = load("src/components/BookingPortalLink.tsx", { ...imports, "@/lib/attribution": { readFirstPaidTouch: () => null, captureFirstPaidTouch: () => ({}) }, "@/lib/conversionTracking": { trackFunnelEvent() {}, paidSessionId: () => "11111111-1111-4111-8111-111111111111" }, "@/lib/submissionId": { createSubmissionId: () => "test-handoff" } }).default;
  const Services = load("src/components/HomeServices.tsx", { ...imports, "@/components/BookingPortalLink": { default: Portal }, "@/lib/bookingPortal": { resolveDirectBookingUrl: () => null } }).default;
  const html = renderToStaticMarkup(createElement(Services, { defaultCity: "Clovis" }));
  const scopes = [...html.matchAll(/<a[^>]*href="([^"]+)"/g)].map((m) => new URL(m[1].replaceAll("&amp;", "&"), "https://newstarcleaning.com")).filter((url) => url.hash === "#whats-included");
  assert.equal(scopes.length, 3);
  for (const [index, slug] of ["standard-cleaning", "deep-cleaning", "move-out-cleaning"].entries()) {
    assert.equal(scopes[index].pathname, `/services/${slug}`);
  }
}
for (const item of [
  { pathname: "/services/deep-cleaning", search: "", service: "Deep cleaning", city: null },
  { pathname: "/move-out-cleaning-fresno", search: "", service: "Move-in / move-out cleaning", city: "Fresno" },
  { pathname: "/", search: "service=Standard+recurring+cleaning", service: "Standard recurring cleaning", city: null },
]) {
  const imports = navImports(item.pathname, item.search);
  const Portal = load("src/components/BookingPortalLink.tsx", { ...imports, "@/lib/attribution": { readFirstPaidTouch: () => null, captureFirstPaidTouch: () => ({}) }, "@/lib/conversionTracking": { trackFunnelEvent() {}, paidSessionId: () => "11111111-1111-4111-8111-111111111111" }, "@/lib/submissionId": { createSubmissionId: () => "test-handoff" } }).default;
  const BookingLink = load("src/components/HomeBookingContextLink.tsx", { ...imports, "@/components/BookingPortalLink": { default: Portal } }).default;
  const html = renderToStaticMarkup(createElement(BookingLink, { baseUrl: "https://book.newstarcleaning.com/book", onDark: false, placement: "mobile" }));
  const local = new URL(html.match(/href="([^"]+)"/)[1].replaceAll("&amp;", "&"), `https://newstarcleaning.com${item.pathname}`);
  assert.equal(local.origin, "https://newstarcleaning.com");
  assert.equal(local.hash, "#quote");
  assert(html.includes("Get a quote"));
  const route = siteContext.siteQuoteParams(item.pathname, item.search);
  const selected = context.bookingServiceName(route.get("service"));
  assert.equal(selected, item.service);
  assert.equal(route.get("city"), item.city);
  if (local.pathname !== item.pathname) {
    assert.equal(context.bookingServiceName(local.searchParams.get("service")), item.service);
    assert.equal(local.searchParams.get("city"), item.city);
  }
  // Test actual booking separately under an allowed origin, not a fake host
  // that must never receive this visitor’s details.
  const Direct = load("src/components/BookingPortalLink.tsx", { ...imports,
    "@/lib/attribution": { readFirstPaidTouch: () => null, captureFirstPaidTouch: () => ({}) },
    "@/lib/conversionTracking": { trackFunnelEvent() {}, paidSessionId: () => "11111111-1111-4111-8111-111111111111" },
    "@/lib/submissionId": { createSubmissionId: () => "test-handoff" },
  }, { window: { location: new URL(`https://newstarcleaning.com${item.pathname}`) } }).default;
  const directHtml = renderToStaticMarkup(createElement(Direct, { baseUrl: "https://book.newstarcleaning.com/book",
    service: selected, city: route.get("city"), frequency: route.get("frequency"), sourcePage: item.pathname }));
  const href = new URL(directHtml.match(/href="([^"]+)"/)[1].replaceAll("&amp;", "&"));
  assert.equal(href.origin, "https://book.newstarcleaning.com");
  assert.equal(href.pathname, "/book");
  assert.equal(href.searchParams.get("nsc_frequency"), route.get("frequency"));
  assert.equal(href.searchParams.get("nsc_service"), item.service);
  assert.equal(href.searchParams.get("nsc_city"), item.city);
  console.log(`Booking context href: ${item.pathname}${item.search ? `?${item.search}` : ""} -> ${href}`);
}
for (const service of ["post-construction", "Office / commercial cleaning"]) {
  const imports = navImports("/", new URLSearchParams({ service, city: "Clovis" }).toString());
  const QuoteLink = load("src/components/HomeQuoteLink.tsx", imports).default;
  assert(renderToStaticMarkup(createElement(QuoteLink, { className: "test" }, "Quote")).includes("/commercial-quote?"));
  const BookingLink = load("src/components/HomeBookingContextLink.tsx", { ...imports, "@/components/BookingPortalLink": () => createElement("a", null, "unsafe") }).default;
  assert.equal(renderToStaticMarkup(createElement(BookingLink, { baseUrl: "https://example.com/book", onDark: false, placement: "hero" })), "");
  const headerWalkthrough = renderToStaticMarkup(createElement(BookingLink, { baseUrl: "https://example.com/book", onDark: false, placement: "header" }));
  const mobileWalkthrough = renderToStaticMarkup(createElement(BookingLink, { baseUrl: "https://example.com/book", onDark: false, placement: "mobile" }));
  assert(headerWalkthrough.includes("Request walkthrough") && headerWalkthrough.includes("/commercial-quote"), "commercial header renders walkthrough link instead of dead slot");
  assert(mobileWalkthrough.includes("Walkthrough") && mobileWalkthrough.includes("/commercial-quote"), "commercial mobile renders walkthrough link instead of dead slot");
}
for (const name of ["cleaning-regular", "cleaning-deep", "cleaning-empty-home"]) {
  const file = `public/illustrations/${name}.svg`;
  assert(existsSync(file));
  const svg = read(file);
  assert(svg.includes('viewBox="0 0 360 260"') && svg.includes("<title>"));
  assert(!/<(?:script|foreignObject|image|filter)|onload=|https?:\/\//.test(svg.replace('xmlns="http://www.w3.org/2000/svg"', "")));
}
const home = read("src/app/page.tsx");
assert(home.includes("<GoogleRating") && home.includes("<HomeServices") && home.includes("fill preload"));
assert(!/blur-3xl|line-clamp|RealWorkGallery|QuotePathPanel|BeforeAfterCarousel|shadow-soft|shadow-elev/.test(home));
const business = load("src/lib/business.ts").business;
assert(home.includes("<MarketAreas") && ["Fresno", "Clovis", "Madera"].every((city) => business.cities.includes(city)), "homepage renders MarketAreas for Fresno, Clovis and Madera");
assert(read("src/lib/serviceAreas.ts").includes("Share the Madera address"), "Madera confirms the available window for the address before booking");
assert(home.includes("Empty cabinet, drawer, and closet interiors are included"));
assert(/are\s+optional add-ons/.test(home) && home.includes("guarantee a deposit return"));
for (const path of ["src/app/page.tsx", "src/components/HomeFooter.tsx"]) assert(read(path).includes("<HomeQuoteLink"), `${path} preserves known quote context`);
assert(read("src/components/HomeHeader.tsx").includes('<HomeBookingLink placement="header"') && read("src/components/HomeBookingLink.tsx").includes("<HomeBookingContextLink"), "header mounts the contextual action tested above");
const services = read("src/components/HomeServices.tsx");
assert(services.includes('query.set("service", choice.slug)') && services.includes('query.delete("nsc_service")'), "each row carries its own service without stale alias intent");
assert(home.includes("<FresnoInstantPriceCalculator") && home.includes("onlinePricing"));
assert(read("src/components/PricePicker.tsx").includes('endpoint="/api/lead"') && read("src/app/book-now/page.tsx").includes('id="quote"'));
console.log(`Homepage-reference checks passed: ${cases.length} rendered row/quote contexts in configured and fallback modes, no typed prices, local scope links and Fresno context carry, three safe custom SVGs, contextual header/hero/footer and gated booking integration. Visual quality remains a separate review.`);
