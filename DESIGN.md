---
version: alpha
name: New Star Cleaning Public Design System v2
description: Daylight editorial residential trust system (Newsreader 700 + Source Sans 3 + Navy/Gold + 03 Moon haze) for newstarcleaning.com and public customer flows.
colors:
  primary: "#0E2A4D"
  on-primary: "#FFFFFF"
  gold: "#E5A524"
  on-gold: "#111927"
  paper: "#FFFFFF"
  slate: "#525D6E"
  ink: "#111927"
  surface: "#FFFFFF"
  on-surface: "#111927"
  muted-foreground: "#525D6E"
  band-subtle: "#F1F3F5"
  hairline: "#E0E4EA"
  success: "#166440"
  error: "#AD1A2D"
typography:
  display-lg:
    fontFamily: Newsreader
    fontSize: 52px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -0.015em
    fontVariation: "'opsz' 60"
  display-sm:
    fontFamily: Newsreader
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.015em
    fontVariation: "'opsz' 36"
  h2-lg:
    fontFamily: Newsreader
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.01em
    fontVariation: "'opsz' 36"
  h2-sm:
    fontFamily: Newsreader
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: -0.01em
    fontVariation: "'opsz' 36"
  price-figure:
    fontFamily: Source Sans 3
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.1
    fontFeature: "'tnum' 1"
  body-lg:
    fontFamily: Source Sans 3
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Source Sans 3
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  control-cta:
    fontFamily: Source Sans 3
    fontSize: 18px
    fontWeight: 700
    lineHeight: 1.35
  meta:
    fontFamily: Source Sans 3
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
rounded:
  sm: 6px
  md: 10px
  lg: 14px
spacing:
  space-1: 4px
  space-2: 8px
  space-4: 16px
  space-6: 24px
  space-8: 32px
  space-16: 64px
  space-24: 96px
motion:
  press:
    duration: 120ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  ui:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  media:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
components:
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.on-gold}"
    typography: "{typography.control-cta}"
    rounded: "{rounded.md}"
    height: 52px
    padding: 20px
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.primary}"
    typography: "{typography.control-cta}"
    rounded: "{rounded.md}"
    height: 52px
    padding: 20px
  calculator-sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: 24px
---

# New Star Cleaning Public Design System (`DESIGN.md` - v2 Standard)

Canonical machine-readable + editorial specification for `newstarcleaning.com` (`newstarcleaning-site`) and public customer routes on `book.newstarcleaning.com` (`/`, `/book`, `/quote/[token]`, `/update-card`). Governed by `vault/wiki/rules/Website-Design-Standard.md` and `Google-AI-Era-and-WebDev-Foundations.md`.

> **Migration Guard:** Legacy v1 routes still rendering `Plus Jakarta Sans` (`brand-system.css` / `home-reference.css` / `site-reference.css`) must not mix v1 and v2 tokens on the same page. Every newly rebuilt or migrated v2 template enforces the YAML tokens above exclusively.

## Overview

- **Governing Outcome**: Let a Fresno, Clovis, or Madera homeowner see an accurate scope and price calmly, trust real New Star job photography and verbatim 5-star Google reviews, and book or call `(559) 785-2822` within 15 seconds while defending Map Pack and organic rankings.
- **Google AI-Era Calm Canvas + Single Energy Moment**: Pure `#FFFFFF` daylight paper holds copy, tables, and configurators; executive `#0E2A4D` navy anchors brand structure; `#E5A524` gold (`#111927` ink) fires only on the primary conversion CTA; and **`03 Moon haze`** appears at most once per organic page as the closing conversion mat above the footer.
- **Reference Triad**: `tetra.com` (daylight configurator + horizontal tier rows, zero 3-card SaaS boxes) + `blockrenovation.com` (`Newsreader 700` + `Source Sans 3` + uncaptioned `4:3`/`16:10` real work photos) + `brightleafcleaning.com` (answer-first local SEO sequence + verbatim Google reviews directly below hero).

## Colors

Collapse legacy multi-shade blues and creams into 5 exact tokens:

