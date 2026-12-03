import {
  business,
  businessAreaServed,
  shawEntity,
  shawEntityLive,
} from "@/lib/business";

// Server-rendered on purpose. Keep this file free of "use client" and client hooks
// so crawlers see the complete entity graph in initial server HTML.
export const LOCAL_BUSINESS_SCHEMA_ID = `${business.siteUrl}/#localbusiness`;
export const ORGANIZATION_SCHEMA_ID = `${business.siteUrl}/#organization`;
export const WEBSITE_SCHEMA_ID = `${business.siteUrl}/#website`;

export type SchemaCityEntity = {
  readonly "@type": "City";
  readonly name: string;
  readonly addressRegion?: string;
};

export type SchemaPlaceEntity = {
  readonly "@type": "Place";
  readonly name: string;
  readonly containedInPlace?: SchemaCityEntity;
};

export type SchemaAreaServed =
  | SchemaCityEntity
  | SchemaPlaceEntity
  | Readonly<Record<string, unknown>>;

type CatalogServiceItem = {
  readonly name: string;
  readonly slug: string;
  readonly serviceType: string;
  readonly description: string;
  readonly startingPrice?: number;
  readonly offerDescription?: string;
};

const catalogServices: readonly CatalogServiceItem[] = [
  {
    name: "Recurring & Standard House Cleaning",
    slug: "standard-cleaning",
    serviceType: "Standard and recurring house cleaning",
    startingPrice: 165,
    description:
      "Weekly, bi-weekly, monthly, or one-time house cleaning for kitchens, bathrooms, dusting, and floors.",
  },
  {
    name: "Deep Cleaning",
    slug: "deep-cleaning",
    serviceType: "Deep house cleaning",
    startingPrice: 235,
    description:
      "One-time deep house cleaning for kitchens, bathrooms, shower buildup, baseboards, door frames, vents, and fixtures.",
  },
  {
    name: "Move-In/Move-Out Cleaning",
    slug: "move-out-cleaning",
    serviceType: "Move-in and move-out cleaning",
    startingPrice: 325,
    description:
      "Empty-home move-in and move-out cleaning including wiped empty cabinets, drawers, closet shelves, baseboards, kitchens, baths, and floors.",
  },
  {
    name: "Post-Construction Cleaning",
    slug: "post-construction-cleaning",
    serviceType: "Post-construction cleaning",
    description:
      "Walkthrough-scoped final cleaning for new builds, remodels, and tenant improvements in Fresno, Clovis, and Madera.",
    offerDescription:
      "Written proposal from a site walkthrough or plan review for new construction and remodel handoffs.",
  },
  {
    name: "Office & Commercial Cleaning",
    slug: "commercial-cleaning",
    serviceType: "Commercial and office cleaning",
    description:
      "Walkthrough-based cleaning for offices, clinics, and commercial spaces in Fresno, Clovis, and Madera, month-to-month, no long contracts.",
    offerDescription:
      "Written walkthrough proposal on month-to-month, no long contracts terms.",
  },
];

const serviceAreaMapsUrl = "https://www.google.com/maps?cid=17160713985942079636";

