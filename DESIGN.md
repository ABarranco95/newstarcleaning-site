# New Star Cleaning Design System (v3, Mona Sans)

Canonical token and visual contract for `newstarcleaning.com` and the customer routes on `book.newstarcleaning.com` (`/book`, `/quote/[token]`).
Every public surface must let a Fresno, Clovis, or Madera homeowner see real crew work, read an accurate price, and book or call within 15 seconds while defending Map Pack and organic rankings.

Source of truth: `src/app/nsc-tokens.css` (raw `--nsc-*` tokens, imported FIRST in `src/app/layout.tsx`). `src/app/globals.css` bridges those tokens into Tailwind v4 `@theme` and keeps every legacy `--color-*` name as an alias, so untouched routes render on the v3 palette and type without edits. `apex-crm/app/book/booking-calm.css` mirrors the same hex values and type scale 1:1.

## 1. Typography: one variable family, zero serif

- **Family:** Mona Sans variable (GitHub, SIL OFL 1.1), self-hosted as `src/app/fonts/MonaSansVF.woff2` (axes `wght 200-900`, `wdth 75-125`). Loaded with `next/font/local` (`weight: "200 900"`, `style: "normal"`, `variable: "--font-nsc"`, `display: "swap"`, `font-stretch: 75% 125%` declaration so the width axis is live). The same file ships in `apex-crm/app/book/fonts/`.
- **Stack token:** `--nsc-font: var(--font-nsc), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`. Tailwind `--font-sans` and `--font-display` both resolve to it. Newsreader and Source Sans 3 are retired.
- **Weights are named roles, never a binary 400/700 switch:**

| Token | Value | Use |
|---|---|---|
| `--nsc-w-body` | `420` | Prose, descriptions, table cells |
| `--nsc-w-small` / `--nsc-w-input` | `450` | 14px meta, form inputs |
| `--nsc-w-nav` | `540` | Header nav, footer links, panel links |
| `--nsc-w-label` | `560` | Labels, summaries, kickers, text links |
| `--nsc-w-button` / `--nsc-w-h3` | `600` | Buttons, H3 card and room titles, `strong` |
| `--nsc-w-h2` | `640` | Section H2 |
| `--nsc-w-price` | `650` | Prices (always `tabular-nums`, never serif) |
| `--nsc-w-display` | `660` | H1 and display |
| `--nsc-w-wordmark` | `680` | Lockup wordmark only |

Tailwind weight utilities are re-mapped: `font-normal 420`, `font-medium 500`, `font-semibold 600`, `font-bold 650`, `font-extrabold`/`font-black 680`. Literal `700` is not used in owned stylesheets.

- **Scale (size / line-height, width, tracking):**

| Role | Mobile (`< 1024px`) | Desktop (`>= 1024px`) | Weight / width / tracking |
|---|---|---|---|
| Display H1 (home hero, `.nsc-display`) | `34/36` | `64/64` | `660`, `108%` mobile / `112.5%` desktop, `-0.03em` |
| Interior H1 (all other `h1`) | `34/36` | `52/56` | `660`, `108%` / `112.5%`, `-0.03em` |
| Section H2 (`h2`, `.nsc-h2`, `.ns-h2`) | `26/30` | `40/44` | `640`, `106%` / `108%`, `-0.025em` |
| Card / room H3 (`h3`, `.nsc-h3`) | `19/24` | `22/28` | `600`, `100%`, `-0.01em` |
| Body | `16/26` | `17/28` | `420` |
| Lead | `17/27` | `19/30` | `420` |
| Small / meta | `14/20` | `14/20` | `450` |
| Label | `13/18` | `13/18` | `560`, sentence case, no tracked caps |
| Price (`.nsc-price`) | `32/34` | `44/44` | `650`, `100%`, `-0.02em`, `tabular-nums` |
| Nav / button / input | `15` / `16` / `>= 16` | same | `540` / `600` / `450` |

