import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import sharp from "sharp";

// Review-proof contract: every quote traces to the recorded profile read.
// The current score is public after the review-carrying CID correction.
// Public proof never exposes counts or links, or implies South Bay job history.
const require = createRequire(import.meta.url);
const read = (file) => readFileSync(file, "utf8");
function load(file, imports = {}) {
  const output = ts.transpileModule(read(file), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const exports = {};
  vm.runInNewContext(output, {
    exports,
    require: (name) => {
      if (name in imports) return imports[name];
      assert.equal(name, "react/jsx-runtime", `review proof must not load a widget or SDK (${name})`);
      return require(name);
    },
  }, { filename: file });
  return exports;
}

const ratingModule = load("src/lib/googleRating.ts");
const { googleRating, homesServedLine } = ratingModule;
const { business } = load("src/lib/business.ts");
assert.equal(googleRating.scale, "5");
assert(Number(googleRating.score) > 0 && Number(googleRating.score) <= 5);
assert.match(googleRating.checkedOn, /^\d{4}-\d{2}-\d{2}$/);
assert.equal(new Date(`${googleRating.checkedOn}T00:00:00Z`).toISOString().slice(0, 10), googleRating.checkedOn, "recorded read date is valid");
assert.equal(googleRating.checkedLabel, new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
}).format(new Date(`${googleRating.checkedOn}T00:00:00Z`)), "recorded date label and machine-readable date agree");
const ratingRead = read("src/lib/googleRating.ts").match(/^\/\/ First-party Google Maps read of the New Star Business Profile on (\d{4}-\d{2}-\d{2}):\r?\n\/\/ ([\d.]+) average\./m);
assert(ratingRead, "rating retains its recorded read provenance");
assert.equal(ratingRead[1], googleRating.checkedOn, "rating read date matches recorded metadata");
assert.equal(ratingRead[2], googleRating.score, "rating score matches the recorded read");
assert(typeof homesServedLine === "string" && homesServedLine.trim(), "homes served copy is recorded");

const reviewsModule = load("src/lib/googleReviews.ts");
const { googleReviews, reviewsFor } = reviewsModule;
const profileRead = read("src/lib/googleReviews.ts").match(/^\/\/ \((https:\/\/www\.google\.com\/maps\?cid=\d+)\), read (\d{4}-\d{2}-\d{2})\.$/m);
assert(profileRead, "reviews retain their recorded profile provenance");
assert((business.recordedProfileUrls ?? []).includes(profileRead[1]), "recorded reviews keep the profile they were read from");
assert(!(business.recordedProfileUrls ?? []).includes(business.googleMapsUrl), "the public profile is not listed as a historical read");
assert.equal(profileRead[2], googleRating.checkedOn, "reviews and rating share the recorded read date");
assert(googleReviews.length >= 3, "at least three verbatim reviews are available");
assert.equal(new Set(googleReviews.map((review) => review.id)).size, googleReviews.length, "review ids are unique");
for (const review of googleReviews) {
  assert.equal(review.rating, 5);
  assert(review.text.length > 20 && review.author.trim(), `${review.id}: full text and author recorded`);
  assert(review.excerpt.length > 0, `${review.id}: has an excerpt`);
  for (const part of review.excerpt) assert(review.text.includes(part), `${review.id}: excerpt is verbatim ("${part.slice(0, 40)}")`);
  assert(!/\b(?:[A-Z][a-z]+\s)[A-Z][a-z]{2,}\b/.test(review.author) || review.author.endsWith("."), `${review.id}: surname shortened`);
}
for (const topic of ["home", "standard", "deep", "move"]) assert.equal(reviewsFor(topic, 3).length, 3);

