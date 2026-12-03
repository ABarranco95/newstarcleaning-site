import type { Metadata } from "next";
import Image from "next/image";
import { socialMetadata } from "@/lib/socialMeta";
import Link from "next/link";
import { Suspense } from "react";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import SiteHero from "@/components/SiteHero";
import HomeQuoteLink from "@/components/HomeQuoteLink";
import ServiceContextLink from "@/components/ServiceContextLink";
import BookingPortalLink from "@/components/BookingPortalLink";
import GoogleRating from "@/components/GoogleRating";
import HomeBookingLink from "@/components/HomeBookingLink";
import HowItWorks from "@/components/HowItWorks";
import MarketPhone from "@/components/MarketPhone";
import PhotoStrip from "@/components/PhotoStrip";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
import {
  cleanBathroomPhoto,
  emptyHomeResultPhotos,
  homeResultPhotos,
} from "@/lib/realWorkPhotos";
import { googleReviews } from "@/lib/googleReviews";
import { serviceAreas } from "@/lib/serviceAreas";
import { services } from "@/lib/services";
import { bookingServiceName } from "@/lib/homeQuoteContext";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";

import "@/components/service-editorial.css";

const siteUrl = "https://newstarcleaning.com";
const directBookingUrl = resolveDirectBookingUrl();
const renderedTitle = "Cleaning Services in Fresno & Clovis | New Star Cleaning";
const metaDescription =
  "Compare standard ($165+), deep ($235+), move-out ($325+), commercial, and post-construction cleaning across Fresno, Clovis, and Madera. Book online.";

export const metadata: Metadata = {
  title: { absolute: renderedTitle },
  description: metaDescription,
  alternates: { canonical: "/services" },
  ...socialMetadata({
    title: renderedTitle,
    description: metaDescription,
    url: `${siteUrl}/services`,
  }),
};

const serviceLinks = {
  "standard-cleaning": "/services/standard-cleaning",
  "deep-cleaning": "/services/deep-cleaning",
  "move-out-cleaning": "/services/move-out-cleaning",
} as const;

const residentialTiers = [
  {
    slug: "standard-cleaning" as const,
    tierLabel: "Residential upkeep",
    short: "Standard",
    name: "Standard & recurring house cleaning",
    startingAt: "From $165",
    scope:
      "Kitchen counters, stovetop, microwave interior when empty, scrubbed sinks, sanitized bathrooms, accessible dusting, and vacuumed or mopped floors.",
    fit: "Built for already-maintained homes in Fresno, Clovis, and Madera on a weekly, bi-weekly, monthly, or one-time schedule.",
  },
  {
    slug: "deep-cleaning" as const,
    tierLabel: "Residential reset",
    short: "Deep",
    name: "Deep house cleaning",
    startingAt: "From $235",
    scope:
      "Everything in standard cleaning plus focused scrubbing for shower glass and tile buildup, hand-wiped baseboards, door frames, switch plates, vent covers, reachable ceiling fans, and floor edges.",
    fit: "Built for first-time visits, seasonal resets, or homes with mineral scale and settled dust that routine upkeep misses.",
  },
  {
    slug: "move-out-cleaning" as const,
    tierLabel: "Empty-home turnover",
    short: "Move-out",
    name: "Move-in & move-out cleaning",
    startingAt: "From $325",
    scope:
      "Full empty-home deep clean across kitchens, bathrooms, baseboards, trim, reachable blinds, and edge-to-edge floors, plus wiping inside every cleared cabinet, drawer, vanity, and closet.",
    fit: "Built for vacant houses, apartments, escrow closings, and landlord unit turns. Inside oven and empty fridge are optional add-ons.",
  },
];

