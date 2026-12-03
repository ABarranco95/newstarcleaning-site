import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Review-proof contract: every quote renders complete uncut verbatim text with 0 ellipses.
// Public UI never exposes exact review counts, carrier names, or unverified guarantees.
const require = createRequire(import.meta.url);
const read = (file) => readFileSync(file, "utf8");
function load(file, imports = {}) {
  const output = ts.transpileModule(read(file), {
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
        assert.equal(
          name,
          "react/jsx-runtime",
          `review proof must not load a widget or SDK (${name})`,
        );
        return require(name);
      },
    },
    { filename: file },
  );
  return exports;
}

const ratingModule = load("src/lib/googleRating.ts");
const { googleRating } = ratingModule;
const { business } = load("src/lib/business.ts");
assert.equal(googleRating.scale, "5");
assert(Number(googleRating.score) > 0 && Number(googleRating.score) <= 5);

const reviewsModule = load("src/lib/googleReviews.ts");
const { googleReviews, reviewsFor } = reviewsModule;
const profileRead = read("src/lib/googleReviews.ts").match(
  /^\/\/ \((https:\/\/www\.google\.com\/maps\?cid=\d+)\), read (\d{4}-\d{2}-\d{2})\.$/m,
);
assert(profileRead, "reviews retain their recorded profile provenance");
assert(
  (business.recordedProfileUrls ?? []).includes(profileRead[1]),
  "recorded reviews keep the profile they were read from",
);
assert(
  !(business.recordedProfileUrls ?? []).includes(business.googleMapsUrl),
  "the public profile is not listed as a historical read",
);
assert(googleReviews.length >= 3, "at least three verbatim reviews are available");
assert.equal(
  new Set(googleReviews.map((review) => review.id)).size,
  googleReviews.length,
  "review ids are unique",
);
for (const review of googleReviews) {
  assert.equal(review.rating, 5);
  assert(
    review.text.length > 20 && review.author.trim(),
    `${review.id}: full text and author recorded`,
  );
  assert.equal(review.excerpt.length, 1, `${review.id}: uncut single verbatim review block`);
  assert.equal(review.excerpt[0], review.text, `${review.id}: excerpt matches full verbatim text`);
  assert(!/\u2026|\.\.\./.test(review.text), `${review.id}: zero ellipses in review text`);
  assert(
    !/\b(?:[A-Z][a-z]+\s)[A-Z][a-z]{2,}\b/.test(review.author) || review.author.endsWith("."),
    `${review.id}: surname shortened`,
  );
}
for (const topic of ["home", "standard", "deep", "move"]) {
  assert.equal(reviewsFor(topic, 3).length, 3);
}

const countClaim =
  /(\d[\d,]*)\s*\+?\s*(?:five-star\s+|5-star\s+|google\s+|customer\s+|verified\s+|happy\s+)*(?:reviews?|ratings?)\b/gi;
function assertReviewPresentation(html, label) {
  assert(!/<a\b/i.test(html), `${label}: review proof has no public links`);
  for (const match of html.matchAll(countClaim)) {
    assert.fail(`${label}: "${match[0]}" is a banned numerical review-count claim`);
  }
}

const { default: StarRowModule } = { default: load("src/components/Icon.tsx", { react: {} }) };
const { default: GoogleRating } = load("src/components/GoogleRating.tsx", {
  "@/lib/googleRating": ratingModule,
  "@/components/Icon": StarRowModule,
});
assert.equal(
  business.googleMapsUrl,
  "https://www.google.com/maps?cid=17160713985942079636",
  "the public profile is the current verified CID",
);
assert.equal(
  business.googleReviewUrl,
  "https://g.page/r/CZTIJ-hyGifuEBM/review",
  "review asks point at the current profile's review link",
);
assert(
  !JSON.stringify(business).includes("12575787905603463321"),
  "the retired Nees Ave profile is not used anywhere in the identity record",
);
assert(
  !JSON.stringify(business).includes("CZnoJYR4LIauEBM"),
  "the retired review link is not used anywhere in the identity record",
);
assert(
  !read("src/components/GoogleRating.tsx").includes("reviewCount"),
  "GoogleRating never reads or emits reviewCount",
);

