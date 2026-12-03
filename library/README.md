# New Star Cleaning Component Library (`/library`)

Reusable, v2-token-verified sections and primitives for `newstarcleaning.com`.
Every Wave 2 lane (`L2..L8`) checks `/library` before styling or adding any section primitive.

## Token Baseline

- Governing spec: `DESIGN.md` (`Newsreader 700` + `Source Sans 3 400/700`, `#0E2A4D` Navy, `#E5A524` Gold, `#FFFFFF` Paper, `#525D6E` Slate, `#111927` Ink, `6px / 10px / 14px` radii, `--surface-moon-haze`).
- Mechanical check: `npm run verify:deslop` (`node scripts/verify-deslop.mjs --l0` for foundation scope).

## Foundation Primitives (Wave 1)

| Slug | Path | Purpose |
|---|---|---|
| `tokens` | `library/tokens/README.md` | Consolidated v2 CSS custom properties, typography scale, and spacing/radius classes in `src/app/globals.css`. |
| `header-ssr` | `library/header-ssr/README.md` | Server-rendered sticky header with eager lockup, `(559) 785-2822`, and single text node `"Book online"` with zero CSR bailout. |
| `review-ledger` | `library/review-ledger/README.md` | 3-column top-hairline verbatim Google review grid (`ReviewCards.tsx` + `googleReviews.ts`) with zero ellipses and zero exact review counts. |
| `moon-haze-stage` | `library/moon-haze-stage/README.md` | Single-use closing conversion stage mat (`--surface-moon-haze` + `.ns-moon-haze-sheet`) framed above the `#0E2A4D` footer. |

## Archiving Approved Sections (Wave 2+)

After an independent reviewer scores a rebuilt template `>= 8/10` across all 7 axes with an empty AI-tells list, archive the approved section into `library/<section-slug>/` with its component source reference, token confirmation, and `1440px` + `390px` verification receipts.
