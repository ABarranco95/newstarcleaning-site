import WorkPhoto from "@/components/WorkPhoto";
import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import Link from "next/link";
import { notFound } from "next/navigation";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import GoogleMapEmbed from "@/components/GoogleMapEmbed";
import SiteHero from "@/components/SiteHero";
import HowItWorks from "@/components/HowItWorks";
import Icon from "@/components/Icon";
import PricePicker from "@/components/PricePicker";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
import ReviewCarouselShell from "@/components/ReviewCarouselShell";
import SectionActionPair from "@/components/SectionActionPair";
import { business } from "@/lib/business";
import { reviewsByIds } from "@/lib/googleReviews";
import GoogleRating from "@/components/GoogleRating";
import { servicePresentation } from "@/lib/servicePresentation";
import ServiceProof from "@/components/ServiceProof";
import ServiceCityLocalCopy from "@/components/ServiceCityLocalCopy";
import {
  bathroomResultPhotos,
  cleanBathroomPhoto,
  emptyHomeResultPhotos,
  homeResultPhotos,
  isHeroSafePhoto,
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
  const quoteHref = `/book-now?${new URLSearchParams({ service: quoteFormService(service), city: cityName })}#quote`;

  const isStandard = service.slug === "standard-cleaning";
  const isMove = service.slug === "move-out-cleaning";
  const availableAddOns = isMove
    ? service.availableAddOns.filter(
        (item) => item.title !== "Heavy buildup time",
      )
    : service.availableAddOns;
  const reviewIds = isStandard
    ? ["kondor-m", "kayla-c", "daumdatta", "daniel", "anmol-r", "nicholas-m"]
    : isMove
      ? ["daviana-j", "joseph-b", "merle-f", "daumdatta", "daniel", "nicholas-m"]
      : ["daumdatta", "daniel", "anmol-r", "kondor-m", "kayla-c", "nicholas-m"];
  const reviews = reviewsByIds(reviewIds);
  const costGuide = costGuideFor(service.slug, citySlug);
  const heroPhoto = content && isHeroSafePhoto(content.photo) ? content.photo : presentation.photo;
  const closingPhoto = pickUnusedPhoto(
    [
      ...(content ? [content.photo] : []),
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
          quoteHref="#price"
        />
        {isMove ? <p className="site-note">{moveOutConditionNote}</p> : null}
      </SiteHero>

      {/* 1. Real Named 5.0-Star Google Reviews */}
      <section className="border-b border-hairline bg-band-subtle" aria-labelledby="combo-reviews-title">
        <div className="ns-section">
          <div className="ns-section-head">
            <h2 id="combo-reviews-title" className="ns-h2">
              {comboReviewsHeading(citySlug, cityName)}
            </h2>
            <GoogleRating prominent />
          </div>
          <ReviewCarouselShell count={reviews.length}>
            <ReviewCards reviews={reviews} lead />
          </ReviewCarouselShell>
          <SectionActionPair
            priceAnchorHref="#price"
            service={quoteFormService(service)}
            city={cityName}
            ctaLocation={`service_city_${service.slug}_${citySlug}_reviews`}
            phoneLocation={`service_city_${service.slug}_${citySlug}_reviews_phone`}
            note="Firm flat rate confirmed before we book. $0 charged today."
          />
        </div>
      </section>

      {/* 2. Real Before & After Photo Proof (Promoted right below Reviews) */}
      <section className="site-section border-b border-hairline" aria-labelledby="combo-proof-title">
        <div className="ns-section-head">
          <div>
            <h2 id="combo-proof-title">
              Real {cityName} {service.shortName.toLowerCase()} results
            </h2>
            <p className="site-intro">
              Actual homes cleaned by our local, insured crew across Fresno, Clovis, and Madera. All professional supplies and equipment are included.
            </p>
          </div>
          <Link href="/our-work" className="home-text-link">
            See more before-and-after work
          </Link>
        </div>
        <ServiceProof service={service} />
        {isMove ? (
          <p className="site-note">
            Essentials covers empty cabinets, drawers, and closets inside and out. Need inside fridge, inside oven, and interior windows handled too? Just mention them in your quote request.
          </p>
        ) : null}
        <SectionActionPair
          priceAnchorHref="#price"
          service={quoteFormService(service)}
          city={cityName}
          ctaLocation={`service_city_${service.slug}_${citySlug}_results`}
          phoneLocation={`service_city_${service.slug}_${citySlug}_results_phone`}
          note="Missed anything on your scope? Tell us within 24 hours and we come back at no charge."
        />
      </section>

      {/* 3. Scannable 3-Card Room-by-Room Checklist (Zero Blog-Bounce Clutter) */}
      <section
        id="whats-included"
        className="site-section border-b border-hairline scroll-mt-24"
        aria-labelledby="combo-included-title"
      >
        <div className="max-w-3xl">
          <h2 id="combo-included-title">
            What&apos;s included in {cityName}{" "}
            {service.shortName.toLowerCase()}
          </h2>
          <p className="site-intro">{presentation.boundary}</p>
        </div>

        <div className="svc-included-grid">
          {includedGroups.map((group) => (
            <article key={group.title} className="svc-included-card">
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>
                    <span className="svc-included-check" aria-hidden="true">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-8 border-t border-hairline pt-8 lg:grid-cols-2">
          <section>
            <h3 className="text-lg font-bold text-ink">Optional add-ons if you want them</h3>
            <dl className="mt-3 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {availableAddOns.map((item) => (
                <div key={item.title} className="border-t border-hairline pt-3">
                  <dt className="text-sm font-bold text-ink">{item.title}</dt>
                  <dd className="mt-0.5 text-sm leading-snug text-slate">
                    {item.description}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <h3 className="text-lg font-bold text-ink">Not included in standard scope</h3>
            <ul className="site-list mt-3 border-t border-hairline pt-3 sm:grid sm:grid-cols-2 sm:gap-x-8 sm:gap-y-2 sm:[&>li]:mt-0!">
              {service.notIncluded.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <SectionActionPair
          priceAnchorHref="#price"
          service={quoteFormService(service)}
          city={cityName}
          ctaLocation={`service_city_${service.slug}_${citySlug}_scope`}
          phoneLocation={`service_city_${service.slug}_${citySlug}_scope_phone`}
          note="All cleaning supplies, vacuums, and reachable blind dusting included."
        />
      </section>

      {/* 4. Simple 3-Step Process */}
      <div className="border-b border-hairline bg-band-subtle">
        <HowItWorks />
      </div>

      {/* 5. Concise Local Notes (Below Proof + Scope, Preserving Local SEO Indexing) */}
      {content ? (
        <div className="border-b border-hairline">
          <ServiceCityLocalCopy section="intro" content={content} cityName={cityName} />
        </div>
      ) : null}

      {/* 6. Local Coverage + Map */}
      {area ? (
        <section
          className="border-b border-hairline"
          aria-labelledby="city-service-planning-title"
        >
          <div className="site-section">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className="site-copy lg:col-span-6">
                <h2 id="city-service-planning-title">
                  Serving {cityName} neighborhoods
                </h2>
                <p className="site-intro">
                  {content?.local?.[0] ?? area.bookingNote}
                </p>
                <p className="site-note">
                  Neighborhoods covered include{" "}
                  {area.neighborhoods.slice(0, 6).join(", ")}.
                </p>
                <div className="site-actions">
                  <Link href={quoteHref} className="home-button">
                    Get My {cityName} Quote
                  </Link>
                  <Link
                    href={`/cleaning-services-${citySlug}`}
                    className="home-text-link"
                  >
                    All {cityName} cleaning services
                  </Link>
                </div>
              </div>

              <div className="min-w-0 lg:col-span-6">
                <GoogleMapEmbed areaName={cityName} />
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {content ? (
        <ServiceCityLocalCopy section="faqs" content={content} cityName={cityName} />
      ) : null}

      <section
        id="closing-quote"
        className="ns-moon-haze"
        aria-labelledby="combo-closing-title"
      >
        <div className="home-wrap">
          <div className="ns-closing-sheet grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="min-w-0 lg:col-span-5">
              <WorkPhoto photo={closingPhoto} />
            </div>
            <div className="min-w-0 lg:col-span-7">
              <h2 id="combo-closing-title">
                Ready for your {cityName} {service.shortName.toLowerCase()} quote?
              </h2>
              <p className="site-intro">
                Enter your bedrooms, bathrooms, and buildup in the quote card at the top of the page for a firm flat rate with $0 charged today, or call or text our local Fresno desk directly.
              </p>
              <div className="site-actions">
                <a href="#price" className="home-button">
                  Get My Flat-Rate Quote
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