- **iOS zoom guard:** every `<input>`, `<select>`, `<textarea>` computes to `max(16px, var(--nsc-input-size))`.
- Responsive values are custom properties that swap at `1024px`, so components consume `var(--nsc-h2-size)` etc. instead of re-declaring breakpoints.

## 2. Color

| Token | Hex | Role |
|---|---|---|
| `--nsc-navy` | `#0E2A4D` | Brand, lockup tile, selected states, links, secondary button border |
| `--nsc-navy-900` | `#081A31` | Footer ground, ink on gold buttons |
| `--nsc-ink` | `#0F1A2A` | Headings and primary text |
| `--nsc-slate` | `#525D6E` | Secondary copy (`6.6:1` on white) |
| `--nsc-gold` | `#E5A524` | Primary CTA fill and star glyphs ONLY. Never text on white. |
| `--nsc-gold-ink` | `#8A5A00` | Gold-family text on white (badges, step numbers) |
| `--nsc-paper` | `#FFFFFF` | Page canvas, cards, inputs |
| `--nsc-mist` | `#F6F7F9` | Quiet bands, photo placeholders |
| `--nsc-line` | `#E4E7EC` | Hairlines and card borders |
| `--nsc-navy-tint` | `#EEF2F7` | Selected surfaces, hover wash, monogram avatars |
| `--nsc-linen` | `#FBF7EF` | Callouts (Deep upgrade rows, sq-ft hints) |
| `--nsc-success` / `--nsc-danger` | `#166440` / `#AD1A2D` | Validation only |

Legacy aliases keep their names but now point at the role they promise: `--color-gold-deep` is `--nsc-gold-ink` (it used to be navy), `--color-cream` is linen, `--color-band` is mist, `--color-hairline` is line, `--color-primary-dark` is navy-900.

## 3. Shape, elevation, spacing, motion

- **Radii:** `6px` small tags, `8px` controls and buttons (`--nsc-radius-control`), `14px` cards (`--nsc-radius-card`), `16px` photography (`--nsc-radius-media`), `999px` only for the frosted hero chip.
- **Elevation:**
  - `--nsc-shadow-1: 0 1px 2px rgb(8 26 49 / 0.06), 0 1px 1px rgb(8 26 49 / 0.04)` (resting cards, inputs, gold buttons)
  - `--nsc-shadow-2: 0 12px 28px -14px rgb(8 26 49 / 0.22), 0 2px 4px rgb(8 26 49 / 0.05)` (hovered cards, dropdown panels, conversion sheets)
- **Spacing:** 4pt scale `4 8 12 16 24 32 48 56 80 112`. Section rhythm `--nsc-section-y`: `56px` mobile, `112px` desktop. Container `1200px`, gutters `20 / 32 / 40px`.
- **Motion:** `--nsc-ease-out: cubic-bezier(0.23, 1, 0.32, 1)`; press `120ms`, UI `180ms`, media `240ms`. Primary buttons press to `scale(0.985)`, icon buttons to `scale(0.94)`. Dropdowns enter from `scale(0.98)` with origin at the trigger. `prefers-reduced-motion: reduce` collapses all durations.

## 4. Mobile platform rules (Emil / Rauno bar)

- Hover styles live inside `@media (hover: hover)` so taps never leave sticky hover states.
- `-webkit-tap-highlight-color: transparent` and `touch-action: manipulation` on every interactive element.
- `dvh` units for full-height surfaces (`min-h-dvh` on `<main>`, mobile menu `calc(100dvh - var(--nsc-header-h))`). Never `100vh`.
- Safe areas: `<main>` and the thumb bar pad `env(safe-area-inset-bottom)` below `1024px`.
- Hit targets `>= 44x44`; primary actions `48px`.

## 5. Chrome components

