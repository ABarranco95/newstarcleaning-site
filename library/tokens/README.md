# Foundation Tokens (`src/app/globals.css`)

Single source of truth for CSS variables across `newstarcleaning-site`.

## Color Tokens

- `--color-navy: #0E2A4D`
- `--color-gold: #E5A524` (always paired with `--color-ink: #111927`)
- `--color-gold-hover: color-mix(in oklab, #E5A524 88%, #111927)`
- `--color-paper: #FFFFFF`
- `--color-slate: #525D6E`
- `--color-band: #F1F3F5`
- `--color-hairline: #E0E4EA`
- `--color-ink: #111927`
- `--color-success: #166440` (validation only)
- `--color-danger: #AD1A2D` (validation only)

## Typography Roles

- `.type-display` / `h1`: `Newsreader 700` upright (`36px` mobile / `52px` desktop, `opsz 36` mobile / `opsz 60` desktop).
- `.type-h2` / `h2`: `Newsreader 700` upright (`24px` mobile / `32px` desktop, `opsz 36`).
- `.type-body` / `body`: `Source Sans 3 400` (`16px` mobile / `18px` desktop).
- `.type-meta`: `Source Sans 3 400` or `700` (`14px` both breakpoints, sentence case).
- `.tabular-nums`: `font-variant-numeric: tabular-nums` for prices, sq ft, phones, and steps.

## Radii & Motion

- `--radius-sm: 6px`, `--radius-md: 10px`, `--radius-lg: 14px` (zero `9999px` pills/buttons/badges).
- `--motion-press: 120ms cubic-bezier(0.2, 0, 0, 1)`
- `--motion-ui: 180ms cubic-bezier(0.16, 1, 0.3, 1)`
- `--motion-media: 240ms cubic-bezier(0.16, 1, 0.3, 1)`
