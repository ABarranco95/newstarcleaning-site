import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";

const ROOT = process.cwd();

const L0_FILES = [
  "DESIGN.md",
  "src/app/layout.tsx",
  "src/app/globals.css",
  "src/app/brand-system.css",
  "src/app/home-reference.css",
  "src/app/site-reference.css",
  "src/app/fresno-flagship.css",
  "src/components/Header.tsx",
  "src/components/HomeHeader.tsx",
  "src/components/HomeBookingContextLink.tsx",
  "src/components/HomeBookingLink.tsx",
  "src/components/HomeQuoteLink.tsx",
  "src/components/Footer.tsx",
  "src/components/HomeFooter.tsx",
  "src/components/MobileContactActions.tsx",
  "src/components/AnalyticsTags.tsx",
  "src/components/ReviewCards.tsx",
  "src/components/GoogleRating.tsx",
  "src/components/FresnoInstantPriceCalculator.tsx",
  "src/components/PricePicker.tsx",
  "src/components/QuickQuoteForm.tsx",
  "src/components/FresnoBeforeAfterSlider.tsx",
  "src/components/BeforeAfterPairs.tsx",
  "src/components/BeforeAfterCarousel.tsx",
  "src/components/ServiceProof.tsx",
  "src/components/WorkPhoto.tsx",
  "src/components/PhotoStrip.tsx",
  "src/components/FaqList.tsx",
  "src/components/TrustStrip.tsx",
  "src/components/ProofRow.tsx",
  "src/components/SiteHero.tsx",
  "src/components/HowItWorks.tsx",
  "src/lib/googleReviews.ts",
  "src/lib/realWorkPhotos.ts",
];

const BANNED_WORDS_RE =
  /\b(?:spotless|sparkling|pristine|seamless|effortless|top-notch|hassle-free|elevate|unlock|leverage|world-class|robust|powerful|tailored|bespoke)\b|\bpeace of mind\b/gi;

const LOCKED_COPY_BANS_RE = /\b(?:Thimble|bonded|fully insured)\b/gi;

const REVIEW_COUNT_TEXT_RE =
  /\b\d+\s+(?:verified\s+|google\s+|five-star\s+|5-star\s+)?(?:reviews?|ratings?)\b/gi;

const REVIEW_SCHEMA_RE = /\b(?:reviewCount|ratingCount|AggregateRating)\b/g;

const OUT_OF_AREA_CITIES_RE =
  /\b(?:Sanger|Selma|Kingsburg|Reedley|Visalia|Tulare|Hanford|Lemoore|Bakersfield|Merced|Modesto|San Jose|South Bay|Campbell|Los Gatos|Sunnyvale|Santa Clara)\b/gi;

const BANNED_FONTS_RE =
  /\b(?:Plus_Jakarta_Sans|Plus Jakarta Sans|GeistSans|Geist_Sans|Geist|Instrument_Serif|Instrument Serif)\b/g;

const LINK_ARROW_RE = /[→↗]|(?<![A-Za-z0-9_])-+(?:>)(?!\s*[A-Za-z])/g;

const EM_DASH_RE = /\u2014/g;

const ELLIPSIS_RE = /\u2026|\.\.\./g;

const ROUNDED_PILL_RE = /\brounded-full\b|border-radius\s*:\s*9999px/g;

const FLOOR_BELOW_STANDARD_RE = /\b(?:from|starting\s+at)\s+\$([0-9]{1,3})\b/gi;

function walk(dir, matcher) {
  if (!existsSync(dir)) return [];
  const results = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full, matcher));
    } else if (matcher(full)) {
      results.push(full);
    }
  }
  return results;
}

function rel(filePath) {
  return path.relative(ROOT, filePath).replaceAll("\\", "/");
}

function stripCodeComments(content, ext) {
  if (ext === ".css") {
    return content.replace(/\/\*[\s\S]*?\*\//g, "");
  }
  if ([".ts", ".tsx", ".js", ".mjs"].includes(ext)) {
    return content
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/(^|\s)\/\/.*$/gm, "$1");
  }
  return content;
}

function lineNumberAt(text, index) {
  let line = 1;
  for (let i = 0; i < index; i += 1) {
    if (text.charCodeAt(i) === 10) line += 1;
  }
  return line;
}

