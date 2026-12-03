import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FaqList from "@/components/FaqList";
import HomeBookingLink from "@/components/HomeBookingLink";
import HomeQuoteLink from "@/components/HomeQuoteLink";
import MapEmbed from "@/components/MapEmbed";
import MarketAreas, { ServiceAreasSchema } from "@/components/MarketAreas";
import MarketPhone from "@/components/MarketPhone";
import ProofRow from "@/components/ProofRow";
import { FaqSchema } from "@/components/SchemaMarkup";
import SiteHero from "@/components/SiteHero";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { business } from "@/lib/business";
import { bathroomResultPhotos } from "@/lib/realWorkPhotos";
import { socialMetadata } from "@/lib/socialMeta";

const siteUrl = "https://newstarcleaning.com";
const pageTitle = "Fresno, Clovis & Madera Service Areas | New Star Cleaning";
const pageDescription =
  "Check New Star Cleaning route coverage across Fresno, Clovis, and Madera ZIP codes, neighborhoods, and arrival windows. Upfront flat rates from $165.";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: "/service-areas" },
  ...socialMetadata({
    title: pageTitle,
    description: pageDescription,
    url: `${siteUrl}/service-areas`,
  }),
};

const coverageRows = [
  {
    market: "Fresno (Home base)",
    zips: "93711, 93720, 93727, 93728, 93730 & central",
    cadence:
      "Woodward Park, Copper River, Old Fig Garden, Palm Bluffs, Sunnyside, Tower District; daily Mon-Sat routes",
  },
  {
    market: "Clovis (Core route)",
    zips: "93611, 93612, 93619",
    cadence:
      "Old Town Clovis, Harlan Ranch, Loma Vista, Heritage Grove, Quail Lake, Tarpey Village; daily Mon-Sat routes",
  },
  {
    market: "Madera (Corridor route)",
    zips: "93636, 93637",
    cadence:
      "Tesoro Viejo, Riverstone, Madera Ranchos, and Downtown Madera; planned Hwy 41 & Ave 12 route days",
  },
];

const cityServiceMatrix = [
  {
    city: "Fresno",
    hubHref: "/cleaning-services-fresno",
    zips: "93711, 93720, 93727, 93728, 93730",
    tiers: [
      { label: "Standard cleaning", href: "/standard-cleaning-fresno" },
      { label: "Deep cleaning", href: "/deep-cleaning-fresno" },
      { label: "Move-in / move-out", href: "/move-out-cleaning-fresno" },
    ],
  },
  {
    city: "Clovis",
    hubHref: "/cleaning-services-clovis",
    zips: "93611, 93612, 93619",
    tiers: [
      { label: "Standard cleaning", href: "/standard-cleaning-clovis" },
      { label: "Deep cleaning", href: "/deep-cleaning-clovis" },
      { label: "Move-in / move-out", href: "/move-out-cleaning-clovis" },
    ],
  },
  {
    city: "Madera",
    hubHref: "/cleaning-services-madera",
    zips: "93636, 93637",
    tiers: [
      { label: "Standard cleaning", href: "/standard-cleaning-madera" },
      { label: "Deep cleaning", href: "/deep-cleaning-madera" },
      { label: "Move-in / move-out", href: "/move-out-cleaning-madera" },
    ],
  },
];

const dispatchHighlights = [
  { label: "Served cities", value: "Fresno, Clovis, and Madera" },
  { label: "Hours", value: business.hoursDisplay },
  { label: "Travel fees", value: "$0 surcharge inside every covered ZIP" },
];

