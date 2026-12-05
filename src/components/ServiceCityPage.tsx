import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import BookingPortalLink from "@/components/BookingPortalLink";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import PhotoStrip from "@/components/PhotoStrip";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
import ServiceCityLocalCopy from "@/components/ServiceCityLocalCopy";
import SiteHero from "@/components/SiteHero";
import UnifiedCleaningChecklist from "@/components/UnifiedCleaningChecklist";
import UnifiedPriceEstimator from "@/components/UnifiedPriceEstimator";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { business } from "@/lib/business";
import { googleReviews, type GoogleReview } from "@/lib/googleReviews";
import {
  bathroomResultPhotos,
  cleanBathroomPhoto,
  emptyHomeResultPhotos,
  homeResultPhotos,
  isHeroSafePhoto,
  type RealWorkPhoto,
} from "@/lib/realWorkPhotos";
import { getServiceAreaSchema, serviceAreas } from "@/lib/serviceAreas";
import { compactScopeTables, getServiceCityContent } from "@/lib/serviceCityPages";
import { servicePresentation } from "@/lib/servicePresentation";
import { services, type ServiceDefinition } from "@/lib/services";
import { socialMetadata } from "@/lib/socialMeta";

const SITE_URL = "https://newstarcleaning.com";

const COMBO_CITY_SLUGS = [
  "fresno",
  "clovis",
  "madera",
  "north-fresno",
  "tower-district",
  "fig-garden",
  "woodward-park",
] as const;