export function buildRootSchemaGraph(options?: { shawLive?: boolean }) {
  const isShawLive = options?.shawLive ?? shawEntityLive;
  const canonicalMapsUrl = isShawLive ? shawEntity.mapsUrl : serviceAreaMapsUrl;
  const sameAs = [canonicalMapsUrl, business.yelpUrl, business.facebookUrl];
  const postalAddress = isShawLive
    ? {
        "@type": "PostalAddress" as const,
        streetAddress: shawEntity.streetAddress,
        addressLocality: shawEntity.addressLocality,
        addressRegion: shawEntity.addressRegion,
        postalCode: shawEntity.postalCode,
        addressCountry: shawEntity.addressCountry,
      }
    : {
        "@type": "PostalAddress" as const,
        addressLocality: "Fresno",
        addressRegion: "CA",
        addressCountry: "US",
      };

  const offerCatalog = {
    "@type": "OfferCatalog" as const,
    "@id": `${business.siteUrl}/#cleaning-services`,
    name: "Cleaning Services",
    itemListElement: catalogServices.map((service) => {
      const serviceUrl = `${business.siteUrl}/services/${service.slug}`;
      return {
        "@type": "Offer" as const,
        url: serviceUrl,
        ...(typeof service.startingPrice === "number"
          ? {
              priceCurrency: "USD",
              priceSpecification: {
                "@type": "UnitPriceSpecification" as const,
                minPrice: service.startingPrice,
                priceCurrency: "USD",
              },
            }
          : {
              description: service.offerDescription ?? service.description,
            }),
        itemOffered: {
          "@type": "Service" as const,
          name: service.name,
          serviceType: service.serviceType,
          description: service.description,
          url: serviceUrl,
          provider: { "@id": LOCAL_BUSINESS_SCHEMA_ID },
          areaServed: businessAreaServed,
        },
      };
    }),
  };

  const localBusinessNode = {
    "@type": "HouseCleaningService" as const,
    "@id": LOCAL_BUSINESS_SCHEMA_ID,
    name: business.name,
    legalName: business.legalName,
    description:
      "Residential house cleaning, deep cleaning, empty-home move-out cleaning, post-construction cleaning, and month-to-month, no long contracts commercial cleaning in Fresno, Clovis, and Madera. Liability insured, certificate of insurance (COI) available on request.",
    url: business.siteUrl,
    logo: `${business.siteUrl}/logo.png`,
    image: [
      `${business.siteUrl}/og-image.png`,
      `${business.siteUrl}/photos/real-work/paid/tub-surround-after.webp`,
    ],
    telephone: business.phoneE164,
    email: business.email,
    priceRange: "$$",
    parentOrganization: { "@id": ORGANIZATION_SCHEMA_ID },
    areaServed: businessAreaServed,
    address: postalAddress,
    ...(isShawLive
      ? {
          geo: {
            "@type": "GeoCoordinates" as const,
            latitude: shawEntity.geo.latitude,
            longitude: shawEntity.geo.longitude,
          },
        }
      : {}),
    hasMap: canonicalMapsUrl,
    sameAs,
    openingHoursSpecification: shawEntity.openingHoursSpecification,
    hasOfferCatalog: offerCatalog,
  };

  return {
    "@context": "https://schema.org" as const,
    "@graph": [
      {
        "@type": "Organization" as const,
        "@id": ORGANIZATION_SCHEMA_ID,
        name: business.name,
        legalName: business.legalName,
        url: business.siteUrl,
        logo: `${business.siteUrl}/logo.png`,
        email: business.email,
        telephone: business.phoneE164,
        sameAs,
      },
      {
        "@type": "WebSite" as const,
        "@id": WEBSITE_SCHEMA_ID,
        name: business.name,
        url: business.siteUrl,
        publisher: { "@id": ORGANIZATION_SCHEMA_ID },
      },
      localBusinessNode,
    ],
  };
}

export function ContactSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${business.siteUrl}/contact`,
          name: "Contact New Star Cleaning",
          mainEntity: { "@id": LOCAL_BUSINESS_SCHEMA_ID },
        }),
      }}
    />
  );
}

export type ServiceSchemaProps = {
  id?: string;
  name: string;
  serviceType: string;
  description: string;
  url: string;
  minPrice?: number;
  offerDescription?: string;
  areaServed?: SchemaAreaServed | readonly SchemaAreaServed[];
};

export function buildServiceSchema({
  id,
  name,
  serviceType,
  description,
  url,
  minPrice,
  offerDescription,
  areaServed = businessAreaServed,
}: ServiceSchemaProps) {
  return {
    "@context": "https://schema.org" as const,
    "@type": "Service" as const,
    "@id": id ?? `${url}#service`,
    name,
    serviceType,
    description,
    url,
    provider: { "@id": LOCAL_BUSINESS_SCHEMA_ID },
    areaServed,
    offers:
      typeof minPrice === "number"
        ? {
            "@type": "Offer" as const,
            url,
            priceCurrency: "USD",
            priceSpecification: {
              "@type": "UnitPriceSpecification" as const,
              minPrice,
              priceCurrency: "USD",
            },
          }
        : {
            "@type": "Offer" as const,
            url,
            description:
              offerDescription ??
              "Written walkthrough proposal on month-to-month, no long contracts terms.",
          },
  };
}

export function ServiceSchema(props: ServiceSchemaProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(buildServiceSchema(props)),
      }}
    />
  );
}

export type FaqSchemaItem = {
  readonly question: string;
  readonly answer: string;
};

export type FaqSchemaProps = {
  faqs: readonly FaqSchemaItem[];
};

export function buildFaqSchema(faqs: readonly FaqSchemaItem[]) {
  return {
    "@context": "https://schema.org" as const,
    "@type": "FAQPage" as const,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question" as const,
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer" as const,
        text: faq.answer,
      },
    })),
  };
}

export function FaqSchema({ faqs }: FaqSchemaProps) {
  if (!faqs.length) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(buildFaqSchema(faqs)),
      }}
    />
  );
}

export default function SchemaMarkup() {
  return (
    <script
      data-market-schema="fresno"
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(buildRootSchemaGraph()),
      }}
    />
  );
}
