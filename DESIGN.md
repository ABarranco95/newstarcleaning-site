# New Star Cleaning Design System (v2)

Canonical token and visual contract for `newstarcleaning.com` and customer routes on `book.newstarcleaning.com`.
Every public surface must let a Fresno, Clovis, or Madera homeowner see an accurate price, inspect real crew work, and book or call within 15 seconds while defending Map Pack and organic rankings.

## 1. Typography (2 Families, 2 Weights, 4 Sizes Per Breakpoint)

Fonts are self-hosted via `next/font/local` from `src/app/fonts/`:

- **Display (`h1`, `h2` only): `Newsreader`** (`newsreader-latin-700-normal.woff2`, weight `700` upright Roman, `style: "normal"`, `display: "swap"`).
  - Desktop `h1`: `font-variation-settings: "opsz" 60`.
  - Mobile `h1` and all `h2`: `font-variation-settings: "opsz" 36`.
- **Body, Subheads (`h3`), UI, Controls & Figures: `Source Sans 3`** (`source-sans-3-latin-wght-normal.woff2`, weights `400` Regular and `700` Bold ONLY, `display: "swap"`).
  - Apply `font-variant-numeric: tabular-nums` to prices, square-footage bands, phone numbers, hours, and step counters.
- **Weight lock:** Only `400` and `700` exist in the system. Never use `500`, `600`, or `800`.
- **Banned typefaces:** `Plus_Jakarta_Sans`, `Inter`, `Geist`, `Geist Sans`, `Instrument_Serif`, `Roboto`, `Arial`, `system-ui`, `monospace` on customer-facing surfaces.

| Token Role | Desktop (`>= 1024px`) | Mobile / Tablet (`< 1024px`) | Family & Weight | Line Height / Tracking / Measure |
|---|---|---|---|---|
| `type-display` (`h1` + live calculator price) | `52px` (`3.25rem`) | `36px` (`2.25rem`) | `Newsreader 700` (`h1`) / `Source Sans 3 700` (price) | `1.08` desktop, `1.10` mobile / `-0.015em` / max `18ch` |
| `type-h2` (`h2` section title) | `32px` (`2.0rem`) | `24px` (`1.5rem`) | `Newsreader 700` | `1.15` desktop, `1.18` mobile / `-0.01em` / max `26ch` |
| `type-body` (prose, `h3`, buttons, form inputs) | `18px` (`1.125rem`) | `16px` (`1.0rem`) | `Source Sans 3 400` (prose, inputs) / `700` (`h3`, buttons) | `1.60` prose (`1.55` mobile), `1.35` `h3`/CTA / `0em` / max `66ch` |
| `type-meta` (nav, breadcrumbs, table labels, fine print) | `14px` (`0.875rem`) | `14px` (`0.875rem`) | `Source Sans 3 400` or `700` | `1.45` / `0em` (sentence case only) |

- **iOS zoom guard:** Every `<input>`, `<select>`, and `<textarea>` computes to `>= 16px` on `< 1024px` (`18px` on `>= 1024px`).

## 2. Color System (5 Hex Values + 2 Validation States)

| Token | Hex | Role & Contrast |
|---|---|---|
| `--color-navy` | `#0E2A4D` | Brand identity, footer ground, active segmented control fill, text links, secondary action border/text. `#FFFFFF` on `#0E2A4D` = `14.4:1` (AAA). |
| `--color-gold` | `#E5A524` | Primary conversion CTA fill (`Book online`, `Continue to booking`), `5.0` Google star fill, active focus indicator. Always paired with `--color-ink` (`#111927`) at `8.17:1` (AAA), never white text. Hover: `color-mix(in oklab, var(--color-gold) 88%, var(--color-ink))`. |
| `--color-paper` | `#FFFFFF` | Primary page canvas, form input background, and conversion sheet surface. Zero beige/cream (`#F4F1EA`) and zero washed-out blue page tint. |
| `--color-slate` | `#525D6E` | Secondary metadata copy (`6.65:1` AA on `#FFFFFF`) and `1px` form-control border. Quiet alternate band `--color-band`: `#F1F3F5`. Structural hairline `--color-hairline`: `#E0E4EA`. |
| `--color-ink` | `#111927` | All `h1`, `h2`, `h3`, primary body copy, and gold-button label text (`17.6:1` AAA on `#FFFFFF`). |

- **Validation-only semantics:** `--color-success: #166440` (valid/confirmed state) and `--color-danger: #AD1A2D` (inline error). Never use for marketing pills or decorative badges.

