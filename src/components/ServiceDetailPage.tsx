import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import BookingPortalLink from "@/components/BookingPortalLink";
import SiteHero from "@/components/SiteHero";
import GoogleRating from "@/components/GoogleRating";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { FaqSchema, ServiceSchema } from "@/components/SchemaMarkup";
import Icon from "@/components/Icon";
import InteractiveScopeExplorer from "@/components/InteractiveScopeExplorer";
import ServiceProof from "@/components/ServiceProof";
import HowItWorks from "@/components/HowItWorks";
import PricePicker from "@/components/PricePicker";
import PriceCtaBand from "@/components/PriceCtaBand";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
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
    "Starting from $165 for maintained Fresno, Clovis, and Madera homes: kitchen, bathrooms, dusting, and floors on a weekly, bi-weekly, monthly, or one-time schedule.",
  "deep-cleaning":
    "Starting from $235 for Fresno, Clovis, and Madera homes: kitchen, bathrooms, and floors, plus extra time on shower buildup, baseboards, door frames, vent covers, and reachable fixtures.",
  "move-out-cleaning":
    "Starting from $325 for empty Fresno, Clovis, and Madera homes: kitchens, bathrooms, floors, baseboards, fixtures, and inside every cleared cabinet, drawer, and closet.",
};

const reviewTopics = {
  "standard-cleaning": "standard",
  "deep-cleaning": "deep",
  "move-out-cleaning": "move",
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
    note: "More frequent help for busy households, pets, and heavily used kitchens and bathrooms.",
  },
  {
    term: "Bi-weekly",
    note: "A regular visit every other week, with light upkeep between appointments.",
  },
  {
    term: "Monthly",
    note: "Works for quieter homes or lighter use between visits. We tell you honestly if a home needs more than a monthly visit.",
  },
];

const deepTargets = [
  "More time for buildup on showers, tubs, and reachable tile",
  "Baseboards, door frames, switch plates, and vent covers wiped",
  "Ceiling fan blades and light fixtures detailed within normal reach",
  "Extra attention to floor edges and corners",
];

