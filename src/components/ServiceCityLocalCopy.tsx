import Link from "next/link";
import FaqList from "@/components/FaqList";
import {
  indexableServiceCityPages,
  type ServiceCityContent,
} from "@/lib/serviceCityPages";

const serviceLabels: Record<ServiceCityContent["serviceSlug"], string> = {
  "standard-cleaning": "Standard cleaning",
  "deep-cleaning": "Deep cleaning",
  "move-out-cleaning": "Move-out cleaning",
};

/**
 * The unique local block for all twenty-one indexable city and Fresno
 * neighborhood service pages: where the work differs locally, what the cleaner
 * spends time on, and the internal links that tie the sibling services and area
 * hub together. Unenriched combinations never render this block.
 */
export function ServiceCityLocalIntro({
  content,
  cityName,
}: {
  content: ServiceCityContent;
  cityName: string;
}) {
  const siblings = indexableServiceCityPages.filter(
    (page) =>
      page.citySlug === content.citySlug &&
      page.serviceSlug !== content.serviceSlug,
  );
  const heading = content.localHeading.replace(/\.$/, "");

  return (
    <section
      className="site-section site-rule"
      aria-labelledby="city-service-local-title"
    >
      <div className="grid gap-8 lg:grid-cols-[7fr_5fr] lg:items-start lg:gap-12">
        <div className="site-copy">
          <h2 id="city-service-local-title">{heading}</h2>
          {content.local.map((paragraph) => (
            <p key={paragraph} className="site-intro">
              {paragraph}
            </p>
          ))}
          <div className="site-links mt-6">
            {siblings.map((sibling) => (
              <Link
                key={sibling.serviceSlug}
                href={`/${sibling.serviceSlug}-${sibling.citySlug}`}
                className="home-text-link"
              >
                {serviceLabels[sibling.serviceSlug]} in {cityName}
              </Link>
            ))}
            <Link
              href={`/cleaning-services-${content.citySlug}`}
              className="home-text-link"
            >
              All {cityName} cleaning services
            </Link>
          </div>
        </div>
        <div className="rounded-lg border border-hairline bg-band-subtle p-6 lg:sticky lg:top-28">
          <h3 className="text-base font-bold text-ink">
            Local notes for {cityName} homes
          </h3>
          <ul className="site-list mt-3">
            {content.homeNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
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
    <section
      className="site-section site-split site-rule"
      aria-labelledby="city-service-faq-title"
    >
      <div className="site-copy lg:sticky lg:top-28 lg:self-start">
        <h2 id="city-service-faq-title">
          {serviceLabels[content.serviceSlug]} questions in {cityName}
        </h2>
        <p className="site-intro">
          Answers specific to {cityName} homes, flat-rate quotes, and included
          scope.
        </p>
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