for (const props of [
  {},
  { onDark: true },
  { prominent: true },
  { onDark: true, prominent: true },
  { rated: true },
  { rated: true, onDark: true },
  { srOnly: true },
]) {
  const html = renderToStaticMarkup(createElement(GoogleRating, props));
  assertReviewPresentation(html, "GoogleRating");
  assert(
    !/<img\b/i.test(html) && !html.includes(".png"),
    "GoogleRating uses crisp vector SVG + HTML with zero raster PNGs",
  );
  if (!props.srOnly) {
    assert(
      html.includes("<svg") && html.includes("Rated on Google"),
      "GoogleRating renders vector Google mark, stars, and Rated on Google label",
    );
  }
  const visible = html.replace(/<[^>]*>/g, "");
  assert(
    visible.includes(`Rated ${googleRating.score} out of ${googleRating.scale} on Google`),
    "shared proof renders the verified Google score from its single source",
  );
  assert(!visible.includes("Central Valley"), "no region labels in rating proof");
  assert(!/award|certified|top-rated|#1|best in/i.test(visible), "no unofficial issuer claims");
}

const { default: TrustStrip } = load("src/components/TrustStrip.tsx", {
  "@/lib/googleRating": ratingModule,
  "@/components/Icon": StarRowModule,
});
const { default: ProofRow } = load("src/components/ProofRow.tsx", {
  "@/components/GoogleRating": { default: GoogleRating },
  "@/components/Icon": StarRowModule,
});
for (const tone of ["dark", "light"]) {
  const html = renderToStaticMarkup(createElement(ProofRow, { tone }));
  assertReviewPresentation(html, `${tone} hero proof`);
  assert(
    !/<img\b/i.test(html) && !html.includes(".png"),
    `${tone} hero proof uses crisp vector SVG + HTML`,
  );
  assert(
    html.includes("data-vector-trust-strip") && html.includes("<svg"),
    `${tone} hero proof renders vector trust strip`,
  );
  const visible = html.replace(/<[^>]*>/g, "");
  assert(
    visible.includes(`Rated ${googleRating.score} out of ${googleRating.scale} on Google`) &&
      visible.includes("Liability insured") &&
      visible.includes("24-hour make-it-right"),
    "hero proof renders 5.0 Rated on Google, Liability insured, and 24-hour make-it-right",
  );
  assert(
    !/fully insured|bonded|licensed|thimble|guarantee/i.test(visible),
    "hero proof avoids forbidden insurance/guarantee copy",
  );
}

const stripHtml = renderToStaticMarkup(createElement(TrustStrip, {}));
assertReviewPresentation(stripHtml, "TrustStrip");
assert(
  stripHtml.includes("Locally owned") &&
    stripHtml.includes("within 24 hours") &&
    stripHtml.includes("no charge") &&
    stripHtml.includes("certificate of insurance (COI) available on request"),
  "shared trust strip includes local ownership, COI availability, and scoped 24-hour fix",
);

const { default: ReviewCards } = load("src/components/ReviewCards.tsx", {
  "@/lib/googleReviews": reviewsModule,
  "@/components/Icon": StarRowModule,
});
for (const props of [
  {},
  { reviews: googleReviews },
  ...["home", "standard", "deep", "move"].map((topic) => ({ topic })),
]) {
  const html = renderToStaticMarkup(createElement(ReviewCards, props));
  const list = props.reviews ?? reviewsFor(props.topic ?? "home", 3);
  assertReviewPresentation(html, "ReviewCards");
  assert(!/\u2026|\.\.\./.test(html), "ReviewCards renders zero ellipses");
  assert.equal(
    (html.match(/data-review-id=/g) ?? []).length,
    list.length,
    "renders the selected recorded reviews",
  );
  for (const review of list) {
    assert(html.includes(`data-review-id="${review.id}"`), `${review.id}: recorded id is rendered`);
    const quote = renderToStaticMarkup(createElement("p", null, `“${review.text}”`));
    assert(
      html.includes(`<blockquote>${quote}</blockquote>`),
      `${review.id}: rendered quote preserves full uncut verbatim review text`,
    );
    const author = renderToStaticMarkup(createElement("strong", null, review.author));
    assert(html.includes(author), `${review.id}: recorded author is rendered`);
  }
}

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
      assert.fail(`${file}: "${match[0]}" is a hardcoded numerical review-count claim`);
    }
  }
  if (file.endsWith(".tsx")) {
    assert(!/5\.0\s*(?:on Google|★)/.test(source), `${file}: no typed Google rating claims`);
    if (normalizedPath !== "src/components/GoogleRating.tsx") {
      assert(!/googleRating\.score/.test(source), `${file}: only GoogleRating reads the score`);
    }
  }
}

const terms = read("src/app/terms/page.tsx").replace(/&apos;/g, "'").replace(/\s+/g, " ");
assert(
  terms.includes(
    "If something included in the agreed cleaning scope was missed, tell us within 24 hours of the completed service and we'll come back and make it right at no charge.",
  ) && terms.includes("Requests for work outside the confirmed scope are not included."),
  "the scoped 24-hour free-return promise is backed by the published terms",
);
console.log(
  `Trust proof checks passed: ${googleReviews.length} full uncut verbatim reviews (0 ellipses), 0 exact review counts in UI, v2 hero proof & COI wording, scoped 24-hour promise backed by terms.`,
);
