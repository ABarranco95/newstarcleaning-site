---
version: alpha
name: "New Star Studio v5: Sunlit Sapphire & Architectural Slate"
description: Luminous modern residential studio design system (Plus Jakarta Sans + DM Sans + Royal Sapphire + Sunlit Daylight Sky + Sapphire Dawn Horizon) for newstarcleaning.com, unified with Apex v5.
colors:
  primary: "#1D4ED8"
  on-primary: "#FFFFFF"
  primary-bright: "#2563EB"
  primary-light: "#1E40AF"
  primary-dark: "#0B1528"
  navy: "#0B1528"
  gold: "#1D4ED8"
  on-gold: "#FFFFFF"
  gold-hover: "#1E40AF"
  star: "#F59E0B"
  paper: "#FFFFFF"
  surface: "#FFFFFF"
  on-surface: "#0B1528"
  ink: "#0B1528"
  slate: "#475872"
  muted-foreground: "#475872"
  band-subtle: "#F3F7FC"
  band-tint: "#E7F0FC"
  selected: "#EEF4FD"
  hairline: "#D9E3F0"
  line-strong: "#8FA3BF"
  success: "#0F766E"
  error: "#BE123C"
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 52px
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: -0.03em
  display-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -0.028em
  h2-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 34px
    fontWeight: 700
    lineHeight: 1.14
    letterSpacing: -0.022em
  h2-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 25px
    fontWeight: 700
    lineHeight: 1.16
    letterSpacing: -0.02em
  h3-title:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.28
    letterSpacing: -0.014em
  price-figure:
    fontFamily: Plus Jakarta Sans
    fontSize: 38px
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: -0.025em
    fontFeature: "'tnum' 1"
  body-lg:
    fontFamily: DM Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  control-cta:
    fontFamily: DM Sans
    fontSize: 17px
    fontWeight: 700
    lineHeight: 1.35
  meta:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.45
rounded:
  sm: 8px
  md: 12px
  lg: 16px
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
  reveal:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  media:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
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

# New Star Studio v5: Sunlit Sapphire & Architectural Slate (`DESIGN.md`)

Canonical machine-readable and editorial design system for `newstarcleaning.com` (`newstarcleaning-site`), unifying the public homeowner experience with the Apex v5 (`#2563EB` / `#F3F7FC`) operations suite.

## Overview

- **Governing Outcome**: Let a Fresno, Clovis, or Madera homeowner inspect exact room-by-room cleaning scope, check a calm upfront flat rate, verify real New Star job photography and verbatim 5-star Google reviews, and book online or call `(559) 785-2822` in under 15 seconds.
- **Luminous Studio Aesthetic**: Pure Gallery White (`#FFFFFF`) and Sunlit Daylight Sky (`#F3F7FC`) replace heavy dark-navy stripes, forced dark card headers, school-bus yellow buttons, newspaper serifs, and muddy brown-taupe washes. Chromatic energy concentrates in Luminous Royal Sapphire (`#2563EB` to `#1D4ED8`) primary actions, soft sunlit atmospheric sky washes for the closing stage, and grounded Midnight Ink (`#0B1528`) typography and footer.

## Colors

Perceptually tuned cool-daylight palette with WCAG AA and AAA contrast across every text pair:

