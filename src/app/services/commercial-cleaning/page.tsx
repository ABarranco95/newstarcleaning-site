import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import Link from "next/link";
import SiteHero from "@/components/SiteHero";
import ProofRow from "@/components/ProofRow";
import GoogleRating from "@/components/GoogleRating";
import ReviewCards from "@/components/ReviewCards";
import MarketPhone from "@/components/MarketPhone";
import Icon from "@/components/Icon";
import CommercialQuoteForm from "@/components/CommercialQuoteForm";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { FaqSchema, ServiceSchema } from "@/components/SchemaMarkup";
import { business, businessAreaServed } from "@/lib/business";
import { googleReviews } from "@/lib/googleReviews";

import "@/components/service-editorial.css";

const renderedTitle = "Commercial Cleaning: Fresno, Clovis & Madera | New Star";
const pageDescription =
  "Commercial and office cleaning in Fresno, Clovis, and Madera on month-to-month terms with no long contracts. Insured with COI available on request.";

export const metadata: Metadata = {
  title: { absolute: renderedTitle },
  description: pageDescription,
  alternates: { canonical: "/services/commercial-cleaning" },
  ...socialMetadata({
    title: renderedTitle,
    description: pageDescription,
    url: "https://newstarcleaning.com/services/commercial-cleaning",
  }),
};

const scopeLedger = [
  {
    area: "Offices and common areas",
    details:
      "Reception areas, conference rooms, cleared desks, high-touch doors and switches, interior entry glass, and trash removal. Private work materials stay undisturbed.",
  },
  {
    area: "Restrooms and breakrooms",
    details:
      "Toilets, sinks, counters, mirrors, breakroom tables, appliance exteriors, touchpoints, trash liners, and floors, scheduled around your daily staff and visitor traffic.",
  },
  {
    area: "Recurring floor care",
    details:
      "Consistent vacuuming, sweeping, and damp mopping suited to tile, LVP, hardwood, and office carpet. Carpet shampooing can be scoped as an add-on; stripping, waxing, and restoration are separate trades.",
  },
  {
    area: "Documentation and access",
    details:
      "Liability insured, certificate of insurance (COI) available on request. Keys, alarm procedures, and after-hours access are confirmed in writing.",
  },
];

const industries = [
  {
    title: "Offices & professional suites",
    description:
      "Law, accounting, real estate, insurance, and small business offices needing consistent after-hours or weekly upkeep, month-to-month, no long contracts.",
  },
  {
    title: "Medical, dental & recovery facilities",
    description:
      "Outpatient clinics, therapy practices, behavioral-health offices, and recovery residences needing detailed cleaning of lobbies, offices, restrooms, kitchens, and common rooms (excluding regulated medical waste).",
  },
  {
    title: "Retail & customer-facing spaces",
    description:
      "Showrooms, salons, studios, and neighborhood storefronts where entry glass, restrooms, and clean floors shape first impressions.",
  },
  {
    title: "Property management & multi-unit common areas",
    description:
      "Leasing offices, clubhouses, hallways, laundry rooms, and unit turnovers across Fresno, Clovis, and Madera.",
  },
];

const process = [
  {
    title: "1. Share your space details",
    description:
      "Send your address, approximate square footage, building type, preferred schedule, and priority rooms.",
  },
  {
    title: "2. Quick call, photos, or site walk",
    description:
      "Straightforward offices can often be quoted from details and photos, or we walk the space with you to confirm keys, alarms, and access.",
  },
  {
    title: "3. Get a written commercial quote",
    description:
      "You get a clear room-by-room task list, visit schedule, consumables plan, exclusions, and flat rate in writing before we start.",
  },
  {
    title: "4. Start with one visit",
    description:
      "Try our crew on a single paid clean first. Ongoing weekly, multi-day, or monthly schedules run month-to-month, no long contracts.",
  },
];

const faqs = [
  {
    question: "Which commercial properties do you clean in Fresno, Clovis, and Madera?",
    answer:
      "We clean offices, professional suites, retail spaces, property-management common areas, and residential-style commercial facilities across Fresno, Clovis, and Madera. Medical, dental, behavioral-health, and recovery residences are welcome to reach out; during the walkthrough we confirm the exact task list and verify we are the right fit. Industrial, food-production, and biohazard environments require specialty vendors.",
  },
  {
    question: "Do I have to sign a long-term janitorial contract?",
    answer:
      "No. All recurring commercial cleaning schedules run month-to-month, no long contracts. You can also start with a single paid visit to inspect our crew's work before setting up recurring service.",
  },
  {
    question: "Are you insured for commercial buildings and can you send a COI?",
    answer:
      "Yes. New Star Cleaning is liability insured, with a certificate of insurance (COI) available on request for property managers, landlords, and building owners.",
  },
  {
    question: "Do you provide nightly or after-hours janitorial service?",
    answer:
      "Tell us how often you need service and when your building is accessible. We review your schedule, keys, and alarm procedures during the walkthrough and confirm an after-hours, weekend, or daytime window in writing.",
  },
  {
    question: "Are paper products and restroom consumables included?",
    answer:
      "Not automatically. Most clients supply their own paper goods and soap, and our crew restocks from your supply closet. If you want New Star to handle replenishment, we can price that in the written proposal.",
  },
];

