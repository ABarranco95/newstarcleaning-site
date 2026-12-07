import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import Link from "next/link";
import Image from "next/image";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { Suspense } from "react";
import SiteHero from "@/components/SiteHero";
import HomeQuoteLink from "@/components/HomeQuoteLink";
import ServiceContextLink from "@/components/ServiceContextLink";
import BookingPortalLink from "@/components/BookingPortalLink";
import GoogleRating from "@/components/GoogleRating";
import HomeBookingLink from "@/components/HomeBookingLink";
import HowItWorks from "@/components/HowItWorks";
import MarketPhone from "@/components/MarketPhone";
import PriceCtaBand from "@/components/PriceCtaBand";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
import SectionActionPair from "@/components/SectionActionPair";
import Icon, { type IconName } from "@/components/Icon";
import { homeResultPhotos, cleanBathroomPhoto, emptyHomeResultPhotos } from "@/lib/realWorkPhotos";
import { googleReviews } from "@/lib/googleReviews";
import { serviceAreas } from "@/lib/serviceAreas";
import { services } from "@/lib/services";
import { bookingServiceName } from "@/lib/homeQuoteContext";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";

import "@/components/service-editorial.css";

const siteUrl = "https://newstarcleaning.com";
const directBookingUrl = resolveDirectBookingUrl();

export const metadata: Metadata = {
  title: { absolute: "House Cleaning Services in Fresno & Clovis | New Star" },
  description:
    "Compare standard ($165+), deep ($235+), move-out ($325+), commercial, and post-construction cleaning in Fresno, Clovis & Madera. Book online.",
  alternates: { canonical: "/services" },
  ...socialMetadata({
    title: "House Cleaning Services in Fresno & Clovis | New Star",
    description:
      "Compare standard ($165+), deep ($235+), move-out ($325+), commercial, and post-construction cleaning in Fresno, Clovis & Madera. Book online.",
    url: `${siteUrl}/services`,
  }),
};

const serviceLinks = {
  "standard-cleaning": "/services/standard-cleaning",
  "deep-cleaning": "/services/deep-cleaning",
  "move-out-cleaning": "/services/move-out-cleaning",
} as const;

const comparisonMatrix = [
  {
    tier: "Standard & recurring",
    floor: "$165",
    cadence: "One-time, weekly (-20%), bi-weekly (-15%), monthly (-10%)",
    focus: "Kitchen counters, stovetop, microwave interior, bathrooms, dusting, dry-dusted blinds, and HEPA floors",
  },
  {
    tier: "Deep cleaning",
    floor: "$235",
    cadence: "First-visit reset or seasonal overhaul",
    focus: "All Standard tasks plus shower-glass descaling, hand-wiped baseboards, doors, vents, switch plates, and fans",
  },
  {
    tier: "Move-in / move-out",
    floor: "$325",
    cadence: "Vacant homes, condos, and rental handoffs",
    focus: "Empty kitchen and bath cabinets, drawers, pantry shelves, and closets inside and out (Complete adds fridge, oven & windows)",
  },
] as const;

const guides = [
  {
    slug: "standard-cleaning",
    short: "Standard",
    name: "Recurring and standard cleaning",
    photo: homeResultPhotos[2],
    fit: "Keep up with the rooms you use every day. Includes kitchens, bathrooms, dusting, dry dusting of reachable blinds and window sills, and HEPA-vacuumed and mopped floors with all supplies brought by our crew.",
    pick: "For an already-maintained home, once or on a weekly, bi-weekly, or monthly schedule with no contracts. If there is heavy buildup, start with a deep clean.",
  },
  {
    slug: "deep-cleaning",
    short: "Deep",
    name: "Deep cleaning",
    photo: cleanBathroomPhoto,
    fit: "Everything in Standard plus dedicated time for heavy shower-glass mineral descaling, hand-wiped baseboards, door frames, switch plates, vent covers, ceiling fans, and reachable fixtures.",
    pick: "Choose this for a first-time reset or when buildup has settled in. Oven, fridge, cabinet interiors, heavy hand-washed blind slats ($15/set), interior windows, and carpet shampooing are optional add-ons.",
  },
  {
    slug: "move-out-cleaning",
    short: "Move-out",
    name: "Move-in / move-out cleaning",
    photo: emptyHomeResultPhotos[5],
    fit: "Essentials Turnover cleans the empty home: kitchens, bathrooms, edge-to-edge floors, baseboards, dry-dusted blinds, and empty kitchen and bath cabinets, drawers, pantry shelves, and closets inside and out.",
    pick: "For moving out, moving in, or rental turnovers. Add Complete Out-the-Door in 1 click to bundle Inside Fridge ($35), Inside Oven ($45), and Auto-Sized Interior Windows and Tracks ($9/window). We cannot promise a deposit return.",
  },
] as const;