## 3. Single Textured Signature Surface: `03 Moon haze`

- **Token:** `--surface-moon-haze: linear-gradient(180deg, #3A404E 0%, #A19D98 25%, #E2D8C7 50%, #747883 75%, #232836 100%)`
- **Overlay:** Static monochromatic SVG `feTurbulence` (`type="fractalNoise"`, `baseFrequency="0.85"`, `numOctaves="3"`, `stitchTiles="stitch"`) at `0.05` opacity (`mix-blend-mode: overlay`), zero animation.
- **Placement rules:**
  1. Render at most once per organic marketing page, as the full-bleed Closing Conversion Stage mat (`.ns-moon-haze-stage`) framing a crisp `#FFFFFF` conversion sheet (`.ns-moon-haze-sheet`) immediately above the `#0E2A4D` footer.
  2. Never place raw text directly on `Moon haze`.
  3. Never place `Moon haze` in the above-the-fold hero, on `/google-ads`, `/lp/*`, or `book.newstarcleaning.com`.

## 4. Radii, Spacing, Borders & Motion

- **Radii (3 values only):**
  - `--radius-sm: 6px` (segmented-control thumb, checkboxes, inline tags)
  - `--radius-md: 10px` (buttons, `<input>`, `<select>`, `<textarea>`, interactive rows)
  - `--radius-lg: 14px` (calculator sheet, photo frames, before/after stage, map embed)
  - `9999px` / `rounded-full` is BANNED on buttons, badges, pills, chips, eyebrows, and cards.
- **7-step spacing scale:** `4px`, `8px`, `16px`, `24px`, `32px`, `64px` (mobile section padding), `96px` (desktop section padding).
- **Container:** `max-width: 1200px`; `padding-inline: 20px` (`<768px`), `32px` (`768px-1023px`), `40px` (`>=1024px`).
- **Heading proximity:** Every `h2` and `h3` carries at least `2x` more vertical space above than below.
- **Border OR shadow, never both:** Static blocks use whitespace and `1px solid #E0E4EA` hairlines with `box-shadow: none`. Only the hero calculator sheet and open header dropdown may use `--shadow-sheet: 0 16px 36px -16px rgb(17 25 39 / 0.14)`.
- **Hit targets:** Every interactive control must be `>= 44x44px` with `>= 8px` target spacing.
- **Motion:**
  - `--motion-press: 120ms cubic-bezier(0.2, 0, 0, 1)` (`active: scale(0.985)`, hover shifts, menu close)
  - `--motion-ui: 180ms cubic-bezier(0.16, 1, 0.3, 1)` (drawer/dropdown entrance, disclosure reveal)
  - `--motion-media: 240ms cubic-bezier(0.16, 1, 0.3, 1)` (subtle hover on clickable gallery frames)
  - `@media (prefers-reduced-motion: reduce)` collapses all durations to `0.01ms`.

## 5. Locked Site-Copy Facts & Hard Bans

- **Service area:** Fresno, Clovis, and Madera ONLY (plus approved local neighborhoods). Never name out-of-area cities.
- **Phone:** `(559) 785-2822` ONLY.
- **Hard price floors:** Standard `$165`, Deep `$235`, Move-In / Move-Out `$325`.
- **Insurance:** `"Insured"` or `"Liability insured, certificate of insurance (COI) available on request."` Never name a carrier, policy number, or coverage amount. Never say bonded, licensed, or fully insured.
- **Commercial:** `"month-to-month, no long contracts"`. No notice period, minimum, or rate.
- **Offer:** `"20% off your first clean"` where called for, with no invented conditions, end dates, codes, or urgency language.
- **Reviews:** Show 5 stars (`"5.0 Rated on Google"`, `"5-star rated"`) and `"hundreds of happy clients"`. NEVER show or encode an exact review count anywhere in UI, text, badges, alt text, metadata, or JSON-LD. Render complete verbatim Google review quotes with zero ellipses (`...` or `…`).
- **No caveats:** State approved facts directly without disclaimers or compliance hedging.
- **Hard bans:** Zero em dashes (`\u2014`), zero link arrows (`->`, `→`, `↗`), zero tracked ALL-CAPS eyebrows, zero photo captions beneath or overlaid on work photography, zero SaaS 3-card pricing triplets, zero banned AI vocabulary outside verbatim customer reviews.
- **Mechanical gate:** Run `npm run verify:deslop` before every merge.