- **Gallery White (`#FFFFFF`, `paper` / `surface`)**: Primary canvas, elevated pricing workbench, and crisp closing sheet. Zero warm beige or cream tint.
- **Sunlit Daylight Sky (`#F3F7FC`, `band-subtle`) & Glacier Mist (`#E7F0FC`, `band-tint` / `#EEF4FD`, `selected`)**: Cool OKLCH daylight washes for alternating editorial bands, segmented control tracks, and active tab selections.
- **Architectural Hairline (`#D9E3F0`, `hairline`) & Control Border (`#8FA3BF`, `line-strong`)**: Sky-tinted structural dividers and resting input borders that upgrade to `#1D4ED8` on hover and focus.
- **Midnight Ink (`#0B1528`, `ink` / `on-surface`)**: Primary headlines, figures, and body copy (`18.1:1` WCAG AAA on white).
- **Architectural Cool Slate (`#475872`, `slate` / `muted-foreground`)**: Supporting copy, labels, and calm metadata (`7.18:1` WCAG AAA on white).
- **Royal Sapphire (`#1D4ED8`, `primary`) & Friendly Sapphire (`#2563EB`, `primary-bright`)**: Primary conversion CTA (`linear-gradient(180deg, #2563EB 0%, #1D4ED8 100%)` with `#FFFFFF` text at `6.70:1` WCAG AA+, hovering to `#1E40AF` Deep Cobalt with `0 10px 24px -10px rgb(29 78 216 / 0.38)` elevation), focus rings, active segmented controls, and vector brand lockup facets. Legacy `--color-gold` and `--color-on-gold` aliases map directly to `#1D4ED8` and `#FFFFFF` so zero yellow buttons exist anywhere.
- **Midnight Ink (`#0B1528`, `navy` / `primary-dark`)**: Unified deep architectural ink for headings, grounded site footer, and reverse `#60A5FA` / `#FFFFFF` vector lockup (eliminates forced separate `#0E2A4D` navy stripes and heavy dark card headers).
- **Authentic Star Amber (`#F59E0B`, `star`)**: Reserved strictly for `.ns-stars` 5.0 Google review stars, never buttons, borders, or badges.
- **Validation-Only Semantics**: `#0F766E` (`success`) and `#BE123C` (`error`) for live form and ZIP coverage states only, never decorative pills.
- **Signature Closing Stage (`Sunlit Sapphire Mist`, `.ns-moon-haze`)**: `radial-gradient(840px circle at 86% 14%, rgb(37 99 235 / 0.14), transparent 62%), radial-gradient(640px circle at 14% 88%, rgb(96 165 250 / 0.16), transparent 58%), linear-gradient(180deg, #eaf2fd 0%, #dfecfc 52%, #eef4fd 100%)` framing a pure `#FFFFFF` elevated `.ns-closing-sheet` above the `#0B1528` Midnight Ink footer.

## Typography

Two geometric-humanist studio families loaded via `next/font/google` (`display: "swap"`):

- **Display & Headings (`h1`, `h2`, `h3`, price figures): `Plus Jakarta Sans` (`600`, `700`)**: Tight architectural tracking (`-0.03em` on `h1` at `1.06` line-height; `-0.022em` on `h2` at `1.14` line-height; `-0.014em` on `h3`), `text-wrap: balance`, upright Roman only.
- **Body, Controls, Tables & Metadata: `DM Sans` (`400`, `500`, `700`)**: Clean open counters (`16px` mobile / `18px` desktop body at `1.55-1.60` line-height, `14px` text floor), `text-wrap: pretty`, and `font-variant-numeric: tabular-nums` on all prices, home sizes, phone numbers, and tables.
- **Zoom & iOS Focus Safety**: Fluid `clamp(rem, rem + vw, rem)` sizing across display tiers; every `<input>`, `<select>`, and `<textarea>` renders at `>= 16px` on mobile to prevent iOS Safari focus zoom.

## Layout

- **Container & Rhythm**: `1200px` max container (`20px` mobile, `32px` tablet, `40px` desktop inline padding), `64px` mobile / `96px` desktop vertical section cadence, `min-h-dvh` root main landmark (never `h-screen` / `100vh`), and `[id] { scroll-margin-top: calc(var(--header-h, 74px) + 22px); }`.
- **Sunlit Daylight Sky Hero Wash**: `.site-hero-band` opens every internal route with a subtle architectural sky wash (`radial-gradient(680px circle at 85% 10%, rgb(37 99 235 / 0.09), transparent 68%), linear-gradient(180deg, #EAF2FD 0%, #F4F8FD 54%, #FFFFFF 100%)`), crisp breadcrumbs, and direct `<h1>` entry without ALL-CAPS or pre-heading eyebrow clutter.
- **Above-the-Fold Two-Lane Hero Closer**: Desktop (`>= 1024px`) pairs `H1` + inline `5.0` Google proof + concise lead + real Fresno/Clovis work photo on the left with the elevated Sapphire Pricing Workbench on the right. Mobile (`390x844`) keeps `H1` + proof first, followed immediately by the compact pricing workbench.
- **Horizontal Architectural Ledgers & Framed Proof Cards**: Service tiers (`.home-service-rows`), room checklists (`InteractiveScopeExplorer`), competitor matrices (`WhyNewStarComparison`), and trust facts (`TrustStrip`) render as hairline-separated architectural rows and columns, never 3-card SaaS icon feature triplets or cards nested inside cards. Verbatim Google reviews (`ReviewCards`) render in crisp `1.5px solid #CBD5E1` framed `#FFFFFF` proof cards (`box-shadow: none`, balanced excerpt lengths) for immediate scan separation across desktop and mobile.