const projectServices: {
  name: string;
  short: string;
  href: string;
  description: string;
  fit: string;
  icon: IconName;
}[] = [
  {
    name: "Office and commercial cleaning",
    short: "commercial",
    href: "/services/commercial-cleaning",
    description:
      "Walkthrough-based cleaning for offices, clinics, behavioral-health and recovery facilities, and commercial spaces on month-to-month terms with no long contracts. Insured crews with certificate of insurance (COI) available on request.",
    fit: "Offices, clinics, recovery residences, retail, and property managers",
    icon: "clipboard",
  },
  {
    name: "Post-construction cleaning",
    short: "post-construction",
    href: "/services/post-construction-cleaning",
    description:
      "Final interior cleaning after new builds, remodels, and tenant improvements. Written scope, handoff dates, and certificate of insurance (COI) available on request.",
    fit: "Builders, remodelers, owners, and project teams",
    icon: "calendar",
  },
];

const serviceSchemaItems = [
  ...services.map((service) => ({ name: service.name, href: serviceLinks[service.slug] })),
  ...projectServices.map((service) => ({ name: service.name, href: service.href })),
];

const specialtyRoutes = [
  {
    href: "/maid-service-fresno",
    meta: "Weekly, bi-weekly, or monthly schedules with zero contracts",
    title: "Recurring maid service in Fresno and Clovis",
    description:
      "Consistent recurring home upkeep with recurring savings after your baseline first visit and all supplies, HEPA vacuums, and dry blind dusting included.",
    cta: "See recurring maid service",
  },
  {
    href: "/apartment-cleaning-fresno",
    meta: "Studios, lofts, condos, and vacant lease turnovers",
    title: "Apartment cleaning in Fresno and Clovis",
    description:
      "Routine maintenance, deep resets, and empty apartment move-out turnovers across Downtown Fresno, River Park, Woodward Park, Campus Pointe, and Clovis.",
    cta: "See apartment cleaning",
  },
  {
    href: "/airbnb-cleaning-fresno",
    meta: "Short-term and 30-to-90-day furnished medical rentals",
    title: "Airbnb and short-term rental cleaning",
    description:
      "Checklist-driven guest turnovers between check-out and check-in across Tower District, Fig Garden, Woodward Park, and Old Town Clovis.",
    cta: "See Airbnb turnover cleaning",
  },
  {
    href: "/pricing",
    meta: "Published flat-rate matrix by bedrooms, baths, and sq ft",
    title: "2026 flat-rate pricing guide",
    description:
      "Compare flat-rate cleaning prices by home size, recurring discounts, Move-Out Essentials vs. Complete Out-the-Door, and flat add-on rates before you book.",
    cta: "See flat-rate pricing by home size",
  },
] as const;

const primaryAreas = serviceAreas.filter((area) =>
  ["fresno", "clovis", "madera"].includes(area.slug),
);

const reviews = ["merle-f", "daumdatta", "joel-s"].map(
  (id) => googleReviews.find((review) => review.id === id)!,
);