const serviceAreasFaqs = [
  {
    question: "Do you charge extra travel fees for Madera, Tesoro Viejo, or East Clovis?",
    answer:
      "No. Every address inside our Fresno, Clovis, and Madera coverage map uses the exact same rate card starting at $165 for standard cleaning, $235 for deep cleaning, and $325 for empty-home move-out cleaning, with zero mileage surcharges.",
  },
  {
    question: "What if my ZIP code sits on an unincorporated county island like Tarpey Village or Madera Ranchos?",
    answer:
      "Unincorporated pockets inside 93727, 93612, 93711, and 93636 are active parts of our regular routes. Put your five-digit ZIP code into the online calculator or text your cross streets to (559) 785-2822 to confirm open windows.",
  },
  {
    question: "Do you travel outside the Fresno, Clovis, and Madera coverage boundary?",
    answer:
      "No. Keeping routes strictly inside Fresno, Clovis, and Madera protects arrival windows for recurring clients and lets our local team return within 24 hours at no charge if any item on your agreed scope is missed.",
  },
  {
    question: "How far ahead should I book for my neighborhood?",
    answer:
      "Online self-booking opens Monday through Saturday starting two days out for Fresno, Clovis, and 93636 Hwy 41 communities. For 93637 Madera addresses or end-of-month Fridays, booking four to seven days ahead gives you the widest choice of morning or afternoon arrival windows.",
  },
];