## Elevation & Depth

Static grid items and editorial rows use whitespace and `1px` `#D9E3F0` hairlines with `box-shadow: none` (never combine static `border` and diffuse `box-shadow`). Soft studio elevation (`--shadow-sheet`) belongs exclusively to the hero pricing workbench, sticky scrolled glass header, navigation dropdown panels, and the Sapphire Dawn Horizon closing sheet.

## Shapes

Three crisp modern studio corner radii (`9999px` pills are banned):

- `sm: 8px` (segmented control thumbs, checkboxes, compact tags, monograms)
- `md: 12px` (all buttons, inputs, selects, choice tiles, navigation triggers)
- `lg: 16px` (pricing workbench sheet, real-work photo frames, comparison matrix, map frames)

## Motion & Scroll Choreography

- **Compositor-Only Transitions**: Animate `transform` and `opacity` (plus `120ms` color/border states; never `transition-all`). Tactile `active:scale-[0.985]` on buttons (`120ms cubic-bezier(0.2, 0, 0, 1)`).
- **Calibrated Scroll Choreography**:
  - Passive `IntersectionObserver` (`ScrollRevealObserver`) reveals below-the-fold headings, cards, and staggered item groups (`520ms cubic-bezier(0.22, 1, 0.36, 1)`, `opacity: 0 -> 1`, `translate3d(0, 20px, 0) -> 0`, `60ms` stagger cadence) while keeping all above-the-fold hero content 100% static for instant LCP.
  - Native GPU CSS `animation-timeline: view()` provides subtle image zoom-settle (`scale 1.07 -> 1`), inline horizontal snap-card focus on mobile carousels, and a `2px` `#2563EB` `animation-timeline: scroll(root)` progress hairline on the frosted scrolled header.
  - `@media (prefers-reduced-motion: no-preference)` gates all scroll-linked and spatial reveal motion so reduced-motion users receive instant static rendering.

## Voice & Content Strategy

- **Territory & Canonical GBP Lock**: Fresno, Clovis, Madera, and approved local neighborhoods only (never San Jose). Canonical GBP CID `17160713985942079636`, `(559) 785-2822`, `https://g.page/r/CZTIJ-hyGifuEBM/review`.
- **Calm Pricing & Copy Integrity**: Preserve hard floors (`Standard $165`, `Deep $235`, `Move-In/Move-Out $325`). Organic `PricePicker` prompts calmly for a 5-digit ZIP before displaying a flat-rate range, while header dropdowns stay free of plastered price tags. Zero numerical review-count claims in public copy, zero unverified `"bonded"`/`"licensed"` claims (`"Liability insured"` and COI available on request only), zero em dashes, zero `"->"` / `"→"` link arrows, and real New Star work photos only.

## Components

- **Single-Line Uncluttered Header (`HomeHeader`)**: Faceted Sapphire horizontal lockup, `What's Included` (`/checklist`) in Nav Slot #1, quiet tap-to-call phone action, and a single Royal Sapphire `Book online` CTA (secondary quote link lives in the mobile drawer).
- **Sapphire Pricing Workbench (`FresnoInstantPriceCalculator` & `PriceLeadForm`)**: Connected Sapphire segmented tabs, single-row `Beds / Baths / Sq ft` selects with `#1D4ED8` SVG chevrons, tabular `$Price` payoff, Royal Sapphire primary CTA, unboxed inline fast text-quote drawer with outlined secondary submit, and fail-closed Apex CRM lead routing.
- **Mobile Contact Dock (`MobileContactActions`)**: `48x48px` Call and Text buttons beside the Royal Sapphire `Book online` action on `< 768px`, automatically hidden on `/google-ads`, `/lp/*`, while editing inputs, or while an in-page quote form is in view.

## Do's and Don'ts

- Do use semantic Studio v5 tokens (`bg-paper`, `bg-band-subtle`, `bg-selected`, `text-ink`, `text-slate`, `text-primary`, `border-hairline`) instead of arbitrary Tailwind hex/pixel brackets
- Do keep `>= 48px` coarse-pointer touch targets, explicit `<label htmlFor>`, and single above-the-fold `fetchPriority="high"` LCP media
- Don't use school-bus yellow buttons, muddy brown gradients, `9999px` pills, 3-card SaaS triplets, nested gray boxes, `h-screen`, `transition-all`, em dashes, or link arrows
