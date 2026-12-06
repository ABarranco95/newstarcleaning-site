import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import Link from "next/link";
import { notFound } from "next/navigation";
import BookingPortalLink from "@/components/BookingPortalLink";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import GoogleMapEmbed from "@/components/GoogleMapEmbed";
import SiteHero from "@/components/SiteHero";
import HowItWorks from "@/components/HowItWorks";
import PricePicker from "@/components/PricePicker";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
import SectionActionPair from "@/components/SectionActionPair";
import { googleReviews } from "@/lib/googleReviews";
import HomeQuoteLink from "@/components/HomeQuoteLink";
import { Suspense } from "react";
import GoogleRating from "@/components/GoogleRating";
import { servicePresentation } from "@/lib/servicePresentation";
import ServiceProof from "@/components/ServiceProof";
import ServiceCityLocalCopy from "@/components/ServiceCityLocalCopy";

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
  const heroTitle = (
    content?.heroTitle ?? `${service.shortName} in ${cityName}, CA`
  ).replace(/\.$/, "");

  return (
    <div className="site-reference">
      <SiteHero
        title={heroTitle}
        description={content?.heroDescription ?? presentation.summary}
        photo={content?.photo ?? presentation.photo}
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
              What {cityName} and Fresno homeowners say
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

      {content ? <ServiceCityLocalCopy section="intro" content={content} cityName={cityName} /> : null}

      <section
        id="whats-included"
        className="site-section scroll-mt-24"
        aria-labelledby="combo-included-title"
      >
        <div className="ns-section-head">
          <div>
            <h2 id="combo-included-title">
              What&apos;s included in {cityName} {service.shortName.toLowerCase()}
            </h2>
            <p className="site-intro">{presentation.boundary}</p>
          </div>
          <Link href="/checklist" className="home-text-link">
            Full room-by-room checklist
          </Link>
        </div>

        <div className="mt-6 rounded-[14px] border border-[#E0E4EA] bg-[#F1F3F5] p-5 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="text-sm font-bold text-[#111927]">
                Supplies and equipment included
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#525D6E]">
                Our crew brings professional cleaning products, color-coded
                microfiber cloths, and HEPA-grade vacuums on every visit.
              </p>
            </div>
            <div>
              <p className="text-sm font-bold text-[#111927]">
                Dry blind and sill dusting included
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#525D6E]">
                Reachable window sills and dry blind dusting are part of the
                visit. Slat-by-slat wet blind washing is strictly optional
                (+$15/set).
              </p>
            </div>
            <div>
              <p className="text-sm font-bold text-[#111927] tabular-nums">
                {isMove
                  ? "Essentials vs. Complete Out-the-Door"
                  : `Upfront flat-rate floor from $${service.startingPrice ?? 165}`}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#525D6E]">
                {isMove
                  ? "Essentials includes empty cabinets, drawers, and closets from $325. Complete adds inside fridge (+$35), inside oven (+$45), and auto-sized interior windows and tracks (+$9/window)."
                  : "Confirmed before arrival from square footage, bathrooms, and condition. Card is charged only after completion."}
              </p>
            </div>
          </div>
        </div>

        <p className="site-note">
          Your quote depends on size, condition, and requested work. Laundry,
          dishes, bed making, organizing, packing, and personal household tasks
          are not included.
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
          <div>
            <h3>Included, room by room</h3>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {getFullIncludedList(service.slug).map((group) => (
                <div
                  key={group.title}
                  className="rounded-[14px] border border-[#E0E4EA] bg-white p-6 last:sm:col-span-2"
                >
                  <h4 className="text-lg font-bold text-[#0E2A4D]">
                    {group.title}
                  </h4>
                  <ul className="site-list">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-8">
            <section>
              <h3>Optional upgrades</h3>
              <dl className="mt-4 space-y-4">
                {availableAddOns.map((item) => (
                  <div
                    key={item.title}
                    className="border-b border-[#E0E4EA] pb-4 last:border-b-0"
                  >
                    <dt className="font-bold text-[#111927]">{item.title}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-[#525D6E]">
                      {item.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
            <section className="border-t border-[#E0E4EA] pt-6">
              <h3>Not included</h3>
              <ul className="site-list">
                {service.notIncluded.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <div className="site-links">
              <Link href="/checklist" className="home-text-link">
                See the full room-by-room checklist
              </Link>
              <Link href="/pricing" className="home-text-link">
                2026 flat-rate pricing guide
              </Link>
              <Link href={costGuide.href} className="home-text-link">
                {costGuide.label}
              </Link>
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

      <section className="border-y border-[#E0E4EA] bg-[#F1F3F5]">
        <div className="site-section">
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
              Choose Essentials for empty cabinets, drawers, and closets, or
              pick Complete Out-the-Door when you book to include inside fridge,
              inside oven, and auto-sized interior windows and tracks in one
              flat rate.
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
        </div>
      </section>

      <div className="bg-white [&_.site-muted]:bg-white">
        <HowItWorks />
      </div>

      {area ? (
        <section
          className="site-section site-rule"
          aria-labelledby="city-service-planning-title"
        >
          <div className="grid gap-8 lg:grid-cols-[7fr_5fr] lg:items-start lg:gap-12">
            <div className="site-copy">
              <h2 id="city-service-planning-title">
                Planning your {service.shortName.toLowerCase()} visit in{" "}
                {cityName}
              </h2>
              <p className="site-intro">{area.bookingNote}</p>
              <p className="site-note">
                Neighborhoods include {area.neighborhoods.slice(0, 4).join(", ")}
                . Send your address if you want us to confirm coverage before
                booking.
              </p>
              <div className="site-links">
                <Link
                  href={`/services/${service.slug}?city=${encodeURIComponent(cityName)}`}
                >
                  Full {service.shortName.toLowerCase()} scope
                </Link>
                <Link href={`/cleaning-services-${citySlug}?service=${service.slug}`}>
                  All {cityName} house cleaning services
                </Link>
                <Link href="/pricing">2026 flat-rate pricing guide</Link>
                <Link href="/checklist">Room-by-room cleaning checklist</Link>
                <Link href={costGuide.href}>{costGuide.label}</Link>
                <Link href="/maid-service-fresno">
                  Recurring maid service in Fresno and Clovis
                </Link>
                <Link href="/apartment-cleaning-fresno">
                  Apartment cleaning in Fresno and Clovis
                </Link>
                <Link href="/airbnb-cleaning-fresno">
                  Airbnb and short-term rental turnover cleaning
                </Link>
                {(area.guideLinks ?? []).slice(0, 2).map((guide) => (
                  <Link key={guide.href} href={guide.href}>
                    {guide.label}
                  </Link>
                ))}
              </div>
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
                      className="inline-flex min-h-[52px] items-center justify-center rounded-[10px] bg-[#E5A524] px-5 text-base font-bold text-[#111927] transition-transform duration-150 active:scale-[0.985]"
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
            <div className="overflow-hidden rounded-[14px] border border-[#E0E4EA] bg-white">
              <GoogleMapEmbed areaName={cityName} />
            </div>
          </div>
        </section>
      ) : null}

      {content ? <ServiceCityLocalCopy section="faqs" content={content} cityName={cityName} /> : null}

      <div className="site-section pt-0">
        <SectionActionPair
          useDirectBooking
          priceAnchorHref={quoteHref}
          service={quoteFormService(service)}
          city={cityName}
          ctaLocation={`service_city_${service.slug}_${citySlug}_local`}
          phoneLocation={`service_city_${service.slug}_${citySlug}_local_phone`}
          note={`Serving ${cityName} with upfront flat-rate pricing and $0 charged today.`}
        />
      </div>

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