- **Brand lockup (`BrandLockup` in `HomeHeader.tsx`, `.nsc-lockup`):** gold `#E5A524` 4-point star (`M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z`) inside a rounded `#0E2A4D` tile (`30x30`, radius `8px`; `28x28` below `1024px`), gap `10px`, wordmark "New Star Cleaning" at `680` / `112.5%` / `-0.02em` (`17px` desktop, `16px` mobile). Identical on `book.newstarcleaning.com`. `reverse` variant for navy grounds.
- **Header:** `56px` mobile (lockup left; Call `44x44` and Menu `44x44` right, no gold button), `72px` desktop (Services, What's Included, Our Work, About, Areas, `(559) 785-2822`, gold `Book online`). Nav `15px / 540` with a `2px` navy active indicator that scales in from center. Below `1024px` the header slides away on scroll down and returns on scroll up; `<html data-nsc-header="shown|hidden">` exposes `--nsc-sticky-top` (`56px` or `0px`) so in-page sticky bars (checklist tier bar) dock under it and never collide.
- **Photo-first heroes:** below `1024px` the real-work photo renders FIRST, above breadcrumbs and H1. `4:3` on home and service heroes, `16:9` strip on `/checklist` (`SiteHero compactPhoto`), radius `16px`, `preload` + `fetchPriority="high"`. One frosted chip bottom-left: `5.0 on Google · Liability insured` (`.nsc-hero-badge`, `HeroPhotoBadge`). `SiteHero` roots carry `data-site-hero=""`; custom heroes add the same attribute.
- **Mobile thumb bar (`MobileContactActions`):** Call, Text, gold Book online, shown below `1024px` only after every hero, inline CTA (`.site-actions`, `.fresno-calc-cta`, `.qf-submit`, `[data-quote-next]`, `#quote-form`), closing stage and footer have left the viewport (IntersectionObserver, hidden on first paint), and hidden while a keyboard-raising field is focused.
- **Reviews (`ReviewCards`):** verbatim Google quotes, uncut, monogram avatar, no review counts. Below `768px` a horizontal scroll-snap rail (`86%` cards with a peek); 2 columns at `768px`, 3 at `1024px`.
- **Footer:** navy-900 ground. Full SEO link grid at `>= 640px` (2 columns, 4 at `1024px`); below `640px` the link groups collapse into `<details>` rows.

## 6. Locked site-copy facts and hard bans

- **Service area:** Fresno, Clovis, and Madera ONLY (plus approved local neighborhoods). Never name out-of-area cities.
- **Phone:** `(559) 785-2822` ONLY.
- **Hard price floors:** Standard `$165`, Deep `$235`, Move-In / Move-Out `$325`.
- **Insurance:** `"Insured"`, `"Liability insured"`, or `"Liability insured, certificate of insurance (COI) available on request."` Never name a carrier, policy number, or coverage amount. Never say bonded, licensed, vetted, or fully insured.
- **Promise language:** `"24-hour make-it-right promise"`. Never "guarantee".
- **Commercial:** `"month-to-month, no long contracts"`. No notice period, minimum, or rate.
- **Offer:** `"20% off your first clean"` where called for, with no invented conditions, end dates, codes, or urgency language.
- **Reviews:** `"5.0 on Google"`, `"5-star rated"`, `"hundreds of happy clients"`. NEVER show or encode an exact review count anywhere in UI, text, badges, alt text, metadata, or JSON-LD. Render complete verbatim Google review quotes with zero ellipses.
- **Checklist:** honest `40-point room-by-room cleaning checklist` (22 Standard, 34 Deep, 40 Move-Out). Paid add-ons are never counted as points.
- **Hard bans:** zero em dashes, zero link arrows, zero tracked ALL-CAPS eyebrows, zero captions on work photography, zero SaaS 3-card pricing triplets, zero serif type, zero banned AI vocabulary outside verbatim customer reviews.
- **Mechanical gate:** run `npm run verify:deslop` before every merge.
