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
 * Local editorial split, route ledger, and field-guide notes for each of the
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
      label: "Fresno house cleaning hub",
    });
  }

  const orderedLinks = [...linkMap.values()];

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
            {orderedLinks.map((item) => (
              <Link key={item.href} href={item.href} className="home-text-link">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <aside
          className="rounded-[var(--radius-lg)] border border-[var(--color-hairline)] bg-[var(--color-band)] p-6"
          aria-labelledby="city-route-notes-title"
        >
          <h3 id="city-route-notes-title">Local route ledger for {cityName}</h3>
          <ul className="site-list">
            {content.homeNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <p className="mt-4 border-t border-[var(--color-hairline)] pt-4 text-[14px] leading-[1.45] text-[var(--color-slate)]">
            {content.routePlanningNote}
          </p>
        </aside>
      </div>
      {content.localGuideSections && content.localGuideSections.length > 0 ? (
        <div className="mt-12 grid gap-8 border-t border-[var(--color-hairline)] pt-10 lg:grid-cols-2 lg:gap-12">
          {content.localGuideSections.map((guide) => (
            <article key={guide.heading} className="site-copy space-y-4">
              <h3>{guide.heading}</h3>
              {guide.paragraphs.map((paragraph) => (
                <p key={paragraph} className="site-intro !mt-0">
                  {paragraph}
                </p>
              ))}
            </article>
          ))}
        </div>
      ) : null}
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
    <section className="site-muted" aria-labelledby="city-service-faq-title">
      <div className="site-section site-split">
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
