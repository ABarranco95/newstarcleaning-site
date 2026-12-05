import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import BeforeAfterPairs from "@/components/BeforeAfterPairs";
import BookingPortalLink from "@/components/BookingPortalLink";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FaqList from "@/components/FaqList";
import GoogleMapEmbed from "@/components/GoogleMapEmbed";
import Icon from "@/components/Icon";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
import { FaqSchema } from "@/components/SchemaMarkup";
import SiteHero from "@/components/SiteHero";
import UnifiedCleaningChecklist from "@/components/UnifiedCleaningChecklist";
import UnifiedPriceEstimator from "@/components/UnifiedPriceEstimator";
import WorkPhoto from "@/components/WorkPhoto";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { business, shawEntity, shawEntityLive } from "@/lib/business";
import { googleReviews } from "@/lib/googleReviews";
import {
  bathroomResultPhotos,
  heroSafeRealWorkPhotos,
  homeResultPhotos,
  legacyShowerPair,
  ovenInteriorPair,
  pickHeroSafePhoto,
  refrigeratorFullPair,
  showerDetailPair,
  tubSurroundPair,
  ventDetailPair,
  type RealWorkPhoto,
} from "@/lib/realWorkPhotos";
import type { ServiceArea } from "@/lib/serviceAreas";
import { getServiceAreaSchema } from "@/lib/serviceAreas";

const siteUrl = "https://newstarcleaning.com";

// Every city & neighborhood hub uses bright, full architectural room frames
// (zero excluded hero shots, zero macro tile swatches, zero dim empty closets).
const areaHeroPhotos: Record<string, RealWorkPhoto> = {
  fresno: homeResultPhotos[0],
  clovis: bathroomResultPhotos[1],
  madera: bathroomResultPhotos[0],
  "north-fresno": bathroomResultPhotos[0],
  "fig-garden": homeResultPhotos[0],
  "woodward-park": bathroomResultPhotos[1],
  "tower-district": homeResultPhotos[0],
};

