import Link from "next/link";
import { business } from "@/lib/business";
import { citySlug } from "@/lib/markets";
import { serviceAreas } from "@/lib/serviceAreas";

const CITY_ZIP_NOTES: Record<string, string> = {
  fresno: "93720, 93730, 93711, 93704, 93727, 93728",
  clovis: "Old Town, Harlan Ranch, Loma Vista, Quail Lake (93611, 93612, 93619)",
  madera: "Tesoro Viejo, Riverstone, Madera Ranchos (93636, 93637)",
  "north-fresno": "Copper River, Bullard, Palm Bluffs, Champlain & Perrin",
  "woodward-park": "Woodward Lake, Friant Road, River Park (93720 & 93730)",
  "fig-garden": "Old Fig Garden, Van Ness Blvd, Shaw & Palm (93704)",
  "tower-district": "Olive, Wishon, Echo, Wilson Island bungalows & rentals (93728)",
};

export function ServiceAreasSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "New Star Cleaning service areas",
          itemListElement: serviceAreas.map((area, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: `${area.name}, CA`,
            url: `${business.siteUrl}/cleaning-services-${area.slug}`,
          })),
        }),
      }}
    />
  );
}

export function MarketAboutIntro() {
  return (
    <>
      We&apos;ve cleaned homes since 2020, starting in the Fresno area.{" "}
      {business.serviceAreaDescription}. If something we agreed to clean gets
      missed, I want to hear about it.
    </>
  );
}

export function MarketCoverage({ booking = false }: { booking?: boolean }) {
  return (
    <>
      {business.serviceAreaDescription}.{" "}
      {booking
        ? "Enter your ZIP to check your price."
        : "Service depends on the address, and we confirm it before you book."}
    </>
  );
}

export function MarketBusinessNote() {
  return (
    <div className="site-disclosures mt-8">
      <details>
        <summary>Office or construction cleaning in the Fresno area?</summary>
        <p>
          We walk the space or review photos, then send a written month-to-month
          proposal with no long-term contracts. Certificate of insurance (COI)
          available on request.
        </p>
        <div className="site-links">
          <Link href="/services/commercial-cleaning" className="home-text-link">
            Commercial cleaning services in Fresno
          </Link>
          <Link href="/services/post-construction-cleaning" className="home-text-link">
            Post-construction final cleaning
          </Link>
          <Link href="/commercial-quote" className="home-text-link">
            Request a walkthrough
          </Link>
        </div>
      </details>
    </div>
  );
}

export default function MarketAreas({
  home = false,
  directory = false,
}: {
  home?: boolean;
  directory?: boolean;
}) {
  const headingId = home ? "home-local-title" : "market-areas-title";
  const fresnoNeighborhoods = [
    "North Fresno",
    "Woodward Park",
    "Fig Garden",
    "Tower District",
  ];

  return (
    <section
      id={home ? "areas" : directory ? "cities" : undefined}
      className="ns-section scroll-mt-24"
      aria-labelledby={headingId}
    >
      <div className="ns-section-head">
        <div>
          <h2 id={headingId} className="ns-h2">
            {home
              ? "Where our local house cleaners work"
              : `${business.serviceAreaName} service areas`}
          </h2>
          <p className="ns-lead">
            {home ? (
              "Choose your city or Fresno neighborhood for upfront local pricing, room-by-room scope, and route coverage."
            ) : (
              <MarketCoverage />
            )}
          </p>
        </div>
      </div>

      {directory ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {serviceAreas.map((area) => (
            <article
              key={area.slug}
              className="flex flex-col justify-between rounded-[14px] border border-[#E0E4EA] bg-white p-6"
            >
              <div>
                <p className="text-sm text-[#525D6E]">{area.areaType}</p>
                <h3 className="mt-1 text-xl font-bold text-[#111927]">
                  <Link
                    href={`/cleaning-services-${area.slug}`}
                    className="text-[#0E2A4D] underline-offset-4 hover:underline"
                  >
                    House cleaning in {area.name}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#525D6E] tabular-nums">
                  {CITY_ZIP_NOTES[area.slug] ?? area.neighborhoods.slice(0, 4).join(", ")}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-[#E0E4EA] pt-4 text-sm font-bold">
                <Link
                  href={`/standard-cleaning-${area.slug}`}
                  className="inline-flex min-h-[44px] items-center text-[#0E2A4D] underline underline-offset-4"
                >
                  Standard ($165+)
                </Link>
                <Link
                  href={`/deep-cleaning-${area.slug}`}
                  className="inline-flex min-h-[44px] items-center text-[#0E2A4D] underline underline-offset-4"
                >
                  Deep ($235+)
                </Link>
                <Link
                  href={`/move-out-cleaning-${area.slug}`}
                  className="inline-flex min-h-[44px] items-center text-[#0E2A4D] underline underline-offset-4"
                >
                  Move-out ($325+)
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mb-8">
          <nav
            className="ns-city-links"
            aria-label={`${business.serviceAreaName} cleaning areas`}
          >
            {business.cities.map((city) => {
              const slug = citySlug(city);
              return (
                <Link key={city} href={`/cleaning-services-${slug}`}>
                  <span>{city} house cleaning services</span>
                </Link>
              );
            })}
            {home
              ? fresnoNeighborhoods.map((city) => (
                  <Link key={city} href={`/cleaning-services-${citySlug(city)}`}>
                    <span>House cleaning in {city}</span>
                  </Link>
                ))
              : null}
          </nav>
        </div>
      )}

      {directory ? (
        <div className="mt-8 border-t border-[#E0E4EA] pt-6">
          <p className="text-sm text-[#525D6E]">Core city &amp; neighborhood routes</p>
          <nav
            className="ns-city-links mt-3"
            aria-label={`${business.serviceAreaName} direct city links`}
          >
            {business.cities.map((city) => (
              <Link key={city} href={`/cleaning-services-${citySlug(city)}`}>
                {city} house cleaning services
              </Link>
            ))}
            {fresnoNeighborhoods.map((city) => (
              <Link key={city} href={`/cleaning-services-${citySlug(city)}`}>
                House cleaning in {city}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}

      {!directory ? (
        <div className="site-links">
          <Link href="/service-areas" className="home-text-link">
            Explore all Fresno, Clovis and Madera service areas
          </Link>
          <Link href="/blog/house-cleaning-cost-fresno" className="home-text-link">
            2026 Fresno and Clovis cleaning price guide
          </Link>
        </div>
      ) : null}
      <MarketBusinessNote />
    </section>
  );
}
