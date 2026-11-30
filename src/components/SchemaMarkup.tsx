import { business, businessAreaServed } from "@/lib/business";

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
  { name: "Recurring & Standard House Cleaning", slug: "standard-cleaning", startingPrice: 165, description: "Weekly, bi-weekly, or monthly recurring house cleaning service." },
  { name: "Deep Cleaning", slug: "deep-cleaning", startingPrice: 235, description: "Detailed one-time deep cleaning for Fresno-area homes." },
  { name: "Move-In/Move-Out Cleaning", slug: "move-out-cleaning", startingPrice: 325, description: "Detailed cleaning for empty homes during move-ins, move-outs, and property turnovers." },
  { name: "Post-Construction Cleaning", slug: "post-construction-cleaning", description: "Scoped final cleaning for new construction, renovations, and property handoffs." },
  { name: "Office & Commercial Cleaning", slug: "commercial-cleaning", description: "Walkthrough-based cleaning for offices and small commercial facilities." },
];

export function ContactSchema() {
  // The LocalBusiness node is sitewide in the root layout; reference it instead
  // of declaring a second, partial copy of the same @id on /contact.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org", "@type": "ContactPage", url: `${business.siteUrl}/contact`, name: "Contact New Star Cleaning",
    mainEntity: { "@id": localBusinessId },
  }) }} />;
}

export default function SchemaMarkup() {
  const organizationId = `${business.siteUrl}/#organization`;
  const offerCatalog = {
    "@type": "OfferCatalog", "@id": `${business.siteUrl}/#cleaning-services`, name: "Cleaning Services",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      url: `${business.siteUrl}/services/${service.slug}`,
      ...(service.startingPrice
        ? {
            priceCurrency: "USD",
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: service.startingPrice,
              priceCurrency: "USD",
            },
          }
        : {}),
      itemOffered: {
        "@type": "Service", name: service.name, description: service.description,
        url: `${business.siteUrl}/services/${service.slug}`,
        provider: { "@id": localBusinessId }, areaServed: businessAreaServed,
      },
    })),
  };
  const graph = [
    {
      "@type": "Organization", "@id": organizationId, name: business.name, legalName: business.legalName,
      url: business.siteUrl, logo: `${business.siteUrl}/logo.png`, email: business.email,
      telephone: business.phoneE164, sameAs: businessDetails.sameAs,
    },
    { "@type": "WebSite", "@id": `${business.siteUrl}/#website`, name: business.name, url: business.siteUrl, publisher: { "@id": organizationId } },
    {
      "@type": "LocalBusiness", "@id": localBusinessId, name: business.name, legalName: business.legalName,
      description: "Professional residential, office, commercial, and post-construction cleaning in Fresno, Clovis, Madera, and nearby Fresno neighborhoods.", url: business.siteUrl,
      logo: `${business.siteUrl}/logo.png`, image: [`${business.siteUrl}/og-image.png`, `${business.siteUrl}/photos/real-work/paid/tub-surround-after.webp`],
      email: business.email, priceRange: "$$", parentOrganization: { "@id": organizationId }, ...businessDetails,
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "08:00", closes: "17:00" },
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5.0",
        reviewCount: "34",
      },
      hasOfferCatalog: offerCatalog,
    },
  ];
  return <script data-market-schema="fresno" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }} />;
}