interface RouteParams {
  params: Promise<{ serviceCity: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  const params: { serviceCity: string }[] = [];
  for (const service of services) {
    for (const city of COMBO_CITY_SLUGS) {
      params.push({ serviceCity: `${service.slug}-${city}` });
    }
  }
  return params;
}

interface ParsedSlug {
  service: ServiceDefinition;
  citySlug: string;
  cityName: string;
}

function parseSlug(slug: string): ParsedSlug | null {
  for (const service of services) {
    const prefix = `${service.slug}-`;
    if (!slug.startsWith(prefix)) continue;
    const citySlug = slug.slice(prefix.length);
    if (!(COMBO_CITY_SLUGS as readonly string[]).includes(citySlug)) {
      continue;
    }
    const area = serviceAreas.find((a) => a.slug === citySlug);
    const cityName =
      area?.name ??
      citySlug
        .split("-")
        .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
        .join(" ");
    return { service, citySlug, cityName };
  }
  return null;
}

function quoteFormService(service: ServiceDefinition) {
  return service.slug === "standard-cleaning"
    ? "Standard recurring cleaning"
    : service.slug === "deep-cleaning"
      ? "Deep cleaning"
      : "Move-in / move-out cleaning";
}

function formatLocality(citySlug: string, cityName: string): string {
  if (["fig-garden", "woodward-park", "tower-district"].includes(citySlug)) {
    return `${cityName}, Fresno, CA`;
  }
  if (citySlug === "north-fresno") {
    return "North Fresno";
  }
  return `${cityName}, CA`;
}

function photoFrameKey(photo: RealWorkPhoto): string {
  return photo.src === cleanBathroomPhoto.src ? bathroomResultPhotos[0].src : photo.src;
}

function workPhotosForRoute(
  slug: ServiceDefinition["slug"],
  citySlug: string,
  heroPhoto?: RealWorkPhoto,
): RealWorkPhoto[] {
  const basePool: RealWorkPhoto[] =
    slug === "standard-cleaning"
      ? [
          homeResultPhotos[0],
          bathroomResultPhotos[0],
          bathroomResultPhotos[1],
          homeResultPhotos[2],
          bathroomResultPhotos[2],
        ]
      : slug === "deep-cleaning"
        ? [
            bathroomResultPhotos[0],
            bathroomResultPhotos[1],
            homeResultPhotos[0],
            homeResultPhotos[2],
            bathroomResultPhotos[2],
          ]
        : [
            emptyHomeResultPhotos[5],
            homeResultPhotos[0],
            bathroomResultPhotos[0],
            bathroomResultPhotos[1],
            bathroomResultPhotos[2],
          ];

  const safePool = basePool.filter(isHeroSafePhoto);
  const cityIndex = Math.max(0, (COMBO_CITY_SLUGS as readonly string[]).indexOf(citySlug));
  const offset = safePool.length > 0 ? cityIndex % safePool.length : 0;
  const rotated = [...safePool.slice(offset), ...safePool.slice(0, offset)];

  const excludedFrame = heroPhoto ? photoFrameKey(heroPhoto) : null;
  const seen = new Set<string>(excludedFrame ? [excludedFrame] : []);
  const selected: RealWorkPhoto[] = [];

  for (const candidate of rotated) {
    const key = photoFrameKey(candidate);
    if (seen.has(key)) continue;
    seen.add(key);
    selected.push(candidate);
    if (selected.length === 4) break;
  }

  return selected;
}

function reviewsForRoute(
  slug: ServiceDefinition["slug"],
  citySlug: string,
  assignedReviewId?: string,
): GoogleReview[] {
  const lead =
    googleReviews.find((review) => review.id === assignedReviewId) ?? googleReviews[0];
  const concisePool = googleReviews.filter(
    (review) => review.id !== "merle-f" && review.id !== "daumdatta" && review.id !== lead.id,
  );
  const serviceIndex =
    slug === "standard-cleaning" ? 0 : slug === "deep-cleaning" ? 1 : 2;
  const cityIndex = Math.max(0, (COMBO_CITY_SLUGS as readonly string[]).indexOf(citySlug));
  const offset = concisePool.length > 0 ? (serviceIndex + cityIndex) % concisePool.length : 0;
  const rotated = [...concisePool.slice(offset), ...concisePool.slice(0, offset)];
  return [lead, ...rotated.slice(0, 2)];
}

export async function generateMetadata({ params }: RouteParams): Promise<Metadata> {
  const { serviceCity } = await params;
  const parsed = parseSlug(serviceCity);
  if (!parsed) return {};

  const { service, citySlug, cityName } = parsed;
  const locality = formatLocality(citySlug, cityName);
  const content = getServiceCityContent(service.slug, citySlug);
  const renderedTitle =
    content?.renderedTitle ?? `${service.shortName} in ${locality} | New Star Cleaning`;
  const description =
    content?.description ??
    `${service.shortName} in ${locality} from $${service.startingPrice ?? 165}. Review included scope, optional add-ons, and upfront pricing online.`;
  const isIndexable = Boolean(content && content.noindex !== true);

  return {
    title: { absolute: renderedTitle },
    description,
    robots: isIndexable ? { index: true, follow: true } : { index: false, follow: true },
    alternates: { canonical: `/${serviceCity}` },
    ...socialMetadata({
      title: renderedTitle,
      description,
      url: `${SITE_URL}/${serviceCity}`,
    }),
  };
}

export default async function ServiceCityPage({ params }: RouteParams) {
  const { serviceCity } = await params;
  const parsed = parseSlug(serviceCity);
  if (!parsed) notFound();

  const { service, citySlug, cityName } = parsed;
  const locality = formatLocality(citySlug, cityName);
  const presentation = servicePresentation[service.slug];
  const content = getServiceCityContent(service.slug, citySlug);
  const directBookingUrl = resolveDirectBookingUrl();
  const calcService: "STANDARD" | "DEEP" | "MOVE_OUT" =
    service.slug === "deep-cleaning"
      ? "DEEP"
      : service.slug === "move-out-cleaning"
        ? "MOVE_OUT"
        : "STANDARD";
  const quoteHref = `/book-now?${new URLSearchParams({
    service: quoteFormService(service),
    city: cityName,
  })}`;

  const baseScope = compactScopeTables[service.slug];
  const scopeRows = content?.scopeRows ?? baseScope.rows;
  const availableAddOns = content?.scopeAddOns ?? baseScope.availableAddOns;
  const notIncluded = content?.scopeExclusions ?? baseScope.notIncluded;
  const scopeHeading = content?.scopeHeading ?? (service.slug === "standard-cleaning" ? `What's included in a ${cityName} standard clean` : service.slug === "deep-cleaning" ? `What's included in a ${cityName} deep clean` : `What's included in a ${cityName} move-out clean`);

  const routeReviews = reviewsForRoute(service.slug, citySlug, content?.assignedReviewId);
  const heroPhoto = content?.photo ?? presentation.photo;
  const proofPhotos = workPhotosForRoute(service.slug, citySlug, heroPhoto);

  const canonicalUrl = `${SITE_URL}/${serviceCity}`;
  const breadcrumbItems = [
    { name: "Home", url: SITE_URL },
    { name: `${cityName} Cleaning Services`, url: `${SITE_URL}/cleaning-services-${citySlug}` },
    { name: service.shortName, url: `${SITE_URL}/services/${service.slug}` },
    { name: `${service.shortName} in ${cityName}`, url: canonicalUrl },
  ] as const;

  return (
    <div className="site-reference">
      <SiteHero
        title={content?.heroTitle ?? `${service.shortName} in ${locality}`}
        description={content?.heroDescription ?? presentation.summary}
        descriptionBeforeProof
        photo={heroPhoto}
        proof={<ProofRow tone="light" />}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: cityName, href: `/cleaning-services-${citySlug}` },
          {
            label: service.shortName,
            href: `/services/${service.slug}`,
          },
        ]}
      >
        <UnifiedPriceEstimator
          id="price"
          defaultService={calcService}
          city={cityName}
          directBookingUrl={directBookingUrl}
          source={`organic_${service.slug}_${citySlug}_price`}
        />
      </SiteHero>

      <section
        className="border-b border-[var(--color-hairline)] bg-[var(--color-paper)]"
        aria-labelledby="combo-review-title"
      >
        <div className="site-section">
          <div className="ns-section-head">
            <h2 id="combo-review-title" className="ns-h2">
              What clients say on Google
            </h2>
          </div>
          <ReviewCards reviews={routeReviews} />
        </div>
      </section>

      {content ? <ServiceCityLocalCopy section="intro" content={content} cityName={cityName} /> : null}

      <section
        id="whats-included"
        className="site-section scroll-mt-24"
        aria-labelledby="combo-included-title"
      >
        <div className="ns-section-head">
          <h2 id="combo-included-title" className="ns-h2">
            {scopeHeading}
          </h2>
          <Link href="/checklist" className="home-text-link lg:text-lg">
            Read the full 40-point checklist
          </Link>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-label={`${cityName} included scope`}
          className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-hairline)] bg-[var(--color-paper)]"
        >
          <table className="w-full border-collapse text-left text-base leading-[1.55] lg:text-lg lg:leading-[1.6]">
            <tbody>
              {scopeRows.map(([areaLabel, taskSummary]) => (
                <tr key={areaLabel} className="block border-b border-[var(--color-hairline)] sm:table-row">
                  <th
                    scope="row"
                    className="block w-full bg-[var(--color-band)] px-4 pt-3 pb-1 text-left font-bold text-[var(--color-ink)] sm:table-cell sm:w-[28%] sm:min-w-[180px] sm:py-3 sm:align-top"
                  >
                    {areaLabel}
                  </th>
                  <td className="block w-full px-4 pt-1 pb-3 text-[var(--color-slate)] sm:table-cell sm:py-3 sm:align-top">
                    {taskSummary}
                  </td>
                </tr>
              ))}
              <tr className="block sm:table-row">
                <th
                  scope="row"
                  className="block w-full bg-[var(--color-band)] px-4 pt-3 pb-1 text-left font-bold text-[var(--color-ink)] sm:table-cell sm:w-[28%] sm:min-w-[180px] sm:py-3 sm:align-top"
                >
                  Optional add-ons &amp; limits
                </th>
                <td className="block w-full px-4 pt-1 pb-3 text-[var(--color-slate)] sm:table-cell sm:py-3 sm:align-top">
                  {availableAddOns} {notIncluded}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-8">
          <UnifiedCleaningChecklist
            variant="preview"
            initialTier={calcService}
            city={cityName}
            directBookingUrl={directBookingUrl}
          />
        </div>
      </section>

      <section className="site-muted" aria-labelledby="combo-work-title">
        <div className="site-section">
          <div className="ns-section-head">
            <h2 id="combo-work-title" className="ns-h2">
              Real work from our crews
            </h2>
            <Link href="/our-work" className="home-text-link lg:text-lg">
              More photos
            </Link>
          </div>
          <PhotoStrip photos={proofPhotos} />
        </div>
      </section>

      {content ? <ServiceCityLocalCopy section="faqs" content={content} cityName={cityName} /> : null}

      <section id="quote" className="ns-moon-haze-stage" aria-labelledby="combo-closing-title">
        <div className="ns-moon-haze-inner">
          <div className="ns-moon-haze-sheet">
            <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div className="site-copy">
                <h2 id="combo-closing-title" className="ns-h2 !mt-0">
                  Book {service.shortName.toLowerCase()} in {cityName}
                </h2>
                <p className="site-intro">
                  Monday through Saturday, pay only after we finish. You pay nothing today to hold your spot, and you can cancel or reschedule free up to 24 hours before your visit (50% inside 24 hours).
                </p>
              </div>
              <div className="grid gap-3">
                {directBookingUrl ? (
                  <Suspense
                    fallback={
                      <a href="#price" className="home-button w-full">
                        Book online
                      </a>
                    }
                  >
                    <BookingPortalLink
                      baseUrl={directBookingUrl}
                      service={quoteFormService(service)}
                      city={cityName}
                      sourcePage={`/${serviceCity}`}
                      ctaLocation="service_city_closing"
                      sessionHome
                      label="Book online"
                      showIcon={false}
                      className="home-button w-full"
                    />
                  </Suspense>
                ) : (
                  <a href="#price" className="home-button w-full">
                    Book online
                  </a>
                )}
                <Link href={quoteHref} className="home-button-secondary w-full">
                  Request a custom quote
                </Link>
                <a
                  href={business.phoneHref}
                  className="home-text-link justify-center tabular-nums lg:text-lg"
                  data-phone-location="service_city_closing"
                >
                  Call or text {business.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BreadcrumbSchema items={breadcrumbItems} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${canonicalUrl}#service`,
            name: `${service.name} in ${locality}`,
            url: canonicalUrl,
            serviceType: service.schemaServiceType,
            description:
              content?.description ?? `${service.description} Available across ${locality}.`,
            provider: { "@id": `${SITE_URL}/#localbusiness` },
            areaServed: getServiceAreaSchema({ slug: citySlug, name: cityName }),
            ...(typeof service.startingPrice === "number"
              ? {
                  offers: {
                    "@type": "Offer",
                    url: canonicalUrl,
                    priceCurrency: "USD",
                    priceSpecification: {
                      "@type": "UnitPriceSpecification",
                      minPrice: service.startingPrice,
                      priceCurrency: "USD",
                    },
                  },
                }
              : {}),
          }),
        }}
      />
      {content ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: content.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            }),
          }}
        />
      ) : null}
    </div>
  );
}
