import { business, businessAreaServed } from "@/lib/business";
import { googleRating } from "@/lib/googleRating";

// Server-rendered on purpose. Keep this file free of "use client" and of client
// hooks: Google has to see the LocalBusiness node in the HTML the server sends,
// not in a client tree that only exists after hydration.
const localBusinessId = `${business.siteUrl}/#localbusiness`;

const businessDetails = {
  areaServed: businessAreaServed,
  address: { "@type": "PostalAddress", ...business.address },
  telephone: business.phoneE164,
  hasMap: business.googleMapsUrl,
  sameAs: [business.googleMapsUrl, business.facebookUrl, business.yelpUrl],
};

const services = [
  {
    name: "Recurring & Standard House Cleaning",
    slug: "standard-cleaning",
    serviceType: "HouseCleaning",
    startingPrice: 165,
    description:
      "Weekly, bi-weekly, monthly, or one-time standard house cleaning across Fresno, Clovis, and Madera. Includes professional supplies, HEPA vacuums, and dry dusting of reachable blinds and sills.",
  },
  {
    name: "Deep Cleaning",
    slug: "deep-cleaning",
    serviceType: "HouseCleaning",
    startingPrice: 235,
    description:
      "Detailed first-time and seasonal deep house cleaning covering shower buildup, hand-wiped baseboards, door frames, vents, switch plates, ceiling fans, and floors, with supplies, HEPA vacuums, and dry blind dusting included.",
  },
  {
    name: "Move-In/Move-Out Cleaning",
    slug: "move-out-cleaning",
    serviceType: "HouseCleaning",
    startingPrice: 325,
    description:
      "Empty-home turnover cleaning including cleared kitchen and bathroom cabinets, drawers, and closets (Essentials), plus optional Complete Out-the-Door bundle with inside fridge, inside oven, and interior windows and tracks.",
  },
  {
    name: "Post-Construction Cleaning",
    slug: "post-construction-cleaning",
    serviceType: "CommercialCleaning",
    description:
      "Walkthrough-scoped final cleaning for new builds, remodels, and property handoffs in Fresno, Clovis, and Madera.",
  },
  {
    name: "Office & Commercial Cleaning",
    slug: "commercial-cleaning",
    serviceType: "CommercialCleaning",
    description:
      "Month-to-month commercial and office cleaning with no long-term contracts, written walkthrough scopes, and certificate of insurance (COI) available on request.",
  },
];

export function ContactSchema() {
  // The LocalBusiness node is sitewide in the root layout; reference it instead
  // of declaring a second, partial copy of the same @id on /contact.
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${business.siteUrl}/contact`,
          name: "Contact New Star Cleaning",
          mainEntity: { "@id": localBusinessId },
        }),
      }}
    />
  );
}

export default function SchemaMarkup() {
  const organizationId = `${business.siteUrl}/#organization`;
  const offerCatalog = {
    "@type": "OfferCatalog",
    "@id": `${business.siteUrl}/#cleaning-services`,
    name: "Fresno, Clovis & Madera Cleaning Services",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      url: `${business.siteUrl}/services/${service.slug}`,
      availability: "https://schema.org/InStock",
      ...(service.startingPrice
        ? {
            priceCurrency: "USD",
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: service.startingPrice,
              priceCurrency: "USD",
              description: `Flat-rate starting floor from $${service.startingPrice} USD based on home size, bathrooms, and condition.`,
            },
          }
        : {}),
      itemOffered: {
        "@type": "Service",
        name: service.name,
        serviceType: service.serviceType,
        description: service.description,
        url: `${business.siteUrl}/services/${service.slug}`,
        provider: { "@id": localBusinessId },
        areaServed: businessAreaServed,
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: service.startingPrice
            ? "https://book.newstarcleaning.com/book"
            : `${business.siteUrl}/commercial-quote`,
          servicePhone: business.phoneE164,
        },
      },
    })),
  };
  const graph = [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: business.name,
      legalName: business.legalName,
      url: business.siteUrl,
      logo: `${business.siteUrl}/logo.png`,
      email: business.email,
      telephone: business.phoneE164,
      sameAs: businessDetails.sameAs,
    },
    {
      "@type": "WebSite",
      "@id": `${business.siteUrl}/#website`,
      name: business.name,
      url: business.siteUrl,
      publisher: { "@id": organizationId },
    },
    {
      "@type": "LocalBusiness",
      "@id": localBusinessId,
      name: business.name,
      legalName: business.legalName,
      description:
        "Locally owned, insured residential, office, commercial, and post-construction cleaning in Fresno, Clovis, Madera, and nearby Fresno neighborhoods. Upfront flat-rate pricing from $165 standard, $235 deep, and $325 move-out.",
      url: business.siteUrl,
      logo: `${business.siteUrl}/logo.png`,
      image: [
        `${business.siteUrl}/og-image.png`,
        `${business.siteUrl}/photos/real-work/paid/tub-surround-after.webp`,
      ],
      email: business.email,
      priceRange: "$$",
      currenciesAccepted: "USD",
      paymentAccepted: "Credit Card, Debit Card",
      parentOrganization: { "@id": organizationId },
      ...businessDetails,
      knowsAbout: [
        "House cleaning in Fresno, CA",
        "House cleaning in Clovis, CA",
        "House cleaning in Madera, CA",
        "Deep house cleaning",
        "Move-in and move-out cleaning",
        "Post-construction final cleaning",
        "Month-to-month commercial and office cleaning",
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "08:00",
          closes: "18:00",
        },
      ],
      potentialAction: {
        "@type": "ReserveAction",
        name: "Book house cleaning online",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://book.newstarcleaning.com/book",
          actionPlatform: [
            "http://schema.org/DesktopWebPlatform",
            "http://schema.org/MobileWebPlatform",
          ],
        },
        result: {
          "@type": "Reservation",
          name: "Confirmed residential cleaning appointment",
        },
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5.0",
        reviewCount: String(googleRating.reviewCount),
      },
      hasOfferCatalog: offerCatalog,
    },
  ];
  return (
    <script
      data-market-schema="fresno"
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
      }}
    />
  );
}