- **Brand Navy (`#0E2A4D`, `primary`)**: Header/footer authority, active segmented fills, links, secondary action stroke/ink (`#FFFFFF` on `#0E2A4D` = `14.4:1` AAA).
- **Conversion Gold (`#E5A524`, `gold`)**: Primary CTA fill (`Book online`, `See your price & book`), `5.0` star fill. Always paired with `#111927` ink (`8.17:1` AAA, never white). Hover derived perceptually via `color-mix(in oklab, var(--color-gold) 88%, var(--color-ink))`.
- **Daylight Paper (`#FFFFFF`, `paper`)**: Main page canvas, input backgrounds, and framed conversion sheets. Zero warm beige (`#F4F1EA`).
- **Architectural Slate (`#525D6E`, `slate`)**: Secondary metadata (`6.65:1` AA on white) and `1px` input borders (`3.1:1` WCAG 1.4.11). Subtle section bands use `#F1F3F5` (`8%` mix); structural hairlines use `#E0E4EA` (`18%` mix).
- **Deep Ink (`#111927`, `ink`)**: All headings, body copy, and gold-button label text (`17.6:1` AAA on white).
- **Validation-Only Semantics**: `#166440` (`success`) and `#AD1A2D` (`error`) on live form field states only, never decorative pills.
- **Signature Texture (`03 Moon haze`)**: `linear-gradient(180deg, #3A404E 0%, #A19D98 25%, #E2D8C7 50%, #747883 75%, #232836 100%)` + `0.05` static SVG `feTurbulence` grain. Used at most once per organic page framing a `#FFFFFF` closing conversion sheet above the `#0E2A4D` footer (never raw text across `Moon haze`, never in hero, never on `/google-ads` or `/book` steps).

## Typography

Two font families (`next/font/google`, `display: "swap"`), weights `400` and `700` ONLY (zero `500`/`600`/`800`):

- **Display (`h1`, `h2` only): `Newsreader` 700 upright Roman** (`opsz 60` desktop `h1`, `opsz 36` `h2` & mobile `h1`, `text-wrap: balance`, max `18ch` `h1` / `26ch` `h2`). Zero italic headlines.
- **Body, `h3`, Controls & Figures: `Source Sans 3` 400 & 700** (`tabular-nums` on every price, sq ft band, phone number, and step count; `text-wrap: pretty`, `max-inline-size: 66ch`, unitless `line-height: 1.55-1.60`).
- **Fluid & Zoom-Safe**: Scale via `clamp(rem, rem + vw, rem)` (never bare `vw`); every `<input>`, `<select>`, and `<textarea>` computes `>= 16px` on `< 1024px` (`18px` desktop) to prevent iOS Safari focus zoom; layouts survive `200%-400%` text zoom.

## Layout

- **Container & Rhythm**: Max content width `1200px` (`padding-inline: 20px` at `390px`, `32px` at `768px`, `40px` at `>= 1024px`). Section rhythm `64px` mobile / `96px` desktop (`min-h-dvh` where viewport height is used, never `h-screen` / `100vh`).
- **Heading Proximity & Silhouette**: Every `h2` and `h3` keeps `>= 2x` more vertical space above than below (`96px` above / `24px` below `h2`; `32px` above / `12px` below `h3`). Pages must pass a grayscale silhouette check without relying on color alone.
- **Macro Grid + `@container` Micro Components**: Page shells use CSS Grid; embedded calculators, tier matrices, and review ledgers adapt to container inline-size with zero horizontal overflow at `390px`, `768px`, `1024px`, and `1440px`.
- **Above-the-Fold Two-Lane Hero Closer (`1440x900` Desktop & `390x844` Mobile)**: Never stack a multi-row calculator beneath hero copy in the same column so the live dollar price and primary gold CTA fall below `y = 840px`. Desktop (`>= 1024px`) uses Left = `H1` + single-line unboxed `5.0★` proof + 2-line answer-first lead + `16:10` real Fresno work photo + phone bar, and Right = Compact Closer Sheet (Service tabs + single-row `Beds / Baths / Sq Ft` + compact cadence/tier + live tabular `$Price` + `#E5A524` gold `Lock in price & book` CTA + 2-field *"Text me this quote"* fast lane + customer monogram/star proof directly beneath the button, all `<= 840px`). Mobile (`390x844`) keeps `H1` + proof FIRST (never form-before-H1) -> compact closer on Screen 1.
- **Nav Slot #1 & Repeated Dual-CTA Cadence**: Keep `What's Included` (`/checklist`) in Nav Slot #1, Verbatim Google Reviews in Section 2 right below the hero, and a clean `[See your price & book] + [(559) 785-2822]` action pair (`SectionActionPair`) beneath major proof sections.

## Elevation & Depth

Static content uses whitespace and top `1px` hairlines (`#E0E4EA`) with `box-shadow: none` (**border OR shadow, never both on grid items**). Only the hero calculator sheet and open header dropdown may use `--shadow-sheet: 0 16px 36px -16px rgb(17 25 39 / 0.14)`.

