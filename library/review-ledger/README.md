# Editorial Verbatim Review Ledger (`ReviewCards.tsx`, `src/lib/googleReviews.ts`)

## Non-Negotiable Contract

1. Renders a 3-column top-hairline ledger (`border-top: 1px solid var(--color-hairline)`, zero floating card boxes, zero `box-shadow`).
2. Displays complete verbatim Google review text from `src/lib/googleReviews.ts` with zero ellipses (`...` or `…`).
3. Reviewer monogram avatar (`--radius-sm: 6px`), reviewer name as shown on Google, 5 `#E5A524` stars, and Google `G` mark.
4. Never renders or encodes an exact review count anywhere in visible text, screen-reader text, attributes, or schema.
