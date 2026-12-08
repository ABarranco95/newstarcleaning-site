import Link from "next/link";
import { Suspense } from "react";
import BookingPortalLink from "@/components/BookingPortalLink";
import SiteHero from "@/components/SiteHero";
import GoogleRating from "@/components/GoogleRating";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import InteractiveScopeExplorer from "@/components/InteractiveScopeExplorer";
import ServiceProof from "@/components/ServiceProof";
import HowItWorks from "@/components/HowItWorks";
import PricePicker from "@/components/PricePicker";
import PriceCtaBand from "@/components/PriceCtaBand";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
import ReviewCarouselShell from "@/components/ReviewCarouselShell";
import SectionActionPair from "@/components/SectionActionPair";
import WorkPhoto from "@/components/WorkPhoto";
import { bathroomResultPhotos, homeResultPhotos, pickUnusedPhoto } from "@/lib/realWorkPhotos";

import type { ServiceDefinition } from "@/lib/services";
import { clientPrepChecklist, getFullIncludedList, moveOutConditionNote } from "@/lib/services";
import { business, businessAreaServed } from "@/lib/business";
import { servicePresentation } from "@/lib/servicePresentation";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";

import "./service-editorial.css";

const siteUrl = "https://newstarcleaning.com";

const heroDescriptions = {
  "standard-cleaning":
    "Kitchen, bathrooms, dry-dusted blinds and window sills, dusting, and floors. One visit, or weekly, every other week, or monthly with all supplies included.",
  "deep-cleaning":
    "Everything in Standard plus heavy shower-glass descaling, hand-wiped baseboards, door frames, switch plates, vents, and reachable fixtures.",
  "move-out-cleaning":
    "Essentials Turnover cleans the empty home including cleared kitchen and bath cabinets, drawers, pantry shelves, and closets inside and out.",
};

const reviewTopics = {
  "standard-cleaning": "standard",
  "deep-cleaning": "deep",
  "move-out-cleaning": "move",
} as const;

const costGuideLinks = {
  "standard-cleaning": {
    href: "/blog/house-cleaning-cost-fresno",
    label: "2026 Fresno house cleaning cost guide",
  },
  "deep-cleaning": {
    href: "/blog/deep-cleaning-cost-fresno",
    label: "2026 Fresno deep cleaning cost guide",
  },
  "move-out-cleaning": {
    href: "/blog/move-out-cleaning-cost-fresno",
    label: "2026 Fresno move-out cleaning cost guide",
  },
} as const;

function quoteFormService(service: ServiceDefinition) {
  return service.slug === "standard-cleaning"
    ? "Standard recurring cleaning"
    : service.slug === "deep-cleaning"
      ? "Deep cleaning"
      : "Move-in / move-out cleaning";
}

const cadenceRows = [
  {
    term: "Weekly",
    note: "Steady upkeep for busy households, pets, and heavily used kitchens and bathrooms.",
  },
  {
    term: "Bi-weekly",
    note: "A scheduled visit every other week, with light day-to-day upkeep between appointments.",
  },
  {
    term: "Monthly",
    note: "Works for quieter homes or lighter use between visits. We tell you honestly if a home needs a deeper reset first.",
  },
];

const deepTargets = [
  "All supplies, color-coded microfiber cloths, HEPA vacuums, and dry blind dusting included",
  "Heavy shower-glass mineral descaling, tub scrub, tile, and reachable grout detail",
  "Baseboards, door frames, door fronts, switch plates, and vent covers hand-wiped",
  "Ceiling fan blades, light fixtures, window sills, and floor edges detailed within normal reach",
];

const handoffRows = [
  {
    term: "Essentials",
    tagClass: "se-tag-included",
    note: "Empty kitchen and bath cabinets, drawers, pantry shelves, and closets wiped inside and out, plus full kitchen, bath, baseboard, dry blind dusting, and edge-to-edge floor detail.",
  },
  {
    term: "Complete",
    tagClass: "se-tag-addon",
    note: "One-click Complete Out-the-Door upgrade adds Inside Refrigerator ($35), Inside Oven ($45), and Auto-Sized Interior Windows and Tracks ($9/window) to Essentials Turnover.",
  },
];