const areaPlanPhotoCandidates: Record<string, RealWorkPhoto[]> = {
  fresno: [bathroomResultPhotos[0], bathroomResultPhotos[1], homeResultPhotos[2]],
  clovis: [homeResultPhotos[0], bathroomResultPhotos[0], homeResultPhotos[2]],
  madera: [homeResultPhotos[0], bathroomResultPhotos[1], homeResultPhotos[2]],
  "north-fresno": [homeResultPhotos[0], bathroomResultPhotos[1], homeResultPhotos[2]],
  "fig-garden": [bathroomResultPhotos[0], bathroomResultPhotos[1], homeResultPhotos[2]],
  "woodward-park": [homeResultPhotos[0], bathroomResultPhotos[0], homeResultPhotos[2]],
  "tower-district": [bathroomResultPhotos[0], homeResultPhotos[2], bathroomResultPhotos[1]],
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

// Assign 3 uncut verbatim Google reviews per hub for a balanced 3-column hairline ledger
// without repeating the same pairing across sibling hubs or inflating 5-gram overlap.
const areaReviewIds: Record<string, string[]> = {
  fresno: ["merle-f", "nicholas-m", "daisy-m"],
  clovis: ["daumdatta", "joel-s", "miranda-g"],
  madera: ["joel-s", "nicholas-m", "daisy-m"],
  "north-fresno": ["nicholas-m", "daumdatta", "daisy-m"],
  "fig-garden": ["daisy-m", "merle-f", "miranda-g"],
  "woodward-park": ["daumdatta", "nicholas-m", "miranda-g"],
  "tower-district": ["merle-f", "joel-s", "miranda-g"],
};

const FRESNO_NEIGHBORHOODS = new Set(["tower-district", "fig-garden", "woodward-park"]);
const FRESNO_SUB_HUBS = new Set(["north-fresno", "tower-district", "fig-garden", "woodward-park"]);

const fresnoNeighborhoodHubRoutes = [
  { href: "/cleaning-services-north-fresno", label: "House cleaning in North Fresno" },
  { href: "/cleaning-services-woodward-park", label: "House cleaning in Woodward Park" },
  { href: "/cleaning-services-fig-garden", label: "House cleaning in Fig Garden" },
  { href: "/cleaning-services-tower-district", label: "House cleaning in Tower District" },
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
  const isFresnoSubHub = FRESNO_SUB_HUBS.has(area.slug);
  const areaDisplay = isFresnoNeighborhood ? `${area.name}, Fresno, CA` : area.slug === "north-fresno" ? "North Fresno" : `${area.name}, CA`;
  const directBookingUrl = resolveDirectBookingUrl();
  const heroPhoto = pickHeroSafePhoto([areaHeroPhotos[area.slug] ?? heroSafeRealWorkPhotos[0]]);
  const areaProofPairs = [
    ...(areaProofPairMap[area.slug as keyof typeof areaProofPairMap] ?? areaProofPairMap.fresno),
  ];
  const planPhoto = pickHeroSafePhoto(
    areaPlanPhotoCandidates[area.slug] ?? heroSafeRealWorkPhotos,
    [heroPhoto],
  );
  const reviewIds = areaReviewIds[area.slug] ?? ["merle-f", "nicholas-m", "daisy-m"];
  const areaReviews = reviewIds
    .map((id) => googleReviews.find((review) => review.id === id))
    .filter((review): review is NonNullable<typeof review> => Boolean(review));
  const areaFaqs = area.faqs;
  const { headings } = area;

  const contextualHrefs = new Set(area.contextualBodyLinks.map((link) => link.href));
  const extraGuides = (area.guideLinks ?? []).filter((guide) => !contextualHrefs.has(guide.href));
  const nearbyLinks = area.nearbyAreas.filter((nearby) => {
    const slug = serviceAreaSlug(nearby);
    if (slug === area.slug) return false;
    if (area.slug === "fresno" && FRESNO_SUB_HUBS.has(slug)) return false;
    return true;
  });
  const breadcrumbs = isFresnoSubHub
    ? [
        { label: "Home", href: "/" },
        { label: "Service areas", href: "/service-areas" },
        { label: "Fresno", href: "/cleaning-services-fresno" },
      ]
    : [
        { label: "Home", href: "/" },
        { label: "Service areas", href: "/service-areas" },
      ];
  const breadcrumbSchemaItems = isFresnoSubHub
    ? [
        { name: "Home", url: siteUrl },
        { name: "Service Areas", url: `${siteUrl}/service-areas` },
        { name: "Fresno Cleaning Services", url: `${siteUrl}/cleaning-services-fresno` },
        { name: `${area.name} Cleaning Services`, url: `${siteUrl}/cleaning-services-${area.slug}` },
      ]
    : [
        { name: "Home", url: siteUrl },
        { name: "Service Areas", url: `${siteUrl}/service-areas` },
        { name: `${area.name} Cleaning Services`, url: `${siteUrl}/cleaning-services-${area.slug}` },
      ];

  return (
    <div className="site-reference">
      <SiteHero
        title={area.h1}
        description={area.description}
        descriptionBeforeProof
        photo={heroPhoto}
        proof={<ProofRow tone="light" />}
        breadcrumbs={breadcrumbs}
      >
        <UnifiedPriceEstimator
          id="price"
          city={area.name}
          directBookingUrl={directBookingUrl}
          source={`organic_${area.slug}_price`}
        />
      </SiteHero>

      <section
        className="border-b border-[var(--color-hairline)] bg-[var(--color-paper)]"
        aria-labelledby="area-review-title"
      >
        <div className="mx-auto max-w-[var(--container-max)] px-5 py-12 md:px-8 lg:px-10 lg:py-16">
          <div className="ns-section-head">
            <h2 id="area-review-title" className="ns-h2">
              {headings.feedback}
            </h2>
          </div>
          <ReviewCards topic="home" reviews={areaReviews} lead />
        </div>
      </section>

      <section className="site-muted" aria-labelledby="area-dispatch-title">
        <div className="site-section">
          <div className="site-split">
            <div className="min-w-0">
              <p className="type-meta tabular-nums text-[var(--color-slate)]">
                ZIP codes served: {area.servedZips.join(", ")}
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
                <ul className="site-list !mt-2 lg:text-lg">
                  {area.homeProfiles.map((profile) => (
                    <li key={profile}>{profile}</li>
                  ))}
                </ul>
                <h3 className="mt-8 text-[16px] font-bold text-[var(--color-ink)] lg:text-[18px]">
                  {headings.commonJobs}
                </h3>
                <ul className="site-list !mt-2 lg:text-lg">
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

        <div className="mt-8">
          <UnifiedCleaningChecklist
            variant="preview"
            city={area.name}
            directBookingUrl={directBookingUrl}
          />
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
                  Cleaning by Fresno neighborhood
                </h3>
                <div className="site-links mt-3">
                  {fresnoNeighborhoodHubRoutes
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
              {nearbyLinks.map((nearby) => (
                <Link
                  key={nearby}
                  href={`/cleaning-services-${serviceAreaSlug(nearby)}`}
                  className="home-text-link lg:text-lg"
                >
                  House cleaning in {nearby}
                </Link>
              ))}
              <Link href="/service-areas" className="home-text-link lg:text-lg">
                All service areas
              </Link>
            </div>
            {isCity ? (
              <div className="mt-6 border-t border-[var(--color-hairline)] pt-6">
                <h3 className="text-base font-bold text-[var(--color-ink)] lg:text-lg">
                  Workplace &amp; remodel cleaning in {area.name}
                </h3>
                <div className="site-links mt-2">
                  <Link href="/services/commercial-cleaning" className="home-text-link lg:text-lg">
                    Office and commercial cleaning
                  </Link>
                  <Link href="/services/post-construction-cleaning" className="home-text-link lg:text-lg">
                    Post-construction cleaning
                  </Link>
                  <Link href="/commercial-quote" className="home-text-link lg:text-lg">
                    Request a commercial quote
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
        <div className="ns-moon-haze-inner">
          <div className="ns-moon-haze-sheet">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center">
              <div className="site-copy min-w-0">
                <h2 id="area-closing-title" className="ns-h2 !mt-0">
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
                      sessionHome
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

      <BreadcrumbSchema items={breadcrumbSchemaItems} />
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