const boundaries = [
  "Regulated medical waste, biohazards, sharps, mold remediation, and industrial contamination are outside our commercial scope.",
  "Floor stripping and waxing, refinishing, exterior high glass, pressure washing, and restoration work are not part of routine janitorial cleaning.",
  "Supplies, consumables, keys, alarm codes, and after-hours building access are confirmed in writing before service begins.",
  "Recurring visits follow the agreed written task list. One-off add-ons such as carpet shampooing or interior glass are quoted separately.",
];

const heroPoints = [
  "Month-to-month, no long contracts",
  "Liability insured, certificate of insurance (COI) available on request",
  "Start with one paid cleaning before any recurring plan",
  "Written flat-rate quote from your property details or a quick site walk",
];

const commercialHeroSpecs = [
  {
    term: "Service area",
    detail: "Fresno, Clovis, and Madera workplaces, clinics, and common areas",
  },
  {
    term: "Contract terms",
    detail: "Month-to-month, no long contracts; start with one paid visit first",
  },
  {
    term: "Insurance",
    detail: "Liability insured, certificate of insurance (COI) available on request",
  },
  {
    term: "Scheduling",
    detail: "Daytime, after-hours evening, or weekend windows confirmed in writing",
  },
];

const commercialReviews = ["merle-f", "nicholas-m", "miranda-g"].map(
  (id) => googleReviews.find((review) => review.id === id)!,
);

const quoteService = "Office / commercial cleaning";
const source = "organic_commercial_cleaning_service";
const pagePath = "/services/commercial-cleaning";
const quoteHref = `/commercial-quote?service=${encodeURIComponent(quoteService)}&source=${source}`;

