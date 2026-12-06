import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import BookingPortalLink from "@/components/BookingPortalLink";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FaqList from "@/components/FaqList";
import FresnoInstantPriceCalculator from "@/components/FresnoInstantPriceCalculator";
import GoogleRating from "@/components/GoogleRating";
import Icon from "@/components/Icon";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
import SectionActionPair from "@/components/SectionActionPair";
import SiteHero from "@/components/SiteHero";
import WorkPhoto from "@/components/WorkPhoto";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { business, businessAreaServed } from "@/lib/business";
import {
  calculateFresnoInstantEstimate,
  calculateFresnoMoveOutBundle,
  FRESNO_ADDON_CATALOG,
} from "@/lib/fresnoPricingEngine";
import { googleReviews } from "@/lib/googleReviews";
import { bathroomResultPhotos, homeResultPhotos } from "@/lib/realWorkPhotos";
import { socialMetadata } from "@/lib/socialMeta";

const PAGE_URL = `${business.siteUrl}/pricing`;
const PAGE_TITLE = "Fresno & Clovis House Cleaning Prices | New Star Cleaning";
const PAGE_DESCRIPTION =
  "2026 flat-rate house cleaning prices in Fresno, Clovis, and Madera. Standard from $165, Deep Clean from $235, Move-Out from $325. Get an instant price.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/pricing" },
  ...socialMetadata({
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
  }),
};

const pricingReviews = ["merle-f", "daumdatta", "nicholas-m"].map(
  (id) => googleReviews.find((review) => review.id === id)!,
);

function buildPriceBand(
  label: string,
  sublabel: string,
  lowInput: { beds: number; baths: number; sqft: number },
  highInput: { beds: number; baths: number; sqft: number },
) {
  const lowEst = calculateFresnoInstantEstimate(lowInput);
  const highEst = calculateFresnoInstantEstimate(highInput);
  const lowMove = calculateFresnoMoveOutBundle(lowInput);
  const highMove = calculateFresnoMoveOutBundle(highInput);

  const fmtRange = (a: number, b: number) => (a === b ? `$${a}` : `$${a}-$${b}`);

  return {
    label,
    sublabel,
    standardOneTime: fmtRange(lowEst.standardOneTime, highEst.standardOneTime),
    weekly: fmtRange(lowEst.standardWeekly, highEst.standardWeekly),
    biweekly: fmtRange(lowEst.standardBiweekly, highEst.standardBiweekly),
    monthly: fmtRange(lowEst.standardMonthly, highEst.standardMonthly),
    deep: fmtRange(lowEst.deepClean, highEst.deepClean),
    moveEssentials: fmtRange(lowMove.essentialsDollars, highMove.essentialsDollars),
    moveComplete: fmtRange(lowMove.completeDollars, highMove.completeDollars),
  };
}

const pricingMatrixRows = [
  buildPriceBand(
    "1-2 bd (< 1,200 sq ft)",
    "Apartments, condos, and compact homes",
    { beds: 1, baths: 1, sqft: 850 },
    { beds: 2, baths: 2, sqft: 1150 },
  ),
  buildPriceBand(
    "3 bd / 2 ba (1,200-1,799 sq ft)",
    "Typical Fresno and Clovis single-story homes",
    { beds: 3, baths: 2, sqft: 1250 },
    { beds: 3, baths: 2, sqft: 1750 },
  ),
  buildPriceBand(
    "4 bd / 2.5 ba (1,800-2,399 sq ft)",
    "Family two-story homes across Clovis and Madera",
    { beds: 4, baths: 2.5, sqft: 1850 },
    { beds: 4, baths: 2.5, sqft: 2350 },
  ),
  buildPriceBand(
    "4-5 bd (2,400-3,200+ sq ft)",
    "Larger homes in Copper River, Harlan Ranch, and Riverstone",
    { beds: 4, baths: 3, sqft: 2450 },
    { beds: 5, baths: 3, sqft: 3200 },
  ),
];

const sampleThreeBedMove = calculateFresnoMoveOutBundle({
  beds: 3,
  baths: 2,
  sqft: 1500,
  propertyType: "house",
});