function checkSourceFile(filePath, violations) {
  const norm = rel(filePath);
  const ext = path.extname(filePath).toLowerCase();
  const raw = readFileSync(filePath, "utf8");
  const isDoc = ext === ".md";
  const isReviewsSource = norm === "src/lib/googleReviews.ts";
  const isCss = ext === ".css";
  const isUiSource =
    norm.startsWith("src/app/") ||
    norm.startsWith("src/components/") ||
    norm.startsWith("src/lib/");

  // DESIGN.md documents the bans themselves, so only check em dashes & arrows in DESIGN.md.
  if (isDoc) {
    for (const match of raw.matchAll(EM_DASH_RE)) {
      violations.push(`${norm}:${lineNumberAt(raw, match.index)} em dash found`);
    }
    return;
  }

  const scanText = stripCodeComments(raw, ext);

  // 1. Em dashes
  for (const match of scanText.matchAll(EM_DASH_RE)) {
    violations.push(`${norm}:${lineNumberAt(scanText, match.index)} em dash (U+2014)`);
  }

  // 2. Link arrows (→, ↗, -> in visible strings/JSX)
  if (!isCss) {
    const arrowScan = scanText
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/=>/g, "  ");
    for (const match of arrowScan.matchAll(/[→↗]/g)) {
      violations.push(
        `${norm}:${lineNumberAt(arrowScan, match.index)} banned link arrow "${match[0]}"`,
      );
    }
    for (const match of arrowScan.matchAll(/["'`][^"'`\n]*->[^"'`\n]*["'`]/g)) {
      violations.push(
        `${norm}:${lineNumberAt(arrowScan, match.index)} banned ASCII arrow in string (${match[0].slice(0, 40)})`,
      );
    }
  }

  // 3. Ellipses in review quotes (string literals & JSX text, ignoring JS spread syntax)
  if (isReviewsSource || norm === "src/components/ReviewCards.tsx") {
    for (const match of scanText.matchAll(/\u2026/g)) {
      violations.push(
        `${norm}:${lineNumberAt(scanText, match.index)} ellipsis in review source ("${match[0]}")`,
      );
    }
    for (const strMatch of scanText.matchAll(/(["'`])(?:\\.|(?!\1)[^\\])*\1/g)) {
      if (strMatch[0].includes("...")) {
        violations.push(
          `${norm}:${lineNumberAt(scanText, strMatch.index)} ellipsis in review quote string`,
        );
      }
    }
  }

  // 4. Banned words outside verbatim customer reviews
  if (!isReviewsSource && !isCss) {
    for (const match of scanText.matchAll(BANNED_WORDS_RE)) {
      violations.push(
        `${norm}:${lineNumberAt(scanText, match.index)} banned AI word "${match[0]}"`,
      );
    }
    for (const match of scanText.matchAll(LOCKED_COPY_BANS_RE)) {
      violations.push(
        `${norm}:${lineNumberAt(scanText, match.index)} locked-copy violation "${match[0]}"`,
      );
    }
  }

  // 5. Review-count ban check (Mandatory Goal #4)
  for (const match of scanText.matchAll(REVIEW_COUNT_TEXT_RE)) {
    violations.push(
      `${norm}:${lineNumberAt(scanText, match.index)} exact review-count claim "${match[0]}"`,
    );
  }
  if (isUiSource || norm === "public/llms.txt") {
    for (const match of scanText.matchAll(REVIEW_SCHEMA_RE)) {
      violations.push(
        `${norm}:${lineNumberAt(scanText, match.index)} banned review-count/AggregateRating token "${match[0]}"`,
      );
    }
  }

  // 6. Out-of-area cities in customer-facing files
  if (
    (norm.startsWith("src/components/") ||
      norm.startsWith("src/app/") ||
      norm === "public/llms.txt") &&
    !norm.startsWith("src/app/api/")
  ) {
    for (const match of scanText.matchAll(OUT_OF_AREA_CITIES_RE)) {
      violations.push(
        `${norm}:${lineNumberAt(scanText, match.index)} out-of-area city "${match[0]}"`,
      );
    }
  }

  // 7. Banned fonts
  for (const match of scanText.matchAll(BANNED_FONTS_RE)) {
    violations.push(
      `${norm}:${lineNumberAt(scanText, match.index)} banned font "${match[0]}"`,
    );
  }

  // 8. Banned 9999px / rounded-full pills on buttons/badges/cards/chips
  if (isCss || norm.startsWith("src/components/")) {
    for (const match of scanText.matchAll(ROUNDED_PILL_RE)) {
      violations.push(
        `${norm}:${lineNumberAt(scanText, match.index)} banned pill radius "${match[0]}"`,
      );
    }
  }

  // 9. Hard floor check ($165 minimum across residential "from $X")
  if (!isCss && !isReviewsSource) {
    for (const match of scanText.matchAll(FLOOR_BELOW_STANDARD_RE)) {
      const amount = Number(match[1]);
      if (amount > 0 && amount < 165) {
        violations.push(
          `${norm}:${lineNumberAt(scanText, match.index)} price below $165 floor ("${match[0]}")`,
        );
      }
    }
  }
}

function visibleTextFromHtml(html) {
  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  const body = mainMatch ? mainMatch[1] : html;
  return body
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&rsquo;|&#39;|&apos;/gi, "'")
    .replace(/&ldquo;|&rdquo;|&quot;/gi, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function fiveWordShingles(text) {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const set = new Set();
  for (let i = 0; i <= words.length - 5; i += 1) {
    set.add(words.slice(i, i + 5).join(" "));
  }
  return set;
}

function shingleOverlapRatio(a, b) {
  if (a.size === 0 || b.size === 0) return 0;
  let shared = 0;
  const [smaller, larger] = a.size <= b.size ? [a, b] : [b, a];
  for (const gram of smaller) {
    if (larger.has(gram)) shared += 1;
  }
  return shared / smaller.size;
}

function checkHtmlDirectory(htmlDir, violations) {
  const htmlFiles = walk(htmlDir, (f) => /\.(html|htm)$/i.test(f)).sort();
  const localDocs = [];

  for (const file of htmlFiles) {
    const label = path.relative(htmlDir, file).replaceAll("\\", "/");
    const html = readFileSync(file, "utf8");
    const isNoindex = /<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/i.test(html);

    // Check JSON-LD scripts for banned review-count/AggregateRating
    for (const scriptMatch of html.matchAll(
      /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
    )) {
      const jsonText = scriptMatch[1];
      for (const m of jsonText.matchAll(REVIEW_SCHEMA_RE)) {
        violations.push(`${label} JSON-LD contains banned token "${m[0]}"`);
      }
      for (const m of jsonText.matchAll(REVIEW_COUNT_TEXT_RE)) {
        violations.push(`${label} JSON-LD contains exact review count "${m[0]}"`);
      }
    }

    // Check blockquotes for ellipses
    for (const quoteMatch of html.matchAll(/<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/gi)) {
      const quoteText = quoteMatch[1].replace(/<[^>]+>/g, " ");
      for (const m of quoteText.matchAll(ELLIPSIS_RE)) {
        violations.push(`${label} review blockquote contains ellipsis ("${m[0]}")`);
      }
    }

    // Strip blockquotes when checking banned AI words (verbatim reviews are exempt)
    const htmlWithoutQuotes = html.replace(/<blockquote\b[^>]*>[\s\S]*?<\/blockquote>/gi, " ");
    const visibleNoQuotes = visibleTextFromHtml(htmlWithoutQuotes);
    const fullVisible = visibleTextFromHtml(html);

    for (const match of fullVisible.matchAll(EM_DASH_RE)) {
      violations.push(`${label} rendered HTML contains em dash ("${match[0]}")`);
    }
    for (const m of fullVisible.matchAll(LINK_ARROW_RE)) {
      violations.push(`${label} rendered HTML contains link arrow "${m[0]}"`);
    }
    for (const m of visibleNoQuotes.matchAll(BANNED_WORDS_RE)) {
      violations.push(`${label} rendered HTML contains banned word "${m[0]}"`);
    }
    for (const m of visibleNoQuotes.matchAll(LOCKED_COPY_BANS_RE)) {
      violations.push(`${label} rendered HTML contains locked-copy violation "${m[0]}"`);
    }
    for (const m of fullVisible.matchAll(REVIEW_COUNT_TEXT_RE)) {
      violations.push(`${label} rendered HTML contains exact review count "${m[0]}"`);
    }
    for (const m of fullVisible.matchAll(OUT_OF_AREA_CITIES_RE)) {
      violations.push(`${label} rendered HTML contains out-of-area city "${m[0]}"`);
    }
    for (const m of html.matchAll(BANNED_FONTS_RE)) {
      violations.push(`${label} rendered HTML references banned font "${m[0]}"`);
    }

    const isLocalRoute =
      /(?:cleaning-services-|standard-cleaning-|deep-cleaning-|move-out-cleaning-)/i.test(label);
    if (isLocalRoute && !isNoindex) {
      localDocs.push({ label, shingles: fiveWordShingles(fullVisible) });
    }
  }

  for (let i = 0; i < localDocs.length; i += 1) {
    for (let j = i + 1; j < localDocs.length; j += 1) {
      const ratio = shingleOverlapRatio(localDocs[i].shingles, localDocs[j].shingles);
      if (ratio >= 0.25) {
        violations.push(
          `shingle overlap ${(ratio * 100).toFixed(1)}% >= 25% between ${localDocs[i].label} and ${localDocs[j].label}`,
        );
      }
    }
  }
}

function checkLocalPageShinglesFromSource(violations) {
  const file = path.join(ROOT, "src/lib/serviceCityPages.ts");
  if (!existsSync(file)) return;
  try {
    const photosOut = ts.transpileModule(
      readFileSync(path.join(ROOT, "src/lib/realWorkPhotos.ts"), "utf8"),
      { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } },
    ).outputText;
    const photosExports = {};
    vm.runInNewContext(photosOut, { exports: photosExports });

    const out = ts.transpileModule(readFileSync(file, "utf8"), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    }).outputText;
    const exports = {};
    vm.runInNewContext(out, {
      exports,
      require: (name) => {
        if (name === "@/lib/realWorkPhotos") return photosExports;
        return {};
      },
    });

    const pages = Array.isArray(exports.indexableServiceCityPages)
      ? exports.indexableServiceCityPages
      : [];
    const docs = pages
      .filter((entry) => entry && entry.noindex !== true)
      .map((entry) => {
        const chunks = [
          entry.title || "",
          entry.description || "",
          ...(Array.isArray(entry.local) ? entry.local : []),
          ...(Array.isArray(entry.homeNotes) ? entry.homeNotes.map((n) => `${n.title || ""} ${n.body || ""}`) : []),
          ...(Array.isArray(entry.faqs) ? entry.faqs.map((f) => `${f.question || ""} ${f.answer || ""}`) : []),
        ];
        return {
          label: `/${entry.serviceSlug}-${entry.citySlug}`,
          shingles: fiveWordShingles(chunks.join(" ")),
        };
      });

    for (let i = 0; i < docs.length; i += 1) {
      for (let j = i + 1; j < docs.length; j += 1) {
        const ratio = shingleOverlapRatio(docs[i].shingles, docs[j].shingles);
        if (ratio >= 0.25) {
          violations.push(
            `local-copy 5-gram overlap ${(ratio * 100).toFixed(1)}% >= 25% between ${docs[i].label} and ${docs[j].label}`,
          );
        }
      }
    }
  } catch (error) {
    violations.push(`failed to check local page shingles: ${error instanceof Error ? error.message : String(error)}`);
  }
}

function parseArgs(argv) {
  const args = { l0: false, report: false, htmlDir: null, files: [] };
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === "--l0") {
      args.l0 = true;
    } else if (token === "--report") {
      args.report = true;
    } else if (token === "--html-dir") {
      args.htmlDir = argv[i + 1] || null;
      i += 1;
    } else if (token === "--files") {
      while (i + 1 < argv.length && !argv[i + 1].startsWith("--")) {
        args.files.push(argv[i + 1]);
        i += 1;
      }
    } else if (!token.startsWith("--")) {
      args.files.push(token);
    }
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));
const violations = [];
let scannedCount = 0;

