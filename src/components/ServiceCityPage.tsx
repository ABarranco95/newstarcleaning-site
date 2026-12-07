import Image from "next/image";
import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import Link from "next/link";
import { notFound } from "next/navigation";
import BookingPortalLink from "@/components/BookingPortalLink";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import GoogleMapEmbed from "@/components/GoogleMapEmbed";
import SiteHero from "@/components/SiteHero";
import HowItWorks from "@/components/HowItWorks";
import Icon from "@/components/Icon";
import PricePicker from "@/components/PricePicker";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
import SectionActionPair from "@/components/SectionActionPair";
import { business } from "@/lib/business";
import { googleReviews } from "@/lib/googleReviews";
import HomeQuoteLink from "@/components/HomeQuoteLink";
import { Suspense } from "react";
import GoogleRating from "@/components/GoogleRating";
import { servicePresentation } from "@/lib/servicePresentation";
import ServiceProof from "@/components/ServiceProof";
import ServiceCityLocalCopy from "@/components/ServiceCityLocalCopy";
import {
  bathroomResultPhotos,
  cleanBathroomPhoto,
  emptyHomeResultPhotos,
  homeResultPhotos,
  pickUnusedPhoto,
} from "@/lib/realWorkPhotos";

import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { getServiceAreaSchema, serviceAreas } from "@/lib/serviceAreas";
import {
  services,
  getFullIncludedList,
  moveOutConditionNote,
  type ServiceDefinition,
} from "@/lib/services";
import { getServiceCityContent } from "@/lib/serviceCityPages";

const siteUrl = "https://newstarcleaning.com";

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

function costGuideFor(
  serviceSlug: ServiceDefinition["slug"],
  citySlug: string,
): { href: string; label: string } {
  if (serviceSlug === "deep-cleaning") {
    return {
      href: "/blog/deep-cleaning-cost-fresno",
      label: "2026 deep cleaning cost guide",
    };
  }
  if (serviceSlug === "move-out-cleaning") {
    return {
      href: "/blog/move-out-cleaning-cost-fresno",
      label: "2026 move-out cleaning cost guide",
    };
  }
  if (citySlug === "clovis") {
    return {
      href: "/blog/house-cleaning-cost-clovis",
      label: "2026 Clovis house cleaning pricing guide",
    };
  }
  return {
    href: "/blog/house-cleaning-cost-fresno",
    label: "2026 Fresno and Clovis cleaning cost guide",
  };
}

function comboReviewsHeading(citySlug: string, cityName: string): string {
  switch (citySlug) {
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
    default:
      return cityName.includes("Fresno")
        ? `What ${cityName} homeowners say`
        : `What ${cityName} and Fresno homeowners say`;
  }
}

export async function generateMetadata({
  params,
}: RouteParams): Promise<Metadata> {
  const { serviceCity } = await params;
  const parsed = parseSlug(serviceCity);
  if (!parsed) return {};

  const { service, citySlug, cityName } = parsed;
  // Only service-area combinations backed by dedicated local content in
  // serviceCityPages.ts index; any unenriched combination stays noindex, follow.
  const content = getServiceCityContent(service.slug, citySlug);
  const title = content?.title ?? `${service.shortName} in ${cityName}, CA`;
  const description =
    content?.description ??
    `Professional ${service.shortName.toLowerCase()} in ${cityName}, CA. Review included work, optional additions, and request pricing online.`;

  return {
    title,
    description,
    robots: content ? { index: true, follow: true } : { index: false, follow: true },
    alternates: { canonical: `/${serviceCity}` },
    ...socialMetadata({
      title,
      description,
      url: `${siteUrl}/${serviceCity}`,
    }),
  };
}

