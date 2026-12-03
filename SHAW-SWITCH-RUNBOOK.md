# 647 W Shaw Ave Atomic Entity Switch Runbook

This runbook governs the atomic switch of `newstarcleaning.com` and `book.newstarcleaning.com` from the service-area Google Business Profile (`CID 17160713985942079636`) to the physical Fresno location listing at `647 W Shaw Ave, Fresno, CA 93704` (`CID 3858860756482309949`).

While `shawEntityLive` in `src/lib/business.ts` is `false`, public HTML, JSON-LD, embedded maps, and `public/llms.txt` emit zero bytes referencing `647`, `Shaw`, `93704`, or `3858860756482309949`.

## 1. Non-Bypassable 3-Gate Pre-Flight Checklist

Do not edit `shawEntityLive` or deploy until **all three gates** pass:

- [ ] **Gate 1: GBP Support Case `1-0569000042138` Completed.** Google Business Profile support confirms in writing on case `1-0569000042138` that customer reviews have transferred to the `647 W Shaw Ave` listing (and any duplicate `132 W Nees Ave` pin `CID 12575787905603463321` action is confirmed).
- [ ] **Gate 2: Live Google Maps & GBP Dashboard Readback Verified (`CID 3858860756482309949`).** Open `https://www.google.com/maps?cid=3858860756482309949` and the GBP dashboard to confirm:
  - Transferred reviews are publicly visible on `CID 3858860756482309949`.
  - Business hours on the Shaw GBP are set to staffed hours (`Mon-Fri 8:00 AM to 6:00 PM`, `Sat 8:00 AM to 5:00 PM`, `Sun Closed`), replacing `Open 24 hours`.
  - Exact street address string (`647 W Shaw Ave`, plus suite/unit number only if present on the verified GBP).
  - Exact pin coordinates from the GBP dashboard (`shawEntity.geo` currently stores public Maps preview coordinates `36.8081802, -119.8048803`).
  - Direct GBP review-solicitation short link (`g.page/r/.../review`) for the Shaw profile.
- [ ] **Gate 3: Explicit Owner Approval.** Angel gives an explicit direct `"yes"` in chat to flip `shawEntityLive = true` and deploy.

## 2. Atomic Switch Procedure

Execute all steps below in a single coordinated change window:

### Step A: `newstarcleaning-site` (`src/lib/business.ts` & `public/llms.txt`)

1. Open `src/lib/business.ts`:
   - Confirm `shawEntity.streetAddress` matches the verified GBP character for character.
   - Confirm `shawEntity.geo.latitude` and `shawEntity.geo.longitude` match the GBP dashboard pin.
   - Update `business.googleReviewUrl` to the Shaw profile's direct review link.
   - Flip line 5:
     ```ts
     export const shawEntityLive: boolean = true;
     ```
2. Open `public/llms.txt`:
   - Under `Key facts:`, add:
     ```markdown
     - Address: 647 W Shaw Ave, Fresno, CA 93704
     ```
   - Update the Google Business Profile line URL from `https://www.google.com/maps?cid=17160713985942079636` to `https://www.google.com/maps?cid=3858860756482309949` (keep `"5.0 Rated on Google with hundreds of happy clients"` with zero exact review count).
3. Open `scripts/verify-seo-readiness.mjs`:
   - Change `const EXPECTED_SHAW_LIVE_DEFAULT = false;` to `true` so CI permanently guards the live Shaw entity state.

### Step B: Local Mechanical Verification Before Commit

Run from the `newstarcleaning-site` root:

```powershell
npx tsc --noEmit
npm run lint
npm run verify:seo-readiness
npm run verify:deslop
npm run build
```

Confirm in rendered HTML and JSON-LD:
- `HouseCleaningService` (`@id: https://newstarcleaning.com/#localbusiness`) emits `PostalAddress` (`647 W Shaw Ave, Fresno, CA 93704`), `GeoCoordinates`, `OpeningHoursSpecification` (`Mo-Fr 08:00-18:00`, `Sa 08:00-17:00`), `hasMap: "https://www.google.com/maps?cid=3858860756482309949"`, and matching `sameAs`.
- Zero `AggregateRating`, `reviewCount`, or `ratingCount` nodes appear anywhere in JSON-LD or HTML.
- `/cleaning-services-fresno`, `/contact`, `/about`, global footer, and `GoogleMapEmbed` render the `647 W Shaw Ave` NAP and `cid=3858860756482309949&output=embed` map frame cleanly at `390px` and `1440px`.

### Step C: `projects/apex-crm` & GBP Profile Links (With Explicit Approval)

1. In `projects/apex-crm`, update the customer booking `"5.0 Rated on Google"` link target to `https://www.google.com/maps?cid=3858860756482309949` and update Apex's `review_url` setting to the new Shaw review short link.
2. On the Shaw Google Business Profile, set UTM-tagged destination URLs:
   - Website: `https://newstarcleaning.com/cleaning-services-fresno?utm_source=google&utm_medium=gbp&utm_campaign=shaw&utm_content=website`
   - Appointment / Booking: `https://newstarcleaning.com/book-now?market=fresno&utm_source=google&utm_medium=gbp&utm_campaign=shaw&utm_content=booking`

## 3. Post-Deploy Production Readback

After Angel approves push/deploy and Vercel finishes building, run live readbacks against production:

```powershell
(Invoke-WebRequest -UseBasicParsing https://newstarcleaning.com).Content | Select-String -Pattern "HouseCleaningService|647 W Shaw Ave|3858860756482309949"
(Invoke-WebRequest -UseBasicParsing https://newstarcleaning.com/cleaning-services-fresno).Content | Select-String -Pattern "647 W Shaw Ave|3858860756482309949"
(Invoke-WebRequest -UseBasicParsing https://newstarcleaning.com/contact).Content | Select-String -Pattern "647 W Shaw Ave|3858860756482309949"
(Invoke-WebRequest -UseBasicParsing https://newstarcleaning.com/llms.txt).Content | Select-String -Pattern "647 W Shaw Ave|3858860756482309949"
```

Verify every response returns HTTP `200`, contains the exact `647 W Shaw Ave, Fresno, CA 93704` NAP and `CID 3858860756482309949`, and contains zero `AggregateRating` or numeric review counts.

## 4. Rollback

If Google requests reverification or transfers are rolled back on `CID 3858860756482309949`:
1. Revert the switch commit (restoring `shawEntityLive = false` in `src/lib/business.ts` and `cid=17160713985942079636` in `public/llms.txt`).
2. Run `npm run verify:seo-readiness` to confirm `0` Shaw strings remain in public output.
3. Deploy with Angel's approval and re-verify production HTML.
