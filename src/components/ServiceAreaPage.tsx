import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import BeforeAfterPairs from "@/components/BeforeAfterPairs";
import BookingPortalLink from "@/components/BookingPortalLink";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FaqList from "@/components/FaqList";
import GoogleMapEmbed from "@/components/GoogleMapEmbed";
import Icon from "@/components/Icon";
import PricePicker from "@/components/PricePicker";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
import { FaqSchema } from "@/components/SchemaMarkup";
import SiteHero from "@/components/SiteHero";
import WorkPhoto from "@/components/WorkPhoto";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { business, shawEntity, shawEntityLive } from "@/lib/business";
import { googleReviews } from "@/lib/googleReviews";
import {
  bathroomResultPhotos,
  cleanBathroomPhoto,
  homeResultPhotos,
  kitchenSurfacesPhoto,
  legacyShowerPair,
  ovenInteriorPair,
  pickUnusedPhoto,
  refrigeratorFullPair,
  showerDetailPair,
  tubSurroundPair,
  vanityDetailPhoto,
  ventDetailPair,
  type RealWorkPhoto,
} from "@/lib/realWorkPhotos";
import type { ServiceArea } from "@/lib/serviceAreas";
import { getServiceAreaSchema } from "@/lib/serviceAreas";

const siteUrl = "https://newstarcleaning.com";

const areaHeroPhotos: Record<string, RealWorkPhoto> = {
  fresno: homeResultPhotos[0],
  clovis: bathroomResultPhotos[1],
  madera: cleanBathroomPhoto,
  "north-fresno": homeResultPhotos[1],
  "tower-district": homeResultPhotos[2],
  "fig-garden": kitchenSurfacesPhoto,
  "woodward-park": bathroomResultPhotos[0],
};

// Assign 2 curated before/after pairs per hub to minimize duplicate cross-hub boilerplate
// while keeping Fig Garden and mobile payloads lean.
const areaProofPairMap = {
  fresno: [tubSurroundPair, showerDetailPair],
  clovis: [ventDetailPair, refrigeratorFullPair],
  madera: [ovenInteriorPair, legacyShowerPair],
  "north-fresno": [showerDetailPair, ventDetailPair],
  "fig-garden": [refrigeratorFullPair, tubSurroundPair],
  "woodward-park": [legacyShowerPair, ovenInteriorPair],
  "tower-district": [ventDetailPair, legacyShowerPair],
} as const;

// Assign 1 distinct uncut Google review per hub so long review quotes never inflate
// cross-hub 5-gram shingle overlap.
const areaReviewIds: Record<string, string[]> = {
  fresno: ["miranda-g"],
  clovis: ["miranda-g"],
  madera: ["joel-s"],
  "north-fresno": ["nicholas-m"],
  "fig-garden": ["daisy-m"],
  "woodward-park": ["daumdatta"],
  "tower-district": ["merle-f"],
};

const FRESNO_NEIGHBORHOODS = new Set(["tower-district", "fig-garden", "woodward-park"]);

const fresnoNeighborhoodServiceRoutes = [
  { href: "/standard-cleaning-north-fresno", label: "North Fresno standard cleaning" },
  { href: "/deep-cleaning-north-fresno", label: "North Fresno deep cleaning" },
  { href: "/move-out-cleaning-north-fresno", label: "North Fresno move-out cleaning" },
  { href: "/standard-cleaning-woodward-park", label: "Woodward Park standard cleaning" },
  { href: "/deep-cleaning-woodward-park", label: "Woodward Park deep cleaning" },
  { href: "/move-out-cleaning-woodward-park", label: "Woodward Park move-out cleaning" },
  { href: "/standard-cleaning-fig-garden", label: "Fig Garden standard cleaning" },
  { href: "/deep-cleaning-fig-garden", label: "Fig Garden deep cleaning" },
  { href: "/move-out-cleaning-fig-garden", label: "Fig Garden move-out cleaning" },
  { href: "/standard-cleaning-tower-district", label: "Tower District standard cleaning" },
  { href: "/deep-cleaning-tower-district", label: "Tower District deep cleaning" },
  { href: "/move-out-cleaning-tower-district", label: "Tower District move-out cleaning" },
];

