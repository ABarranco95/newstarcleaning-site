import Link from "next/link";
import { business } from "@/lib/business";
import { citySlug } from "@/lib/markets";
import { serviceAreas } from "@/lib/serviceAreas";

export function ServiceAreasSchema() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org", "@type": "ItemList", name: "New Star Cleaning service areas",
    itemListElement: serviceAreas.map((area, index) => ({ "@type": "ListItem", position: index + 1, name: `${area.name}, CA`, url: `${business.siteUrl}/cleaning-services-${area.slug}` })),
  }) }} />;
}

export function MarketAboutIntro() {
  return <>We&apos;ve cleaned homes across the Fresno area. {business.serviceAreaDescription}. If something we agreed to clean gets missed, I want to hear about it.</>;
}

export function MarketCoverage({ booking = false }: { booking?: boolean }) {
  return <>{business.serviceAreaDescription}. {booking ? "Enter your ZIP to check your price." : "Service depends on the address, and we confirm it before you book."}</>;
}

export function MarketBusinessNote() {
  return (
    <div className="site-disclosures mt-8">
      <details>
        <summary>Commercial suites and post-construction sites across all three cities</summary>
        <p>
          Alongside residential routes, New Star Cleaning scopes professional offices, dental and outpatient suites, group homes, recovery residences, and post-construction final cleans across Fresno, Clovis, and Madera. Every commercial engagement starts with an on-site walkthrough or photo review, runs month-to-month, no long contracts, and comes liability insured with a certificate of insurance (COI) available on request.
        </p>
        <div className="site-links">
          <Link href="/services/commercial-cleaning" className="home-text-link lg:text-lg">
            Month-to-month commercial cleaning
          </Link>
          <Link href="/commercial-quote" className="home-text-link lg:text-lg">
            Request a workplace walkthrough
          </Link>
        </div>
      </details>
    </div>
  );
}

export default function MarketAreas({ home = false, directory = false }: { home?: boolean; directory?: boolean }) {
  const headingId = home ? "home-local-title" : "market-areas-title";
  return (
    <section id={home ? "areas" : directory ? "cities" : undefined} className="ns-section scroll-mt-24" aria-labelledby={headingId}>
      <div className="ns-section-head">
        <div>
          <h2 id={headingId} className="ns-h2">
            {home ? "Where our local house cleaners work" : business.serviceAreaName}
          </h2>
          <p className="ns-lead">
            {home
              ? "Choose your city or Fresno neighborhood for local cleaning routes, ZIP coverage, and upfront flat-rate pricing."
              : <MarketCoverage />}
          </p>
        </div>
      </div>
      <div className="mb-8">
        <nav className="ns-city-links" aria-label={`${business.serviceAreaName} cleaning areas`}>
          {business.cities.map((city) => (
            <Link
              key={city}
              href={`/cleaning-services-${citySlug(city)}`}
              className="inline-flex min-h-[44px] items-center lg:text-lg"
            >
              {city} house cleaning services
            </Link>
          ))}
          {(home || directory)
            ? ["North Fresno", "Woodward Park", "Fig Garden", "Tower District"].map((city) => (
                <Link
                  key={city}
                  href={`/cleaning-services-${citySlug(city)}`}
                  className="inline-flex min-h-[44px] items-center lg:text-lg"
                >
                  House cleaning in {city}
                </Link>
              ))
            : null}
        </nav>
      </div>
      {!directory ? (
        <Link href="/service-areas" className="home-text-link lg:text-lg">
          All Fresno, Clovis &amp; Madera service areas
        </Link>
      ) : null}
      <MarketBusinessNote />
    </section>
  );
}
