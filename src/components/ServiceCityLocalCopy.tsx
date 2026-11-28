import Link from "next/link";
import FaqList from "@/components/FaqList";
import { indexableServiceCityPages, type ServiceCityContent } from "@/lib/serviceCityPages";

const serviceLabels: Record<ServiceCityContent["serviceSlug"], string> = {
  "standard-cleaning": "Standard cleaning",
  "deep-cleaning": "Deep cleaning",
  "move-out-cleaning": "Move-out cleaning",
};

/**
 * The unique local block for the twelve indexable city and North Fresno service
 * pages: where the work differs locally, what the cleaner spends time on, and
 * the internal links that tie the sibling services and area hub together.
 * Unenriched neighborhood combinations never render this block.
 */
export function ServiceCityLocalIntro({
  content,
  cityName,
}: {
  content: ServiceCityContent;
  cityName: string;
}) {
  const siblings = indexableServiceCityPages.filter(
    (page) => page.citySlug === content.citySlug && page.serviceSlug !== content.serviceSlug,
  );

  return (
    <section className="site-section site-rule" aria-labelledby="city-service-local-title">
      <div className="site-split">
        <div className="site-copy">
          <h2 id="city-service-local-title">{content.localHeading}</h2>
          {content.local.map((paragraph) => (
            <p key={paragraph} className="site-intro">
              {paragraph}
            </p>
          ))}
          <div className="site-links">
            {siblings.map((sibling) => (
              <Link
                key={sibling.serviceSlug}
                href={`/${sibling.serviceSlug}-${sibling.citySlug}`}
                className="home-text-link"
              >
                {serviceLabels[sibling.serviceSlug]} in {cityName}
              </Link>
            ))}
            <Link href={`/cleaning-services-${content.citySlug}`} className="home-text-link">
              All {cityName} services
            </Link>
          </div>
        </div>
        <ul className="site-list">
          {content.homeNotes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The city and service specific questions, rendered with the shared FAQ list. */
export function ServiceCityFaqs({
  content,
  cityName,
}: {
  content: ServiceCityContent;
  cityName: string;
}) {
  return (
    <section className="site-section site-split site-rule" aria-labelledby="city-service-faq-title">
      <div className="site-copy">
        <h2 id="city-service-faq-title">
          {serviceLabels[content.serviceSlug]} questions in {cityName}.
        </h2>
      </div>
      <FaqList faqs={content.faqs} />
    </section>
  );
}

export default function ServiceCityLocalCopy({
  section,
  content,
  cityName,
}: {
  section: "intro" | "faqs";
  content: ServiceCityContent;
  cityName: string;
}) {
  return section === "intro" ? (
    <ServiceCityLocalIntro content={content} cityName={cityName} />
  ) : (
    <ServiceCityFaqs content={content} cityName={cityName} />
  );
}