const businessTiers = [
  {
    tierLabel: "Commercial janitorial",
    short: "commercial",
    name: "Office & commercial cleaning",
    href: "/services/commercial-cleaning",
    quoteHref: "/commercial-quote?service=Office%20%2F%20commercial%20cleaning&source=services_hub",
    startingAt: "Walkthrough flat quote",
    scope:
      "Offices, clinics, behavioral-health and recovery residences, retail storefronts, and property-management common areas. Runs month-to-month, no long contracts, with a written room-by-room task list.",
    fit: "Liability insured, certificate of insurance (COI) available on request. Start with one paid visit first.",
  },
  {
    tierLabel: "Construction handoff",
    short: "post-construction",
    name: "Post-construction cleaning",
    href: "/services/post-construction-cleaning",
    quoteHref: "/commercial-quote?service=Post-construction%20cleaning&source=services_hub",
    startingAt: "Walkthrough flat quote",
    scope:
      "Final interior drywall dust removal across vents, trim, doors, baseboards, cleared cabinets, fixtures, restrooms, reachable interior glass, and finished floors once dusty trades wrap up.",
    fit: "Built for general contractors, custom home builders, remodelers, and tenant improvements. Liability insured, COI available on request.",
  },
];

const comparisonRows = [
  {
    name: "Standard & recurring",
    pricing: "From $165 flat",
    bestFor: "Maintained homes (weekly, bi-weekly, monthly, or one-time)",
    included: "Kitchen, bathrooms, dusting, accessible glass, floors, empty microwave",
  },
  {
    name: "Deep cleaning",
    pricing: "From $235 flat",
    bestFor: "First-time visits, seasonal resets, visible buildup",
    included: "Standard scope plus shower buildup, baseboards, door frames, vents, fans",
  },
  {
    name: "Move-in / move-out",
    pricing: "From $325 flat",
    bestFor: "Vacant homes, apartments, escrow closings, lease turns",
    included: "Deep scope plus inside cleared cabinets, drawers, vanities, and closets",
  },
  {
    name: "Office & commercial",
    pricing: "Walkthrough proposal",
    bestFor: "Offices, clinics, recovery residences, retail, common areas",
    included: "Month-to-month, no long contracts; written scope; COI available on request",
  },
  {
    name: "Post-construction",
    pricing: "Walkthrough proposal",
    bestFor: "New builds, remodels, commercial tenant improvements",
    included: "Fine dust capture, cleared cabinets, fixtures, finished floors; COI ready",
  },
];

const serviceSchemaItems = [
  ...services.map((service) => ({ name: service.name, href: serviceLinks[service.slug] })),
  ...businessTiers.map((service) => ({ name: service.name, href: service.href })),
];

const primaryAreas = serviceAreas.filter((area) =>
  ["fresno", "clovis", "madera"].includes(area.slug),
);

const reviews = ["merle-f", "daumdatta", "joel-s"].map(
  (id) => googleReviews.find((review) => review.id === id)!,
);

const hubWorkPhotos = [
  homeResultPhotos[2],
  cleanBathroomPhoto,
  emptyHomeResultPhotos[5],
  homeResultPhotos[1],
];

