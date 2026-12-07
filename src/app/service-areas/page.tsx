import Image from "next/image";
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
import { business } from "@/lib/business";
import { bathroomResultPhotos, homeResultPhotos } from "@/lib/realWorkPhotos";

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

const corridorGuideLinks = [
  { href: "/pricing", label: "2026 flat-rate pricing by home size" },
  { href: "/checklist", label: "Compare room-by-room checklists" },
  {
    href: "/blog/house-cleaning-cost-fresno",
    label: "2026 Fresno and Clovis pricing guide",
  },
  {
    href: "/blog/house-cleaning-cost-clovis",
    label: "2026 Clovis pricing guide",
  },
  {
    href: "/maid-service-fresno",
    label: "Recurring maid service in Fresno and Clovis",
  },
  {
    href: "/apartment-cleaning-fresno",
    label: "Apartment cleaning in Fresno and Clovis",
  },
  {
    href: "/airbnb-cleaning-fresno",
    label: "Airbnb and short-term rental turnover cleaning",
  },
] as const;

export default function ServiceAreasPage() {
  const closingPhoto = homeResultPhotos[0];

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
          <Suspense
            fallback={
              <Link href="/book-now" className="home-button-secondary">
                Check your price
              </Link>
            }
          >
            <HomeQuoteLink className="home-button-secondary">
              Check your price
            </HomeQuoteLink>
          </Suspense>
        </div>
        <div className="site-actions">
          <a href="#cities" className="home-text-link">
            Browse local corridors
          </a>
          <MarketPhone className="site-hero-phone" location="areas_hero" />
        </div>
      </SiteHero>

      <MarketAreas directory />

      <section
        className="border-y border-hairline bg-band-subtle"
        aria-labelledby="service-areas-map-title"
      >
        <div className="site-section">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="site-copy lg:col-span-6 lg:sticky lg:top-28 lg:self-start">
              <h2 id="service-areas-map-title" className="ns-h2">
                Daily dispatch across Fresno, Clovis and Madera
              </h2>
              <p className="site-intro">
                Our local crews dispatch daily across Fresno (93720, 93730,
                93711, 93704, 93727, 93728), Clovis (93611, 93612, 93619), and
                planned Madera routes along Highway 41 and Avenue 12 including
                Tesoro Viejo, Riverstone, and Madera Ranchos (93636, 93637).
              </p>
              <dl className="mt-6 grid gap-6 border-t border-hairline pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-sm font-bold text-ink">
                    Local housing stock we clean daily
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-slate">
                    Single-story ranch homes in Old Fig Garden and Madera
                    Ranchos, two-story Clovis Unified tract layouts in Harlan
                    Ranch and Loma Vista, Woodward Park estates, and Tower
                    District bungalows and apartments.
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-bold text-ink">
                    Upfront pricing floors
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-slate tabular-nums">
                    Standard cleaning from $165, deep cleaning from $235, and
                    empty-home move-in or move-out cleaning from $325, with $0
                    charged today.
                  </dd>
                </div>
              </dl>
              <SectionActionPair
                useDirectBooking
                priceAnchorHref="/book-now"
                ctaLocation="service_areas_routes"
                phoneLocation="service_areas_routes_phone"
                note="Upfront flat rate, $0 charged today."
              />
            </div>

            <div className="min-w-0 lg:col-span-6">
              <MapEmbed showAreasLink={false} />
              <div className="mt-8 border-t border-hairline pt-6">
                <h3 className="text-base font-bold text-ink">
                  Local pricing and property guides
                </h3>
                <ul className="mt-3 divide-y divide-hairline border-y border-hairline">
                  {corridorGuideLinks.map((guide) => (
                    <li key={guide.href}>
                      <Link
                        href={guide.href}
                        className="flex min-h-12 items-center py-2 text-base font-bold text-navy underline-offset-4 hover:underline"
                      >
                        {guide.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="ns-moon-haze"
        aria-labelledby="service-areas-address-title"
      >
        <div className="home-wrap">
          <div className="ns-closing-sheet grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <figure
              data-work-photo="detail"
              className="m-0 min-w-0 lg:col-span-5"
            >
              <div className="site-price-band-frame">
                <Image
                  src={closingPhoto.src}
                  alt={closingPhoto.alt}
                  fill
                  sizes="(min-width: 1024px) 480px, 100vw"
                />
              </div>
            </figure>
            <div className="min-w-0 lg:col-span-7">
              <h2 id="service-areas-address-title">
                Not sure if we cover your street?
              </h2>
              <p className="site-intro">
                Check your ZIP code online for an upfront flat rate with $0
                charged today, or call or text our local Fresno team with your
                address and preferred date.
              </p>
              <div className="site-actions">
                <Suspense
                  fallback={
                    <Link href="/book-now" className="home-button">
                      Check your ZIP price
                    </Link>
                  }
                >
                  <HomeQuoteLink className="home-button">
                    Check your ZIP price
                  </HomeQuoteLink>
                </Suspense>
                <MarketPhone
                  location="areas_closing_phone"
                  className="home-button-secondary tabular-nums"
                />
                <MarketPhone
                  text
                  location="areas_closing_sms"
                  label={`Text ${business.phoneDisplay}`}
                  className="home-text-link tabular-nums"
                />
              </div>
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