const handoffRows = [
  {
    term: "Included",
    tagClass: "se-tag-included",
    note: "Empty cabinet, drawer, and closet interiors are wiped out. The kitchen, bathrooms, floors, and deep-cleaning details are included too.",
  },
  {
    term: "Add-on",
    tagClass: "se-tag-addon",
    note: "Inside the oven, inside the refrigerator, interior window glass, and reachable tracks. Requested and priced before the visit.",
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
  const floorLabel = service.startingPrice ? `From $${service.startingPrice}` : null;

  return (
    <div className="site-reference">
      <SiteHero
        eyebrow={floorLabel ? `${service.shortName} · ${floorLabel}` : service.shortName}
        title={h1}
        description={intro ?? heroDescriptions[service.slug]}
        descriptionBeforeProof={Boolean(intro)}
        visual={
          <figure className="site-hero-photo" data-work-photo="hero">
            <div className="site-hero-photo-frame">
              <Image
                src={presentation.photo.src}
                alt={presentation.photo.alt}
                fill
                sizes="(min-width: 1024px) 520px, 348px"
              />
            </div>
          </figure>
        }
        proof={<ProofRow tone="light" />}
        breadcrumbs={[
          { label: "New Star", href: "/" },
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

      <section className="site-muted">
        <div className="site-section">
          <div className="ns-section-head">
            <div>
              <h2>
                {isStandard
                  ? "Rooms we have cleaned"
                  : isMoveOut
                    ? "Move-out add-ons, before and after"
                    : "Deep cleaning, before and after"}
              </h2>
            </div>
          </div>
          <ServiceProof service={service} />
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
                      Empty cabinet, drawer, and closet interiors are included in the $325+ base
                      scope. The landlord or property manager decides deposit deductions; cleaning
                      does not repair damage.
                    </p>
                  </section>
                  <section className="mt-8">
                    <h2>Move-in cleaning before furniture arrives</h2>
                    <p className="se-lead">
                      Schedule cleaning after the previous occupants and belongings are out, and
                      before your furniture and boxes arrive. Share your access arrangements and
                      move date so we can confirm timing.
                    </p>
                  </section>
                </>
              ) : (
                <>
                  <h2>
                    {isStandard
                      ? "For homes we keep clean"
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
                    If a first visit needs a deeper reset, we say so before you commit to a
                    schedule.
                  </p>
                </>
              )}
              {isDeep && (
                <>
                  <p className="se-lead">
                    We provide deep cleaning across Fresno, Clovis, and Madera starting at $235.
                    Tell us about the rooms and buildup that need the most attention.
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
            <WorkPhoto photo={contextPhoto} />
          </div>
        </section>
      </div>

      <section id="whats-included" className="site-muted scroll-mt-24">
        <div className="site-section">
          <div className="site-copy mb-6">
            <h2>{service.name}: room by room</h2>
            <p className="site-intro">{service.description}</p>
            <p className="site-note">{presentation.boundary}</p>
            <div className="site-links">
              <Link href="/checklist" className="home-text-link">
                Compare all 45 checklist points side by side
              </Link>
            </div>
          </div>

          <InteractiveScopeExplorer
            defaultTier={isDeep ? "DEEP" : isMoveOut ? "MOVE_OUT" : "STANDARD"}
          />

          <div className="service-editorial mt-8">
            <div
              className="se-ledger-wrap"
              tabIndex={0}
              role="region"
              aria-label={`${service.name} room-by-room included scope`}
            >
              <table className="se-ledger">
                <caption className="sr-only">
                  {service.name} room-by-room included scope
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Room</th>
                    <th scope="col">Included in {service.shortName.toLowerCase()}</th>
                  </tr>
                </thead>
                <tbody>
                  {fullIncluded.map((group) => (
                    <tr key={group.title}>
                      <th scope="row" className="w-[220px]">
                        {group.title}
                      </th>
                      <td>
                        <ul className="list-disc space-y-1.5 pl-5">
                          {group.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-[var(--radius-lg)] border border-hairline bg-white p-6">
                <h3>Optional add-ons (quoted before arrival)</h3>
                <dl className="mt-4 space-y-3 text-base leading-relaxed text-slate lg:text-lg">
                  {service.availableAddOns.map((addon) => (
                    <div key={addon.title} className="border-t border-hairline pt-3 first:border-t-0 first:pt-0">
                      <dt className="font-bold text-ink">{addon.title}</dt>
                      <dd className="mt-1">{addon.description}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="space-y-6">
                <div className="rounded-[var(--radius-lg)] border border-hairline bg-white p-6">
                  <h3>Before your appointment</h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-slate lg:text-lg">
                    {service.scopeNotes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-[var(--radius-lg)] border border-hairline bg-white p-6">
                  <h3>Prepare your home</h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-slate lg:text-lg">
                    {clientPrepChecklist.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-[var(--radius-lg)] border border-hairline bg-white p-6">
                  <h3>Not included in residential visits</h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-slate lg:text-lg">
                    {service.notIncluded.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {(isStandard || isMoveOut) && (
        <section id="apartments" className="site-section scroll-mt-24">
          {isStandard ? (
            <div className="site-copy">
              <h2>Apartment cleaning</h2>
              <p className="site-intro">
                We clean apartments, condos, and duplexes on the same checklist as a house, priced
                by size and condition starting at $165. When you send the address, tell us the
                floor, where to park, and any gate or door code. Moving out of the apartment? See{" "}
                <Link href="/services/move-out-cleaning#apartments" className="home-text-link">
                  move-out cleaning
                </Link>
                .
              </p>
            </div>
          ) : (
            <div className="site-split">
              <div className="site-copy">
                <h2>Apartment move-out cleaning</h2>
                <p className="site-intro">
                  An apartment gets the same room-by-room move-out scope as a house starting at
                  $325, including empty cabinet, drawer, and closet interiors. Oven and fridge
                  interiors, interior window glass, and reachable tracks are optional add-ons.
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

      <div className="bg-white [&_.site-muted]:bg-white">
        <HowItWorks />
      </div>

      <section className="site-muted" aria-labelledby="service-reviews-title">
        <div className="ns-section">
          <div className="ns-section-head">
            <div>
              <h2 id="service-reviews-title" className="ns-h2">
                What customers say
              </h2>
            </div>
            <GoogleRating prominent />
          </div>
          <ReviewCards topic={reviewTopics[service.slug]} lead />
        </div>
      </section>

      {!isMoveOut && (
        <PriceCtaBand
          photo={bandPhoto}
          line="Pick the cleaning and put in your ZIP. You will see your price before anything is booked."
          phoneLocation="service_price_band"
        />
      )}

      <section className="site-muted">
        <div className="site-section site-split">
          <div className="site-copy">
            <h2>Good to know before you book</h2>
            <div className="site-links">
              {[
                { city: "Fresno", href: `/${service.slug}-fresno` },
                { city: "Clovis", href: `/${service.slug}-clovis` },
                { city: "Madera", href: `/${service.slug}-madera` },
                { city: "North Fresno", href: `/${service.slug}-north-fresno` },
              ].map(({ city, href }) => (
                <Link key={city} href={href} className="home-text-link">
                  {isDeep
                    ? `Deep cleaning in ${city}`
                    : isMoveOut
                      ? `Move-in and move-out cleaning in ${city}`
                      : `Recurring house cleaning in ${city}`}
                </Link>
              ))}
            </div>
            <div className="mt-6 flex flex-col items-start gap-3">
              <Link
                href={
                  service.slug === "deep-cleaning"
                    ? "/services/standard-cleaning"
                    : "/services/deep-cleaning"
                }
                className="home-text-link min-h-[44px] inline-flex items-center"
              >
                Compare {service.slug === "deep-cleaning" ? "standard" : "deep"} cleaning
              </Link>
              {isMoveOut && (
                <Link
                  href="/blog/move-out-cleaning-checklist-before-inspection"
                  className="home-text-link min-h-[44px] inline-flex items-center"
                >
                  Fresno rental turnover guide
                </Link>
              )}
            </div>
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
              </div>
            ) : null}
          </div>
          <div>
            {service.faqs && service.faqs.length > 0 && (
              <div className="site-disclosures">
                {service.faqs.map((faq) => (
                  <details key={faq.question}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            )}
            <div className="mt-4">
              <Link
                href="/contact"
                className="home-text-link min-h-[44px] inline-flex items-center"
              >
                Still have questions? Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="quote" className="ns-moon-haze-stage" aria-labelledby="service-closing-title">
        <div className="relative z-10 mx-auto max-w-[1200px] px-5 md:px-8 lg:px-10">
          <div className="rounded-[14px] border border-hairline bg-paper p-6 text-ink lg:p-8">
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div className="site-copy">
                <p className="ns-kicker">
                  Upfront flat rate{floorLabel ? ` (${floorLabel})` : ""} · $0 charged today
                </p>
                <h2 id="service-closing-title" className="mt-2">
                  Book your {service.shortName.toLowerCase()} online
                </h2>
                <p className="site-intro">
                  Reserve your open arrival window online at your flat rate, jump back to the
                  instant calculator above, or call or text our Fresno team directly.{" "}
                  {business.hoursDisplay}.
                </p>
              </div>
              <div className="grid gap-3">
                {directBookingUrl ? (
                  <Suspense
                    fallback={
                      <a href="#price" className="home-button w-full">
                        Jump to instant calculator
                      </a>
                    }
                  >
                    <BookingPortalLink
                      baseUrl={directBookingUrl}
                      service={quoteFormService(service)}
                      sourcePage={`/services/${service.slug}`}
                      ctaLocation="service_closing_band"
                      label="Book online"
                      showIcon={false}
                      className="home-button w-full"
                    />
                  </Suspense>
                ) : (
                  <Link href={`/book-now?service=${service.slug}`} className="home-button w-full">
                    Book online
                  </Link>
                )}
                <a href="#price" className="home-button-secondary w-full">
                  Jump to instant calculator
                </a>
                <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-1">
                  <a
                    href={business.phoneHref.replace("tel:", "sms:")}
                    className="home-text-link min-h-[44px] inline-flex items-center gap-2"
                    data-phone-location="service_quote_text"
                  >
                    <Icon name="message" />
                    <span>Text {business.phoneDisplay}</span>
                  </a>
                  <a
                    href={business.phoneHref}
                    className="home-text-link min-h-[44px] inline-flex items-center gap-2"
                    data-phone-location="service_quote"
                  >
                    <Icon name="phone" />
                    <span>Call {business.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: siteUrl },
          { name: "Services", url: `${siteUrl}/services` },
          { name: service.name, url: `${siteUrl}/services/${service.slug}` },
        ]}
      />
      <ServiceSchema
        id={`${siteUrl}/services/${service.slug}#service`}
        name={isMoveOut ? "Move-In and Move-Out Cleaning" : service.name}
        serviceType={service.schemaServiceType}
        description={service.description}
        url={`${siteUrl}/services/${service.slug}`}
        minPrice={service.startingPrice}
        areaServed={businessAreaServed}
      />
      {service.faqs && service.faqs.length > 0 && <FaqSchema faqs={service.faqs} />}
    </div>
  );
}