const countClaim = /(\d[\d,]*)\s*\+?\s*(?:five-star\s+|5-star\s+|google\s+|customer\s+|verified\s+|happy\s+)*reviews?\b/gi;
function assertReviewPresentation(html, label) {
  assert(!/<a\b/i.test(html), `${label}: review proof has no public links`);
  for (const match of html.matchAll(countClaim)) {
    assert.fail(`${label}: "${match[0]}" is an unverified public numerical review-count claim`);
  }
}
const { default: StarRowModule } = { default: load("src/components/Icon.tsx", { react: {} }) };
const { default: GoogleRating } = load("src/components/GoogleRating.tsx", {
  "@/lib/googleRating": ratingModule,
  "@/components/Icon": StarRowModule,
});
assert.equal(business.googleMapsUrl, "https://www.google.com/maps?cid=17160713985942079636", "the public profile is the current verified CID");
assert.equal(business.googleReviewUrl, "https://g.page/r/CZTIJ-hyGifuEBM/review", "review asks point at the current profile's review link");
assert(!JSON.stringify(business).includes("12575787905603463321"), "the retired Nees Ave profile is not used anywhere in the identity record");
assert(!JSON.stringify(business).includes("CZnoJYR4LIauEBM"), "the retired review link is not used anywhere in the identity record");
assert.equal(googleRating.reviewCount, 34, "canonical verified Google review count is recorded in googleRating.ts");
// Angel's 2026-11-27 owner update: single unified horizontal trust banner + sleek Google 5-star lockup (no multi-box badges, no public review-count text).
for (const badgeFile of [
  "google-5-star-badge.png",
  "google-5-star-badge-dark.png",
  "trust-banner.png",
  "trust-banner-dark.png",
  "trust-banner-mobile.png",
  "trust-banner-mobile-dark.png",
]) {
  const fullBadgePath = path.join("public", "trust", badgeFile);
  assert(existsSync(fullBadgePath), `missing trust banner PNG: ${fullBadgePath}`);
  const badgeMeta = await sharp(fullBadgePath).metadata();
  assert.equal(badgeMeta.format, "png", `${badgeFile}: valid PNG format`);
  assert(badgeMeta.width >= 900 && badgeMeta.height >= 180, `${badgeFile}: high-DPI dimensions (${badgeMeta.width}x${badgeMeta.height})`);
  assert(!badgeMeta.exif && !badgeMeta.xmp && !badgeMeta.iptc, `${badgeFile}: metadata-clean`);
}
for (const props of [{}, { onDark: true }, { prominent: true }, { onDark: true, prominent: true }, { rated: true }, { rated: true, onDark: true }, { srOnly: true }]) {
  const html = renderToStaticMarkup(createElement(GoogleRating, props));
  assertReviewPresentation(html, "GoogleRating");
  if (!props.srOnly) {
    assert(html.includes(props.onDark ? "/trust/google-5-star-badge-dark.png" : "/trust/google-5-star-badge.png"), "GoogleRating renders graphic 5-star lockup PNG");
  }
  const visible = html.replace(/<[^>]*>/g, "");
  assert(visible.includes(`Rated ${googleRating.score} out of ${googleRating.scale} on Google`), "shared proof renders the verified Google score from its single source");
  assert(!visible.includes(homesServedLine), "rating placements do not imply unverified job-history slogans");
  assert(!visible.includes("Central Valley"), "Angel's 2026-11-09 override removes region labels from rating proof");
  assert(!/award|certified|top-rated|#1|best in/i.test(visible), "no unofficial issuer claims");
}
const { default: TrustStrip } = load("src/components/TrustStrip.tsx", {
  "@/lib/googleRating": ratingModule,
  "@/components/Icon": StarRowModule,
});
const { default: ProofRow } = load("src/components/ProofRow.tsx", { "@/components/GoogleRating": { default: GoogleRating } });
for (const tone of ["dark", "light"]) {
  const html = renderToStaticMarkup(createElement(ProofRow, { tone }));
  assertReviewPresentation(html, `${tone} hero proof`);
  assert(html.includes("trust-banner") && html.includes("trust-banner-mobile"), `${tone} hero proof renders the single unified responsive trust banner`);
  assert.equal((html.match(/<img\b/g) || []).length, 1, `${tone} hero proof uses a single unified banner img, not multiple boxed badges`);
  const visible = html.replace(/<[^>]*>/g, "");
  assert(
    visible.includes(`Rated ${googleRating.score} out of ${googleRating.scale} on Google`) &&
      visible.includes("Hundreds of happy homeowners") &&
      /insured/i.test(visible),
    "hero proof leads with the verified Google rating, Hundreds of happy homeowners, and insurance proof",
  );
  assert(!/Central Valley|local homes/i.test(visible), "hero proof makes no regional job-history claim");
}
const stripHtml = renderToStaticMarkup(createElement(TrustStrip, {}));
assertReviewPresentation(stripHtml, "TrustStrip");
assert(!/on Google|5\.0/.test(stripHtml) && stripHtml.includes("Locally owned") && stripHtml.includes("within 24 hours") && stripHtml.includes("no charge"), "shared trust strip pairs local ownership with the scoped 24-hour promise");

const { default: ReviewCards } = load("src/components/ReviewCards.tsx", {
  "@/lib/googleReviews": reviewsModule,
  "@/components/Icon": StarRowModule,
});
for (const props of [{}, { reviews: googleReviews }, ...["home", "standard", "deep", "move"].map((topic) => ({ topic }))]) {
  const html = renderToStaticMarkup(createElement(ReviewCards, props));
  const list = props.reviews ?? reviewsFor(props.topic ?? "home", 3);
  assertReviewPresentation(html, "ReviewCards");
  assert.equal((html.match(/data-review-id=/g) ?? []).length, list.length, "renders the selected recorded reviews");
  for (const review of list) {
    assert(html.includes(`data-review-id="${review.id}"`), `${review.id}: recorded id is rendered`);
    const quote = renderToStaticMarkup(createElement("p", null, `“${review.excerpt.join(" … ")}”`));
    assert(html.includes(`<blockquote>${quote}</blockquote>`), `${review.id}: rendered quote preserves verbatim excerpt segments and omissions`);
    const author = renderToStaticMarkup(createElement("strong", null, review.author));
    assert(html.includes(author), `${review.id}: recorded author is rendered`);
  }
}

// Reject numerical public review counts and self-served rating schema. Ordinary Maps
// navigation elsewhere is not a review CTA; link checks stay on proof surfaces.
function sourceFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return /\.(tsx?|mdx?|json)$/.test(entry.name) ? [full] : [];
  });
}
for (const file of sourceFiles("src")) {
  const normalizedPath = file.replaceAll("\\", "/");
  const source = read(file);
  if (normalizedPath !== "src/lib/googleRating.ts") {
    for (const match of source.matchAll(countClaim)) {
      assert.fail(`${file}: "${match[0]}" is a hardcoded numerical review-count claim outside googleRating.ts`);
    }
  }
  if (file.endsWith(".tsx")) {
    assert(!/5\.0\s*(?:on Google|★)/.test(source), `${file}: no typed Google rating claims`);
    if (normalizedPath !== "src/components/GoogleRating.tsx") assert(!/googleRating\.score/.test(source), `${file}: only GoogleRating reads the score`);
  }
}