export default function ServiceAreaPage({
  area,
  comparison,
}: {
  area: ServiceArea;
  comparison?: ReactNode;
}) {
  const isCity = ["fresno", "clovis", "madera"].includes(area.slug);
  const isFresnoNeighborhood = FRESNO_NEIGHBORHOODS.has(area.slug);
  const areaDisplay = isFresnoNeighborhood ? `${area.name}, Fresno` : `${area.name}, CA`;
  const directBookingUrl = resolveDirectBookingUrl();
  const heroPhoto = areaHeroPhotos[area.slug] ?? homeResultPhotos[0];
  const areaProofPairs = [
    ...(areaProofPairMap[area.slug as keyof typeof areaProofPairMap] ?? areaProofPairMap.fresno),
  ];
  const planPhoto = pickUnusedPhoto(
    [bathroomResultPhotos[1], vanityDetailPhoto, homeResultPhotos[1], homeResultPhotos[2]],
    [heroPhoto],
  );
  const reviewIds = areaReviewIds[area.slug] ?? ["miranda-g"];
  const areaReviews = reviewIds
    .map((id) => googleReviews.find((review) => review.id === id))
    .filter((review): review is NonNullable<typeof review> => Boolean(review));
  const areaFaqs = area.faqs;
  const { headings } = area;

  const contextualHrefs = new Set(area.contextualBodyLinks.map((link) => link.href));
  const extraGuides = (area.guideLinks ?? []).filter((guide) => !contextualHrefs.has(guide.href));

  return (
    <div className="site-reference">
      <SiteHero
        title={area.h1}
        description={area.description}
        photo={heroPhoto}
        proof={<ProofRow tone="light" />}
        breadcrumbs={[
          { label: "New Star", href: "/" },
          { label: "Service areas", href: "/service-areas" },
        ]}
      >
        <PricePicker
          id="price"
          source={`organic_${area.slug}_price`}
          leadSource={`organic_${area.slug}_service_area`}
          defaultCity={area.name}
          directBookingUrl={directBookingUrl}
          quoteHref="#price"
        />
      </SiteHero>

      <section
        className="border-b border-[var(--color-hairline)] bg-[var(--color-paper)]"
        aria-labelledby="area-review-title"
      >
        <div className="mx-auto max-w-[var(--container-max)] px-5 py-12 md:px-8 lg:px-10 lg:py-16">
          {areaReviews.length === 1 ? (
            <div className="grid gap-6 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] lg:items-start lg:gap-12">
              <div className="min-w-0">
                <p className="type-meta text-[var(--color-slate)]">Verbatim Google review</p>
                <h2 id="area-review-title" className="ns-h2 mt-2">
                  {headings.feedback}
                </h2>
              </div>
              <div className="min-w-0 max-w-[66ch] [&_.ns-reviews]:grid-cols-1 [&_.ns-review]:border-t-0 [&_.ns-review]:pt-0">
                <ReviewCards topic="home" reviews={areaReviews} lead />
              </div>
            </div>
          ) : (
            <div>
              <div className="ns-section-head">
                <h2 id="area-review-title" className="ns-h2">
                  {headings.feedback}
                </h2>
              </div>
              <ReviewCards topic="home" reviews={areaReviews} lead />
            </div>
          )}
        </div>
      </section>

      <section className="site-muted" aria-labelledby="area-dispatch-title">
        <div className="site-section">
          <div className="site-split">
            <div className="min-w-0">
              <p className="type-meta tabular-nums text-[var(--color-slate)]">
                {area.areaType} | ZIPs: {area.servedZips.join(", ")}
              </p>
              <h2 id="area-dispatch-title" className="ns-h2 mt-2">
                {area.routeDispatchHeading}
              </h2>
              <div className="mt-6 space-y-4">
                {area.routeDispatchParagraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="max-w-[66ch] text-[16px] leading-[1.55] text-[var(--color-ink)] lg:text-[18px] lg:leading-[1.6]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-6 border-t border-[var(--color-hairline)] pt-5">
                <h3 className="text-[16px] font-bold text-[var(--color-ink)] lg:text-[18px]">
                  {headings.neighborhoodsList}
                </h3>
                <ul
                  aria-label={`${area.name} neighborhoods served`}
                  className="mt-3 grid grid-cols-1 gap-x-6 sm:grid-cols-2"
                >
                  {area.neighborhoods.map((neighborhood) => (
                    <li
                      key={neighborhood}
                      className="border-b border-[var(--color-hairline)] py-2.5 text-[16px] leading-[1.45] text-[var(--color-slate)] lg:text-[18px] lg:leading-[1.5]"
                    >
                      {neighborhood}
                    </li>
                  ))}
                </ul>
              </div>

              {area.slug === "fresno" && shawEntityLive ? (
                <address className="mt-6 not-italic rounded-[var(--radius-lg)] border border-[var(--color-hairline)] bg-[var(--color-paper)] p-6 text-[14px] leading-[1.55] text-[var(--color-ink)]">
                  <p className="font-bold">{shawEntity.name}</p>
                  <p>{shawEntity.formattedAddress}</p>
                  <p className="tabular-nums">{shawEntity.phoneDisplay}</p>
                  <p className="text-[var(--color-slate)]">{shawEntity.hoursDisplay}</p>
                  <a
                    href={shawEntity.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="home-text-link mt-2 lg:text-lg"
                  >
                    Get directions on Google Maps
                  </a>
                </address>
              ) : null}
            </div>

            <div className="min-w-0 space-y-6">
              <GoogleMapEmbed areaName={area.name} />
              <div className="border-t border-[var(--color-hairline)] pt-6">
                <h3 className="text-[16px] font-bold text-[var(--color-ink)] lg:text-[18px]">
                  {headings.homeProfiles}
                </h3>
                <ul className="site-list lg:text-lg">
                  {area.homeProfiles.map((profile) => (
                    <li key={profile}>{profile}</li>
                  ))}
                </ul>
                <h3 className="mt-6 text-[16px] font-bold text-[var(--color-ink)] lg:text-[18px]">
                  {headings.commonJobs}
                </h3>
                <ul className="site-list lg:text-lg">
                  {area.commonJobs.map((job) => (
                    <li key={job}>{job}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-[var(--color-hairline)] pt-10">
            <h2 className="ns-h2">{headings.corridors}</h2>
            <dl className="mt-6 divide-y divide-[var(--color-hairline)] border-y border-[var(--color-hairline)]">
              {area.localCorridorGuides.map((guide) => (
                <div
                  key={guide.heading}
                  className="grid gap-3 py-6 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] lg:gap-8"
                >
                  <dt className="min-w-0 text-[16px] font-bold leading-[1.35] text-[var(--color-ink)] lg:text-[18px]">
                    {guide.heading}
                  </dt>
                  <dd className="min-w-0 text-base leading-[1.55] text-[var(--color-slate)] lg:text-lg lg:leading-[1.6]">
                    {guide.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="site-section" aria-labelledby="area-services-title">
        <div className="ns-section-head">
          <div className="min-w-0">
            <h2 id="area-services-title" className="ns-h2">
              {headings.tiers}
            </h2>
          </div>
          <Link href="/checklist" className="home-text-link lg:text-lg">
            {headings.checklistLink}
          </Link>
        </div>

        <div className="mt-6 divide-y divide-[var(--color-hairline)] border-y border-[var(--color-hairline)]">
          {area.ssrTierRows.map((row) => (
            <div
              key={row.tier}
              className="grid gap-4 py-6 md:grid-cols-[minmax(0,0.28fr)_minmax(0,0.48fr)_minmax(0,0.24fr)] md:items-center"
            >
              <div className="min-w-0">
                <h3 className="text-base font-bold text-[var(--color-ink)] lg:text-lg">
                  {row.tier}
                </h3>
                <p className="mt-1 text-base font-bold tabular-nums text-[var(--color-navy)] lg:text-lg">
                  {row.floor}
                </p>
              </div>
              <p className="min-w-0 text-base leading-[1.55] text-[var(--color-slate)] lg:text-lg lg:leading-[1.6]">
                {row.summary}
              </p>
              <div className="min-w-0 md:text-right">
                <Link href={row.href} className="home-text-link lg:text-lg">
                  {row.ctaLabel}
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="site-local-plan mt-8">
          <div className="min-w-0 space-y-4">
            <h3 className="text-base font-bold text-[var(--color-ink)] lg:text-lg">{headings.pricing}</h3>
            <p className="max-w-[66ch] text-base leading-[1.55] text-[var(--color-slate)] lg:text-lg lg:leading-[1.6]">
              {area.localContent}
            </p>
            {area.localProofParts ? (
              <p className="max-w-[66ch] text-base leading-[1.55] text-[var(--color-slate)] lg:text-lg lg:leading-[1.6]">
                {area.localProofParts.before}
                <Link
                  href="/cleaning-services-fresno"
                  className="font-bold text-[var(--color-navy)] underline underline-offset-4"
                >
                  {area.localProofParts.anchor}
                </Link>
                {area.localProofParts.after}
              </p>
            ) : (
              <p className="max-w-[66ch] text-base leading-[1.55] text-[var(--color-slate)] lg:text-lg lg:leading-[1.6]">
                {area.localProof}
              </p>
            )}
          </div>
          <WorkPhoto photo={planPhoto} />
        </div>
      </section>

      {comparison ? (
        <section
          id="why-new-star"
          className="border-t border-[var(--color-hairline)] bg-[var(--color-paper)]"
          aria-labelledby="area-compare-title"
        >
          <div className="site-section">{comparison}</div>
        </section>
      ) : null}

      <section className="site-muted" aria-labelledby="area-results-title">
        <div className="site-section">
          <div className="ns-section-head">
            <h2 id="area-results-title" className="ns-h2">
              {headings.results}
            </h2>
            <Link href="/our-work" className="home-text-link lg:text-lg">
              {headings.workLink}
            </Link>
          </div>
          <BeforeAfterPairs pairs={areaProofPairs} />
        </div>
      </section>

      <section className="site-section" aria-labelledby="area-nearby-title">
        <div className="site-split">
          <div className="min-w-0">
            <h2 id="area-nearby-title" className="ns-h2">
              {headings.guides}
            </h2>
            <div className="site-links mt-4">
              {area.contextualBodyLinks.map((item) => (
                <Link key={item.href} href={item.href} className="home-text-link lg:text-lg">
                  {item.label}
                </Link>
              ))}
              {extraGuides.map((guide) => (
                <Link key={guide.href} href={guide.href} className="home-text-link lg:text-lg">
                  {guide.label}
                </Link>
              ))}
            </div>

            {area.slug === "fresno" ? (
              <div className="mt-8 border-t border-[var(--color-hairline)] pt-6">
                <h3 className="text-base font-bold text-[var(--color-ink)] lg:text-lg">
                  Fresno neighborhood tier routes
                </h3>
                <div className="site-links mt-3">
                  {fresnoNeighborhoodServiceRoutes
                    .filter((item) => !contextualHrefs.has(item.href))
                    .map((item) => (
                      <Link key={item.href} href={item.href} className="home-text-link lg:text-lg">
                        {item.label}
                      </Link>
                    ))}
                </div>
              </div>
            ) : null}
          </div>

          <div className="min-w-0">
            <h3 className="text-base font-bold text-[var(--color-ink)] lg:text-lg">{headings.nearby}</h3>
            <div className="site-links mt-4">
              {area.nearbyAreas
                .filter((nearby) => serviceAreaSlug(nearby) !== area.slug)
                .map((nearby) => (
                  <Link
                    key={nearby}
                    href={`/cleaning-services-${serviceAreaSlug(nearby)}`}
                    className="home-text-link lg:text-lg"
                  >
                    {nearby} cleaning hub
                  </Link>
                ))}
              <Link href="/service-areas" className="home-text-link lg:text-lg">
                Service map
              </Link>
            </div>
            {isCity ? (
              <div className="mt-6 border-t border-[var(--color-hairline)] pt-6">
                <h3 className="text-base font-bold text-[var(--color-ink)] lg:text-lg">
                  Workplace &amp; remodel cleaning in {area.name}
                </h3>
                <div className="site-links mt-2">
                  <Link href="/services/commercial-cleaning" className="home-text-link lg:text-lg">
                    Commercial suites
                  </Link>
                  <Link href="/services/post-construction-cleaning" className="home-text-link lg:text-lg">
                    Post-construction final cleans
                  </Link>
                  <Link href="/commercial-quote" className="home-text-link lg:text-lg">
                    Walkthrough inquiry
                  </Link>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="site-muted" aria-labelledby="area-faq-title">
        <div className="site-section site-split">
          <div className="site-copy min-w-0">
            <h2 id="area-faq-title" className="ns-h2">
              {headings.faq}
            </h2>
          </div>
          <div className="min-w-0">
            <FaqList faqs={areaFaqs} />
          </div>
        </div>
      </section>

      <section id="quote" className="ns-moon-haze-stage" aria-labelledby="area-closing-title">
        <div className="relative z-10 mx-auto max-w-[1200px] px-5 md:px-8 lg:px-10">
          <div className="rounded-[14px] border border-hairline bg-paper p-6 text-ink lg:p-8">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center">
              <div className="site-copy min-w-0">
                <p className="type-meta text-[var(--color-slate)]">{headings.closingKicker}</p>
                <h2 id="area-closing-title" className="ns-h2 mt-2">
                  {headings.closingHeading}
                </h2>
                <p className="site-intro">{area.bookingNote}</p>
              </div>
              <div className="grid min-w-0 gap-3">
                {directBookingUrl ? (
                  <Suspense
                    fallback={
                      <a href={directBookingUrl} className="home-button w-full">
                        Book online
                      </a>
                    }
                  >
                    <BookingPortalLink
                      baseUrl={directBookingUrl}
                      city={area.name}
                      sourcePage={`/cleaning-services-${area.slug}`}
                      ctaLocation="area_closing_band"
                      label="Book online"
                      showIcon={false}
                      className="home-button w-full"
                    />
                  </Suspense>
                ) : (
                  <Link
                    href={`/book-now?city=${encodeURIComponent(area.name)}`}
                    className="home-button w-full"
                  >
                    Book online
                  </Link>
                )}
                <a href="#price" className="home-button-secondary w-full">
                  {headings.secondaryCta}
                </a>
                <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-1">
                  <a
                    href={business.phoneHref.replace("tel:", "sms:")}
                    className="home-text-link tabular-nums lg:text-lg"
                    data-phone-location="area_quote_text"
                  >
                    <Icon name="message" />
                    <span>Text {business.phoneDisplay}</span>
                  </a>
                  <a
                    href={business.phoneHref}
                    className="home-text-link tabular-nums lg:text-lg"
                    data-phone-location="area_quote"
                  >
                    <Icon name="phone" />
                    <span>Call {business.phoneDisplay}</span>
                  </a>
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
          { name: `${area.name} Cleaning Services`, url: `${siteUrl}/cleaning-services-${area.slug}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${siteUrl}/cleaning-services-${area.slug}#service`,
            url: `${siteUrl}/cleaning-services-${area.slug}`,
            name: `House Cleaning Service in ${areaDisplay}`,
            description: area.description,
            provider: { "@id": `${siteUrl}/#localbusiness` },
            areaServed: getServiceAreaSchema(area),
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Cleaning Services",
              itemListElement: [
                {
                  "@type": "Offer",
                  url: `${siteUrl}/services/standard-cleaning`,
                  priceCurrency: "USD",
                  priceSpecification: {
                    "@type": "UnitPriceSpecification",
                    minPrice: 165,
                    priceCurrency: "USD",
                  },
                  itemOffered: {
                    "@type": "Service",
                    name: "Recurring & Standard House Cleaning",
                    url: `${siteUrl}/services/standard-cleaning`,
                  },
                },
                {
                  "@type": "Offer",
                  url: `${siteUrl}/services/deep-cleaning`,
                  priceCurrency: "USD",
                  priceSpecification: {
                    "@type": "UnitPriceSpecification",
                    minPrice: 235,
                    priceCurrency: "USD",
                  },
                  itemOffered: {
                    "@type": "Service",
                    name: "Deep Cleaning",
                    url: `${siteUrl}/services/deep-cleaning`,
                  },
                },
                {
                  "@type": "Offer",
                  url: `${siteUrl}/services/move-out-cleaning`,
                  priceCurrency: "USD",
                  priceSpecification: {
                    "@type": "UnitPriceSpecification",
                    minPrice: 325,
                    priceCurrency: "USD",
                  },
                  itemOffered: {
                    "@type": "Service",
                    name: "Move-In/Move-Out Cleaning",
                    url: `${siteUrl}/services/move-out-cleaning`,
                  },
                },
                ...(isCity
                  ? [
                      {
                        "@type": "Offer",
                        url: `${siteUrl}/services/commercial-cleaning`,
                        description:
                          "Written walkthrough proposal; month-to-month, no long contracts.",
                        itemOffered: {
                          "@type": "Service",
                          name: "Office & Commercial Cleaning",
                          url: `${siteUrl}/services/commercial-cleaning`,
                        },
                      },
                      {
                        "@type": "Offer",
                        url: `${siteUrl}/services/post-construction-cleaning`,
                        description:
                          "Written proposal from a site walkthrough or plan review for new construction and remodel handoffs.",
                        itemOffered: {
                          "@type": "Service",
                          name: "Post-Construction Cleaning",
                          url: `${siteUrl}/services/post-construction-cleaning`,
                        },
                      },
                    ]
                  : []),
              ],
            },
          }),
        }}
      />
      <FaqSchema faqs={areaFaqs} />
    </div>
  );
}

function serviceAreaSlug(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
