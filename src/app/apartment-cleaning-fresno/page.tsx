import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import BeforeAfterPairs from "@/components/BeforeAfterPairs";
import BookingPortalLink from "@/components/BookingPortalLink";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FaqList from "@/components/FaqList";
import GoogleRating from "@/components/GoogleRating";
import Icon from "@/components/Icon";
import PricePicker from "@/components/PricePicker";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
import SectionActionPair from "@/components/SectionActionPair";
import SiteHero from "@/components/SiteHero";
import WorkPhoto from "@/components/WorkPhoto";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { business, businessAreaServed } from "@/lib/business";
import { calculateFresnoMoveOutBundle } from "@/lib/fresnoPricingEngine";
import { googleReviews } from "@/lib/googleReviews";
import {
  bathroomResultPhotos,
  emptyHomeResultPhotos,
  legacyShowerPair,
  ovenInteriorPair,
  refrigeratorFullPair,
  showerDetailPair,
  tubSurroundPair,
  ventDetailPair,
} from "@/lib/realWorkPhotos";
import { socialMetadata } from "@/lib/socialMeta";

const PAGE_URL = `${business.siteUrl}/apartment-cleaning-fresno`;
const PAGE_TITLE = "Apartment & Condo Cleaning Fresno & Clovis | New Star";
const PAGE_DESCRIPTION =
  "Flat-rate apartment, loft, and condo cleaning in Fresno and Clovis from $165. Recurring upkeep, deep cleans, and empty-unit move-outs. Book online.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/apartment-cleaning-fresno" },
  ...socialMetadata({
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
  }),
};

const apartmentReviews = ["merle-f", "daisy-m", "daumdatta"].map(
  (id) => googleReviews.find((review) => review.id === id)!,
);

const apartmentPairs = [
  tubSurroundPair,
  showerDetailPair,
  refrigeratorFullPair,
  ovenInteriorPair,
  ventDetailPair,
  legacyShowerPair,
];

const sampleAptMove = calculateFresnoMoveOutBundle({
  beds: 2,
  baths: 2,
  sqft: 1050,
  propertyType: "apartment",
});

const multifamilyDistricts = [
  {
    name: "Downtown Fresno & Mural District lofts",
    detail:
      "Multi-story residences including Stadium Lofts, Iron Bird Lofts, and Fulton Street apartments. Share call-box codes, freight or passenger elevator timing, and loading-zone parking notes when booking so our crew arrives ready with compact caddies.",
  },
  {
    name: "North Fresno, Woodward Park & River Park communities",
    detail:
      "Gated garden-style and mid-rise complexes along Friant, Nees, and Audubon. We clean open-concept kitchens, balcony sliding door tracks coated with valley dust, and multi-floor units without charging stair carry fees.",
  },
  {
    name: "Shaw & Campus Pointe student and faculty units",
    detail:
      "One- and two-bedroom apartments and stacked townhomes near Fresno State. Ideal for end-of-semester resets, shared-bath deep cleans, and empty-unit turnovers when leases turn over on tight key-return dates.",
  },
  {
    name: "Old Town Clovis & Loma Vista condos and townhomes",
    detail:
      "Attached two-story townhomes and HOA-managed condominiums across Clovis. Our team handles narrow stairwells, dual-vanity hard-water mineral scale, and compact galley kitchens with color-coded microfiber cloths.",
  },
];