const addonMenuRows = [
  {
    name: FRESNO_ADDON_CATALOG.inside_fridge.name,
    price: `$${FRESNO_ADDON_CATALOG.inside_fridge.dollars}`,
    unit: "per fridge",
    detail: "Empty refrigerator shelves, bins, gaskets, and interior walls wiped clean.",
  },
  {
    name: FRESNO_ADDON_CATALOG.inside_oven.name,
    price: `$${FRESNO_ADDON_CATALOG.inside_oven.dollars}`,
    unit: "per oven",
    detail: "Oven racks, floor, and interior door glass degreased and scrubbed.",
  },
  {
    name: "Interior Windows & Tracks",
    price: `$${FRESNO_ADDON_CATALOG.interior_windows_full.dollars}/window`,
    unit: "auto-sized by home size",
    detail: `Reachable interior glass panes, sills, and tracks cleaned (around ${sampleThreeBedMove.windowCount} windows on a 3 bd / 2 ba 1,500 sq ft home; glass only $${FRESNO_ADDON_CATALOG.interior_windows_glass.dollars}/window, tracks only $${FRESNO_ADDON_CATALOG.window_tracks.dollars}/window).`,
  },
  {
    name: FRESNO_ADDON_CATALOG.blinds.name,
    price: `$${FRESNO_ADDON_CATALOG.blinds.dollars}/set`,
    unit: "per heavy set",
    detail: "Hand-washing for stained or greasy slats. Dry dusting of reachable blinds is already included free on every visit.",
  },
  {
    name: "Empty Cabinets & Drawers",
    price: "$45",
    unit: "Standard or Deep Clean",
    detail: "Inside cleared kitchen and bath cabinets and drawers. Included at $0 extra on Move-In and Move-Out cleans.",
  },
  {
    name: "Carpet Shampooing",
    price: `$${FRESNO_ADDON_CATALOG.carpet_shampoo_room.dollars}/room`,
    unit: `$${FRESNO_ADDON_CATALOG.carpet_shampoo_stairs.dollars}/stairs, $${FRESNO_ADDON_CATALOG.carpet_shampoo_hall.dollars}/hall`,
    detail: "Hot-water extraction for carpeted bedrooms, dens, landings, hallways, and stair flights.",
  },
];

const pricingFaqs = [
  {
    question: "How does New Star Cleaning calculate flat-rate house cleaning prices?",
    answer:
      "Flat-rate pricing is calculated from your service tier (Standard, Deep Clean, or Move-In / Move-Out), bedroom and bathroom count, approximate square footage, and any selected add-ons. Every quote follows published minimums ($165 Standard, $235 Deep Clean, $325 Move-Out) so you know the exact visit total before confirming.",
  },
  {
    question: "Do recurring discounts apply on my very first visit?",
    answer:
      "Your first visit is priced at the one-time baseline (or a Deep Clean if the home needs a heavier initial reset) so the crew has time to bring every room up to standard. Your Weekly (-20%), Bi-weekly (-15%), or Monthly (-10%) savings apply on every ongoing visit after that, subject to the $165 minimum.",
  },
  {
    question: "Are cleaning supplies, vacuums, and blind dusting extra?",
    answer:
      "No. Every visit includes all cleaning supplies, color-coded microfiber cloths, HEPA-grade vacuums, and dry dusting of reachable blinds and window sills at no extra supply fee. Heavy hand-washing of greasy or stained blind slats is optional at $15 per set.",
  },
  {
    question: "What is the difference between Move-Out Essentials Turnover and Complete Out-the-Door?",
    answer:
      "Essentials Turnover (from $325) covers the full empty home, including cleared kitchen and bath cabinets, drawers, pantry shelves, and closets inside and out, plus baseboards, baths, kitchen surfaces, and floors. Complete Out-the-Door adds Inside Refrigerator ($35), Inside Oven ($45), and auto-sized Interior Windows and Tracks ($9/window) in one step.",
  },
  {
    question: "When is my card charged, and what if my home is over 3,500 square feet?",
    answer:
      "Nothing is charged when you book. A pending hold is placed within 24 hours before your arrival window, and your card is charged only after the cleaning is completed. Homes 3,500 square feet and larger receive a fast walkthrough or photo-based flat quote before scheduling.",
  },
  {
    question: "Can condition or pet hair change the estimate?",
    answer:
      "The matrix prices reflect lived-in, standard-condition homes. Homes with heavy buildup, extensive pet hair, or multi-month soap scale may need extra crew time, which we always confirm with you transparently before cleaning begins.",
  },
];