export default function ServiceDetailPage({
  service,
  h1,
  intro,
}: {
  service: ServiceDefinition;
  h1: string;
  intro?: string;
}) {
  const fullIncluded = getFullIncludedList(service.slug);
  const presentation = servicePresentation[service.slug];
  const isMoveOut = service.slug === "move-out-cleaning";
  const isStandard = service.slug === "standard-cleaning";
  const isDeep = service.slug === "deep-cleaning";
  const directBookingUrl = resolveDirectBookingUrl();
  const contextPhoto = isStandard
    ? homeResultPhotos[1]
    : isDeep
      ? bathroomResultPhotos[1]
      : homeResultPhotos[0];
  const bandPhoto = pickUnusedPhoto(
    [bathroomResultPhotos[0], bathroomResultPhotos[2], homeResultPhotos[2]],
    [presentation.photo, contextPhoto, ...(isStandard ? presentation.proofPhotos : [])],
  );
  const costGuide = costGuideLinks[service.slug];

  return (
    <div className="site-reference">
      <SiteHero
        title={h1}
        description={intro ?? heroDescriptions[service.slug]}
        descriptionBeforeProof={Boolean(intro)}
        photo={presentation.photo}
        proof={<ProofRow tone="light" />}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
        ]}
      >
        <PricePicker
          id="price"
          source={`organic_${service.slug}_service_price`}
          leadSource={`organic_${service.slug}_service`}
          service={quoteFormService(service)}
          directBookingUrl={directBookingUrl}
          quoteHref="#price"
        />
      </SiteHero>

      <section aria-labelledby="service-reviews-title">
        <div className="ns-section">
          <div className="ns-section-head">
            <div>
              <h2 id="service-reviews-title" className="ns-h2">
                What Fresno and Clovis homeowners say
              </h2>
            </div>
            <GoogleRating prominent />
          </div>
          <ReviewCarouselShell count={3}>
            <ReviewCards topic={reviewTopics[service.slug]} lead />
          </ReviewCarouselShell>
          <SectionActionPair
            priceAnchorHref="#price"
            ctaLocation={`service_${service.slug}_reviews`}
            phoneLocation={`service_${service.slug}_reviews_phone`}
            note="Upfront flat rate, $0 charged today."
          />
        </div>
      </section>

      <section className="site-muted">
        <div className="site-section">
          <div className="ns-section-head">
            <div>
              <h2>
                {isStandard
                  ? "Rooms we have cleaned"
                  : isMoveOut
                    ? "Move-out results, before and after"
                    : "Deep cleaning results, before and after"}
              </h2>
            </div>
          </div>
          <ServiceProof service={service} />
          <SectionActionPair
            priceAnchorHref="#price"
            ctaLocation={`service_${service.slug}_results`}
            phoneLocation={`service_${service.slug}_results_phone`}
            note="All supplies, HEPA vacuums, and dry blind dusting included."
          />
        </div>
      </section>

      <div className="service-editorial">
        <section className="site-section">
          <div className="site-split">
            <div className="se-fit-copy">
              {isMoveOut ? (
                <>
                  <section>
                    <h2>Move-out cleaning before your walkthrough</h2>
                    <p className="se-lead">
                      Tell us when the home will be empty and when the walkthrough is scheduled.
                      Empty kitchen and bath cabinets, drawers, pantry shelves, and closets are
                      included inside and out. The landlord or property manager decides deposit
                      deductions; cleaning does not repair damage.
                    </p>
                  </section>
                  <section className="mt-6">
                    <h2>Move-in cleaning before furniture arrives</h2>
                    <p className="se-lead">
                      Schedule cleaning after previous occupants and belongings are out, and before
                      your furniture and boxes arrive. Share your access arrangements and move date
                      so we can confirm timing.
                    </p>
                  </section>
                </>
              ) : (
                <>
                  <h2>
                    {isStandard
                      ? "For homes we keep clean every week"
                      : "Deep cleaning for buildup a regular visit misses"}
                  </h2>
                  <p className="se-lead">{presentation.summary}</p>
                </>
              )}
              {isStandard && (
                <>
                  <div className="se-cadence">
                    {cadenceRows.map((row) => (
                      <div key={row.term} className="se-cadence-row">
                        <span className="se-cadence-term">{row.term}</span>
                        <span className="se-cadence-note">{row.note}</span>
                      </div>
                    ))}
                  </div>
                  <p className="se-note">
                    Every visit brings all supplies, color-coded microfiber cloths, HEPA vacuums,
                    and dry dusting of reachable blinds and window sills. If a first visit needs a
                    deeper reset, we say so before you commit.
                  </p>
                </>
              )}
              {isDeep && (
                <>
                  <p className="se-lead">
                    We provide deep cleaning across Fresno, Clovis, and Madera. Tell us about the
                    rooms and buildup that need the most attention.
                  </p>
                  <ul className="home-scope-includes mt-6">
                    {deepTargets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              )}
              {isMoveOut && (
                <>
                  <div className="se-handoff">
                    {handoffRows.map((row) => (
                      <div key={row.term} className="se-handoff-row">
                        <span className={`se-tag ${row.tagClass}`}>{row.term}</span>
                        <span className="se-cadence-note">{row.note}</span>
                      </div>
                    ))}
                  </div>
                  <p className="se-note">
                    All interiors must be emptied before the visit. We do not haul items, pack, or
                    move furniture.
                  </p>
                </>
              )}
            </div>
            <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
              <WorkPhoto photo={contextPhoto} />
            </div>
          </div>
        </section>
      </div>

      <section id="whats-included" className="site-muted scroll-mt-24">
        <div className="site-section">
          <div className="site-copy mb-6">
            <h2>{service.name}, room by room</h2>
            <p className="site-intro">{service.description}</p>
            <p className="site-note">{presentation.boundary}</p>
            <Link href="/checklist" className="home-text-link">
              Compare full 45-point checklists
            </Link>
          </div>

          <InteractiveScopeExplorer
            defaultTier={isDeep ? "DEEP" : isMoveOut ? "MOVE_OUT" : "STANDARD"}
          />

          {/* Calm Unboxed 2-Column Hairline Ledger (Zero Stacked White .se-room SaaS Cards) */}
          <div className="mt-10 grid gap-x-12 gap-y-8 border-t border-hairline pt-8 md:grid-cols-2">
            {fullIncluded.map((group) => (
              <div key={group.title} className="min-w-0 border-b border-hairline pb-8">
                <h3 className="text-lg font-bold text-ink">{group.title}</h3>
                <ul className="site-list mt-3">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Unboxed 2-Column Scope Notes & Prep Ledger */}
          <div className="mt-8 grid gap-x-12 gap-y-8 pt-2 md:grid-cols-2">
            <div className="min-w-0">
              <h3 className="text-base font-bold text-ink">Before your appointment</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate">
                {service.scopeNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-bold text-ink">Prepare your home</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate">
                {clientPrepChecklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <SectionActionPair
            priceAnchorHref="#price"
            ctaLocation={`service_${service.slug}_scope`}
            phoneLocation={`service_${service.slug}_scope_phone`}
            note="Flat rate confirmed before arrival, charged only after completion."
          />
        </div>
      </section>

      {(isStandard || isMoveOut) && (
        <section id="apartments" className="site-section scroll-mt-24">
          {isStandard ? (
            <div className="site-copy">
              <h2>Apartment cleaning</h2>
              <p className="site-intro">
                We clean apartments, condos, and duplexes on the same checklist as a house, priced
                by size and condition. When you send the address, tell us the floor, where to park,
                and any gate or door code. Moving out of the apartment? See our{" "}
                <Link href="/services/move-out-cleaning#apartments" className="home-text-link">
                  move-out cleaning scope
                </Link>
                .
              </p>
            </div>
          ) : (
            <div className="site-split">
              <div className="site-copy lg:sticky lg:top-28 lg:self-start">
                <h2>Apartment move-out cleaning</h2>
                <p className="site-intro">
                  An apartment receives the same room-by-room move-out scope as a house, including
                  empty cabinet, drawer, pantry shelf, and closet interiors. Oven and fridge
                  interiors and interior window glass and tracks can be added individually or in 1
                  click with Complete Out-the-Door.
                </p>
                <p className="site-note">{moveOutConditionNote}</p>
              </div>
              <div>
                <h3>Before you hand over the keys</h3>
                <ul className="site-list">
                  <li>
                    Remove belongings, food, and loose trash. Empty the cabinets and closets, plus
                    any appliances you want cleaned inside.
                  </li>
                  <li>
                    Share the unit number, floor, stairs or elevator access, and where we can park
                    with supplies.
                  </li>
                  <li>
                    Keep water and electricity on, and arrange entry before any keys are returned to
                    the office.
                  </li>
                  <li>
                    Send the walkthrough deadline and any cleaning list from the property manager so
                    we can confirm the scope before you book.
                  </li>
                </ul>
              </div>
            </div>
          )}
        </section>
      )}

      <HowItWorks />

      <section className="site-section site-rule">
        <div className="site-split">
          <div className="site-copy lg:sticky lg:top-28 lg:self-start">
            <h2>Good to know before you book</h2>
            <p className="site-intro">
              Straight answers on flat-rate pricing, what crews bring, scheduling windows, and our
              24-hour re-clean policy for {service.name.toLowerCase()}.
            </p>

            {directBookingUrl ? (
              <div className="site-actions">
                <Suspense fallback={null}>
                  <BookingPortalLink
                    baseUrl={directBookingUrl}
                    service={quoteFormService(service)}
                    sourcePage={`/services/${service.slug}`}
                    ctaLocation="service_details"
                    label="Book online"
                    showIcon={false}
                    className="home-button"
                  />
                </Suspense>
                <Link href="/contact" className="home-text-link">
                  Still have questions? Contact us
                </Link>
              </div>
            ) : (
              <div className="site-actions">
                <Link href="/contact" className="home-text-link">
                  Still have questions? Contact us
                </Link>
              </div>
            )}
          </div>

          <div className="min-w-0">
            {service.faqs && service.faqs.length > 0 && (
              <div className="site-disclosures">
                {service.faqs.map((faq) => (
                  <details key={faq.question}>
                    <summary>
                      {faq.question}
                      <span aria-hidden="true">+</span>
                    </summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="se-book-resources">
          <div className="se-resource-group">
            <h3 className="se-resource-title">
              {isDeep
                ? "Deep cleaning by city and neighborhood"
                : isMoveOut
                  ? "Move-out cleaning by city and neighborhood"
                  : "Standard cleaning by city and neighborhood"}
            </h3>
            <div className="se-city-grid">
              {[
                { city: "Fresno", href: `/${service.slug}-fresno` },
                { city: "Clovis", href: `/${service.slug}-clovis` },
                { city: "Madera", href: `/${service.slug}-madera` },
                { city: "North Fresno", href: `/${service.slug}-north-fresno` },
                { city: "Woodward Park", href: `/${service.slug}-woodward-park` },
                { city: "Fig Garden", href: `/${service.slug}-fig-garden` },
                { city: "Tower District", href: `/${service.slug}-tower-district` },
              ].map(({ city, href }) => (
                <Link key={city} href={href} className="se-city-tile">
                  <span>{city}</span>
                  <small>
                    {isDeep ? "Deep clean" : isMoveOut ? "Move-out" : "Standard"}
                  </small>
                </Link>
              ))}
            </div>
          </div>

          <details className="se-guides-disclosure">
            <summary className="se-guides-summary">
              <span>Pricing guides &amp; related cleaning services</span>
              <span className="se-guides-caret" aria-hidden="true">+</span>
            </summary>
            <div className="se-guides-grid">
              <Link href="/pricing" className="se-guide-chip">
                2026 flat-rate pricing by home size
              </Link>
              <Link href={costGuide.href} className="se-guide-chip">
                {costGuide.label}
              </Link>
              <Link
                href={
                  service.slug === "deep-cleaning"
                    ? "/services/standard-cleaning"
                    : "/services/deep-cleaning"
                }
                className="se-guide-chip"
              >
                Compare {service.slug === "deep-cleaning" ? "standard" : "deep"} cleaning
              </Link>
              <Link href="/maid-service-fresno" className="se-guide-chip">
                Recurring maid service in Fresno and Clovis
              </Link>
              <Link href="/apartment-cleaning-fresno" className="se-guide-chip">
                Apartment cleaning in Fresno and Clovis
              </Link>
              <Link href="/airbnb-cleaning-fresno" className="se-guide-chip">
                Airbnb and short-term rental turnover cleaning
              </Link>
              {isMoveOut && (
                <Link
                  href="/blog/move-out-cleaning-checklist-before-inspection"
                  className="se-guide-chip"
                >
                  Fresno rental turnover guide
                </Link>
              )}
            </div>
          </details>
        </div>

        <SectionActionPair
          priceAnchorHref="#price"
          ctaLocation={`service_${service.slug}_local`}
          phoneLocation={`service_${service.slug}_local_phone`}
          note="Serving Fresno, Clovis, Madera, and nearby neighborhoods."
        />
      </section>

      <div id="quote">
        <PriceCtaBand
          photo={bandPhoto}
          line="Pick your cleaning tier and enter your home size to see your confirmed flat rate online, with $0 charged today."
          phoneLocation="service_price_band"
        />
      </div>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: siteUrl },
          { name: "Services", url: `${siteUrl}/services` },
          { name: service.name, url: `${siteUrl}/services/${service.slug}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${siteUrl}/services/${service.slug}#service`,
            url: `${siteUrl}/services/${service.slug}`,
            name: isMoveOut ? "Move-In and Move-Out Cleaning" : service.name,
            serviceType: service.schemaServiceType,
            description: service.description,
            provider: { "@id": `${business.siteUrl}/#localbusiness` },
            areaServed: businessAreaServed,
            ...(service.startingPrice
              ? {
                  offers: {
                    "@type": "Offer",
                    url: `${siteUrl}/services/${service.slug}`,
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
      {service.faqs && service.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: service.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            }),
          }}
        />
      )}
    </div>
  );
}