const home = read("src/app/page.tsx");
assert(home.includes("fill preload"), "the first-screen photo must be discoverable early");
for (const photo of ["before1", "after1"]) assert.equal(home.split(`src="/photos/${photo}.jpg"`).length - 1, 1, "show the actual before/after pair once");
assert(home.includes("<ReviewCards") && home.includes("<TrustStrip") && home.includes("<GoogleRating"), "homepage shows verified proof");
assert(!home.includes("line-clamp") && !home.includes("RealWorkGallery"), "reduce text and gallery repetition rather than hiding it");
const homeServices = read("src/components/HomeServices.tsx");
assert(home.includes("<HomeServices"), "homepage renders its service choices");
assert(!homeServices.includes("{choice.price}") && !homeServices.includes("{selected.price}"), "home services render no prices");
const paid = read("src/app/google-ads/GoogleAdsLandingPageClient.tsx");
assert(paid.includes("<GoogleRating") && paid.includes("<ReviewCards") && !paid.includes("5.0★ Google rating"));
assert(!paid.includes("usually the same day") && !paid.includes("rushing a free re-clean"));
// Check the published scoped promise, not an obsolete copy literal. JSX's
// apostrophe entity and wrapped source lines normalize to the visible wording.
const terms = read("src/app/terms/page.tsx").replace(/&apos;/g, "'").replace(/\s+/g, " ");
assert(terms.includes("If something included in the agreed cleaning scope was missed, tell us within 24 hours of the completed service and we'll come back and make it right at no charge.") && terms.includes("Requests for work outside the confirmed scope are not included."), "the scoped 24-hour free-return promise is backed by the published terms");
console.log(`Trust proof checks passed: ${googleReviews.length} recorded verbatim reviews (read ${googleRating.checkedOn}), verified score without region labels, owner-approved hero proof in both markets, no score in TrustStrip, no review links/counts or self-served rating schema, scoped 24-hour promise backed by terms.`);