const internalLinks = [
  { href: "/services/standard-cleaning", label: "Standard house cleaning scope" },
  { href: "/services/deep-cleaning", label: "Deep cleaning scope" },
  { href: "/services/move-out-cleaning", label: "Move-in and move-out scope" },
  { href: "/apartment-cleaning-fresno", label: "Apartment & condo cleaning in Fresno" },
  { href: "/maid-service-fresno", label: "Recurring maid service in Fresno & Clovis" },
  { href: "/airbnb-cleaning-fresno", label: "Airbnb & rental turnover cleaning" },
  { href: "/cleaning-services-fresno", label: "House cleaning in Fresno" },
  { href: "/cleaning-services-clovis", label: "House cleaning in Clovis" },
  { href: "/cleaning-services-madera", label: "House cleaning in Madera" },
];

export default function PricingPage() {
  const directBookingUrl = resolveDirectBookingUrl();

  return (
    <div className="site-reference">
      {/* Section 1: Daylight Hero + Live Flat-Rate Calculator */}
      <SiteHero
        title="Fresno and Clovis house cleaning prices"
        description="Upfront flat-rate pricing across Fresno, Clovis, and Madera with zero hourly surprises. Every visit includes supplies, HEPA vacuums, dry blind dusting, and liability insurance."
        proof={<ProofRow tone="light" />}
        breadcrumbs={[
          { label: "Home", href: "/" },
        ]}
        aside={
          <Suspense
            fallback={
              <div className="rounded-lg border border-hairline bg-paper p-6 text-base text-slate">
                Loading instant flat-rate calculator
              </div>
            }
          >
            <FresnoInstantPriceCalculator
              id="price"
              directBookingUrl={directBookingUrl}
              source="pricing_hub_calc"
            />
          </Suspense>
        }
      >
        <div className="space-y-4">
          <div className="hidden lg:block">
            <WorkPhoto photo={homeResultPhotos[0]} hero />
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-base text-slate tabular-nums">
            <a
              href={business.phoneHref}
              data-phone-location="pricing_hero"
              className="inline-flex min-h-11 items-center gap-2 font-bold text-navy underline underline-offset-4"
            >
              <Icon name="phone" />
              <span>{business.phoneDisplay}</span>
            </a>
            <span>Mon-Sat 8am-6pm</span>
            <span>$0 charged at booking</span>
          </div>
        </div>
      </SiteHero>

      {/* Section 2: Verbatim Google Reviews directly below hero */}
      <section aria-labelledby="pricing-reviews-title">
        <div className="site-section">
          <div className="ns-section-head">
            <h2 id="pricing-reviews-title" className="ns-h2">
              What Fresno and Clovis homeowners say about our flat-rate pricing
            </h2>
            <GoogleRating prominent />
          </div>
          <ReviewCards reviews={pricingReviews} lead />
          <SectionActionPair
            ctaLocation="pricing_reviews"
            phoneLocation="pricing_reviews"
            note="Card on file holds your arrival window; you are charged only after service is finished."
          />
        </div>
      </section>

      {/* Section 3: Architectural 2026 Flat-Rate Pricing Matrix */}
      <section
        className="border-y border-hairline bg-band-subtle"
        aria-labelledby="pricing-matrix-title"
      >
        <div className="site-section">
          <div className="site-copy">
            <h2 id="pricing-matrix-title" className="ns-h2">
              2026 Fresno, Clovis, and Madera flat-rate pricing matrix
            </h2>
            <p className="site-intro">
              Published flat-rate ranges for standard-condition homes. Hard minimums are $165 for
              Standard Cleaning, $235 for Deep Cleaning, and $325 for Empty Move-In / Move-Out
              Cleaning. Select your exact bedroom, bathroom, and square-footage band in the
              calculator above for a live quote.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-lg border border-hairline bg-paper">
            <table className="w-full min-w-180 border-collapse text-left text-base text-ink">
              <caption className="sr-only">
                2026 flat-rate house cleaning prices in Fresno, Clovis, and Madera by home size
              </caption>
              <thead>
                <tr className="border-b border-hairline bg-band-subtle text-sm font-bold text-navy">
                  <th scope="col" className="px-5 py-4">
                    Home size
                  </th>
                  <th scope="col" className="px-4 py-4">
                    Standard (one-time)
                  </th>
                  <th scope="col" className="px-4 py-4">
                    Weekly (-20%)
                  </th>
                  <th scope="col" className="px-4 py-4">
                    Bi-weekly (-15%)
                  </th>
                  <th scope="col" className="px-4 py-4">
                    Monthly (-10%)
                  </th>
                  <th scope="col" className="px-4 py-4">
                    Deep Clean
                  </th>
                  <th scope="col" className="px-5 py-4">
                    Move-In / Move-Out
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline tabular-nums">
                {pricingMatrixRows.map((row) => (
                  <tr key={row.label} className="hover:bg-band-subtle/50">
                    <th scope="row" className="px-5 py-4 font-bold text-ink">
                      <div>{row.label}</div>
                      <div className="mt-0.5 text-sm font-normal text-slate">
                        {row.sublabel}
                      </div>
                    </th>
                    <td className="px-4 py-4 font-bold">{row.standardOneTime}</td>
                    <td className="px-4 py-4 font-bold text-navy">{row.weekly}</td>
                    <td className="px-4 py-4 font-bold text-navy">{row.biweekly}</td>
                    <td className="px-4 py-4 font-bold text-navy">{row.monthly}</td>
                    <td className="px-4 py-4 font-bold">{row.deep}</td>
                    <td className="px-5 py-4">
                      <div className="font-bold">{row.moveEssentials}</div>
                      <div className="text-sm text-slate">
                        Complete: {row.moveComplete}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 grid gap-6 border-t border-hairline pt-6 md:grid-cols-3">
            <div>
              <h3 className="text-lg font-bold text-ink">
                Standard upkeep (from $165)
              </h3>
              <p className="mt-2 text-base leading-relaxed text-slate">
                Kitchen counters, stovetop, microwave interior, bathrooms, dusting, dry-dusted
                reachable blinds, and vacuumed/mopped floors. Recurring Weekly (-20%), Bi-weekly
                (-15%), and Monthly (-10%) savings begin after the initial visit.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-ink">
                Deep Clean reset (from $235)
              </h3>
              <p className="mt-2 text-base leading-relaxed text-slate">
                Full Standard scope plus hand-wiped baseboards, door frames, switch plates, return
                vents, ceiling fans, kitchen cabinet fronts, and hard-water shower-glass descaling.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-ink">
                Empty Move-Out (from $325)
              </h3>
              <p className="mt-2 text-base leading-relaxed text-slate">
                Built for vacant homes and apartments. Includes cleared kitchen and bath cabinets,
                drawers, pantry shelves, and closets inside and out. Homes 3,500+ sq ft receive a
                fast photo or walkthrough quote.
              </p>
            </div>
          </div>

          <SectionActionPair
            ctaLocation="pricing_matrix"
            phoneLocation="pricing_matrix"
            note="Insured local crews; certificate of insurance (COI) available on request."
          />
        </div>
      </section>

      {/* Section 4: Move-Out Tier Breakdown + Transparent Flat Add-On Menu */}
      <section aria-labelledby="pricing-addons-title">
        <div className="site-section">
          <div className="site-copy">
            <h2 id="pricing-addons-title" className="ns-h2">
              Move-out packages and flat add-on menu
            </h2>
            <p className="site-intro">
              Every appointment includes professional cleaning supplies, color-coded microfiber
              cloths, HEPA-grade vacuums, and dry dusting of reachable blinds and window sills. Add
              only the interior appliance, window, or carpet work your home needs.
            </p>
          </div>

          {/* Move-Out Essentials vs Complete Architectural Split */}
          <div className="mt-8 grid gap-6 border-y border-hairline py-8 md:grid-cols-2 md:gap-10">
            <div className="min-w-0">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-xl font-bold text-ink">
                  Essentials Turnover
                </h3>
                <span className="text-lg font-bold text-navy tabular-nums">
                  From $325
                </span>
              </div>
              <p className="mt-2 text-base leading-relaxed text-slate">
                Example 3 bd / 2 ba (1,500 sq ft) empty house:{" "}
                <strong className="font-bold text-ink tabular-nums">
                  ${sampleThreeBedMove.essentialsDollars}
                </strong>
                . Ideal when appliances are already clear or handled separately.
              </p>
              <ul className="site-list">
                <li>Empty kitchen and bath cabinets, drawers, pantry shelves, and closets inside and out</li>
                <li>Hand-wiped baseboards, doors, trim, switch plates, reachable vents, and ceiling fans</li>
                <li>Full bathroom descaling, kitchen counter/sink/stovetop detail, dry blind dusting, and edge-to-edge floors</li>
              </ul>
            </div>

            <div className="min-w-0 border-t border-hairline pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-10">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-xl font-bold text-ink">
                  Complete Out-the-Door
                </h3>
                <span className="text-lg font-bold text-navy tabular-nums">
                  +${sampleThreeBedMove.completeAddonDeltaDollars} typical 3 bd
                </span>
              </div>
              <p className="mt-2 text-base leading-relaxed text-slate">
                Example 3 bd / 2 ba (1,500 sq ft) empty house:{" "}
                <strong className="font-bold text-ink tabular-nums">
                  ${sampleThreeBedMove.completeDollars}
                </strong>{" "}
                total. One-click upgrade for final walkthroughs and closing handoffs.
              </p>
              <ul className="site-list">
                <li>Everything inside Essentials Turnover, plus Inside Refrigerator (${sampleThreeBedMove.fridgeDollars})</li>
                <li>Inside Oven racks, floor, and interior door glass (${sampleThreeBedMove.ovenDollars})</li>
                <li>
                  Auto-sized Interior Windows and Tracks at $9/window (around{" "}
                  {sampleThreeBedMove.windowCount} windows / ${sampleThreeBedMove.windowsDollars} on
                  a 3 bd / 2 ba 1,500 sq ft home, adjustable at booking)
                </li>
              </ul>
            </div>
          </div>

          {/* Transparent Flat Add-On Table */}
          <div className="mt-10">
            <h3 className="text-xl font-bold text-ink">
              Transparent flat add-on menu
            </h3>
            <p className="mt-2 max-w-prose text-base leading-relaxed text-slate">
              Optional add-ons can be attached to any Standard, Deep, or Move-Out booking online
              with upfront per-unit rates.
            </p>
            <div className="mt-5 overflow-x-auto rounded-lg border border-hairline bg-paper">
              <table className="w-full min-w-156 border-collapse text-left text-base text-ink">
                <caption className="sr-only">
                  Optional cleaning add-on prices in Fresno, Clovis, and Madera
                </caption>
                <thead>
                  <tr className="border-b border-hairline bg-band-subtle text-sm font-bold text-navy">
                    <th scope="col" className="px-5 py-3.5">
                      Add-on service
                    </th>
                    <th scope="col" className="px-4 py-3.5">
                      Flat price
                    </th>
                    <th scope="col" className="px-4 py-3.5">
                      Unit
                    </th>
                    <th scope="col" className="px-5 py-3.5">
                      Scope detail
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline tabular-nums">
                  {addonMenuRows.map((addon) => (
                    <tr key={addon.name}>
                      <th scope="row" className="px-5 py-4 font-bold text-ink">
                        {addon.name}
                      </th>
                      <td className="px-4 py-4 font-bold text-navy whitespace-nowrap">
                        {addon.price}
                      </td>
                      <td className="px-4 py-4 text-slate whitespace-nowrap">{addon.unit}</td>
                      <td className="px-5 py-4 text-slate">{addon.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <SectionActionPair
            ctaLocation="pricing_addons"
            phoneLocation="pricing_addons"
            note="Dry blind dusting, HEPA vacuums, color-coded cloths, and all supplies included on every visit."
          />
        </div>
      </section>

      {/* Section 5: Internal Silo Links + Visible FAQs */}
      <section
        className="border-t border-hairline bg-band-subtle"
        aria-labelledby="pricing-faq-title"
      >
        <div className="site-section site-split">
          <div className="site-copy">
            <h2 id="pricing-faq-title" className="ns-h2">
              Questions about house cleaning prices
            </h2>
            <p className="site-intro">
              Straight answers on recurring discounts, add-on pricing, payment holds, and home-size
              tiers across Fresno, Clovis, and Madera.
            </p>
            <div className="mt-8 border-t border-hairline pt-6">
              <h3 className="text-lg font-bold text-ink">
                Explore services and local coverage
              </h3>
              <div className="site-links">
                {internalLinks.map((item) => (
                  <Link key={item.href} href={item.href} className="home-text-link">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div>
            <FaqList faqs={pricingFaqs} />
            <div className="mt-4">
              <Link href="/checklist" className="home-text-link">
                Compare the full 45-point cleaning checklist
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Stage: Signature 03 Moon haze framing crisp #FFFFFF sheet */}
      <section className="ns-moon-haze" aria-labelledby="pricing-closing-title">
        <div className="home-wrap">
          <div className="ns-closing-sheet">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="min-w-0 lg:col-span-7">
                <p className="text-sm font-bold text-slate tabular-nums">
                  Flat rates from $165, $0 charged today, Mon-Sat 8am-6pm
                </p>
                <h2 id="pricing-closing-title" className="ns-h2 mt-2">
                  Lock in your Fresno or Clovis flat rate online
                </h2>
                <p className="mt-4 max-w-prose text-lg leading-relaxed text-slate">
                  Pick your cleaning tier and arrival window online in under two minutes, or call
                  our local team directly if your home is over 3,500 square feet or needs custom
                  scheduling.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {directBookingUrl ? (
                    <Suspense
                      fallback={
                        <a href="#price" className="btn btn-primary">
                          See your price &amp; book
                        </a>
                      }
                    >
                      <BookingPortalLink
                        baseUrl={directBookingUrl}
                        sourcePage="/pricing"
                        ctaLocation="pricing_closing_moon_haze"
                        label="Book online at your price"
                        showIcon={false}
                        className="btn btn-primary"
                      />
                    </Suspense>
                  ) : (
                    <Link href="/book-now" className="btn btn-primary">
                      Book online at your price
                    </Link>
                  )}
                  <a
                    href={business.phoneHref}
                    data-phone-location="pricing_closing_moon_haze"
                    className="btn btn-outline tabular-nums"
                  >
                    <Icon name="phone" />
                    <span>{business.phoneDisplay}</span>
                  </a>
                </div>
              </div>
              <div className="min-w-0 lg:col-span-5">
                <WorkPhoto photo={bathroomResultPhotos[1]} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: business.siteUrl },
          { name: "Pricing", url: PAGE_URL },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${PAGE_URL}#service`,
            url: PAGE_URL,
            name: "Flat-Rate House Cleaning in Fresno, Clovis & Madera",
            description: PAGE_DESCRIPTION,
            provider: { "@id": `${business.siteUrl}/#localbusiness` },
            areaServed: businessAreaServed,
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "2026 House Cleaning Flat-Rate Pricing",
              itemListElement: [
                {
                  "@type": "Offer",
                  url: `${business.siteUrl}/services/standard-cleaning`,
                  priceCurrency: "USD",
                  priceSpecification: {
                    "@type": "PriceSpecification",
                    minPrice: 165,
                    priceCurrency: "USD",
                  },
                  itemOffered: {
                    "@type": "Service",
                    name: "Standard & Recurring House Cleaning",
                    url: `${business.siteUrl}/services/standard-cleaning`,
                  },
                },
                {
                  "@type": "Offer",
                  url: `${business.siteUrl}/services/deep-cleaning`,
                  priceCurrency: "USD",
                  priceSpecification: {
                    "@type": "PriceSpecification",
                    minPrice: 235,
                    priceCurrency: "USD",
                  },
                  itemOffered: {
                    "@type": "Service",
                    name: "Deep House Cleaning",
                    url: `${business.siteUrl}/services/deep-cleaning`,
                  },
                },
                {
                  "@type": "Offer",
                  url: `${business.siteUrl}/services/move-out-cleaning`,
                  priceCurrency: "USD",
                  priceSpecification: {
                    "@type": "PriceSpecification",
                    minPrice: 325,
                    priceCurrency: "USD",
                  },
                  itemOffered: {
                    "@type": "Service",
                    name: "Move-In & Move-Out Cleaning",
                    url: `${business.siteUrl}/services/move-out-cleaning`,
                  },
                },
              ],
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: pricingFaqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }),
        }}
      />
    </div>
  );
}
