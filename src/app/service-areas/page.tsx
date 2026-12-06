import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import Link from "next/link";
import { Suspense } from "react";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import HomeBookingLink from "@/components/HomeBookingLink";
import MapEmbed from "@/components/MapEmbed";
import ProofRow from "@/components/ProofRow";
import SectionActionPair from "@/components/SectionActionPair";
import SiteHero from "@/components/SiteHero";
import HomeQuoteLink from "@/components/HomeQuoteLink";
import MarketPhone from "@/components/MarketPhone";
import MarketAreas, { ServiceAreasSchema } from "@/components/MarketAreas";
import { bathroomResultPhotos } from "@/lib/realWorkPhotos";

const siteUrl = "https://newstarcleaning.com";
const description =
  "Local house cleaners serving Fresno, Clovis, Madera, North Fresno, Woodward Park, Fig Garden, and Tower District. Check upfront pricing online.";

export const metadata: Metadata = {
  title: "House Cleaning Service Areas",
  description,
  alternates: { canonical: "/service-areas" },
  ...socialMetadata({
    title: "House Cleaning Service Areas | New Star Cleaning",
    description,
    url: `${siteUrl}/service-areas`,
  }),
};

export default function ServiceAreasPage() {
  return (
    <div className="site-reference">
      <SiteHero
        title="House cleaning across Fresno, Clovis and Madera"
        description="Pick your city or Fresno neighborhood for local pricing, housing notes, and open arrival windows. Supplies, HEPA vacuums, and dry blind dusting are included on every visit."
        photo={bathroomResultPhotos[1]}
        proof={<ProofRow tone="light" />}
        breadcrumbs={[{ label: "Home", href: "/" }]}
      >
        <div className="site-actions">
          <HomeBookingLink />
          <Suspense fallback={null}>
            <HomeQuoteLink className="home-button-secondary">
              Check your price
            </HomeQuoteLink>
          </Suspense>
        </div>
        <div className="site-actions">
          <a href="#cities" className="home-text-link">
            Browse local areas
          </a>
          <MarketPhone className="site-hero-phone" location="areas_hero" />
        </div>
      </SiteHero>

      <MarketAreas directory />

      <section
        className="border-y border-[#E0E4EA] bg-[#F1F3F5]"
        aria-labelledby="service-areas-map-title"
      >
        <div className="site-section">
          <div className="grid gap-8 lg:grid-cols-[7fr_5fr] lg:items-start lg:gap-12">
            <div className="site-copy">
              <p className="text-sm text-[#525D6E]">Active Fresno-area routes</p>
              <h2 id="service-areas-map-title" className="ns-h2 mt-2">
                Serving Fresno, Clovis and Madera
              </h2>
              <p className="site-intro">
                Our local crews dispatch daily across Fresno (93720, 93730,
                93711, 93704, 93727, 93728), Clovis (93611, 93612, 93619), and
                planned Madera routes including Tesoro Viejo, Riverstone, and
                Madera Ranchos (93636, 93637).
              </p>
              <dl className="mt-6 grid gap-4 border-t border-[#E0E4EA] pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-sm font-bold text-[#111927]">
                    Local housing stock we clean daily
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#525D6E]">
                    Single-story ranch homes in Old Fig Garden and Madera
                    Ranchos, two-story Clovis Unified tract layouts in Harlan
                    Ranch and Loma Vista, Woodward Park estates, and Tower
                    District bungalows and apartments.
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-bold text-[#111927]">
                    Upfront pricing floors
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#525D6E] tabular-nums">
                    Standard cleaning from $165, deep cleaning from $235, and
                    empty-home move-in/move-out cleaning from $325.
                  </dd>
                </div>
              </dl>
              <div className="site-links mt-6">
                <Link href="/pricing" className="home-text-link">
                  2026 flat-rate pricing guide
                </Link>
                <Link href="/checklist" className="home-text-link">
                  Compare room-by-room checklists
                </Link>
                <Link
                  href="/blog/house-cleaning-cost-fresno"
                  className="home-text-link"
                >
                  2026 Fresno and Clovis pricing guide
                </Link>
                <Link
                  href="/blog/house-cleaning-cost-clovis"
                  className="home-text-link"
                >
                  2026 Clovis pricing guide
                </Link>
                <Link href="/maid-service-fresno" className="home-text-link">
                  Recurring maid service in Fresno and Clovis
                </Link>
                <Link
                  href="/apartment-cleaning-fresno"
                  className="home-text-link"
                >
                  Apartment cleaning in Fresno and Clovis
                </Link>
                <Link href="/airbnb-cleaning-fresno" className="home-text-link">
                  Airbnb and short-term rental turnover cleaning
                </Link>
              </div>
            </div>
            <div className="overflow-hidden rounded-[14px] border border-[#E0E4EA] bg-white">
              <MapEmbed showAreasLink={false} />
            </div>
          </div>
          <SectionActionPair
            useDirectBooking
            priceAnchorHref="/book-now"
            ctaLocation="service_areas_routes"
            phoneLocation="service_areas_routes_phone"
            note="Upfront flat rate, $0 charged today."
          />
        </div>
      </section>

      <section aria-labelledby="service-areas-address-title">
        <div className="site-section">
          <div className="grid gap-8 rounded-[14px] border border-[#E0E4EA] bg-white p-6 sm:p-10 lg:grid-cols-[7fr_5fr] lg:items-center">
            <div>
              <h2 id="service-areas-address-title">
                Not sure if we cover your street?
              </h2>
              <p className="site-intro">
                Text us your address and preferred date, and we&apos;ll confirm
                route coverage and your flat-rate price before anything is
                booked.
              </p>
            </div>
            <div className="site-actions lg:justify-end">
              <MarketPhone
                text
                label="Text our Fresno team"
                className="inline-flex min-h-[52px] items-center justify-center rounded-[10px] bg-[#E5A524] px-5 text-base font-bold text-[#111927] transition-transform duration-150 active:scale-[0.985]"
              />
              <Suspense
                fallback={
                  <Link href="/book-now" className="home-button-secondary">
                    Check your ZIP price
                  </Link>
                }
              >
                <HomeQuoteLink className="home-button-secondary">
                  Check your ZIP price
                </HomeQuoteLink>
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: siteUrl },
          { name: "Service Areas", url: `${siteUrl}/service-areas` },
        ]}
      />
      <ServiceAreasSchema />
    </div>
  );
}

