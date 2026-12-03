import type { Metadata } from "next";
import Image from "next/image";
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
  emptyHomeResultPhotos,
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

function workPhotosForTier(slug: ServiceDefinition["slug"]): RealWorkPhoto[] {
  if (slug === "standard-cleaning") {
    return servicePresentation["standard-cleaning"].proofPhotos;
  }
  if (slug === "deep-cleaning") {
    return [
      bathroomResultPhotos[1],
      bathroomResultPhotos[2],
      vanityDetailPhoto,
      kitchenSurfacesPhoto,
    ];
  }
  return [
    emptyHomeResultPhotos[0],
    emptyHomeResultPhotos[1],
    emptyHomeResultPhotos[4],
    emptyHomeResultPhotos[5],
  ];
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
  const proofPhotos = workPhotosForTier(service.slug);

  const canonicalUrl = `${SITE_URL}/${serviceCity}`;
  const breadcrumbItems = [
    { name: "Home", url: SITE_URL },
    { name: `${cityName} Cleaning Services`, url: `${SITE_URL}/cleaning-services-${citySlug}` },
    { name: `${service.shortName} in ${cityName}`, url: canonicalUrl },
  ] as const;

  return (
    <div className="site-reference">
      <SiteHero
        title={content?.heroTitle ?? `${service.shortName} in ${cityName}, CA`}
        description={content?.heroDescription ?? presentation.summary}
        visual={
          <figure className="site-hero-photo" data-work-photo="hero">
            <div className="site-hero-photo-frame">
              <Image
                src={heroPhoto.src}
                alt={heroPhoto.alt}
                fill
                sizes="(min-width: 1024px) 520px, 348px"
              />
            </div>
          </figure>
        }
        proof={<ProofRow tone="light" />}
        breadcrumbs={[
          { label: "New Star", href: "/" },
          { label: cityName, href: `/cleaning-services-${citySlug}` },
          {
            label: service.shortName,
            href: `/services/${service.slug}?city=${encodeURIComponent(cityName)}`,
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

      {content ? <ServiceCityLocalCopy section="intro" content={content} cityName={cityName} /> : null}

      <section
        id="whats-included"
        className="site-section site-rule scroll-mt-24"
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
                    className="w-[30%] min-w-[150px] bg-[var(--color-band)] px-4 py-3 font-bold text-[var(--color-ink)]"
                  >
                    {areaLabel}
                  </th>
                  <td className="px-4 py-3 text-[var(--color-slate)]">{taskSummary}</td>
                </tr>
              ))}
              <tr>
                <th
                  scope="row"
                  className="w-[30%] min-w-[150px] bg-[var(--color-band)] px-4 py-3 font-bold text-[var(--color-ink)]"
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

      <section className="site-section" aria-labelledby="combo-review-title">
        <div className="ns-section-head">
          <h2 id="combo-review-title" className="ns-h2">
            {cityName} client note
          </h2>
        </div>
        <ReviewCards reviews={[assignedReview]} />
      </section>

      {content ? <ServiceCityLocalCopy section="faqs" content={content} cityName={cityName} /> : null}

      <section className="ns-moon-haze-stage" aria-labelledby="combo-closing-title">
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
                  {content?.routePlanningNote ?? presentation.summary}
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