if (args.htmlDir) {
  if (!existsSync(args.htmlDir) || !statSync(args.htmlDir).isDirectory()) {
    console.error(`verify-deslop: --html-dir does not exist or is not a directory: ${args.htmlDir}`);
    process.exit(1);
  }
  checkHtmlDirectory(args.htmlDir, violations);
} else {
  let targets = [];
  if (args.files.length > 0) {
    targets = args.files.map((f) => path.resolve(ROOT, f)).filter((f) => existsSync(f));
  } else if (args.l0) {
    targets = L0_FILES.map((f) => path.resolve(ROOT, f)).filter((f) => existsSync(f));
  } else {
    targets = [
      ...walk(path.join(ROOT, "src"), (f) => /\.(tsx?|css)$/i.test(f)),
      ...(existsSync(path.join(ROOT, "public/llms.txt")) ? [path.join(ROOT, "public/llms.txt")] : []),
      ...(existsSync(path.join(ROOT, "DESIGN.md")) ? [path.join(ROOT, "DESIGN.md")] : []),
    ];
  }

  for (const file of targets) {
    checkSourceFile(file, violations);
    scannedCount += 1;
  }

  if (!args.l0 && args.files.length === 0) {
    checkLocalPageShinglesFromSource(violations);
  }
}

const scopeLabel = args.htmlDir
  ? `html-dir:${args.htmlDir}`
  : args.l0
    ? `L0 foundation (${scannedCount} files)`
    : args.files.length > 0
      ? `explicit files (${scannedCount} files)`
      : `full repo (${scannedCount} files)`;

if (violations.length > 0) {
  console.error(`verify-deslop FAILED [${scopeLabel}]: ${violations.length} violation(s)`);
  for (const v of violations.slice(0, 80)) {
    console.error(`  - ${v}`);
  }
  if (violations.length > 80) {
    console.error(`  ... and ${violations.length - 80} more`);
  }
  if (!args.report) process.exit(1);
} else {
  console.log(
    `verify-deslop PASSED [${scopeLabel}]: 0 em dashes, 0 link arrows, 0 review ellipses, 0 banned words, 0 exact review counts, 0 out-of-area cities, 0 banned fonts, 0 pill radii.`,
  );
}
