import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import BookingPortalLink from "@/components/BookingPortalLink";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FaqList from "@/components/FaqList";
import GoogleRating from "@/components/GoogleRating";
import Icon from "@/components/Icon";
import InteractiveScopeExplorer from "@/components/InteractiveScopeExplorer";
import PricePicker from "@/components/PricePicker";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
import SectionActionPair from "@/components/SectionActionPair";
import SiteHero from "@/components/SiteHero";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { business, businessAreaServed } from "@/lib/business";
import { calculateFresnoInstantEstimate } from "@/lib/fresnoPricingEngine";
import { googleReviews } from "@/lib/googleReviews";
import { bathroomResultPhotos, homeResultPhotos } from "@/lib/realWorkPhotos";
import { socialMetadata } from "@/lib/socialMeta";

const PAGE_URL = `${business.siteUrl}/maid-service-fresno`;
const PAGE_TITLE = "Recurring Maid Service in Fresno & Clovis, CA | New Star";
const PAGE_DESCRIPTION =
  "Recurring weekly, bi-weekly, and monthly maid service in Fresno, Clovis, and Madera from $165. No contracts, supplies included, paid after service.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/maid-service-fresno" },
  ...socialMetadata({
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
  }),
};

const maidReviews = ["nicholas-m", "daisy-m", "daumdatta"].map(
  (id) => googleReviews.find((review) => review.id === id)!,
);

const typicalHome = calculateFresnoInstantEstimate({
  beds: 3,
  baths: 2,
  sqft: 1500,
  serviceType: "STANDARD",
});

const cadenceComparison = [
  {
    plan: "Weekly",
    discount: "-20%",
    sampleRate: `$${typicalHome.standardWeekly}/visit`,
    idealFor:
      "Busy households with children, shedding pets, heavy daily cooking, or active entertaining that need kitchens and baths reset every seven days.",
  },
  {
    plan: "Bi-weekly",
    discount: "-15%",
    sampleRate: `$${typicalHome.standardBiweekly}/visit`,
    idealFor:
      "Our most common Fresno and Clovis schedule. Keeps valley dust, shower film, and floor traffic under control every two weeks with minimal effort in between.",
  },
  {
    plan: "Monthly",
    discount: "-10%",
    sampleRate: `$${typicalHome.standardMonthly}/visit`,
    idealFor:
      "Quieter residences, traveling professionals, or tidy households looking for a thorough once-a-month floor, kitchen, and bathroom refresh.",
  },
];

const recurringPolicyRows = [
  {
    title: "First-visit reset vs. ongoing upkeep",
    detail:
      "Homes that have not been professionally detailed in several months start with a Deep Clean or one-time Standard baseline so grease, mineral spotting, and trim dust are cleared first. Ongoing visits then maintain that baseline smoothly at your recurring discount.",
  },
  {
    title: "Zero contracts and post-visit billing",
    detail:
      "You pay visit by visit after the crew finishes, never upfront or via locked annual agreements. Need to skip a week for travel or change from bi-weekly to weekly? Give 24 hours' notice and we update your calendar with zero cancellation fee.",
  },
  {
    title: "Equipment brought on every appointment",
    detail:
      "Every recurring crew arrives stocked with professional solutions, color-coded microfiber cloths separating bath and kitchen zones, HEPA-filtration vacuums, and reachable dry blind dusting included. Liability insured, with COI available on request.",
  },
];

const routeCorridors = [
  {
    city: "Fresno neighborhoods",
    areas:
      "North Fresno, Fig Garden, Old Fig Garden, Woodward Park, Copper River, Sunnyside, and Tower District",
    note: "Consistent weekday route windows so your home stays on a predictable recurring rhythm across central and north Fresno.",
  },
  {
    city: "Clovis communities",
    areas: "Harlan Ranch, Loma Vista, Old Town Clovis, and Tarpey Village",
    note: "Active crews serving master-planned Clovis developments, two-story family homes, and established Old Town streets.",
  },
  {
    city: "Madera corridors",
    areas: "Riverstone, Tesoro Viejo, and Madera Ranchos",
    note: "Dedicated Highway 41 recurring routes built around newer construction floor plans, wide tile spans, and open agricultural dust.",
  },
];

