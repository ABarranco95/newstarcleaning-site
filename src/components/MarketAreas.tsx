import Link from "next/link";
import { business } from "@/lib/business";
import { citySlug } from "@/lib/markets";
import { serviceAreas } from "@/lib/serviceAreas";

const CITY_ZIP_NOTES: Record<string, string> = {
  fresno: "93720, 93730, 93711, 93704, 93727, 93728",
  clovis: "93611, 93612, 93619",
  madera: "93636, 93637",
  "north-fresno": "93720, 93730, 93711",
  "woodward-park": "93720, 93730",
  "fig-garden": "93704, 93711",
  "tower-district": "93728",
};

const CITY_CORRIDOR_FOCUS: Record<string, string> = {
  fresno:
    "Daily routes from Copper River and Old Fig Garden to Sunnyside and Central Fresno",
  clovis:
    "Old Town Clovis, Harlan Ranch, Loma Vista, Quail Lake, and Heritage Grove",
  madera:
    "Highway 41 and Avenue 12 corridor: Tesoro Viejo, Riverstone, Madera Ranchos, and Parkwood",
  "north-fresno":
    "Copper River, Bullard, Palm Bluffs, Van Ness Extension, and Champlain",
  "woodward-park":
    "Woodward Lake, Friant Road corridor, Shepherd Avenue, and River Park",
  "fig-garden":
    "Old Fig Garden ranch layouts, Van Ness Boulevard, and Shaw and Palm",
  "tower-district":
    "Olive, Wishon, Echo, and Wilson Island historic bungalows and duplexes",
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
          <Link
            href="/services/post-construction-cleaning"
            className="home-text-link"
          >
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
              : `${business.serviceAreaName} corridor directory`}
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
        <div className="divide-y divide-hairline border-y border-hairline">
          {serviceAreas.map((area) => (
            <article
              key={area.slug}
              className="grid gap-4 py-6 lg:grid-cols-12 lg:items-center lg:gap-8"
            >
              <div className="min-w-0 lg:col-span-4">
                <h3 className="text-xl font-bold text-ink">
                  <Link
                    href={`/cleaning-services-${area.slug}`}
                    className="text-navy underline-offset-4 hover:underline"
                  >
                    House cleaning in {area.name}
                  </Link>
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate tabular-nums">
                  {area.areaType} ({CITY_ZIP_NOTES[area.slug] ?? area.county})
                </p>
              </div>
              <p className="min-w-0 text-sm leading-relaxed text-slate lg:col-span-4">
                {CITY_CORRIDOR_FOCUS[area.slug] ??
                  area.neighborhoods.slice(0, 4).join(", ")}
              </p>
              <nav
                aria-label={`${area.name} cleaning tiers`}
                className="flex flex-wrap items-center gap-x-5 gap-y-1 lg:col-span-4 lg:justify-end"
              >
                <Link
                  href={`/standard-cleaning-${area.slug}`}
                  className="home-text-link text-sm"
                >
                  Standard cleaning
                </Link>
                <Link
                  href={`/deep-cleaning-${area.slug}`}
                  className="home-text-link text-sm"
                >
                  Deep cleaning
                </Link>
                <Link
                  href={`/move-out-cleaning-${area.slug}`}
                  className="home-text-link text-sm"
                >
                  Move-out cleaning
                </Link>
              </nav>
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
              const zips = CITY_ZIP_NOTES[slug];
              return (
                <Link key={city} href={`/cleaning-services-${slug}`}>
                  <span>{city}</span>
                  {zips ? <small>{zips.split(",").slice(0, 3).join(",")}</small> : null}
                </Link>
              );
            })}
            {home
              ? fresnoNeighborhoods.map((city) => {
                  const slug = citySlug(city);
                  const zips = CITY_ZIP_NOTES[slug];
                  return (
                    <Link key={city} href={`/cleaning-services-${slug}`}>
                      <span>{city}</span>
                      {zips ? <small>{zips}</small> : null}
                    </Link>
                  );
                })
              : null}
            <Link href="/service-areas" className="ns-city-link-all">
              <span>All service areas</span>
              <small>Fresno County &amp; Madera</small>
            </Link>
          </nav>
        </div>
      )}

      {!directory ? (
        <div className="site-links">
          <Link href="/service-areas" className="home-text-link">
            Explore all Fresno, Clovis and Madera service areas
          </Link>
          <Link
            href="/blog/house-cleaning-cost-fresno"
            className="home-text-link"
          >
            2026 Fresno and Clovis cleaning price guide
          </Link>
        </div>
      ) : null}
      <MarketBusinessNote />
    </section>
  );
}

