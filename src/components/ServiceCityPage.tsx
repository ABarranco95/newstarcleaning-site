import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import BookingPortalLink from "@/components/BookingPortalLink";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import PhotoStrip from "@/components/PhotoStrip";
import PricePicker from "@/components/PricePicker";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
import ServiceCityLocalCopy from "@/components/ServiceCityLocalCopy";
import SiteHero from "@/components/SiteHero";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { business } from "@/lib/business";
import { googleReviews } from "@/lib/googleReviews";
import {
  bathroomResultPhotos,
  cleanBathroomPhoto,
  emptyHomeResultPhotos,
  homeResultPhotos,
  kitchenSurfacesPhoto,
  vanityDetailPhoto,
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

function photoFrameKey(photo: RealWorkPhoto): string {
  return photo.src === cleanBathroomPhoto.src ? bathroomResultPhotos[0].src : photo.src;
}

function workPhotosForTier(
  slug: ServiceDefinition["slug"],
  heroPhoto?: RealWorkPhoto,
): RealWorkPhoto[] {
  const candidates: RealWorkPhoto[] =
    slug === "standard-cleaning"
      ? [
          ...servicePresentation["standard-cleaning"].proofPhotos,
          homeResultPhotos[1],
          homeResultPhotos[2],
        ]
      : slug === "deep-cleaning"
        ? [
            bathroomResultPhotos[1],
            bathroomResultPhotos[2],
            vanityDetailPhoto,
            kitchenSurfacesPhoto,
            bathroomResultPhotos[0],
            emptyHomeResultPhotos[3],
          ]
        : [
            emptyHomeResultPhotos[0],
            emptyHomeResultPhotos[1],
            emptyHomeResultPhotos[4],
            emptyHomeResultPhotos[5],
            emptyHomeResultPhotos[3],
            emptyHomeResultPhotos[2],
          ];

  const excludedFrame = heroPhoto ? photoFrameKey(heroPhoto) : null;
  const seen = new Set<string>(excludedFrame ? [excludedFrame] : []);
  const selected: RealWorkPhoto[] = [];

  for (const candidate of candidates) {
    const key = photoFrameKey(candidate);
    if (seen.has(key)) continue;
    seen.add(key);
    selected.push(candidate);
    if (selected.length === 4) break;
  }

  return selected;
}

export async function generateMetadata({ params }: RouteParams): Promise<Metadata> {
  const { serviceCity } = await params;
  const parsed = parseSlug(serviceCity);
  if (!parsed) return {};

  const { service, citySlug, cityName } = parsed;
  const content = getServiceCityContent(service.slug, citySlug);
  const renderedTitle =
    content?.renderedTitle ?? `${service.shortName} in ${cityName}, CA | New Star Cleaning`;
  const description =
    content?.description ??
    `${service.shortName} in ${cityName}, CA from $${service.startingPrice ?? 165}. Review included scope, optional add-ons, and upfront pricing online.`;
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
  const presentation = servicePresentation[service.slug];
  const content = getServiceCityContent(service.slug, citySlug);
  const directBookingUrl = resolveDirectBookingUrl();
  const quoteHref = `/book-now?${new URLSearchParams({
    service: quoteFormService(service),
    city: cityName,
  })}`;

  const baseScope = compactScopeTables[service.slug];
  const scopeRows = content?.scopeRows ?? baseScope.rows;
  const availableAddOns = content?.scopeAddOns ?? baseScope.availableAddOns;
  const notIncluded = content?.scopeExclusions ?? baseScope.notIncluded;
  const scopeHeading = content?.scopeHeading ?? `${cityName} ${baseScope.heading.toLowerCase()}`;

  const assignedReview =
    googleReviews.find((review) => review.id === content?.assignedReviewId) ?? googleReviews[0];
  const heroPhoto = content?.photo ?? presentation.photo;
  const proofPhotos = workPhotosForTier(service.slug, heroPhoto);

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
        title={content?.heroTitle ?? `${service.shortName} in ${cityName}, CA`}
        description={content?.heroDescription ?? presentation.summary}
        photo={heroPhoto}
        proof={<ProofRow tone="light" />}
        breadcrumbs={[
          { label: "New Star", href: "/" },
          { label: cityName, href: `/cleaning-services-${citySlug}` },
          {
            label: service.shortName,
            href: `/services/${service.slug}`,
          },
        ]}
      >
        <PricePicker
          id="price"
          service={quoteFormService(service)}
          source={`organic_${service.slug}_${citySlug}_price`}
          leadSource={`organic_${service.slug}_${citySlug}`}
          defaultCity={cityName}
          directBookingUrl={directBookingUrl}
          quoteHref={quoteHref}
        />
      </SiteHero>

      <section
        className="border-b border-[var(--color-hairline)] bg-[var(--color-paper)]"
        aria-labelledby="combo-review-title"
      >
        <div className="mx-auto max-w-[var(--container-max)] px-5 py-12 md:px-8 lg:px-10 lg:py-16">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] lg:items-start lg:gap-12">
            <div className="min-w-0">
              <p className="type-meta text-[var(--color-slate)]">Verbatim Google review</p>
              <h2 id="combo-review-title" className="ns-h2 mt-2">
                {cityName} client note
              </h2>
            </div>
            <div className="min-w-0 max-w-[66ch] [&_.ns-reviews]:grid-cols-1 [&_.ns-review]:border-t-0 [&_.ns-review]:pt-0">
              <ReviewCards reviews={[assignedReview]} />
            </div>
          </div>
        </div>
      </section>

      {content ? <ServiceCityLocalCopy section="intro" content={content} cityName={cityName} /> : null}

      <section
        id="whats-included"
        className="site-section scroll-mt-24"
        aria-labelledby="combo-included-title"
      >
        <div className="ns-section-head">
          <div>
            <p className="ns-kicker tabular-nums">{baseScope.floorPrice}</p>
            <h2 id="combo-included-title" className="ns-h2">
              {scopeHeading}
            </h2>
          </div>
          <Link href="/checklist" className="home-text-link lg:text-lg">
            Full {cityName} checklist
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
                <tr key={areaLabel} className="border-b border-[var(--color-hairline)]">
                  <th
                    scope="row"
                    className="w-[30%] min-w-[120px] bg-[var(--color-band)] px-4 py-3 font-bold text-[var(--color-ink)] sm:min-w-[150px]"
                  >
                    {areaLabel}
                  </th>
                  <td className="px-4 py-3 text-[var(--color-slate)]">{taskSummary}</td>
                </tr>
              ))}
              <tr>
                <th
                  scope="row"
                  className="w-[30%] min-w-[120px] bg-[var(--color-band)] px-4 py-3 font-bold text-[var(--color-ink)] sm:min-w-[150px]"
                >
                  {cityName} add-ons &amp; limits
                </th>
                <td className="px-4 py-3 text-[var(--color-slate)]">
                  {availableAddOns} {notIncluded}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="site-muted" aria-labelledby="combo-work-title">
        <div className="site-section">
          <div className="ns-section-head">
            <h2 id="combo-work-title" className="ns-h2">
              {cityName} {service.shortName.toLowerCase()} work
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
        <div className="relative z-10 mx-auto max-w-[1200px] px-5 md:px-8 lg:px-10">
          <div className="rounded-[14px] border border-hairline bg-paper p-6 text-ink lg:p-8">
            <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div className="site-copy">
                <p className="ns-kicker tabular-nums">
                  {baseScope.floorPrice} | Mon-Sat | $0 charged today
                </p>
                <h2 id="combo-closing-title" className="ns-h2">
                  Schedule {service.shortName.toLowerCase()} in {cityName}
                </h2>
                <p className="site-intro">
                  Free cancel or reschedule up to 24 hours before (50% after). Call or text {business.phoneDisplay} for {cityName} timing.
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
                  {cityName} custom quote
                </Link>
                <a
                  href={business.phoneHref}
                  className="home-text-link justify-center tabular-nums lg:text-lg"
                  data-phone-location="service_city_closing"
                >
                  {business.phoneDisplay}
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
            name: `${service.name} in ${cityName}, CA`,
            url: canonicalUrl,
            serviceType: service.schemaServiceType,
            description:
              content?.description ?? `${service.description} Available across ${cityName}, CA.`,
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
