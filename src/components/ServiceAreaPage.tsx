import Image from "next/image";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import BeforeAfterPairs from "@/components/BeforeAfterPairs";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FaqList from "@/components/FaqList";
import GoogleMapEmbed from "@/components/GoogleMapEmbed";
import GoogleRating from "@/components/GoogleRating";
import HomeServices from "@/components/HomeServices";
import Icon from "@/components/Icon";
import LocalNotes from "@/components/LocalNotes";
import PricePicker from "@/components/PricePicker";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
import ReviewCarouselShell from "@/components/ReviewCarouselShell";
import SectionActionPair from "@/components/SectionActionPair";
import SiteHero from "@/components/SiteHero";
import WhyNewStarComparison from "@/components/WhyNewStarComparison";
import WorkPhoto from "@/components/WorkPhoto";
import { business } from "@/lib/business";
import type { ServiceArea } from "@/lib/serviceAreas";
import { getServiceAreaSchema } from "@/lib/serviceAreas";
import { isIndexableCity } from "@/lib/serviceCityPages";
import {
  bathroomResultPhotos,
  cleanBathroomPhoto,
  emptyHomeResultPhotos,
  homeResultPhotos,
  kitchenSurfacesPhoto,
  vanityDetailPhoto,
  legacyShowerPair,
  ovenInteriorPair,
  refrigeratorFullPair,
  showerDetailPair,
  tubSurroundPair,
  ventDetailPair,
  pickUnusedPhoto,
  type RealWorkPhoto,
} from "@/lib/realWorkPhotos";
import { googleReviews } from "@/lib/googleReviews";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";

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
const proofPairs = [
  tubSurroundPair,
  showerDetailPair,
  ventDetailPair,
  refrigeratorFullPair,
  ovenInteriorPair,
  legacyShowerPair,
];
const areaPairOffsets: Record<string, number> = {
  fresno: 0,
  clovis: 1,
  madera: 2,
  "north-fresno": 3,
  "fig-garden": 4,
  "woodward-park": 5,
  "tower-district": 2,
};
const reviews = ["merle-f", "daumdatta", "joel-s"].map(
  (id) => googleReviews.find((review) => review.id === id)!,
);

// Fig Garden, Tower District and Woodward Park are Fresno neighborhoods, so the
// H1 names the city a visitor would recognize instead of a bare ", CA".
// North Fresno already carries the city in its name and keeps ", CA".
const FRESNO_NEIGHBORHOODS = new Set([
  "tower-district",
  "fig-garden",
  "woodward-park",
]);

function areaReviewsHeading(area: ServiceArea): string {
  switch (area.slug) {
    case "fresno":
      return "What Fresno homeowners say";
    case "clovis":
      return "What Clovis and Fresno homeowners say";
    case "madera":
      return "What Madera, Tesoro Viejo, and Riverstone homeowners say";
    case "north-fresno":
      return "What North Fresno homeowners say";
    case "fig-garden":
      return "What Fig Garden and Fresno homeowners say";
    case "woodward-park":
      return "What Woodward Park and North Fresno homeowners say";
    case "tower-district":
      return "What Tower District and Central Fresno homeowners say";
    case "sunnyside":
      return "What Sunnyside and East Fresno homeowners say";
    default:
      return area.name.includes("Fresno")
        ? `What ${area.name} homeowners say`
        : `What ${area.name} and Fresno homeowners say`;
  }
}