export default async function ServiceCityPage({ params }: RouteParams) {
  const { serviceCity } = await params;
  const parsed = parseSlug(serviceCity);
  if (!parsed) notFound();
  const { service, citySlug, cityName } = parsed;
  const area = serviceAreas.find((item) => item.slug === citySlug);
  const presentation = servicePresentation[service.slug];
  const content = getServiceCityContent(service.slug, citySlug);
  const directBookingUrl = resolveDirectBookingUrl();
  const quoteHref = `/book-now?${new URLSearchParams({ service: quoteFormService(service), city: cityName })}`;

  const isStandard = service.slug === "standard-cleaning";
  const isMove = service.slug === "move-out-cleaning";
  const availableAddOns = isMove
    ? service.availableAddOns.filter(
        (item) => item.title !== "Heavy buildup time",
      )
    : service.availableAddOns;
  const reviewIds = isStandard
    ? ["daumdatta", "daisy-m", "nicholas-m"]
    : isMove
      ? ["merle-f", "daumdatta", "joel-s"]
      : ["daumdatta", "joel-s", "merle-f"];
  const reviews = reviewIds.map(
    (id) => googleReviews.find((review) => review.id === id)!,
  );
  const costGuide = costGuideFor(service.slug, citySlug);
  const heroPhoto = content?.photo ?? presentation.photo;
  const closingPhoto = pickUnusedPhoto(
    [
      presentation.photo,
      homeResultPhotos[0],
      bathroomResultPhotos[1],
      cleanBathroomPhoto,
      emptyHomeResultPhotos[1],
    ],
    [heroPhoto],
  );
  const heroTitle = (
    content?.heroTitle ?? `${service.shortName} in ${cityName}, CA`
  ).replace(/\.$/, "");

  const includedGroups = getFullIncludedList(service.slug);

  const rawPlanningGuides: Array<{ href: string; label: string }> = [
    {
      href: `/services/${service.slug}?city=${encodeURIComponent(cityName)}`,
      label: `Full ${service.shortName.toLowerCase()} scope`,
    },
    {
      href: `/cleaning-services-${citySlug}?service=${service.slug}`,
      label: `All ${cityName} house cleaning services`,
    },
    { href: "/pricing", label: "2026 flat-rate pricing guide" },
    { href: "/checklist", label: "Room-by-room cleaning checklist" },
    costGuide,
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
    ...(area?.guideLinks ?? []).slice(0, 2),
  ];
  const seenPlanningHrefs = new Set<string>();
  const planningGuides = rawPlanningGuides.filter((item) => {
    if (seenPlanningHrefs.has(item.href)) return false;
    seenPlanningHrefs.add(item.href);
    return true;
  });

  return (
    <div className="site-reference">
      <SiteHero
        title={heroTitle}
        description={content?.heroDescription ?? presentation.summary}
        photo={heroPhoto}
        proof={<ProofRow tone="light" />}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Service areas", href: "/service-areas" },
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
        {isMove ? <p className="site-note">{moveOutConditionNote}</p> : null}
      </SiteHero>

      <section aria-labelledby="combo-reviews-title">
        <div className="ns-section">
          <div className="ns-section-head">
            <h2 id="combo-reviews-title" className="ns-h2">
              {comboReviewsHeading(citySlug, cityName)}
            </h2>
            <GoogleRating prominent />
          </div>
          <ReviewCards reviews={reviews} lead />
          <SectionActionPair
            useDirectBooking
            priceAnchorHref={quoteHref}
            service={quoteFormService(service)}
            city={cityName}
            ctaLocation={`service_city_${service.slug}_${citySlug}_reviews`}
            phoneLocation={`service_city_${service.slug}_${citySlug}_reviews_phone`}
            note="Upfront flat rate, $0 charged today."
          />
        </div>
      </section>

      {content ? (
        <div className="border-b border-hairline bg-band-subtle">
          <ServiceCityLocalCopy section="intro" content={content} cityName={cityName} />
        </div>
      ) : null}

      <section
        id="whats-included"
        className="site-section scroll-mt-24"
        aria-labelledby="combo-included-title"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="min-w-0 lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <h2 id="combo-included-title">
              What&apos;s included in {cityName}{" "}
              {service.shortName.toLowerCase()}
            </h2>
            <p className="site-intro">{presentation.boundary}</p>

            <dl className="mt-6 divide-y divide-hairline border-y border-hairline">
              <div className="py-4">
                <dt className="text-sm font-bold text-ink">
                  Supplies and equipment included
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-slate">
                  Our crew brings professional cleaning products, color-coded
                  microfiber cloths, and HEPA-grade vacuums on every visit.
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-sm font-bold text-ink">
                  Dry blind and sill dusting included
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-slate">
                  Reachable window sills and dry blind dusting are part of the
                  visit. Slat-by-slat wet blind washing is strictly optional
                  (+$15/set).
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-sm font-bold text-ink tabular-nums">
                  {isMove
                    ? "Essentials vs. Complete Out-the-Door"
                    : `Upfront flat-rate floor from $${service.startingPrice ?? 165}`}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-slate">
                  {isMove
                    ? "Essentials includes empty cabinets, drawers, and closets from $325. Complete adds inside fridge (+$35), inside oven (+$45), and auto-sized interior windows and tracks (+$9/window)."
                    : "Confirmed before arrival from square footage, bathrooms, and condition. Card is charged only after completion."}
                </dd>
              </div>
            </dl>

            <p className="site-note">
              Your quote depends on size, condition, and requested work.
              Laundry, dishes, bed making, organizing, packing, and personal
              household tasks are not included.
            </p>

            <ul className="mt-6 divide-y divide-hairline border-y border-hairline">
              <li>
                <Link
                  href="/checklist"
                  className="flex min-h-12 items-center py-2 text-base font-bold text-navy underline-offset-4 hover:underline"
                >
                  See the full room-by-room checklist
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="flex min-h-12 items-center py-2 text-base font-bold text-navy underline-offset-4 hover:underline"
                >
                  2026 flat-rate pricing guide
                </Link>
              </li>
              <li>
                <Link
                  href={costGuide.href}
                  className="flex min-h-12 items-center py-2 text-base font-bold text-navy underline-offset-4 hover:underline"
                >
                  {costGuide.label}
                </Link>
              </li>
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-8">
            <h3>Included, room by room</h3>
            <div className="mt-5 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {includedGroups.map((group, idx) => {
                const isLastOdd =
                  includedGroups.length % 2 === 1 &&
                  idx === includedGroups.length - 1;
                return (
                  <div
                    key={group.title}
                    className={`border-t border-hairline pt-5 ${
                      isLastOdd ? "sm:col-span-2" : ""
                    }`.trim()}
                  >
                    <h4 className="text-lg font-bold text-navy">
                      {group.title}
                    </h4>
                    <ul
                      className={`site-list ${
                        isLastOdd ? "sm:grid sm:grid-cols-2 sm:gap-x-10" : ""
                      }`.trim()}
                    >
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 grid gap-10 border-t border-hairline pt-8 sm:grid-cols-2">
              <section>
                <h3>Optional upgrades</h3>
                <dl className="mt-4 divide-y divide-hairline border-t border-hairline">
                  {availableAddOns.map((item) => (
                    <div key={item.title} className="py-4">
                      <dt className="font-bold text-ink">{item.title}</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-slate">
                        {item.description}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section>
                <h3>Not included</h3>
                <ul className="site-list mt-4 border-t border-hairline pt-4">
                  {service.notIncluded.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>

        <SectionActionPair
          useDirectBooking
          priceAnchorHref={quoteHref}
          service={quoteFormService(service)}
          city={cityName}
          ctaLocation={`service_city_${service.slug}_${citySlug}_scope`}
          phoneLocation={`service_city_${service.slug}_${citySlug}_scope_phone`}
          note="All supplies, HEPA vacuums, and dry blind dusting included."
        />
      </section>

      <div className="border-y border-hairline">
        <HowItWorks />
      </div>

      <section className="site-section">
        <div className="ns-section-head">
          <div>
            <h2>Our {service.shortName.toLowerCase()} work</h2>
          </div>
          <Link href="/our-work" className="home-text-link">
            See more before-and-after work
          </Link>
        </div>
        <ServiceProof service={service} />
        {isMove ? (
          <p className="site-note">
            Choose Essentials for empty cabinets, drawers, and closets, or pick
            Complete Out-the-Door when you book to include inside fridge, inside
            oven, and auto-sized interior windows and tracks in one flat rate.
          </p>
        ) : null}
        <SectionActionPair
          useDirectBooking
          priceAnchorHref={quoteHref}
          service={quoteFormService(service)}
          city={cityName}
          ctaLocation={`service_city_${service.slug}_${citySlug}_results`}
          phoneLocation={`service_city_${service.slug}_${citySlug}_results_phone`}
          note="Real New Star work across Fresno, Clovis, and Madera."
        />
      </section>

      {area ? (
        <section
          className="border-y border-hairline bg-band-subtle"
          aria-labelledby="city-service-planning-title"
        >
          <div className="site-section">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
              <div className="site-copy lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
                <h2 id="city-service-planning-title">
                  Planning your {service.shortName.toLowerCase()} visit in{" "}
                  {cityName}
                </h2>
                <p className="site-intro">{area.bookingNote}</p>
                <p className="site-note">
                  Neighborhoods include{" "}
                  {area.neighborhoods.slice(0, 4).join(", ")}. Send your address
                  if you want us to confirm coverage before booking.
                </p>
                <div className="site-actions">
                  {directBookingUrl ? (
                    <Suspense fallback={null}>
                      <BookingPortalLink
                        baseUrl={directBookingUrl}
                        service={quoteFormService(service)}
                        city={cityName}
                        sourcePage={`/${serviceCity}`}
                        ctaLocation="service_city_planning"
                        label={`See open times and book in ${cityName}`}
                        showIcon={false}
                        className="home-button"
                      />
                    </Suspense>
                  ) : null}
                  <Suspense
                    fallback={
                      <Link href={quoteHref} className="home-button-secondary">
                        Check your {cityName} quote
                      </Link>
                    }
                  >
                    <HomeQuoteLink className="home-button-secondary">
                      Check your {cityName} quote
                    </HomeQuoteLink>
                  </Suspense>
                </div>
              </div>

              <div className="min-w-0 lg:col-span-7">
                <GoogleMapEmbed areaName={cityName} />
                <div className="mt-8 border-t border-hairline pt-6">
                  <h3 className="text-base font-bold text-ink">
                    Local {cityName} scope and pricing guides
                  </h3>
                  <ul className="mt-3 divide-y divide-hairline border-y border-hairline">
                    {planningGuides.map((guide) => (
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
          </div>
        </section>
      ) : null}

      {content ? (
        <ServiceCityLocalCopy section="faqs" content={content} cityName={cityName} />
      ) : null}

      <section
        id="quote"
        className="ns-moon-haze"
        aria-labelledby="combo-closing-title"
      >
        <div className="home-wrap">
          <div className="ns-closing-sheet grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <figure
              data-work-photo="detail"
              className="m-0 min-w-0 lg:col-span-5"
            >
              <div className="site-price-band-frame">
                <Image
                  src={closingPhoto.src}
                  alt={closingPhoto.alt}
                  fill
                  sizes="(min-width: 1024px) 480px, 100vw"
                />
              </div>
            </figure>
            <div className="min-w-0 lg:col-span-7">
              <h2 id="combo-closing-title">
                See your {cityName} {service.shortName.toLowerCase()} flat rate
              </h2>
              <p className="site-intro">
                Enter your home details in the calculator above for an upfront
                flat rate with $0 charged today, or call or text our local
                Fresno dispatch directly.
              </p>
              <div className="site-actions">
                <a href="#price" className="home-button">
                  See your price &amp; book
                </a>
                <a
                  href={business.phoneHref}
                  data-phone-location={`service_city_${service.slug}_${citySlug}_closing_phone`}
                  className="home-button-secondary tabular-nums"
                >
                  <Icon name="phone" />
                  <span>{business.phoneDisplay}</span>
                </a>
                <a
                  href={business.phoneHref.replace("tel:", "sms:")}
                  data-phone-location={`service_city_${service.slug}_${citySlug}_closing_sms`}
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
            name: `${cityName} Cleaning Services`,
            url: `${siteUrl}/cleaning-services-${citySlug}`,
          },
          {
            name: `${service.shortName} in ${cityName}`,
            url: `${siteUrl}/${serviceCity}`,
          },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: `${service.name} in ${cityName}, CA`,
            url: `${siteUrl}/${serviceCity}`,
            serviceType: service.schemaServiceType,
            description: `${service.description} Available across ${cityName}, CA.`,
            provider: { "@id": `${siteUrl}/#localbusiness` },
            areaServed: getServiceAreaSchema({ slug: citySlug, name: cityName }),
            ...(service.startingPrice
              ? {
                  offers: {
                    "@type": "Offer",
                    url: `${siteUrl}/${serviceCity}`,
                    availability: "https://schema.org/InStock",
                    priceCurrency: "USD",
                    priceSpecification: {
                      "@type": "PriceSpecification",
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
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            }),
          }}
        />
      ) : null}
    </div>
  );
}