export default function CommercialCleaningPage() {
  return (
    <div className="site-reference">
      <SiteHero
        eyebrow="Fresno, Clovis & Madera workplaces"
        title="Commercial & office cleaning in Fresno, Clovis & Madera"
        description="Reliable cleaning for offices, clinics, recovery residences, retail spaces, and shared buildings. Recurring service runs month-to-month, no long contracts, and we send a written quote from your space details or a quick site walk."
        breadcrumbs={[
          { label: "New Star", href: "/" },
          { label: "Services", href: "/services" },
        ]}
        proof={<ProofRow tone="light" />}
        visual={
          <aside className="se-hero-spec" aria-label="Commercial cleaning terms">
            <h2 className="se-hero-spec-title">Commercial terms at a glance</h2>
            <dl className="se-hero-spec-list">
              {commercialHeroSpecs.map((item) => (
                <div key={item.term}>
                  <dt>{item.term}</dt>
                  <dd>{item.detail}</dd>
                </div>
              ))}
            </dl>
          </aside>
        }
      >
        <ul className="site-hero-points">
          {heroPoints.map((point) => (
            <li key={point}>
              <Icon name="check" />
              {point}
            </li>
          ))}
        </ul>
        <div className="site-actions">
          <a href="#quote" className="home-button">
            Request a commercial quote
          </a>
          <MarketPhone className="site-hero-phone" location="commercial_service_hero">
            Call{" "}
          </MarketPhone>
        </div>
        <p className="site-note">Serving Fresno, Clovis &amp; Madera.</p>
      </SiteHero>

      <section
        className="site-section site-split site-rule"
        aria-labelledby="commercial-request-title"
      >
        <div className="site-copy">
          <h2 id="commercial-request-title">Tell us about your workplace</h2>
          <p className="site-intro">
            Share your square footage, schedule, and priority rooms for a written flat-rate quote,
            or set up a quick site walk when needed. We are insured with a certificate of insurance
            (COI) available on request, and recurring accounts stay month-to-month, no long
            contracts.
          </p>
          <p className="site-note">
            Start with one paid cleaning to see our crew&apos;s work before setting up recurring visits.
          </p>
          <div className="site-links">
            <Link href={quoteHref}>Open the full-page commercial quote form</Link>
          </div>
        </div>
        <div id="quote" className="site-form-panel">
          <CommercialQuoteForm
            defaultService={quoteService}
            source={source}
            title="Request a commercial quote"
            subtitle="Share your square footage and cleaning needs for a written commercial quote."
          />
        </div>
      </section>

      <section
        id="whats-included"
        className="site-muted"
        aria-labelledby="commercial-scope-title"
      >
        <div className="site-section service-editorial">
          <div className="site-copy">
            <p className="ns-kicker">Room-by-room commercial checklist</p>
            <h2 id="commercial-scope-title" className="mt-2">
              The everyday cleaning your workplace needs
            </h2>
            <p className="site-intro">
              We put together a clear room-by-room task list built around your staff, visitors, and
              business hours.
            </p>
          </div>
          <div
            className="mt-8 se-ledger-wrap overflow-x-auto"
            tabIndex={0}
            role="region"
            aria-label="Commercial cleaning scope specification"
          >
            <table className="se-ledger">
              <caption className="sr-only">Commercial cleaning scope specification</caption>
              <thead>
                <tr>
                  <th scope="col">Zone</th>
                  <th scope="col">Included commercial work</th>
                </tr>
              </thead>
              <tbody>
                {scopeLedger.map((row) => (
                  <tr key={row.area}>
                    <th scope="row">{row.area}</th>
                    <td data-label="Included commercial work">{row.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8 site-disclosures">
            <details>
              <summary>Service limits and site preparation</summary>
              <ul>
                {boundaries.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
          </div>
        </div>
      </section>

      <section className="site-section" aria-labelledby="commercial-industries-title">
        <div className="site-copy">
          <h2 id="commercial-industries-title">Industries &amp; facilities we clean</h2>
          <p className="site-intro">
            Locally owned in Fresno and responsive when your facility needs change. We work directly
            with office managers, clinic directors, and property managers.
          </p>
        </div>
        <div className="mt-8 border-b border-hairline">
          {industries.map((item) => (
            <article
              key={item.title}
              className="grid gap-3 border-t border-hairline py-6 shadow-none lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:gap-8"
            >
              <h3 className="text-base font-bold text-ink lg:text-lg">{item.title}</h3>
              <p className="max-w-[66ch] text-base leading-relaxed text-slate lg:text-lg">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="site-muted" aria-labelledby="commercial-process-title">
        <div className="site-section">
          <div className="site-copy">
            <p className="ns-kicker">How it works</p>
            <h2 id="commercial-process-title" className="mt-2">
              How commercial quoting works
            </h2>
          </div>
          <ol className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <li key={step.title} className="border-t-2 border-hairline pt-4">
                <span className="block text-sm font-bold text-navy tabular-nums">
                  0{index + 1}
                </span>
                <h3 className="mt-2 text-base font-bold text-ink lg:text-lg">
                  {step.title.replace(/^\d+\.\s*/, "")}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-slate lg:text-lg">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="site-section" aria-labelledby="commercial-reviews-title">
        <div className="ns-section-head">
          <div>
            <h2 id="commercial-reviews-title" className="ns-h2">
              What Fresno, Clovis &amp; Madera clients say
            </h2>
          </div>
          <GoogleRating prominent />
        </div>
        <ReviewCards reviews={commercialReviews} lead />
      </section>

      <section
        className="site-section site-split site-rule"
        aria-labelledby="commercial-faq-title"
      >
        <div>
          <h2 id="commercial-faq-title">Common commercial questions</h2>
          <p className="site-note">Serving offices and workplaces across:</p>
          <div className="site-links">
            <Link href="/cleaning-services-fresno">Fresno cleaning services</Link>
            <Link href="/cleaning-services-clovis">Clovis cleaning services</Link>
            <Link href="/cleaning-services-madera">Madera cleaning services</Link>
          </div>
          <div className="site-links">
            <Link href="/blog/commercial-cleaning-cost-fresno">Commercial cleaning cost guide</Link>
            <Link href="/services/post-construction-cleaning">
              Post-construction and remodel final cleaning
            </Link>
          </div>
        </div>
        <div className="site-disclosures">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="ns-moon-haze-stage" aria-labelledby="commercial-closing-title">
        <div className="relative z-10 mx-auto max-w-[1200px] px-5 md:px-8 lg:px-10">
          <div className="rounded-[14px] border border-hairline bg-paper p-6 text-ink lg:p-8">
            <div className="site-split items-center">
              <div>
                <p className="ns-kicker">
                  Month-to-month, no long contracts. COI available on request.
                </p>
                <h2 id="commercial-closing-title" className="mt-2">
                  Get a written commercial quote
                </h2>
                <p className="site-intro">
                  Send your building details online for a written quote, or call or text us at{" "}
                  {business.phoneDisplay}.
                </p>
              </div>
              <div className="site-actions">
                <Link href={quoteHref} className="home-button">
                  Request a commercial quote
                </Link>
                <a href={business.phoneHref} className="home-button-secondary">
                  Call {business.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: business.siteUrl },
          { name: "Services", url: `${business.siteUrl}/services` },
          { name: "Office & Commercial Cleaning", url: `${business.siteUrl}${pagePath}` },
        ]}
      />
      <ServiceSchema
        id={`${business.siteUrl}${pagePath}#service`}
        name="Office & Commercial Cleaning"
        serviceType="Commercial and office cleaning"
        description={pageDescription}
        url={`${business.siteUrl}${pagePath}`}
        offerDescription="Written walkthrough proposal and custom flat quote, month-to-month, no long contracts."
        areaServed={businessAreaServed}
      />
      <FaqSchema faqs={faqs} />
    </div>
  );
}
