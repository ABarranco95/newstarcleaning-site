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
      "Woodward Park, Copper River, Old Fig Garden, Palm Bluffs, Sunnyside, Tower District; daily Mon-Sat dispatch",
  },
  {
    market: "Clovis (Core route)",
    zips: "93611, 93612, 93619",
    cadence:
      "Old Town Clovis, Harlan Ranch, Loma Vista, Heritage Grove, Quail Lake, Tarpey Village; daily Mon-Sat dispatch",
  },
  {
    market: "Madera (Corridor route)",
    zips: "93636, 93637",
    cadence:
      "Tesoro Viejo, Riverstone, Madera Ranchos, Rolling Hills, Parkwood, Downtown Madera; planned Hwy 41 & Ave 12 route days",
  },
];

const fresnoHubLinks = [
  { href: "/cleaning-services-north-fresno", label: "North Fresno cleaning routes" },
  { href: "/cleaning-services-woodward-park", label: "Woodward Park cleaning routes" },
  { href: "/cleaning-services-fig-garden", label: "Fig Garden cleaning routes" },
  { href: "/cleaning-services-tower-district", label: "Tower District cleaning routes" },
];

const clovisMaderaLinks = [
  { href: "/cleaning-services-clovis", label: "Clovis house cleaning hub" },
  { href: "/cleaning-services-madera", label: "Madera and 93636 cleaning hub" },
  { href: "/services/commercial-cleaning", label: "Month-to-month commercial cleaning" },
  { href: "/commercial-quote", label: "Request a workplace walkthrough" },
];

const neighborhoodServiceLinks = [
  { href: "/standard-cleaning-fresno", label: "Standard cleaning in Fresno" },
  { href: "/deep-cleaning-fresno", label: "Deep cleaning in Fresno" },
  { href: "/move-out-cleaning-fresno", label: "Move-out cleaning in Fresno" },
  { href: "/standard-cleaning-clovis", label: "Standard cleaning in Clovis" },
  { href: "/deep-cleaning-clovis", label: "Deep cleaning in Clovis" },
  { href: "/move-out-cleaning-clovis", label: "Move-out cleaning in Clovis" },
  { href: "/standard-cleaning-madera", label: "Standard cleaning in Madera" },
  { href: "/deep-cleaning-madera", label: "Deep cleaning in Madera" },
  { href: "/move-out-cleaning-madera", label: "Move-out cleaning in Madera" },
  { href: "/standard-cleaning-north-fresno", label: "Standard cleaning in North Fresno" },
  { href: "/deep-cleaning-north-fresno", label: "Deep cleaning in North Fresno" },
  { href: "/move-out-cleaning-north-fresno", label: "Move-out cleaning in North Fresno" },
  { href: "/standard-cleaning-woodward-park", label: "Standard cleaning in Woodward Park" },
  { href: "/deep-cleaning-woodward-park", label: "Deep cleaning in Woodward Park" },
  { href: "/move-out-cleaning-woodward-park", label: "Move-out cleaning in Woodward Park" },
  { href: "/standard-cleaning-fig-garden", label: "Standard cleaning in Fig Garden" },
  { href: "/deep-cleaning-fig-garden", label: "Deep cleaning in Fig Garden" },
  { href: "/move-out-cleaning-fig-garden", label: "Move-out cleaning in Fig Garden" },
  { href: "/standard-cleaning-tower-district", label: "Standard cleaning in Tower District" },
  { href: "/deep-cleaning-tower-district", label: "Deep cleaning in Tower District" },
  { href: "/move-out-cleaning-tower-district", label: "Move-out cleaning in Tower District" },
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
        eyebrow="Service areas"
        title="House cleaning service areas across Fresno, Clovis, and Madera"
        description="New Star Cleaning dispatches local residential and commercial crews from Fresno across three connected Central Valley markets: Fresno, Clovis, and Madera. Choose your city or neighborhood hub below, or open our online booking page to check your flat-rate price, route cadence, and arrival windows ($165 standard, $235 deep, and $325 empty-home move-out)."
        photo={heroPhoto}
        proof={<ProofRow tone="light" />}
        breadcrumbs={[{ label: "New Star", href: "/" }]}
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
        </div>
        <div className="site-actions">
          <a href="#cities" className="home-text-link lg:text-lg">
            Browse served cities
          </a>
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
                North across the San Joaquin River into Madera County, scheduling follows Highway 41 and Avenue 12 route blocks. Tesoro Viejo, Riverstone, Madera Ranchos, and Rolling Hills in 93636 tie directly into our North Fresno corridor several days each week, while Parkwood, Central Madera, and Downtown Madera in 93637 group onto confirmed Madera route days. We charge zero extra travel surcharges inside any listed ZIP code; you pay the exact same flat-rate table across all three cities.
              </p>
            </div>
            <div className="min-w-0">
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
            <div className="site-links pt-2">
              {fresnoHubLinks.map((item) => (
                <Link key={item.href} href={item.href} className="home-text-link lg:text-lg">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="min-w-0 space-y-4">
            <h2 className="ns-h2">Clovis and Madera coverage boundaries</h2>
            <p className="max-w-[66ch] text-[16px] leading-[1.55] text-[var(--color-ink)] lg:text-[18px] lg:leading-[1.6]">
              Across Clovis (93611, 93612, and 93619), daily teams cover Old Town Clovis bungalows, Tarpey Village ranch lots, Clovis North family subdivisions, and master-planned communities in Harlan Ranch, Loma Vista, Heritage Grove, and gated Quail Lake. Open-concept great rooms with wide porcelain tile or luxury vinyl plank and oversized quartz islands are standard stops on weekly and bi-weekly Clovis loops.
            </p>
            <p className="max-w-[66ch] text-[16px] leading-[1.55] text-[var(--color-ink)] lg:text-[18px] lg:leading-[1.6]">
              In Madera County (93636 and 93637), we clean master-planned new construction in Riverstone and Tesoro Viejo, half-acre to two-acre ranch properties in Madera Ranchos and Bonadelle Ranchos, and family homes or rental turnovers in Parkwood and Downtown Madera. We do not dispatch outside Fresno, Clovis, and Madera, keeping crews close enough to honor confirmed 30-minute arrival windows and our 24-hour make-it-right return policy.
            </p>
            <div className="site-links pt-2">
              {clovisMaderaLinks.map((item) => (
                <Link key={item.href} href={item.href} className="home-text-link lg:text-lg">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[var(--color-hairline)] pt-10">
          <h3 className="text-base font-bold text-[var(--color-ink)] lg:text-lg">
            City and neighborhood cleaning routes by service tier
          </h3>
          <div className="site-links mt-4">
            {neighborhoodServiceLinks.map((item) => (
              <Link key={item.href} href={item.href} className="home-text-link lg:text-lg">
                {item.label}
              </Link>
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
        <div className="relative z-10 mx-auto max-w-[1200px] px-5 md:px-8 lg:px-10">
          <div className="rounded-[14px] border border-hairline bg-paper p-6 text-ink lg:p-8">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center">
              <div className="site-copy min-w-0">
                <p className="type-meta text-[var(--color-slate)]">
                  Upfront flat rate | $0 charged today. Free cancel or reschedule up to 24 hours before (50% after).
                </p>
                <h2 id="service-areas-closing-title" className="ns-h2 mt-2">
                  Confirm your address and see your exact price
                </h2>
                <p className="site-intro">
                  Text your cross streets or ZIP code to {business.phoneDisplay}, or start your online price check for Fresno, Clovis, and Madera.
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