export default function ServicesPage() {
  return (
    <div className="site-reference">
      <SiteHero
        title="House cleaning services in Fresno, Clovis, and Madera"
        description="Compare recurring home upkeep, deep-cleaning resets, empty-home move-outs, and walkthrough-scoped commercial or post-construction cleaning across Fresno, Clovis, and Madera."
        photo={homeResultPhotos[0]}
        proof={<ProofRow tone="light" />}
        breadcrumbs={[{ label: "Home", href: "/" }]}
      >
        <div className="site-actions">
          <HomeBookingLink />
          <Suspense
            fallback={
              <Link href="/book-now" className="home-button-secondary">
                Get a quote
              </Link>
            }
          >
            <HomeQuoteLink className="home-button-secondary">Get a quote</HomeQuoteLink>
          </Suspense>
        </div>
        <div className="site-actions">
          <a href="#price" className="home-text-link">
            Compare services
          </a>
          <MarketPhone className="site-hero-phone" location="services_hero" />
        </div>
      </SiteHero>

      <section
        id="price"
        className="ns-section scroll-mt-24"
        aria-labelledby="services-compare-title"
      >
        <span id="compare" className="sr-only" />
        <div className="ns-section-head">
          <div>
            <h2 id="services-compare-title" className="ns-h2">
              Which cleaning fits your home
            </h2>
          </div>
          <Link href="/checklist" className="home-text-link">
            Compare full 45-point checklists
          </Link>
        </div>

        {/* Single Authoritative Comparison Matrix (replaces 4x repeated price soup) */}
        <div
          tabIndex={0}
          role="region"
          aria-labelledby="services-compare-title"
          className="mb-10 overflow-x-auto rounded-lg border border-hairline bg-paper"
        >
          <table className="w-full min-w-164 border-collapse text-left text-base text-ink">
            <caption className="sr-only">
              Comparison of residential cleaning tiers and starting flat-rate floors
            </caption>
            <thead>
              <tr className="border-b border-hairline bg-band-subtle text-sm font-bold text-navy">
                <th scope="col" className="px-5 py-3.5">
                  Service tier
                </th>
                <th scope="col" className="px-4 py-3.5">
                  Starting floor
                </th>
                <th scope="col" className="px-4 py-3.5">
                  Best schedule fit
                </th>
                <th scope="col" className="px-5 py-3.5">
                  Included room scope
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline tabular-nums">
              {comparisonMatrix.map((row) => (
                <tr key={row.tier} className="transition-colors duration-120 hover:bg-band-subtle">
                  <th scope="row" className="px-5 py-4 font-bold text-ink whitespace-nowrap">
                    {row.tier}
                  </th>
                  <td className="px-4 py-4 font-bold text-primary whitespace-nowrap">
                    From {row.floor}
                  </td>
                  <td className="px-4 py-4 text-slate">{row.cadence}</td>
                  <td className="px-5 py-4 text-slate">{row.focus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="service-editorial">
          <div className="se-guide">
            {guides.map((guide) => (
              <article key={guide.slug} className="se-guide-row">
                <figure className="se-guide-media">
                  <div className="se-guide-photo">
                    <Image
                      src={guide.photo.src}
                      alt={guide.photo.alt}
                      fill
                      sizes="(min-width: 1024px) 260px, (min-width: 768px) 240px, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="ns-sr">{guide.photo.caption} - New Star work</figcaption>
                </figure>

                <div className="se-guide-body">
                  <h3>{guide.name}</h3>
                  <p>{guide.fit}</p>
                  <p>{guide.pick}</p>
                  <div className="se-guide-links">
                    <Suspense
                      fallback={
                        <>
                          <Link
                            href={`/services/${guide.slug}?service=${guide.slug}`}
                            data-service-guide-link={guide.slug}
                            data-service-guide-action="details"
                          >
                            {guide.short} details
                          </Link>
                          <Link
                            href={`/services/${guide.slug}?service=${guide.slug}#quote`}
                            data-service-guide-link={guide.slug}
                            data-service-guide-action="quote"
                          >
                            Get a quote
                          </Link>
                        </>
                      }
                    >
                      <ServiceContextLink service={guide.slug}>
                        {guide.short} details
                      </ServiceContextLink>
                      <ServiceContextLink service={guide.slug} quote>
                        Get a quote
                      </ServiceContextLink>
                    </Suspense>
                  </div>
                </div>

                <div className="se-guide-actions">
                  {directBookingUrl ? (
                    <Suspense
                      fallback={
                        <Link href={`/book-now?service=${guide.slug}`} className="home-button">
                          Book online
                        </Link>
                      }
                    >
                      <BookingPortalLink
                        baseUrl={directBookingUrl}
                        service={bookingServiceName(guide.slug)}
                        sourcePage="/services"
                        ctaLocation="services_hub_card"
                        label={`Book ${guide.short.toLowerCase()}`}
                        showIcon={false}
                        className="home-button"
                      />
                    </Suspense>
                  ) : (
                    <Link href={`/book-now?service=${guide.slug}`} className="home-button">
                      Get a quote
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>

        <p className="home-service-notes">
          Every visit brings all professional supplies, color-coded microfiber cloths, HEPA-grade
          vacuums, and dry dusting of reachable blinds and window sills. Oven and fridge interiors,
          interior window glass, reachable window tracks, heavy hand-washed blind slats ($15/set),
          and carpet shampooing are optional add-ons. Cabinet interiors are optional for standard
          and deep cleaning (included when empty on move-out). Price depends on size, condition,
          frequency, and requested work. Laundry, dishes, bed making, organizing, and packing are
          not included.
        </p>

        <SectionActionPair
          useDirectBooking
          priceAnchorHref="/book-now"
          ctaLocation="services_compare"
          phoneLocation="services_compare_phone"
          note="Upfront flat rate, $0 charged today."
        />
      </section>

      <section
        className="border-t border-hairline bg-band-subtle"
        aria-labelledby="services-specialty-title"
      >
        <div className="ns-section">
          <div className="ns-section-head">
            <div>
              <h2 id="services-specialty-title" className="ns-h2">
                Specialty &amp; recurring cleaning in Fresno &amp; Clovis
              </h2>
              <p className="ns-lead">
                Dedicated guides for recurring maid schedules, apartments and condos, short-term
                rental turnovers, and 2026 flat-rate pricing by home size.
              </p>
            </div>
            <Link href="/pricing" className="home-text-link">
              2026 flat-rate pricing guide
            </Link>
          </div>
          <div className="service-editorial">
            <div className="se-specialty-grid">
              {specialtyRoutes.map((item) => (
                <article key={item.href} className="se-specialty-item">
                  <div>
                    <h3>
                      <Link href={item.href}>{item.title}</Link>
                    </h3>
                    <p className="se-specialty-meta mt-1">{item.meta}</p>
                    <p>{item.description}</p>
                  </div>
                  <div>
                    <Link href={item.href} className="se-specialty-link">
                      {item.cta}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-hairline bg-paper">
        <div className="ns-section" aria-labelledby="services-business-title">
          <div className="ns-section-head">
            <div>
              <h2 id="services-business-title" className="ns-h2">
                For offices, facilities, and job sites
              </h2>
              <p className="ns-lead">
                Walkthrough or photo review first, written task list and price before we start.
                Month-to-month terms with no long contracts, insured crews, and certificate of
                insurance (COI) available on request.
              </p>
            </div>
          </div>
          <div className="site-directory site-directory-cards site-directory-two">
            {projectServices.map((service) => (
              <article key={service.href}>
                <span className="site-card-icon">
                  <Icon name={service.icon} />
                </span>
                <h3>
                  <Link href={service.href}>{service.name}</Link>
                </h3>
                <p>{service.description}</p>
                <p className="site-card-meta">{service.fit}</p>
                <Link href={service.href} className="home-text-link">
                  See {service.short} details
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <HowItWorks priceHref="/book-now#price" />

      <section className="border-t border-hairline bg-paper" aria-labelledby="services-reviews-title">
        <div className="ns-section">
          <div className="ns-section-head">
            <div>
              <h2 id="services-reviews-title" className="ns-h2">
                What Fresno and Clovis homeowners say
              </h2>
            </div>
            <GoogleRating prominent />
          </div>
          <ReviewCards reviews={reviews} lead />
          <SectionActionPair
            useDirectBooking
            priceAnchorHref="/book-now"
            ctaLocation="services_reviews"
            phoneLocation="services_reviews_phone"
            note="Insured local crews serving Fresno, Clovis, and Madera."
          />
        </div>
      </section>

      <section
        className="border-t border-hairline bg-band-subtle"
        aria-labelledby="services-areas-title"
      >
        <div className="ns-section">
          <div className="ns-section-head">
            <div>
              <h2 id="services-areas-title" className="ns-h2">
                Service areas near you
              </h2>
              <p className="ns-lead">
                Serving Fresno, Clovis, Madera, and nearby Fresno neighborhoods including North
                Fresno, Woodward Park, Fig Garden, and Tower District.
              </p>
            </div>
            <Link href="/service-areas" className="home-text-link">
              All service areas
            </Link>
          </div>
          <div className="divide-y divide-hairline border-y border-hairline">
            {primaryAreas.map((area) => (
              <Link
                key={area.slug}
                href={`/cleaning-services-${area.slug}`}
                className="flex min-h-18 flex-wrap items-baseline justify-between gap-2 py-5 text-navy transition-colors duration-120 hover:text-ink"
              >
                <strong className="text-xl font-bold">{area.name}</strong>
                <span className="text-sm text-slate">{area.county}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PriceCtaBand
        photo={homeResultPhotos[1]}
        line="Pick the cleaning tier and your home size to see your confirmed flat rate online, with $0 charged today."
        phoneLocation="services_cta"
      />

      <BreadcrumbSchema
        items={[
          { name: "Home", url: siteUrl },
          { name: "Services", url: `${siteUrl}/services` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "New Star Cleaning services",
            itemListElement: serviceSchemaItems.map((service, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: service.name,
              url: `${siteUrl}${service.href}`,
            })),
          }),
        }}
      />
    </div>
  );
}