const maidFaqs = [
  {
    question: "Am I locked into a contract for recurring maid service?",
    answer:
      "Never. Recurring cleaning runs visit to visit with zero long-term commitment. You can pause, skip a date, adjust frequency, or stop completely at no penalty by giving at least 24 hours' notice before your scheduled arrival window.",
  },
  {
    question: "Why is my first recurring visit priced differently than ongoing visits?",
    answer:
      "The first clean establishes the baseline condition of your home at the one-time Standard rate (or Deep Clean if heavy soap scale or baseboard dust has built up). Every scheduled Weekly (-20%), Bi-weekly (-15%), or Monthly (-10%) visit afterward receives your recurring rate, with a $165 visit floor.",
  },
  {
    question: "Do I need to supply vacuums, mops, or cleaning products?",
    answer:
      "No. Your crew arrives with commercial-grade cleaning solutions, color-coded microfiber cloths to keep kitchen and bathroom surfaces separate, HEPA-filtration vacuums, and dry dusters for reachable blinds and window sills.",
  },
  {
    question: "How does billing work for recurring visits?",
    answer:
      "We never bill recurring plans as a monthly subscription. Your card on file simply reserves the appointment ($0 at booking), a temporary pending hold is placed within 24 hours before arrival, and your card is charged only after the crew finishes cleaning.",
  },
  {
    question: "Can I add inside oven, fridge, or interior windows to a recurring visit?",
    answer:
      "Yes. You can attach one-off add-ons such as Inside Refrigerator ($35), Inside Oven ($45), Interior Windows and Tracks ($9/window), or Heavy Blind Cleaning ($15/set) to any upcoming recurring date with 24 hours' notice.",
  },
];

const maidLinks = [
  { href: "/pricing", label: "2026 Fresno & Clovis cleaning prices" },
  { href: "/services/standard-cleaning", label: "Standard cleaning checklist" },
  { href: "/services/deep-cleaning", label: "First-time Deep Clean reset" },
  { href: "/checklist", label: "Full 45-point checklist" },
  { href: "/apartment-cleaning-fresno", label: "Apartment & condo cleaning" },
  { href: "/airbnb-cleaning-fresno", label: "Airbnb & rental turnover cleaning" },
  { href: "/cleaning-services-fresno", label: "House cleaning in Fresno" },
  { href: "/cleaning-services-clovis", label: "House cleaning in Clovis" },
  { href: "/cleaning-services-madera", label: "House cleaning in Madera" },
];

