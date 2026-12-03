import Link from "next/link";
import FaqList from "@/components/FaqList";
import {
  indexableServiceCityPages,
  type ServiceCityContent,
  type ServiceCityContextualLink,
} from "@/lib/serviceCityPages";

const serviceLabels: Record<ServiceCityContent["serviceSlug"], string> = {
  "standard-cleaning": "Standard cleaning",
  "deep-cleaning": "Deep cleaning",
  "move-out-cleaning": "Move-out cleaning",
};

/**
 * Local editorial split, area notes, and field-guide notes for each of the
 * twenty-one service x area routes. Deduplicates contextual links while keeping
 * parent hubs, sibling service tiers, service specs, and blog guides connected.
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

  const linkMap = new Map<string, ServiceCityContextualLink>();
  for (const link of content.contextualLinks) {
    linkMap.set(link.href, link);
  }
  for (const sibling of siblings) {
    const href = `/${sibling.serviceSlug}-${sibling.citySlug}`;
    if (!linkMap.has(href)) {
      linkMap.set(href, {
        href,
        label: `${serviceLabels[sibling.serviceSlug]} in ${cityName}`,
      });
    }
  }
  const parentHubHref = `/cleaning-services-${content.citySlug}`;
  if (!linkMap.has(parentHubHref)) {
    linkMap.set(parentHubHref, {
      href: parentHubHref,
      label: `All ${cityName} services`,
    });
  }
  if (!linkMap.has("/cleaning-services-fresno")) {
    linkMap.set("/cleaning-services-fresno", {
      href: "/cleaning-services-fresno",
      label: "House cleaning in Fresno",
    });
  }

  const orderedLinks = [...linkMap.values()];

  return (
    <section className="site-muted" aria-labelledby="city-service-local-title">
      <div className="site-section">
        <div className="site-split">
          <div className="site-copy">
            <h2 id="city-service-local-title">{content.localHeading}</h2>
            {content.local.map((paragraph) => (
              <p key={paragraph} className="site-intro">
                {paragraph}
              </p>
            ))}
          </div>
          <div
            role="group"
            className="min-w-0"
            aria-labelledby="city-route-notes-title"
          >
            <h3 id="city-route-notes-title" className="text-base font-bold text-[var(--color-ink)] lg:text-lg">
              Good to know in {cityName}
            </h3>
            <ul className="mt-4 border-t border-[var(--color-hairline)]">
              {content.homeNotes.map((note) => (
                <li
                  key={note}
                  className="border-b border-[var(--color-hairline)] py-4 text-base leading-[1.55] text-[var(--color-slate)] lg:text-lg lg:leading-[1.6]"
                >
                  {note}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[14px] leading-[1.45] text-[var(--color-slate)]">
              {content.routePlanningNote}
            </p>
          </div>
        </div>
        {content.localGuideSections && content.localGuideSections.length > 0 ? (
          <div className="mt-16 grid gap-8 border-t border-[var(--color-hairline)] pt-8 lg:grid-cols-2 lg:gap-16">
            {content.localGuideSections.map((guide) => (
              <article key={guide.heading} className="site-copy">
                <h3 className="mb-2">{guide.heading}</h3>
                <div className="space-y-4">
                  {guide.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="site-intro !mt-0">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        ) : null}
        <nav
          aria-label={`Related ${cityName} cleaning pages`}
          className="mt-16 border-t border-[var(--color-hairline)] pt-8"
        >
          <p className="type-meta mb-4 text-[var(--color-slate)]">
            More in {cityName}
          </p>
          <div className="ns-city-links">
            {orderedLinks.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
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
    <section className="site-section" aria-labelledby="city-service-faq-title">
      <div className="site-split">
        <div className="site-copy">
          <h2 id="city-service-faq-title">
            {serviceLabels[content.serviceSlug]} questions in {cityName}
          </h2>
        </div>
        <FaqList faqs={content.faqs} />
      </div>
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