const apartmentFaqs = [
  {
    question: "Do you charge extra for upstairs apartments, stairs, or elevator buildings?",
    answer:
      "No. Flat-rate apartment and condo pricing is based on bedrooms, bathrooms, square footage, and cleaning tier. Simply include your unit number, floor, gate or call-box code, and visitor parking directions when booking so our crew can load compact HEPA vacuums and supplies smoothly.",
  },
  {
    question: "What is included in an empty-apartment move-out clean?",
    answer:
      "Our Essentials Turnover move-out clean (from $325) covers the vacant unit room by room, including cleared kitchen and bathroom cabinets, drawers, pantry shelves, and closets inside and out, plus baseboards, doors, baths, kitchen surfaces, dry blind dusting, and floors. Complete Out-the-Door adds inside fridge ($35), inside oven ($45), and auto-sized interior windows and tracks ($9/window).",
  },
  {
    question: "Do you guarantee I will get my apartment security deposit back?",
    answer:
      "No cleaning company can guarantee a landlord's deposit decision. We clean thoroughly against your confirmed scope in standard-condition empty units, and if any scoped item is missed we return within 24 hours to make it right at no charge. Paint wear, carpet age, wall scuffs, and lease deductions remain outside our control.",
  },
  {
    question: "How do you handle hard-water buildup in small Fresno and Clovis apartment bathrooms?",
    answer:
      "Central Valley mineral deposits accumulate fast on glass shower doors, chrome faucets, and fiberglass tub surrounds. Standard visits clean soap film and daily residue; Deep Clean and Move-Out visits allocate dedicated descaling time for heavier mineral spotting, grout edges, and vanity corners.",
  },
  {
    question: "Can you send proof of insurance to my condo HOA or leasing office?",
    answer:
      "Yes. New Star Cleaning carries liability insurance, and a certificate of insurance (COI) is available on request if your Downtown loft building, HOA, or apartment management office requires vendor documentation before access.",
  },
];

const apartmentLinks = [
  { href: "/pricing", label: "2026 Fresno & Clovis pricing matrix" },
  { href: "/services/move-out-cleaning", label: "Full move-out cleaning scope" },
  { href: "/services/deep-cleaning", label: "Deep cleaning scope" },
  { href: "/services/standard-cleaning", label: "Standard apartment upkeep" },
  { href: "/maid-service-fresno", label: "Recurring maid service" },
  { href: "/airbnb-cleaning-fresno", label: "Airbnb & short-term rental cleaning" },
  { href: "/cleaning-services-fresno", label: "Fresno service area" },
  { href: "/cleaning-services-clovis", label: "Clovis service area" },
  { href: "/checklist", label: "45-point room-by-room checklist" },
];

