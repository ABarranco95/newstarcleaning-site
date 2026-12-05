import type { Metadata } from "next";
import Image from "next/image";
import { socialMetadata } from "@/lib/socialMeta";
import Link from "next/link";
import { Suspense } from "react";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import SiteHero from "@/components/SiteHero";
import HomeQuoteLink from "@/components/HomeQuoteLink";
import BookingPortalLink from "@/components/BookingPortalLink";
import GoogleRating from "@/components/GoogleRating";
import HowItWorks from "@/components/HowItWorks";
import MarketPhone from "@/components/MarketPhone";
import PhotoStrip from "@/components/PhotoStrip";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
import UnifiedPriceEstimator from "@/components/UnifiedPriceEstimator";
import {
  bathroomResultPhotos,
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
    fit: "Good fit for homes in Fresno, Clovis, and Madera that already stay picked up and want weekly, bi-weekly, monthly, or one-time care.",
  },
  {
    slug: "deep-cleaning" as const,
    tierLabel: "Residential reset",
    short: "Deep",
    name: "Deep house cleaning",
    startingAt: "From $235",
    scope:
      "Kitchens, bathrooms, dusting, and floors plus extra scrubbing on shower glass and tile buildup, hand-wiped baseboards, door frames, switch plates, vent covers, ceiling fans, and floor edges.",
    fit: "Best for first-time visits, seasonal catch-up cleans, or homes with hard-water scale and settled dust.",
  },
  {
    slug: "move-out-cleaning" as const,
    tierLabel: "Empty-home turnover",
    short: "Move-out",
    name: "Move-in & move-out cleaning",
    startingAt: "From $325",
    scope:
      "Full empty-home deep clean across kitchens, bathrooms, baseboards, trim, reachable blinds, and edge-to-edge floors, plus wiping inside every cleared cabinet, drawer, vanity, and closet.",
    fit: "For empty houses, apartments, escrow closings, and rental turns. Inside the oven and empty refrigerator are optional add-ons.",
  },
];

const businessTiers = [
  {
    tierLabel: "Commercial janitorial",
    short: "commercial",
    name: "Office & commercial cleaning",
    href: "/services/commercial-cleaning",
    quoteHref: "/commercial-quote?service=Office%20%2F%20commercial%20cleaning&source=services_hub",
    startingAt: "Custom written quote",
    scope:
      "Offices, clinics, recovery residences, retail storefronts, and property-management common areas. Quoted from your square footage and scope or a quick site walk, month-to-month, no long contracts.",
    fit: "Insured with a certificate of insurance (COI) available on request. Start with one paid visit first.",
  },
  {
    tierLabel: "Construction handoff",
    short: "post-construction",
    name: "Post-construction cleaning",
    href: "/services/post-construction-cleaning",
    quoteHref: "/commercial-quote?service=Post-construction%20cleaning&source=services_hub",
    startingAt: "Custom written quote",
    scope:
      "Final interior drywall dust removal across vents, trim, doors, baseboards, cleared cabinets, fixtures, restrooms, reachable interior glass, and finished floors once dusty trades finish.",
    fit: "For general contractors, custom builders, remodelers, and tenant improvements. Insured, COI available on request.",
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
  bathroomResultPhotos[1],
];

export default function ServicesPage() {
  return (
    <div className="site-reference">
      <SiteHero
        eyebrow="Residential & commercial cleaning"
        title="House and commercial cleaning services in Fresno, Clovis & Madera"
        description="Upfront flat rates for homes, plus written quotes for offices and post-construction cleanups. Set your home size to see your exact total."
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
        breadcrumbs={[
          { label: "New Star", href: "/" },
          { label: "Services", href: "/services" },
        ]}
      >
        <UnifiedPriceEstimator
          id="price"
          directBookingUrl={directBookingUrl}
          source="organic_services_hub_price"
        />
        <div className="site-actions">
          <a href="#compare" className="home-text-link min-h-[44px] min-w-[44px] inline-flex items-center">
            Compare all 5 services
          </a>
          <Suspense
            fallback={
              <Link href="/book-now" className="home-text-link min-h-[44px] min-w-[44px] inline-flex items-center">
                Get a quote
              </Link>
            }
          >
            <HomeQuoteLink className="home-text-link min-h-[44px] min-w-[44px] inline-flex items-center">
              Get a quote
            </HomeQuoteLink>
          </Suspense>
          <MarketPhone className="site-hero-phone" location="services_hero" />
        </div>
      </SiteHero>

      <section className="site-muted" aria-labelledby="services-reviews-title">
        <div className="ns-section">
          <div className="ns-section-head">
            <div>
              <h2 id="services-reviews-title" className="ns-h2">
                What customers say
              </h2>
            </div>
            <GoogleRating prominent showClientProof />
          </div>
          <ReviewCards reviews={reviews} lead />
        </div>
      </section>

      <section
        id="compare"
        className="ns-section scroll-mt-24"
        aria-labelledby="services-compare-title"
      >
        <div className="ns-section-head">
          <div>
            <p className="ns-kicker">Residential and commercial options</p>
            <h2 id="services-compare-title" className="ns-h2">
              Compare our five cleaning services
            </h2>
          </div>
          <Link href="/checklist" className="home-text-link min-h-[44px] min-w-[44px] inline-flex items-center">
            View 40-point checklist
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
                    <Link
                      href={`/services/${tier.slug}`}
                      data-service-guide-link={tier.slug}
                      data-service-guide-action="details"
                    >
                      {tier.short} details
                    </Link>
                    <Link
                      href={`/services/${tier.slug}#quote`}
                      data-service-guide-link={tier.slug}
                      data-service-guide-action="quote"
                    >
                      Get a quote
                    </Link>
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
                  </div>
                </div>
                <div className="se-matrix-actions">
                  <Link href={tier.quoteHref} className="home-button-secondary">
                    Request a quote
                  </Link>
                </div>
              </article>
            ))}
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
              <p className="ns-kicker">Completed local home cleanings</p>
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

      <section className="site-muted" aria-labelledby="services-areas-title">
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
                <p className="ns-kicker">Fresno, Clovis, Tesoro Viejo &amp; Riverstone</p>
                <h2 id="services-closing-title" className="mt-2">
                  Check your price and book online
                </h2>
                <p className="site-intro">
                  Set your home size to see your flat rate online, or request a
                  written commercial quote in Fresno, Clovis, and Madera. $0 charged today, with
                  free cancellation up to 24 hours before your visit (50% after).
                </p>
              </div>
              <div className="site-actions">
                {directBookingUrl ? (
                  <Suspense
                    fallback={
                      <a href="#price" className="home-button">
                        See your price
                      </a>
                    }
                  >
                    <BookingPortalLink
                      baseUrl={directBookingUrl}
                      sourcePage="/services"
                      ctaLocation="services_closing_band"
                      sessionHome
                      label="Book online at your price"
                      showIcon={false}
                      className="home-button"
                    />
                  </Suspense>
                ) : (
                  <a href="#price" className="home-button">
                    See your price
                  </a>
                )}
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
                  Request a commercial quote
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
