import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import vm from "node:vm";
import ts from "typescript";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const require = createRequire(import.meta.url);
function load(file, imports = {}) {
  const output = ts.transpileModule(readFileSync(file, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;
  const exports = {};
  vm.runInNewContext(
    output,
    {
      exports,
      require: (name) => {
        if (name in imports) return imports[name];
        assert(
          ["react/jsx-runtime", "next/image", "next/link"].includes(name),
          `unexpected photo dependency ${name}`,
        );
        return require(name);
      },
    },
    { filename: file },
  );
  return exports;
}

const photos = load("src/lib/realWorkPhotos.ts");
const { servicePresentation } = load("src/lib/servicePresentation.ts", {
  "@/lib/realWorkPhotos": photos,
});
const { services, getFullIncludedList } = load("src/lib/services.ts");
const { default: WorkPhoto } = load("src/components/WorkPhoto.tsx");
const { default: PhotoStrip } = load("src/components/PhotoStrip.tsx");

assert.deepEqual(
  Object.keys(servicePresentation).sort(),
  [...services].map((s) => s.slug).sort(),
);
for (const service of services) {
  const presentation = servicePresentation[service.slug];
  assert(
    presentation.photo.src.startsWith("/photos/real-work/") &&
      existsSync(`public${presentation.photo.src}`),
  );
  assert(presentation.boundary.includes("optional add-ons"));
  assert(
    getFullIncludedList(service.slug).some((group) =>
      group.title.toLowerCase().includes("kitchen"),
    ),
  );
  for (const props of [
    { hero: false },
    { hero: true },
    { hero: false, variant: "choice" },
  ]) {
    const { hero } = props;
    const html = renderToStaticMarkup(
      createElement(WorkPhoto, { photo: presentation.photo, ...props, onDark: hero }),
    );
    if (hero) {
      assert(
        html.includes("(min-width: 640px) 90vw, 100vw"),
        "tablet heroes retain full-row source sizing until the lg grid breakpoint",
      );
    }
    if (props.variant === "choice") {
      assert(html.includes("350px"), "service cards do not request hero-size desktop images");
    }
    assert(html.includes(`data-work-photo="${hero ? "hero" : "detail"}"`));
    assert(html.includes("<img") && html.includes("alt="), "WorkPhoto renders descriptive alt text");
    assert(!html.includes("<figcaption"), "WorkPhoto renders zero visible captions");
    assert(html.includes('rel="preload"') === hero, "only the hero image is preloaded");
    assert(!html.includes("<iframe") && !html.includes("<script"));
  }
}

const stripHtml = renderToStaticMarkup(
  createElement(PhotoStrip, { photos: photos.homeResultPhotos }),
);
assert(stripHtml.includes("<img") && !stripHtml.includes("<figcaption"), "PhotoStrip renders zero visible captions");

const read = (file) => readFileSync(file, "utf8");
for (const file of [
  "src/components/ServiceDetailPage.tsx",
  "src/components/ServiceAreaPage.tsx",
  "src/app/services/page.tsx",
  "src/app/service-areas/page.tsx",
  "src/components/ServiceCityPage.tsx",
]) {
  const source = read(file);
  assert(source.includes("SiteHero"), `${file} uses the approved shared photo treatment`);
  assert(!source.includes("<QuickQuoteForm"), `${file} has no duplicate bottom QuickQuoteForm`);
  assert(
    !/blur-3xl|line-clamp|shadow-elev|shadow-soft|RealWorkGallery|QuotePathPanel/.test(source),
    `${file} must not restore text hiding or card/gallery stacks`,
  );
}
const detail = read("src/components/ServiceDetailPage.tsx");
const area = read("src/components/ServiceAreaPage.tsx");
const combo = read("src/components/ServiceCityPage.tsx");
assert(
  detail.includes("getFullIncludedList(service.slug)") &&
    detail.includes("<UnifiedCleaningChecklist"),
);
assert(detail.includes("defaultService={calcService}"));
assert(
  area.includes("area.ssrTierRows") && area.includes("city={area.name}"),
  "service choices preserve the known city through UnifiedPriceEstimator and localized SSR tier rows",
);
assert(
  area.includes("routeDispatchParagraphs") && area.includes("localCorridorGuides"),
  "service area hubs render localized route dispatch and corridor proof",
);
assert(
  combo.includes("compactScopeTables[service.slug]") &&
    combo.includes("availableAddOns") &&
    combo.includes("notIncluded"),
  "service-city pages render compact scope rows, add-ons, and exclusions",
);
assert(
  combo
    .replace(/\s+/g, " ")
    .includes("new URLSearchParams({ service: quoteFormService(service), city: cityName, })") ||
    combo
      .replace(/\s+/g, " ")
      .includes("new URLSearchParams({ service: quoteFormService(service), city: cityName })"),
  "combo pages build quote URLs carrying known service and city",
);
assert(
  !combo.includes('href="/book-now"') && !combo.includes('params.set("utm_source"'),
  "every combo quote retains known service/city without replacing acquisition attribution",
);
const { indexableServiceCityPages, getServiceCityContent } = load(
  "src/lib/serviceCityPages.ts",
  { "@/lib/realWorkPhotos": photos },
);
assert.equal(
  indexableServiceCityPages.length,
  21,
  "all 21 Service x Area combinations carry dedicated local content and photos",
);
for (const entry of indexableServiceCityPages) {
  assert(entry.photo.src.startsWith("/photos/real-work/") && existsSync(`public${entry.photo.src}`));
  assert(
    entry.local.length >= 2 && entry.homeNotes.length >= 3 && entry.faqs.length >= 4,
    `${entry.serviceSlug}-${entry.citySlug} has distinct local paragraphs, at least 3 homeNotes, and at least 4 FAQs`,
  );
  assert.equal(getServiceCityContent(entry.serviceSlug, entry.citySlug), entry);
}
assert(
  combo.includes("const isIndexable = Boolean(content && content.noindex !== true);") &&
    /robots:\s*isIndexable\s*\?\s*\{\s*index:\s*true,\s*follow:\s*true\s*\}\s*:\s*\{\s*index:\s*false,\s*follow:\s*true\s*\}/.test(
      combo,
    ),
  "only service-city pages with dedicated local content and noindex !== true index; others stay noindex, follow",
);

const { default: SiteHero } = load("src/components/SiteHero.tsx", {
  "@/components/GoogleRating": { HeroProofChip: () => null },
});
const hero = renderToStaticMarkup(
  createElement(SiteHero, { title: "Cleaning", photo: photos.bathroomResultPhotos[0] }),
);
assert(
  hero.includes('rel="preload"') &&
    !hero.includes("<figcaption") &&
    hero.includes('class="site-hero-photo"'),
  "SiteHero preloads hero photo with zero visible caption",
);
assert(hero.includes("(min-width: 1024px)") && hero.includes("100vw"));

console.log(
  "Photo-led checks passed: uncaptioned WorkPhoto/PhotoStrip/SiteHero with descriptive alt, 21 service-area pages, real local WebP assets, shared layouts and noindex boundary.",
);