## Shapes

Strictly 3 corner radii (`9999px` pills are banned everywhere):
- `sm: 6px` (active segmented thumb, checkboxes, focus rings)
- `md: 10px` (all buttons, inputs, selects, radio choice rows)
- `lg: 14px` (calculator sheet, real-work photo frames, before/after stage, map frame)

## Motion & Micro-interaction

Animate `transform` and `opacity` only (plus `120ms` color/border states; never `transition-all`):
- `press` (`120ms cubic-bezier(0.2, 0, 0, 1)`): tactile `active:scale-[0.985]` and menu exit.
- `ui` (`180ms cubic-bezier(0.16, 1, 0.3, 1)`): trigger-anchored drawer/dropdown entrance and price crossfade.
- `media` (`240ms cubic-bezier(0.16, 1, 0.3, 1)`): subtle `scale(1.02)` on clickable gallery photos.
- Honor `@media (prefers-reduced-motion: reduce)` globally; zero scroll-triggered `fade-up` or auto-advancing carousels.

## Voice & Content Strategy

- **Service Area &NAP Lock**: Fresno, Clovis, Madera (and approved local neighborhoods) ONLY; never San Jose. Keep canonical GBP (`CID 17160713985942079636`, `(559) 785-2822`, `https://g.page/r/CZTIJ-hyGifuEBM/review`) frozen until review transfer completes and Angel approves.
- **Standing Copy Rules**:
  - Show 5 stars + `"hundreds of happy clients"` + uncut verbatim Google reviews (never show an exact review count anywhere in copy or JSON-LD; omit `AggregateRating`/`reviewCount`).
  - Insurance: `"Insured"` and `"certificate of insurance (COI) available on request"` (never `"bonded"`, `"licensed"`, or carrier/dollar amounts).
  - Pricing calmness: calm floors (`Standard $165`, `Deep $235`, `Move-In/Move-Out $325`), never plastered price soup in heroes; `"20% off your first clean"` shown as a dollar discount only for an exact quoted input set, never as a `"from"` price below floor.
  - Zero em dashes, zero `"->"` / `"→"` link arrows, zero `"X. Y."` period-fragment headlines, zero ALL-CAPS eyebrows, zero AI cliches (`spotless`, `sparkling`, `pristine`, `seamless`, `elevate`, `tailored`, `bespoke`), and zero uncaptioned fake/AI clean photos.

## Components

- **Server-Rendered Primary Chrome**: Header lockup (`eager`, explicit `width`/`height`), tap-to-call `(559) 785-2822`, single-node `"Book online"` CTA, single `H1` (`Service + City`), and lead copy render in initial SSR HTML.
- **Coarse-Pointer & Form Precision (`web.dev/learn/design`)**: `>= 48x48dp` (`44px` floor, `52px` primary buttons/inputs) hit areas under `@media (pointer: coarse)`, explicit `<label htmlFor>`, escaped HTML `v`-mode phone regex `[0-9\(\)+\-\s.]{10,}`, `inputmode` + `autocomplete`, synchronous in-flight submit ref lock, and fail-closed `/api/lead` + `/api/google-ads-lead` routing.
- **Responsive Real-Work Media**: AVIF/WebP `<picture>` / `next/image` with explicit `width`/`height`, `aspect-ratio` (`4:3` / `16:10`) + `object-fit: cover`, `fetchpriority="high"` ONLY on the single hero LCP image (`LCP <= 2.2s`, `CLS <= 0.05`, `INP <= 100ms`), and `loading="lazy" decoding="async"` below the fold.

## Do's and Don'ts

- Do start sections directly with `<h1>` or `<h2>` and use horizontal architectural rows/tables instead of 3-card SaaS triplets
- Do keep `>= 70%` genuinely local copy (`< 25%` 5-gram overlap) on indexable `service x area` routes and preserve `gclid`/`utm_*`/`apex_session_id` attribution on `/google-ads`
- Do verify every UI/SEO change with `C:\Users\abarr\AppData\Local\hermes\scripts\verify-design-foundations.cmd`, `npm run lint`, `npm run verify:lead-routing`, `npm run verify:seo-readiness`, `npm run verify:service-scope`, `npm run verify:lead-ux`, `npm run build`, and `390px`/`768px`/`1024px`/`1440px` browser renders
- Don't use `9999px` pills, nested cards, static `border` + `box-shadow`, `h-screen`, `transition-all`, `Inter`/`Geist`/`Instrument Serif`, captions under job photos, or exact review counts