export default function MaidServiceFresnoPage() {
  const directBookingUrl = resolveDirectBookingUrl();
  const closingPhoto = homeResultPhotos[2];

  return (
    <div className="site-reference">
      {/* Section 1: Hero + Real Photo + PricePicker */}
      <SiteHero
        title="Recurring maid service in Fresno and Clovis"
        description="Weekly, bi-weekly, and monthly home upkeep across Fresno, Clovis, and Madera with zero contracts, all supplies and HEPA vacuums included, and billing only after completion."
        photo={bathroomResultPhotos[0]}
        proof={<ProofRow tone="light" />}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
        ]}
      >
        <PricePicker
          id="price"
          source="organic_maid_service_fresno_price"
          leadSource="organic_maid_service_fresno"
          service="Standard recurring cleaning"
          defaultCity="Fresno"
          directBookingUrl={directBookingUrl}
          quoteHref="#price"
        />
      </SiteHero>

      {/* Section 2: Verbatim Google Reviews */}
      <section aria-labelledby="maid-reviews-title">
        <div className="site-section">
          <div className="ns-section-head">
            <h2 id="maid-reviews-title" className="ns-h2">
              Why local households keep us on their schedule
            </h2>
            <GoogleRating prominent />
          </div>
          <ReviewCards reviews={maidReviews} lead />
          <SectionActionPair
            ctaLocation="maid_reviews"
            phoneLocation="maid_reviews"
            service="Standard recurring cleaning"
            note="No contracts: pause, skip, or cancel any recurring schedule with 24 hours' notice."
          />
        </div>
      </section>

      {/* Section 3: Cadence Comparison + Horizontal Architectural Policy Ledger */}
      <section
        className="border-y border-hairline bg-band-subtle"
        aria-labelledby="maid-cadence-title"
      >
        <div className="site-section">
          <div className="site-copy">
            <h2 id="maid-cadence-title" className="ns-h2">
              Compare weekly, bi-weekly, and monthly maid service
            </h2>
            <p className="site-intro">
              Choose the interval that matches how your household lives. Below are sample ongoing
              per-visit rates for a typical 3-bedroom, 2-bath (1,500 sq ft) home after the $
              {typicalHome.standardOneTime} baseline first visit (minimum $165 per visit).
            </p>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="maid-cadence-title"
            className="mt-8 overflow-x-auto rounded-lg border border-hairline bg-paper"
          >
            <table className="w-full min-w-150 border-collapse text-left text-base text-ink">
              <caption className="sr-only">
                Recurring maid service cadence discounts and sample 3-bedroom home pricing
              </caption>
              <thead>
                <tr className="border-b border-hairline bg-band-subtle text-sm font-bold text-navy">
                  <th scope="col" className="px-5 py-4">
                    Schedule
                  </th>
                  <th scope="col" className="px-4 py-4">
                    Ongoing savings
                  </th>
                  <th scope="col" className="px-4 py-4">
                    Sample 3 bd / 2 ba
                  </th>
                  <th scope="col" className="px-5 py-4">
                    Best household fit
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline tabular-nums">
                {cadenceComparison.map((row) => (
                  <tr key={row.plan} className="transition-colors duration-120 hover:bg-band-subtle">
                    <th scope="row" className="px-5 py-4 font-bold text-ink">
                      {row.plan}
                    </th>
                    <td className="px-4 py-4 font-bold text-primary whitespace-nowrap">
                      {row.discount}
                    </td>
                    <td className="px-4 py-4 font-bold text-navy whitespace-nowrap">
                      {row.sampleRate}
                    </td>
                    <td className="px-5 py-4 text-slate">{row.idealFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Sleek Horizontal 2-Column Hairline Policy Ledger (Zero 3-Card SaaS Triplet) */}
          <div className="mt-10 divide-y divide-hairline border-y border-hairline">
            {recurringPolicyRows.map((item) => (
              <div
                key={item.title}
                className="grid gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <h3 className="min-w-0 text-lg font-bold text-ink md:col-span-4">
                  {item.title}
                </h3>
                <p className="min-w-0 max-w-prose text-base leading-relaxed text-slate md:col-span-8">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <SectionActionPair
            ctaLocation="maid_cadence"
            phoneLocation="maid_cadence"
            service="Standard recurring cleaning"
            note="Card charged only after your cleaning is completed; 24-hour re-clean included."
          />
        </div>
      </section>

      {/* Section 4: Horizontal Route Corridor Ledger + Interactive Scope Explorer */}
      <section aria-labelledby="maid-routes-title">
        <div className="site-section">
          <div className="site-copy">
            <h2 id="maid-routes-title" className="ns-h2">
              Recurring route coverage and room-by-room scope
            </h2>
            <p className="site-intro">
              We run dedicated residential cleaning routes across Fresno, Clovis, and Madera Monday
              through Saturday from 8am to 6pm. Inspect the exact tasks covered on every Standard
              recurring visit below.
            </p>
          </div>

          {/* Horizontal Architectural Corridor Ledger (Zero 3-Card SaaS Triplet) */}
          <div className="mt-8 divide-y divide-hairline border-y border-hairline">
            {routeCorridors.map((corridor) => (
              <div
                key={corridor.city}
                className="grid gap-3 py-6 lg:grid-cols-12 lg:items-baseline lg:gap-8"
              >
                <h3 className="min-w-0 text-lg font-bold text-ink lg:col-span-3">
                  {corridor.city}
                </h3>
                <p className="min-w-0 text-base font-bold leading-normal text-primary lg:col-span-4">
                  {corridor.areas}
                </p>
                <p className="min-w-0 text-base leading-relaxed text-slate lg:col-span-5">
                  {corridor.note}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <h3 className="mb-4 text-xl font-bold text-ink">
              Inspect what your recurring crew cleans each visit
            </h3>
            <InteractiveScopeExplorer defaultTier="STANDARD" />
          </div>

          <SectionActionPair
            ctaLocation="maid_scope"
            phoneLocation="maid_scope"
            service="Standard recurring cleaning"
            note="Want a deeper reset before starting recurring upkeep? Toggle Deep Clean above."
          />
        </div>
      </section>

      {/* Section 5: Sticky Internal Silo Links + Recurring FAQs */}
      <section
        className="border-t border-hairline bg-band-subtle"
        aria-labelledby="maid-faq-title"
      >
        <div className="site-section site-split">
          <div className="site-copy lg:sticky lg:top-28 lg:self-start">
            <h2 id="maid-faq-title" className="ns-h2">
              Recurring maid service questions
            </h2>
            <p className="site-intro">
              Answers on scheduling flexibility, first-visit pricing, supplies, billing timing, and
              optional add-ons across Fresno, Clovis, and Madera.
            </p>
            <div className="mt-8 border-t border-hairline pt-6">
              <h3 className="text-lg font-bold text-ink">
                More cleaning resources
              </h3>
              <div className="site-links">
                {maidLinks.map((item) => (
                  <Link key={item.href} href={item.href} className="home-text-link">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div>
            <FaqList faqs={maidFaqs} />
          </div>
        </div>
      </section>

      {/* Closing Stage: Signature Horizon Mat framing crisp #FFFFFF sheet */}
      <section className="ns-moon-haze" aria-labelledby="maid-closing-title">
        <div className="home-wrap">
          <div className="ns-closing-sheet">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="min-w-0 lg:col-span-7">
                <h2 id="maid-closing-title" className="ns-h2">
                  Start recurring house cleaning on your schedule
                </h2>
                <p className="mt-4 max-w-prose text-lg leading-relaxed text-slate">
                  Pick your preferred recurring cadence online with zero charge at booking and no
                  long-term contract, or call our local office to match a standing route day in your
                  Fresno, Clovis, or Madera neighborhood.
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
                        service="Standard recurring cleaning"
                        city="Fresno"
                        sourcePage="/maid-service-fresno"
                        ctaLocation="maid_closing_moon_haze"
                        label="Book recurring cleaning"
                        showIcon={false}
                        className="btn btn-primary"
                      />
                    </Suspense>
                  ) : (
                    <Link
                      href="/book-now?service=standard-cleaning&city=Fresno"
                      className="btn btn-primary"
                    >
                      Book recurring cleaning
                    </Link>
                  )}
                  <a
                    href={business.phoneHref}
                    data-phone-location="maid_closing_moon_haze"
                    className="btn btn-outline tabular-nums"
                  >
                    <Icon name="phone" />
                    <span>{business.phoneDisplay}</span>
                  </a>
                </div>
              </div>
              <div className="min-w-0 lg:col-span-5">
                <figure className="m-0 min-w-0" data-work-photo="detail">
                  <div className="relative aspect-4/3 overflow-hidden rounded-lg bg-band-subtle">
                    <Image
                      src={closingPhoto.src}
                      alt={closingPhoto.alt}
                      fill
                      loading="lazy"
                      decoding="async"
                      sizes="(min-width: 1024px) 480px, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="ns-sr">{closingPhoto.caption}</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: business.siteUrl },
          { name: "Services", url: `${business.siteUrl}/services` },
          { name: "Recurring Maid Service Fresno", url: PAGE_URL },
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
            name: "Recurring Maid Service in Fresno, Clovis & Madera, CA",
            serviceType: "Recurring Maid Service",
            description: PAGE_DESCRIPTION,
            provider: { "@id": `${business.siteUrl}/#localbusiness` },
            areaServed: businessAreaServed,
            offers: {
              "@type": "Offer",
              url: PAGE_URL,
              priceCurrency: "USD",
              priceSpecification: {
                "@type": "PriceSpecification",
                minPrice: 165,
                priceCurrency: "USD",
              },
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
            mainEntity: maidFaqs.map((faq) => ({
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
