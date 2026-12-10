import { business } from "@/lib/business";

// Standalone server-rendered WebSite JSON-LD so Google Search and Ads read
// the canonical brand site name ("New Star Cleaning") instead of falling back
// to the raw domain header.
export default function WebSiteSchema() {
  const siteUrl = business.siteUrl.endsWith("/")
    ? business.siteUrl
    : `${business.siteUrl}/`;

  const payload = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${business.siteUrl}/#website`,
    name: business.name,
    alternateName: [business.legalName, "New Star"],
    url: siteUrl,
  };

  return (
    <script
      data-website-schema="new-star"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
