# SSR Sticky Header (`Header.tsx`, `HomeHeader.tsx`, `HomeBookingLink.tsx`, `HomeBookingContextLink.tsx`)

## Non-Negotiable Contract

1. Zero `useSearchParams()` calls during SSR in the header or CTA tree (`0` `BAILOUT_TO_CLIENT_SIDE_RENDERING` markers around `<header>`).
2. Brand lockup `/brand/nsc-lockup-horizontal.svg` renders with explicit `width`/`height`, `loading="eager"`, and `priority`.
3. Primary conversion button renders a single text node `"Book online"` (never split flex children) in `#E5A524` Gold with `#111927` Ink text and `--radius-md: 10px`.
4. Phone link `(559) 785-2822`, primary CTA, desktop nav controls, and mobile menu trigger all maintain `min-height: 44px; min-width: 44px` with `>= 8px` target gaps.
5. Client-only query-parameter handoff (`gclid`, `gbraid`, `wbraid`, `utm_*`, referral hints) hydrates cleanly inside `useEffect` after initial paint without changing SSR markup.