export default function ApartmentCleaningFresnoPage() {
  const directBookingUrl = resolveDirectBookingUrl();
  const closingPhoto = emptyHomeResultPhotos[5];

  return (
    <div className="site-reference">
      {/* Section 1: Hero + Real New Star Photo + PricePicker */}
      <SiteHero
        title="Apartment and condo cleaning in Fresno and Clovis"
        description="Upfront flat-rate cleaning for apartments, lofts, and condos across Fresno and Clovis with all supplies, portable HEPA vacuums, and dry blind dusting included."
        photo={bathroomResultPhotos[1]}
        proof={<ProofRow tone="light" />}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Fresno", href: "/cleaning-services-fresno" },
        ]}
      >
        <PricePicker
          id="price"
          source="organic_apartment_fresno_price"
          leadSource="organic_apartment_fresno"
          defaultCity="Fresno"
          directBookingUrl={directBookingUrl}
          quoteHref="#price"
        />
      </SiteHero>

      {/* Section 2: Verbatim Google Reviews */}
      <section aria-labelledby="apt-reviews-title">
        <div className="site-section">
          <div className="ns-section-head">
            <h2 id="apt-reviews-title" className="ns-h2">
              What Fresno and Clovis residents say
            </h2>
            <GoogleRating prominent />
          </div>
          <ReviewCards reviews={apartmentReviews} lead />
          <SectionActionPair
            ctaLocation="apartment_reviews"
            phoneLocation="apartment_reviews"
            note="Insured local crews; certificate of insurance (COI) available on request for HOAs and leasing offices."
          />
        </div>
      </section>

      {/* Section 3: Multi-Family Coverage & Access Logistics */}
      <section
        className="border-y border-hairline bg-band-subtle"
        aria-labelledby="apt-districts-title"
      >
        <div className="site-section">
          <div className="site-copy">
            <h2 id="apt-districts-title" className="ns-h2">
              Multi-family buildings and neighborhoods we serve
            </h2>
            <p className="site-intro">
              Apartments, lofts, and attached condos bring tight parking, elevator timing, and
              concentrated kitchen and bath wear. Our crews arrive with portable HEPA equipment and
              follow the exact entry instructions you share at booking.
            </p>
          </div>

          <div className="mt-8 grid gap-x-10 gap-y-8 border-t border-hairline pt-8 md:grid-cols-2">
            {multifamilyDistricts.map((district) => (
              <article key={district.name} className="min-w-0">
                <h3 className="text-lg font-bold text-ink">{district.name}</h3>
                <p className="mt-2 text-base leading-relaxed text-slate">{district.detail}</p>
              </article>
            ))}
          </div>

          {/* Access, Equipment Carry & Mineral Buildup */}
          <div className="mt-10 grid gap-8 border-t border-hairline pt-8 lg:grid-cols-12 lg:items-start">
            <div className="min-w-0 space-y-5 lg:col-span-7">
              <h3 className="text-xl font-bold text-ink">
                Upstairs equipment carry and compact kitchen-bath detail
              </h3>
              <p className="max-w-prose text-base leading-relaxed text-slate">
                Multi-level buildings need compact tools that navigate narrow hallways, stairs, and
                elevators cleanly. We bring corded and portable HEPA vacuums, color-coded microfiber
                cloths, and non-abrasive mineral descalers sized for apartment layouts.
              </p>
              <ul className="site-list">
                <li>
                  Compact kitchens: range hood grease, tight backsplash corners, cabinet pulls,
                  sink strainers, and stainless appliance exteriors wiped without harsh residue
                </li>
                <li>
                  Hard-water bathrooms: Fresno and Clovis calcium scale addressed across glass
                  enclosures, fiberglass surrounds, chrome fixtures, and ventilation fans
                </li>
                <li>
                  Entry coordination: share gate codes, buzzer directories, lockbox instructions,
                  or leasing-office key pickup details during online booking
                </li>
              </ul>
            </div>
            <div className="min-w-0 lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <WorkPhoto photo={emptyHomeResultPhotos[1]} />
            </div>
          </div>

          <SectionActionPair
            ctaLocation="apartment_districts"
            phoneLocation="apartment_districts"
            note="No stair or elevator fees; dry dusting of reachable blinds included on every visit."
          />
        </div>
      </section>

      {/* Section 4: Asymmetric Empty-Apartment Move-Out Sheet + Before/After Pairs */}
      <section aria-labelledby="apt-moveout-title">
        <div className="site-section">
          <div className="site-copy">
            <h2 id="apt-moveout-title" className="ns-h2">
              Empty-apartment move-out: Essentials vs. Complete Out-the-Door
            </h2>
            <p className="site-intro">
              Vacating a Fresno or Clovis rental? Choose Essentials Turnover when you only need empty
              cabinets and rooms detailed, or upgrade in one click to Complete Out-the-Door for
              appliances and interior windows.
            </p>
          </div>

          <div className="mt-8 rounded-lg border border-hairline bg-band-subtle p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="min-w-0 lg:col-span-5">
                <div className="flex items-baseline justify-between gap-3 border-b border-hairline pb-3">
                  <h3 className="text-xl font-bold text-ink">
                    Essentials Turnover
                  </h3>
                  <span className="text-lg font-bold text-primary tabular-nums">
                    From $325
                  </span>
                </div>
                <p className="mt-3 text-base leading-relaxed text-slate">
                  Example 2 bd / 2 ba (1,050 sq ft) empty apartment:{" "}
                  <strong className="font-bold text-ink tabular-nums">
                    ${sampleAptMove.essentialsDollars}
                  </strong>
                  . Covers cleared kitchen and bath cabinets, drawers, pantry shelves, and closets
                  inside and out, baseboards, door frames, bathroom descaling, dry blind dusting, and
                  edge-to-edge floors.
                </p>
              </div>

              <div className="min-w-0 border-t border-hairline pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <div className="flex items-baseline justify-between gap-3 border-b border-hairline pb-3">
                  <h3 className="text-xl font-bold text-ink">
                    Complete Out-the-Door
                  </h3>
                  <span className="text-lg font-bold text-primary tabular-nums">
                    ${sampleAptMove.completeDollars} typical 2 bd
                  </span>
                </div>
                <p className="mt-3 text-base leading-relaxed text-slate">
                  Adds Inside Refrigerator (${sampleAptMove.fridgeDollars}), Inside Oven ($
                  {sampleAptMove.ovenDollars}), and auto-sized Interior Windows and Tracks ($9/window,
                  typically {sampleAptMove.windowCount} windows / ${sampleAptMove.windowsDollars} for
                  an apartment layout) to Essentials Turnover.
                </p>
              </div>
            </div>
          </div>

          <p className="mt-4 max-w-prose text-sm leading-relaxed text-slate">
            Standard-condition assumption: Move-out flat rates assume the unit is completely empty
            of belongings and loose trash with water and electricity on. We clean strictly to the
            agreed checklist and never promise security deposit return, since landlords evaluate
            paint, carpet wear, and lease terms independently.
          </p>

          <div className="mt-12">
            <h3 className="text-xl font-bold text-ink">
              Before and after from real New Star appointments
            </h3>
            <div className="mt-5">
              <BeforeAfterPairs pairs={apartmentPairs} />
            </div>
          </div>

          <SectionActionPair
            ctaLocation="apartment_moveout"
            phoneLocation="apartment_moveout"
            note="If a scoped item is missed, tell us within 24 hours and we return to make it right at no charge."
          />
        </div>
      </section>

      {/* Section 5: Sticky Internal Silo Links + Apartment FAQs */}
      <section
        className="border-t border-hairline bg-band-subtle"
        aria-labelledby="apt-faq-title"
      >
        <div className="site-section site-split">
          <div className="site-copy lg:sticky lg:top-28 lg:self-start">
            <h2 id="apt-faq-title" className="ns-h2">
              Apartment and condo cleaning questions
            </h2>
            <p className="site-intro">
              Clear answers on elevator access, key handoff, move-out scope, hard-water baths, and
              HOA documentation in Fresno and Clovis.
            </p>
            <div className="mt-8 border-t border-hairline pt-6">
              <h3 className="text-lg font-bold text-ink">
                Related Fresno and Clovis cleaning guides
              </h3>
              <div className="site-links">
                {apartmentLinks.map((item) => (
                  <Link key={item.href} href={item.href} className="home-text-link">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div>
            <FaqList faqs={apartmentFaqs} />
          </div>
        </div>
      </section>

      {/* Closing Stage: Signature Horizon Mat framing crisp #FFFFFF sheet */}
      <section className="ns-moon-haze" aria-labelledby="apt-closing-title">
        <div className="home-wrap">
          <div className="ns-closing-sheet">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="min-w-0 lg:col-span-7">
                <h2 id="apt-closing-title" className="ns-h2">
                  Book your Fresno or Clovis apartment clean
                </h2>
                <p className="mt-4 max-w-prose text-lg leading-relaxed text-slate">
                  Check your upfront flat rate above with $0 charged today, include your gate or
                  call-box instructions at checkout, or call our local desk directly if you are
                  coordinating a key-return deadline.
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
                        city="Fresno"
                        sourcePage="/apartment-cleaning-fresno"
                        ctaLocation="apartment_closing_moon_haze"
                        label="Book online at your price"
                        showIcon={false}
                        className="btn btn-primary"
                      />
                    </Suspense>
                  ) : (
                    <Link href="/book-now?city=Fresno" className="btn btn-primary">
                      Book online at your price
                    </Link>
                  )}
                  <a
                    href={business.phoneHref}
                    data-phone-location="apartment_closing_moon_haze"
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
          { name: "Fresno", url: `${business.siteUrl}/cleaning-services-fresno` },
          { name: "Apartment & Condo Cleaning", url: PAGE_URL },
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
            name: "Apartment and Condo Cleaning in Fresno and Clovis, CA",
            serviceType: "Apartment Cleaning Service",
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
            mainEntity: apartmentFaqs.map((faq) => ({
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