export default function ServiceAreaPage({
  area,
  comparison = <WhyNewStarComparison headingId="area-compare-title" />,
}: {
  area: ServiceArea;
  comparison?: ReactNode;
}) {
  const isCity = ["fresno", "clovis", "madera"].includes(area.slug);
  const isFresnoNeighborhood = FRESNO_NEIGHBORHOODS.has(area.slug);
  const heroLocation = isFresnoNeighborhood ? "Fresno" : "CA";
  const areaDisplay = isFresnoNeighborhood
    ? `${area.name}, Fresno`
    : `${area.name}, CA`;
  const directBookingUrl = resolveDirectBookingUrl();
  const heroPhoto = areaHeroPhotos[area.slug] ?? homeResultPhotos[0];
  const pairOffset = areaPairOffsets[area.slug] ?? 0;
  const areaProofPairs = [
    ...proofPairs.slice(pairOffset),
    ...proofPairs.slice(0, pairOffset),
  ];
  const usedPhotos = [
    heroPhoto,
    ...(area.planCards?.map((card) => card.photo) ?? []),
  ];
  const bandPhoto = pickUnusedPhoto(
    [
      bathroomResultPhotos[0],
      bathroomResultPhotos[1],
      homeResultPhotos[0],
      homeResultPhotos[2],
    ],
    usedPhotos,
  );
  const servicePhotos = {
    "standard-cleaning": pickUnusedPhoto(
      [homeResultPhotos[0], homeResultPhotos[2], homeResultPhotos[1]],
      [...usedPhotos, bandPhoto],
    ),
    "deep-cleaning": pickUnusedPhoto(
      [cleanBathroomPhoto, bathroomResultPhotos[1], vanityDetailPhoto],
      [...usedPhotos, bandPhoto],
    ),
    "move-out-cleaning": emptyHomeResultPhotos[1],
  };
  const planPhoto = area.planCards
    ? null
    : pickUnusedPhoto(
        [
          bathroomResultPhotos[1],
          vanityDetailPhoto,
          homeResultPhotos[1],
          homeResultPhotos[2],
        ],
        [...usedPhotos, bandPhoto, ...Object.values(servicePhotos)],
      );
  const areaFaqs = area.faqs || [
    {
      question: `Do you provide house cleaning in ${areaDisplay}?`,
      answer: `Yes. New Star Cleaning serves ${areaDisplay} with recurring standard cleaning, deep cleaning, and move-in/move-out cleaning. ${area.localProof}`,
    },
    {
      question: isFresnoNeighborhood
        ? `Which areas around ${area.name} do you serve?`
        : `Which ${area.name} neighborhoods do you serve?`,
      answer: `We serve ${area.neighborhoods.slice(0, 4).join(", ")} and nearby parts of ${area.county}. If your exact neighborhood is not listed, request a quote and we will confirm coverage.`,
    },
    {
      question: `What cleaning services are available in ${area.name}?`,
      answer: `${area.name} clients can book recurring standard cleaning, one-time deep cleaning, and move-in/move-out cleaning, plus optional add-ons like oven, fridge, interior windows, and carpet shampooing. Common local requests include ${area.commonJobs.slice(0, 2).join(" and ")}.`,
    },
    {
      question: `How quickly can I book a cleaner in ${area.name}?`,
      answer:
        area.slug === "north-fresno"
          ? "Available windows depend on the address, cleaning scope and schedule. Enter your home details for pricing, then review the available times or contact us about a deadline."
          : area.bookingNote,
    },
  ];
  const primaryCostGuide =
    area.slug === "clovis"
      ? {
          href: "/blog/house-cleaning-cost-clovis",
          label: "2026 Clovis house cleaning pricing guide",
        }
      : {
          href: "/blog/house-cleaning-cost-fresno",
          label: "2026 Fresno and Clovis house cleaning pricing guide",
        };

  const rawServiceGuides: Array<{ href: string; label: string }> = [
    ...(isIndexableCity(area.slug)
      ? [
          {
            href: `/standard-cleaning-${area.slug}`,
            label: `Standard cleaning in ${area.name}`,
          },
          {
            href: `/deep-cleaning-${area.slug}`,
            label: `Deep cleaning in ${area.name}`,
          },
          {
            href: `/move-out-cleaning-${area.slug}`,
            label: `Move-out cleaning in ${area.name}`,
          },
        ]
      : []),
    { href: "/pricing", label: "2026 flat-rate pricing by home size" },
    primaryCostGuide,
    {
      href: "/blog/deep-cleaning-cost-fresno",
      label: "Deep cleaning cost guide",
    },
    {
      href: "/blog/move-out-cleaning-cost-fresno",
      label: "Move-out cleaning cost guide",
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
    ...(area.guideLinks ?? []),
  ];
  const seenGuideHrefs = new Set<string>();
  const serviceGuides = rawServiceGuides.filter((item) => {
    if (seenGuideHrefs.has(item.href)) return false;
    seenGuideHrefs.add(item.href);
    return true;
  });

  return (
    <div className="site-reference">
      <SiteHero
        title={`House cleaning services in ${area.name}, ${heroLocation}`}
        description={area.description}
        photo={heroPhoto}
        proof={<ProofRow tone="light" />}
        breadcrumbs={[
          { label: "Home", href: "/" },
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

      <section aria-labelledby="area-reviews-title">
        <div className="ns-section">
          <div className="ns-section-head">
            <h2 id="area-reviews-title" className="ns-h2">
              {areaReviewsHeading(area)}
            </h2>
            <GoogleRating prominent />
          </div>
          <ReviewCarouselShell count={reviews.length}>
            <ReviewCards topic="home" reviews={reviews} lead />
          </ReviewCarouselShell>
          <SectionActionPair
            priceAnchorHref="#price"
            ctaLocation={`area_${area.slug}_reviews`}
            phoneLocation={`area_${area.slug}_reviews_phone`}
            note="Upfront flat rate, $0 charged today."
          />
        </div>
      </section>

      <section
        className="border-y border-hairline bg-band-subtle"
        aria-labelledby="area-results-title"
      >
        <div className="ns-section">
          <div className="ns-section-head">
            <h2 id="area-results-title" className="ns-h2">
              Before and after from real New Star jobs
            </h2>
          </div>
          <BeforeAfterPairs pairs={areaProofPairs} />
          <div className="home-section-more">
            <Link href="/our-work" className="home-text-link">
              See all before-and-after results
            </Link>
          </div>
          <SectionActionPair
            priceAnchorHref="#price"
            ctaLocation={`area_${area.slug}_results`}
            phoneLocation={`area_${area.slug}_results_phone`}
            note="All supplies, HEPA vacuums, and dry blind dusting included."
          />
        </div>
      </section>

      <section className="site-section" aria-labelledby="area-services-title">
        <div className="ns-section-head">
          <div>
            <h2 id="area-services-title" className="ns-h2">
              Which cleaning fits your {area.name} home?
            </h2>
            <p className="mt-2 max-w-prose text-base leading-relaxed text-slate">
              Every visit includes professional cleaning supplies, color-coded
              microfiber cloths, HEPA-grade vacuums, and dry dusting of
              reachable blinds and window sills.
            </p>
          </div>
          <Link href="/checklist" className="home-text-link">
            Full room-by-room checklists
          </Link>
        </div>

        <Suspense fallback={null}>
          <HomeServices defaultCity={area.name} photos={servicePhotos}>
            <p className="home-service-notes">
              Supplies, HEPA vacuums, and dry blind dusting are included on
              every visit. Move-in and move-out cleaning includes empty cabinet,
              drawer, and closet interiors (Essentials), with Complete
              Out-the-Door available to bundle inside fridge, inside oven, and
              auto-sized interior windows and tracks.
            </p>
          </HomeServices>
        </Suspense>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-hairline pt-5">
          <p className="text-sm leading-relaxed text-slate tabular-nums">
            Flat-rate floors in {area.name} start at $165 for standard upkeep,
            $235 for deep cleaning, and $325 for empty-home move-in or move-out
            cleaning.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <Link href="/pricing" className="home-text-link text-sm">
              2026 flat-rate pricing
            </Link>
            <Link href="/checklist" className="home-text-link text-sm">
              Room-by-room checklist
            </Link>
          </div>
        </div>
      </section>

      <section
        id="why-new-star"
        className="border-y border-hairline bg-band-subtle"
        aria-labelledby="area-compare-title"
      >
        <div className="site-section">{comparison}</div>
      </section>

      <section aria-labelledby="area-local-title">
        <div className="site-section">
          {area.planCards ? (
            <>
              <div className="ns-section-head">
                <h2 id="area-local-title" className="ns-h2">
                  How we clean {area.name} homes
                </h2>
              </div>
              <div className="site-plan-cards">
                {area.planCards.map((card) => (
                  <article className="site-plan-card" key={card.title}>
                    <div className="site-plan-frame" data-work-photo="detail">
                      <Image
                        src={card.photo.src}
                        alt={card.photo.alt}
                        fill
                        sizes="(min-width: 1024px) 400px, 40vw"
                      />
                    </div>
                    <div>
                      <h3>{card.title}</h3>
                      <p>{card.body}</p>
                    </div>
                  </article>
                ))}
              </div>
            </>
          ) : planPhoto ? (
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
              <div className="min-w-0 lg:col-span-7">
                <h2 id="area-local-title" className="ns-h2">
                  How we clean {area.name} homes
                </h2>
                <p className="site-intro">{area.localProof}</p>
                <p className="mt-4 max-w-prose text-base leading-relaxed text-slate">
                  {area.localContent}
                </p>
                <div className="mt-8 grid gap-8 border-t border-hairline pt-6 sm:grid-cols-2">
                  <div>
                    <h3 className="text-base font-bold text-ink">
                      Homes we clean in {area.name}
                    </h3>
                    <ul className="site-list">
                      {area.homeProfiles.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-ink">
                      Common local requests
                    </h3>
                    <ul className="site-list">
                      {area.commonJobs.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="min-w-0 lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
                <WorkPhoto photo={planPhoto} caption={planPhoto.caption} />
              </div>
            </div>
          ) : null}
          <SectionActionPair
            priceAnchorHref="#price"
            ctaLocation={`area_${area.slug}_local`}
            phoneLocation={`area_${area.slug}_local_phone`}
            note={`Serving ${areaDisplay} and nearby ${area.county} streets.`}
          />
        </div>
      </section>

      <section
        className="border-y border-hairline bg-band-subtle"
        aria-labelledby="area-nearby-title"
      >
        <div className="site-section">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="min-w-0 lg:col-span-7">
              <h2 id="area-nearby-title" className="ns-h2">
                Serving {areaDisplay} and nearby neighborhoods
              </h2>
              <p className="site-intro">
                Active routes across {area.neighborhoods.slice(0, 5).join(", ")},
                and surrounding {area.county} streets.
              </p>

              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="text-base font-bold text-ink">
                    Nearby neighborhoods
                  </h3>
                  <ul className="mt-3 divide-y divide-hairline border-y border-hairline">
                    {area.nearbyAreas.map((nearby) => (
                      <li key={nearby}>
                        <Link
                          href={`/cleaning-services-${serviceAreaSlug(nearby)}`}
                          className="flex min-h-12 items-center py-2 text-base font-bold text-navy underline-offset-4 hover:underline"
                        >
                          House cleaning in {nearby}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link
                        href="/service-areas"
                        className="flex min-h-12 items-center py-2 text-base font-bold text-navy underline-offset-4 hover:underline"
                      >
                        All Fresno, Clovis and Madera areas
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-base font-bold text-ink">
                    Service guides in {area.name}
                  </h3>
                  <ul className="mt-3 divide-y divide-hairline border-y border-hairline">
                    {serviceGuides.map((guide) => (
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

            <div className="min-w-0 lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <GoogleMapEmbed areaName={area.name} />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="area-faq-title">
        <div className="site-section site-split">
          <div className="site-copy lg:sticky lg:top-28 lg:self-start">
            <h2 id="area-faq-title">Questions about cleaning in {area.name}</h2>
            <p className="site-intro">
              Straight answers on pricing floors, scheduling windows, supplies,
              and local surfaces in {areaDisplay}.
            </p>
            <div className="site-actions">
              <a href="#price" className="home-button">
                See your price
              </a>
              <a
                href={business.phoneHref}
                data-phone-location={`area_${area.slug}_faq_phone`}
                className="home-button-secondary tabular-nums"
              >
                <Icon name="phone" />
                <span>{business.phoneDisplay}</span>
              </a>
            </div>
          </div>
          <div>
            <FaqList faqs={areaFaqs} />
            <LocalNotes
              title={`More about cleaning in ${area.name}`}
              notes={[
                {
                  summary: `How we price a ${area.name} home`,
                  children: <p>{area.localContent}</p>,
                },
                {
                  summary: `${area.name} neighborhoods we cover`,
                  children: (
                    <>
                      <p>{area.neighborhoods.join(", ")}</p>
                      {area.neighborhoodNotes ? (
                        <dl>
                          {area.neighborhoodNotes.map((note) => (
                            <div key={note.title}>
                              <dt>{note.title}</dt>
                              <dd>{note.body}</dd>
                            </div>
                          ))}
                        </dl>
                      ) : null}
                      <p>
                        If your exact street is not shown, send the address and
                        we will confirm coverage before quoting.
                      </p>
                    </>
                  ),
                },
                ...(area.serviceDetails?.standard
                  ? [
                      {
                        id: "standard-cleaning",
                        summary: `Regular cleaning in ${area.name}`,
                        children: (
                          <>
                            <p>{area.serviceDetails.standard}</p>
                            <Link
                              href={`/standard-cleaning-${area.slug}`}
                              className="home-text-link"
                            >
                              Standard cleaning in {area.name}
                            </Link>
                          </>
                        ),
                      },
                    ]
                  : []),
                ...(area.serviceDetails
                  ? [
                      {
                        id: "deep-cleaning",
                        summary: `Deep cleaning in ${area.name}`,
                        children: (
                          <>
                            <p>{area.serviceDetails.deep}</p>
                            <div className="site-links">
                              <Link
                                href={`/deep-cleaning-${area.slug}`}
                                className="home-text-link"
                              >
                                Deep cleaning in {area.name}
                              </Link>
                              <Link
                                href="/services/deep-cleaning"
                                className="home-text-link"
                              >
                                See the full deep-cleaning scope
                              </Link>
                            </div>
                          </>
                        ),
                      },
                      {
                        id: "move-out-cleaning",
                        summary: `Move-out cleaning in ${area.name}`,
                        children: (
                          <>
                            <p>{area.serviceDetails.move}</p>
                            <div className="site-links">
                              <Link
                                href={`/move-out-cleaning-${area.slug}`}
                                className="home-text-link"
                              >
                                Move-out cleaning in {area.name}
                              </Link>
                              <Link
                                href="/services/move-out-cleaning"
                                className="home-text-link"
                              >
                                See the full move-in and move-out scope
                              </Link>
                            </div>
                          </>
                        ),
                      },
                    ]
                  : []),
                {
                  summary: "Office or building-project cleaning",
                  children: (
                    <>
                      <p>
                        Offices, small commercial spaces, and construction or
                        renovation final cleans in {area.name} are scoped from a
                        walkthrough or photo review on month-to-month terms with
                        no long contracts. Certificate of insurance (COI)
                        available on request.
                      </p>
                      <div className="site-links">
                        {isCity ? (
                          <Link
                            href="/services/standard-cleaning#apartments"
                            className="home-text-link"
                          >
                            Apartment cleaning scope
                          </Link>
                        ) : null}
                        <Link
                          href="/services/commercial-cleaning"
                          className="home-text-link"
                        >
                          Office and commercial cleaning
                        </Link>
                        <Link
                          href="/services/post-construction-cleaning"
                          className="home-text-link"
                        >
                          Post-construction cleaning
                        </Link>
                      </div>
                    </>
                  ),
                },
              ]}
            />
          </div>
        </div>
      </section>

      <section
        id="quote"
        className="ns-moon-haze"
        aria-labelledby="area-closing-title"
      >
        <div className="home-wrap">
          <div className="ns-closing-sheet grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <figure
              data-work-photo="detail"
              className="m-0 min-w-0 lg:col-span-5"
            >
              <div className="site-price-band-frame">
                <Image
                  src={bandPhoto.src}
                  alt={bandPhoto.alt}
                  fill
                  sizes="(min-width: 1024px) 480px, 100vw"
                />
              </div>
            </figure>
            <div className="min-w-0 lg:col-span-7">
              <h2 id="area-closing-title">
                See your {area.name} flat rate before you book
              </h2>
              <p className="site-intro">
                Enter your home details in the calculator above for an upfront
                flat rate with $0 charged today, or call or text our local
                Fresno dispatch directly.
              </p>
              <p className="site-note">{area.bookingNote}</p>
              <div className="site-actions">
                <a href="#price" className="home-button">
                  See your price &amp; book
                </a>
                <a
                  href={business.phoneHref}
                  data-phone-location={`area_${area.slug}_closing_phone`}
                  className="home-button-secondary tabular-nums"
                >
                  <Icon name="phone" />
                  <span>{business.phoneDisplay}</span>
                </a>
                <a
                  href={business.phoneHref.replace("tel:", "sms:")}
                  data-phone-location={`area_${area.slug}_closing_sms`}
                  className="home-text-link tabular-nums"
                >
                  Text {business.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: siteUrl },
          { name: "Service Areas", url: `${siteUrl}/service-areas` },
          {
            name: `${area.name} Cleaning Services`,
            url: `${siteUrl}/cleaning-services-${area.slug}`,
          },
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
              name: `${area.name} Cleaning Services`,
              itemListElement: [
                {
                  "@type": "Offer",
                  url: `${siteUrl}/standard-cleaning-${area.slug}`,
                  priceCurrency: "USD",
                  priceSpecification: {
                    "@type": "PriceSpecification",
                    minPrice: 165,
                    priceCurrency: "USD",
                  },
                  itemOffered: {
                    "@type": "Service",
                    name: `Recurring & Standard House Cleaning in ${area.name}`,
                    url: `${siteUrl}/services/standard-cleaning`,
                  },
                },
                {
                  "@type": "Offer",
                  url: `${siteUrl}/deep-cleaning-${area.slug}`,
                  priceCurrency: "USD",
                  priceSpecification: {
                    "@type": "PriceSpecification",
                    minPrice: 235,
                    priceCurrency: "USD",
                  },
                  itemOffered: {
                    "@type": "Service",
                    name: `Deep Cleaning in ${area.name}`,
                    url: `${siteUrl}/services/deep-cleaning`,
                  },
                },
                {
                  "@type": "Offer",
                  url: `${siteUrl}/move-out-cleaning-${area.slug}`,
                  priceCurrency: "USD",
                  priceSpecification: {
                    "@type": "PriceSpecification",
                    minPrice: 325,
                    priceCurrency: "USD",
                  },
                  itemOffered: {
                    "@type": "Service",
                    name: `Move-In/Move-Out Cleaning in ${area.name}`,
                    url: `${siteUrl}/services/move-out-cleaning`,
                  },
                },
                ...(isCity
                  ? [
                      {
                        "@type": "Offer",
                        url: `${siteUrl}/services/commercial-cleaning`,
                        itemOffered: {
                          "@type": "Service",
                          name: `Office & Commercial Cleaning in ${area.name}`,
                          url: `${siteUrl}/services/commercial-cleaning`,
                        },
                      },
                      {
                        "@type": "Offer",
                        url: `${siteUrl}/services/post-construction-cleaning`,
                        itemOffered: {
                          "@type": "Service",
                          name: `Post-Construction Cleaning in ${area.name}`,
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: areaFaqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }),
        }}
      />
    </div>
  );
}

function serviceAreaSlug(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