export default function ServiceAreasPage() {
  const directBookingUrl = resolveDirectBookingUrl();
  const heroPhoto = bathroomResultPhotos[1];

  return (
    <div className="site-reference">
      <SiteHero
        title="House cleaning service areas across Fresno, Clovis, and Madera"
        description="Our crews run out of Fresno Monday through Saturday across Fresno, Clovis, and Madera with the same flat-rate pricing in every neighborhood we serve. Enter your ZIP code online to check open arrival windows and see your exact price before you book."
        descriptionBeforeProof
        photo={heroPhoto}
        proof={<ProofRow tone="light" />}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Service Areas", href: "/service-areas" },
        ]}
      >
        <div className="site-actions">
          {directBookingUrl ? (
            <HomeBookingLink />
          ) : (
            <Link href="/book-now" className="home-button">
              Book online
            </Link>
          )}
          <HomeQuoteLink className="home-button-secondary">See your price</HomeQuoteLink>
          <MarketPhone className="site-hero-phone lg:text-lg" location="areas_hero" />
        </div>
      </SiteHero>

      <MarketAreas directory />

      <section className="site-muted" aria-labelledby="service-areas-dispatch-title">
        <div className="site-section">
          <div className="site-split">
            <div className="min-w-0 space-y-4">
              <h2 id="service-areas-dispatch-title" className="ns-h2">
                How daily dispatch differs from planned corridor routes
              </h2>
              <p className="max-w-[66ch] text-[16px] leading-[1.55] text-[var(--color-ink)] lg:text-[18px] lg:leading-[1.6]">
                Crew travel time shapes which arrival windows open up for your street. Inside urban Fresno and Clovis, our cleaners work daily Monday through Saturday loops between 8:00 AM and 6:00 PM (8:00 AM to 5:00 PM on Saturdays). Because teams are already stationed near Woodward Park, Old Fig Garden, Bullard, Old Town Clovis, and Loma Vista most days of the week, two-person crews can handle recurring maintenance, multi-bath deep resets, and tight escrow turnovers starting two days out.
              </p>
              <p className="max-w-[66ch] text-[16px] leading-[1.55] text-[var(--color-ink)] lg:text-[18px] lg:leading-[1.6]">
                North across the San Joaquin River into Madera, scheduling follows our Highway 41 and Avenue 12 route days. Tesoro Viejo, Riverstone, Madera Ranchos, and Rolling Hills in 93636 tie directly into our North Fresno routes several days each week, while Parkwood, Central Madera, and Downtown Madera in 93637 group onto confirmed Madera route days. There is no travel surcharge inside any covered ZIP code, and all three cities use the same flat-rate pricing.
              </p>
            </div>
            <div className="min-w-0 space-y-5">
              <dl className="divide-y divide-[var(--color-hairline)] border-y border-[var(--color-hairline)] bg-[var(--color-paper)] px-4">
                {dispatchHighlights.map((item) => (
                  <div
                    key={item.label}
                    className="grid gap-1 py-3 sm:grid-cols-[minmax(0,0.36fr)_minmax(0,0.64fr)] sm:items-baseline sm:gap-4"
                  >
                    <dt className="text-[14px] font-bold text-[var(--color-ink)]">{item.label}</dt>
                    <dd className="text-[14px] leading-[1.45] tabular-nums text-[var(--color-slate)]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <MapEmbed showAreasLink={false} />
            </div>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-label="Service areas comparison"
            className="mt-10 min-w-0 overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-hairline)] bg-[var(--color-paper)]"
          >
            <table className="block w-full border-collapse text-left text-base leading-[1.55] md:table lg:text-lg lg:leading-[1.6]">
              <caption className="block w-full border-b border-[var(--color-hairline)] bg-[var(--color-band)] px-4 py-3 text-left text-base font-bold text-[var(--color-ink)] md:table-caption lg:text-lg">
                Served Central Valley cities, ZIP codes, and dispatch cadence
              </caption>
              <thead className="sr-only md:not-sr-only md:table-header-group">
                <tr className="border-b border-[var(--color-hairline)] bg-[var(--color-band)]">
                  <th
                    scope="col"
                    className="px-4 py-3 text-[14px] font-bold text-[var(--color-navy)] md:w-[24%]"
                  >
                    Market
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-[14px] font-bold text-[var(--color-navy)] md:w-[28%]"
                  >
                    Primary ZIP codes
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-[14px] font-bold text-[var(--color-navy)]"
                  >
                    Neighborhoods &amp; route cadence
                  </th>
                </tr>
              </thead>
              <tbody className="block divide-y divide-[var(--color-hairline)] md:table-row-group">
                {coverageRows.map((row) => (
                  <tr key={row.market} className="block px-4 py-4 md:table-row md:p-0">
                    <td className="block py-1 font-bold text-[var(--color-ink)] md:table-cell md:px-4 md:py-3.5 md:align-top">
                      {row.market}
                    </td>
                    <td className="block py-1 tabular-nums text-[var(--color-slate)] md:table-cell md:px-4 md:py-3.5 md:align-top">
                      <span className="mr-1.5 text-[14px] font-bold text-[var(--color-ink)] md:hidden">
                        Primary ZIP codes:
                      </span>
                      {row.zips}
                    </td>
                    <td className="block py-1 text-[var(--color-slate)] md:table-cell md:px-4 md:py-3.5 md:align-top">
                      <span className="mr-1.5 text-[14px] font-bold text-[var(--color-ink)] md:hidden">
                        Neighborhoods &amp; route cadence:
                      </span>
                      {row.cadence}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="site-section" aria-labelledby="fresno-zips-title">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="min-w-0 space-y-4">
            <h2 id="fresno-zips-title" className="ns-h2">
              Fresno neighborhoods and served ZIP codes
            </h2>
            <p className="max-w-[66ch] text-[16px] leading-[1.55] text-[var(--color-ink)] lg:text-[18px] lg:leading-[1.6]">
              Our{" "}
              <Link
                href="/cleaning-services-fresno"
                className="font-bold text-[var(--color-navy)] underline underline-offset-4"
              >
                Fresno house cleaners
              </Link>{" "}
              cover 93711, 93720, 93727, 93728, 93730, and central residential pockets from our Fresno home base. Housing stock shifts block by block across the city, so quotes calculate from actual square footage, bathroom count, and interior condition rather than a blanket neighborhood surcharge. North Fresno and Woodward Park routes center on two-story stucco family houses, gated golf-course communities around Copper River and Fort Washington, and patio homes along Friant Road and Shepherd Avenue.
            </p>
            <p className="max-w-[66ch] text-[16px] leading-[1.55] text-[var(--color-ink)] lg:text-[18px] lg:leading-[1.6]">
              West toward Van Ness Boulevard, Fig Garden Loop, Bullard, and Palm Bluffs, mature tree canopies sit over custom single-story ranch layouts with site-finished oak flooring, brick hearths, and natural stone showers that call for pH-neutral cleaners. Closer to downtown in the Tower District (93728) and Southeast Fresno around Sunnyside (93727), crews clean 1920s Craftsman bungalows, upstairs duplexes, courtyard apartments, and spacious country-club ranch properties.
            </p>
          </div>

          <div className="min-w-0 space-y-4">
            <h2 className="ns-h2">Clovis and Madera coverage boundaries</h2>
            <p className="max-w-[66ch] text-[16px] leading-[1.55] text-[var(--color-ink)] lg:text-[18px] lg:leading-[1.6]">
              Across Clovis (93611, 93612, and 93619), daily teams cover Old Town Clovis bungalows, Tarpey Village ranch lots, Clovis North family subdivisions, and master-planned communities in Harlan Ranch, Loma Vista, Heritage Grove, and gated Quail Lake. Open-concept great rooms with wide porcelain tile or luxury vinyl plank and oversized quartz islands are standard stops on weekly and bi-weekly Clovis loops.
            </p>
            <p className="max-w-[66ch] text-[16px] leading-[1.55] text-[var(--color-ink)] lg:text-[18px] lg:leading-[1.6]">
              In Madera (93636 and 93637), we clean newer homes in Riverstone and Tesoro Viejo, ranch lots in Madera Ranchos and Bonadelle Ranchos, and family homes or rental turnovers in Parkwood and Downtown Madera. Keeping our routes strictly inside Fresno, Clovis, and Madera lets crews hit confirmed 30-minute arrival windows and come back within 24 hours at no charge if anything on your checklist was missed.
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-[var(--color-hairline)] pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="text-base font-bold text-[var(--color-ink)] lg:text-lg">
              Cleaning services by city
            </h3>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link href="/services/commercial-cleaning" className="home-text-link lg:text-lg">
                Month-to-month commercial cleaning
              </Link>
              <Link href="/commercial-quote" className="home-text-link lg:text-lg">
                Request a commercial quote
              </Link>
            </div>
          </div>

          <div className="mt-6 divide-y divide-[var(--color-hairline)] border-y border-[var(--color-hairline)]">
            {cityServiceMatrix.map((group) => (
              <div
                key={group.city}
                className="grid gap-4 py-5 md:grid-cols-[minmax(0,0.28fr)_minmax(0,0.72fr)] md:items-center md:gap-8"
              >
                <div className="min-w-0">
                  <Link
                    href={group.hubHref}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center text-base font-bold text-[var(--color-ink)] underline-offset-4 hover:text-[var(--color-navy)] hover:underline lg:text-lg"
                  >
                    {group.city}
                  </Link>
                  <p className="text-[14px] tabular-nums text-[var(--color-slate)]">
                    ZIPs: {group.zips}
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-3">
                  {group.tiers.map((tier) => (
                    <Link
                      key={tier.href}
                      href={tier.href}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center font-bold text-[var(--color-navy)] underline underline-offset-4 lg:text-lg"
                    >
                      {tier.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-muted" aria-labelledby="service-areas-faq-title">
        <div className="site-section site-split">
          <div className="site-copy min-w-0">
            <h2 id="service-areas-faq-title" className="ns-h2">
              Coverage and dispatch questions
            </h2>
          </div>
          <div className="min-w-0">
            <FaqList faqs={serviceAreasFaqs} />
          </div>
        </div>
      </section>

      <section id="quote" className="ns-moon-haze-stage" aria-labelledby="service-areas-closing-title">
        <div className="ns-moon-haze-inner">
          <div className="ns-moon-haze-sheet">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center">
              <div className="site-copy min-w-0">
                <h2 id="service-areas-closing-title" className="ns-h2 !mt-0">
                  Confirm your address and see your exact price
                </h2>
                <p className="site-intro">
                  Text your cross streets or ZIP code to {business.phoneDisplay}, or start your online price check for Fresno, Clovis, and Madera. $0 charged at booking, with free cancellation or rescheduling up to 24 hours before your window (50% after).
                </p>
                <p className="type-meta mt-3 tabular-nums text-[var(--color-slate)]">
                  {business.hoursDisplay}
                </p>
              </div>
              <div className="grid min-w-0 gap-3">
                {directBookingUrl ? (
                  <HomeBookingLink />
                ) : (
                  <Link href="/book-now" className="home-button w-full">
                    Book online
                  </Link>
                )}
                <HomeQuoteLink className="home-button-secondary w-full">
                  See your price online
                </HomeQuoteLink>
                <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-1">
                  <MarketPhone text label={`Text ${business.phoneDisplay}`} className="home-text-link tabular-nums lg:text-lg" />
                  <MarketPhone label={`Call ${business.phoneDisplay}`} className="home-text-link tabular-nums lg:text-lg" />
                </div>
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
      <FaqSchema faqs={serviceAreasFaqs} />
    </div>
  );
}