export default function ServicesPage() {
  return (
    <div className="site-reference">
      <SiteHero
        eyebrow="Fresno, Clovis & Madera cleaning services"
        title="House and commercial cleaning services in Fresno, Clovis & Madera"
        description="Compare flat-rate residential tiers starting at $165 standard, $235 deep, and $325 empty-home move-out, plus walkthrough-scoped commercial and post-construction cleaning."
        visual={
          <figure className="site-hero-photo" data-work-photo="hero">
            <div className="site-hero-photo-frame">
              <Image
                src={homeResultPhotos[0].src}
                alt={homeResultPhotos[0].alt}
                fill
                priority
                fetchPriority="high"
                sizes="(min-width: 1024px) 520px, 348px"
              />
            </div>
          </figure>
        }
        proof={<ProofRow tone="light" />}
        breadcrumbs={[{ label: "New Star", href: "/" }]}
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
          <a href="#compare" className="home-text-link min-h-[44px] min-w-[44px] inline-flex items-center">
            Compare all 5 services
          </a>
          <MarketPhone className="site-hero-phone" location="services_hero" />
        </div>
      </SiteHero>

      <section
        id="compare"
        className="ns-section scroll-mt-24"
        aria-labelledby="services-compare-title"
      >
        <div className="ns-section-head">
          <div>
            <p className="ns-kicker">Published starting floors and walkthrough proposals</p>
            <h2 id="services-compare-title" className="ns-h2">
              Which cleaning service fits your property?
            </h2>
          </div>
          <Link href="/checklist" className="home-text-link min-h-[44px] min-w-[44px] inline-flex items-center">
            View 45-point checklist
          </Link>
        </div>

        <div className="service-editorial">
          <div className="se-matrix">
            {residentialTiers.map((tier) => (
              <article key={tier.slug} className="se-matrix-row">
                <div className="se-matrix-head">
                  <p className="se-matrix-tier">{tier.tierLabel}</p>
                  <h3>
                    <Link
                      href={`/services/${tier.slug}`}
                      className="inline-flex min-h-[44px] items-center hover:text-navy hover:underline hover:underline-offset-4"
                    >
                      {tier.name}
                    </Link>
                  </h3>
                  <p className="se-matrix-price">{tier.startingAt}</p>
                </div>
                <div className="se-matrix-scope">
                  <p>{tier.scope}</p>
                  <p>{tier.fit}</p>
                  <div className="se-matrix-links mt-3">
                    <Suspense
                      fallback={
                        <>
                          <Link
                            href={`/services/${tier.slug}?service=${tier.slug}`}
                            data-service-guide-link={tier.slug}
                            data-service-guide-action="details"
                          >
                            {tier.short} details
                          </Link>
                          <Link
                            href={`/services/${tier.slug}?service=${tier.slug}#quote`}
                            data-service-guide-link={tier.slug}
                            data-service-guide-action="quote"
                          >
                            Get a quote
                          </Link>
                        </>
                      }
                    >
                      <ServiceContextLink service={tier.slug}>
                        {tier.short} details
                      </ServiceContextLink>
                      <ServiceContextLink service={tier.slug} quote>
                        Get a quote
                      </ServiceContextLink>
                    </Suspense>
                  </div>
                </div>
                <div className="se-matrix-actions">
                  {directBookingUrl ? (
                    <Suspense
                      fallback={
                        <Link href={`/book-now?service=${tier.slug}`} className="home-button">
                          Book {tier.short.toLowerCase()}
                        </Link>
                      }
                    >
                      <BookingPortalLink
                        baseUrl={directBookingUrl}
                        service={bookingServiceName(tier.slug)}
                        sourcePage="/services"
                        ctaLocation="services_hub_card"
                        label={`Book ${tier.short.toLowerCase()}`}
                        showIcon={false}
                        className="home-button"
                      />
                    </Suspense>
                  ) : (
                    <Link href={`/book-now?service=${tier.slug}`} className="home-button">
                      Get a quote
                    </Link>
                  )}
                </div>
              </article>
            ))}

            {businessTiers.map((tier) => (
              <article key={tier.href} className="se-matrix-row">
                <div className="se-matrix-head">
                  <p className="se-matrix-tier">{tier.tierLabel}</p>
                  <h3>
                    <Link
                      href={tier.href}
                      className="inline-flex min-h-[44px] items-center hover:text-navy hover:underline hover:underline-offset-4"
                    >
                      {tier.name}
                    </Link>
                  </h3>
                  <p className="se-matrix-price">{tier.startingAt}</p>
                </div>
                <div className="se-matrix-scope">
                  <p>{tier.scope}</p>
                  <p>{tier.fit}</p>
                  <div className="se-matrix-links mt-3">
                    <Link href={tier.href}>See {tier.short} details</Link>
                    <Link href={tier.quoteHref}>Request walkthrough</Link>
                  </div>
                </div>
                <div className="se-matrix-actions">
                  <Link href={tier.quoteHref} className="home-button-secondary">
                    Request walkthrough
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div
            className="mt-8 se-ledger-wrap overflow-x-auto"
            tabIndex={0}
            role="region"
            aria-label="Services comparison table"
          >
            <table className="se-ledger">
              <caption className="sr-only">
                Comparison of New Star Cleaning residential and commercial services
              </caption>
              <thead>
                <tr>
                  <th scope="col">Service</th>
                  <th scope="col">Pricing model</th>
                  <th scope="col">Best fit</th>
                  <th scope="col">Included highlights</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.name}>
                    <th scope="row">{row.name}</th>
                    <td data-label="Pricing model" className="font-bold text-navy tabular-nums">
                      {row.pricing}
                    </td>
                    <td data-label="Best fit">{row.bestFor}</td>
                    <td data-label="Included highlights">{row.included}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="home-service-notes mt-6">
          Oven and fridge interiors, interior window glass, reachable window tracks, and carpet
          shampooing are optional add-ons. Cabinet interiors are optional for standard and deep
          cleaning and included when empty on move-out. Price depends on home size, condition,
          frequency, and requested work. Laundry, dishes, bed making, organizing, and packing are
          not included.
        </p>
      </section>

      <section className="site-muted" aria-labelledby="services-work-title">
        <div className="ns-section">
          <div className="ns-section-head">
            <div>
              <p className="ns-kicker">Real New Star residential appointments</p>
              <h2 id="services-work-title" className="ns-h2">
                Recent work across Fresno, Clovis &amp; Madera
              </h2>
            </div>
            <Link href="/our-work" className="home-text-link min-h-[44px] min-w-[44px] inline-flex items-center">
              See more real work
            </Link>
          </div>
          <PhotoStrip photos={hubWorkPhotos} />
        </div>
      </section>

      <div className="bg-white [&_.site-muted]:bg-white">
        <HowItWorks priceHref="/book-now#price" />
      </div>

      <section className="site-muted" aria-labelledby="services-reviews-title">
        <div className="ns-section">
          <div className="ns-section-head">
            <div>
              <h2 id="services-reviews-title" className="ns-h2">
                What customers say
              </h2>
            </div>
            <GoogleRating prominent />
          </div>
          <ReviewCards reviews={reviews} lead />
        </div>
      </section>

      <section aria-labelledby="services-areas-title">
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
            <Link
              href="/service-areas"
              className="home-text-link min-h-[44px] min-w-[44px] inline-flex items-center"
            >
              All service areas
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {primaryAreas.map((area) => (
              <Link
                key={area.slug}
                href={`/cleaning-services-${area.slug}`}
                className="flex min-h-20 flex-col justify-center gap-2 border-t border-hairline py-4 text-navy hover:underline hover:underline-offset-4"
              >
                <strong className="text-base font-bold lg:text-lg">{area.name}</strong>
                <span className="text-sm text-slate">{area.county}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ns-moon-haze-stage" aria-labelledby="services-closing-title">
        <div className="relative z-10 mx-auto max-w-[1200px] px-5 md:px-8 lg:px-10">
          <div className="rounded-[14px] border border-hairline bg-paper p-6 text-ink lg:p-8">
            <div className="site-split items-center">
              <div>
                <p className="ns-kicker">Standard $165, Deep $235, Move-Out $325</p>
                <h2 id="services-closing-title" className="mt-2">
                  See your price before booking
                </h2>
                <p className="site-intro">
                  Choose your residential tier and home size to see your flat rate online, or
                  request a commercial walkthrough across Fresno, Clovis, and Madera. $0 charged
                  today. Free cancel or reschedule up to 24 hours before (50% after).
                </p>
              </div>
              <div className="site-actions">
                <HomeBookingLink placement="hero" />
                <Suspense
                  fallback={
                    <Link href="/book-now" className="home-button-secondary">
                      Get a quote
                    </Link>
                  }
                >
                  <HomeQuoteLink className="home-button-secondary">Get a quote</HomeQuoteLink>
                </Suspense>
                <Link
                  href="/commercial-quote"
                  className="home-text-link min-h-[44px] min-w-[44px] inline-flex items-center"
                >
                  Commercial walkthrough
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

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
