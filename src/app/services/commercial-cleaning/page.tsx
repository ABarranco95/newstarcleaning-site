import Image from "next/image";
import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import Link from "next/link";
import SiteHero from "@/components/SiteHero";
import ProofRow from "@/components/ProofRow";
import GoogleRating from "@/components/GoogleRating";
import ReviewCards from "@/components/ReviewCards";
import MarketPhone from "@/components/MarketPhone";
import Icon from "@/components/Icon";
import WorkPhoto from "@/components/WorkPhoto";
import CommercialQuoteForm from "@/components/CommercialQuoteForm";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { business, businessAreaServed } from "@/lib/business";
import { googleReviews } from "@/lib/googleReviews";
import { bathroomResultPhotos, homeResultPhotos } from "@/lib/realWorkPhotos";

const pageDescription =
  "Month-to-month office and commercial cleaning in Fresno, Clovis & Madera. Written walkthrough scope, insured crews, COI available on request.";

export const metadata: Metadata = {
  title: { absolute: "Commercial & Office Cleaning Services in Fresno, CA" },
  description: pageDescription,
  alternates: { canonical: "/services/commercial-cleaning" },
  ...socialMetadata({
    title: "Commercial & Office Cleaning Services in Fresno, CA",
    description: pageDescription,
    url: "https://newstarcleaning.com/services/commercial-cleaning",
  }),
};

const commercialReviews = ["merle-f", "nicholas-m", "daumdatta"].map(
  (id) => googleReviews.find((review) => review.id === id)!,
);

const scopes = [
  {
    zone: "Zone 01",
    title: "Offices and common areas",
    description:
      "Reception areas, conference rooms, cleared desks, high-touch doors and switches, interior entry glass, and trash removal. Private work materials stay undisturbed.",
  },
  {
    zone: "Zone 02",
    title: "Restrooms and breakrooms",
    description:
      "Toilets, sinks, counters, mirrors, breakroom tables, appliance exteriors, touchpoints, trash liners, and floors, scheduled around your daily staff and visitor traffic.",
  },
  {
    zone: "Zone 03",
    title: "Recurring floor care",
    description:
      "Consistent vacuuming, sweeping, and damp mopping suited to tile, LVP, hardwood, and office carpet. Carpet shampooing can be scoped as an add-on; stripping, waxing, and restoration are separate trades.",
  },
];

const industries = [
  {
    title: "Offices and professional suites",
    description:
      "Law, accounting, real estate, insurance, and small business offices needing reliable after-hours or weekly upkeep.",
  },
  {
    title: "Medical, dental, and recovery facilities",
    description:
      "Outpatient clinics, therapy practices, behavioral-health offices, and recovery residences needing thorough cleaning of lobbies, offices, restrooms, kitchens, and common rooms (excluding regulated medical waste).",
  },
  {
    title: "Retail and customer-facing spaces",
    description:
      "Showrooms, salons, studios, and neighborhood storefronts where entry glass, restrooms, and clean floors shape first impressions.",
  },
  {
    title: "Property management and multi-unit common areas",
    description:
      "Leasing offices, clubhouses, hallways, laundry rooms, and unit turnovers across Fresno, Clovis, and Madera.",
  },
];

const process = [
  {
    number: "01",
    title: "Facility intake",
    description:
      "Share your address, approximate square footage, facility type, preferred schedule, and priority areas.",
  },
  {
    number: "02",
    title: "Walkthrough or photo review",
    description:
      "We walk the restrooms, breakrooms, offices, common areas, and floors with you and note keys, alarms, and access windows.",
  },
  {
    number: "03",
    title: "Written walkthrough scope",
    description:
      "You receive a written task list, visit frequency, consumables responsibility, exclusions, and clear pricing before anything is scheduled.",
  },
  {
    number: "04",
    title: "Month-to-month service",
    description:
      "Start with one paid visit or move into weekly, multi-day, or monthly upkeep on month-to-month terms with no long contracts.",
  },
];

const faqs = [
  {
    question: "Which commercial properties do you clean in Fresno and Clovis?",
    answer:
      "We clean offices, professional suites, retail spaces, property-management common areas, and residential-style commercial facilities across Fresno, Clovis, and Madera. Medical, dental, behavioral-health, and recovery residences are welcome to reach out; during the walkthrough we confirm the exact task list and verify we are the right fit. Industrial, food-production, and biohazard environments require specialty vendors.",
  },
  {
    question: "Are you insured for commercial buildings?",
    answer:
      "Yes. We carry liability insurance for our cleaning operations, and a certificate of insurance (COI) is available on request before service begins.",
  },
  {
    question: "Do you require a long-term commercial cleaning contract?",
    answer:
      "No. Commercial cleaning is offered on month-to-month terms with no long contracts. Many offices also start with one paid initial cleaning before setting up a recurring schedule.",
  },
  {
    question: "Do you provide nightly or after-hours janitorial service?",
    answer:
      "Tell us how often you need service and when your building is accessible. We review your schedule, keys, and alarm procedures during the walkthrough and confirm an after-hours or daytime window in writing.",
  },
  {
    question: "Are paper products and restroom consumables included?",
    answer:
      "Not automatically. Most clients supply their own paper goods and soap, and our crew restocks from your supply closet. If you want New Star to handle replenishment, we can price that in the proposal.",
  },
];

const boundaries = [
  "Regulated medical waste, biohazards, sharps, mold remediation, and industrial contamination are outside our commercial scope.",
  "Floor stripping and waxing, refinishing, exterior high glass, pressure washing, and restoration work are not part of routine janitorial cleaning.",
  "Supplies, consumables, keys, alarm codes, and after-hours building access are confirmed in writing before service begins.",
  "Recurring visits follow the agreed written task list. One-off add-ons such as carpet shampooing or interior glass are quoted separately.",
];

const heroPoints = [
  "Insured with liability insurance; certificate of insurance (COI) available on request",
  "Month-to-month terms, no long contracts",
  "Written walkthrough scope, schedule, and price confirmed before scheduling",
  "Start with one paid cleaning before any recurring plan",
];

const commercialFacts = [
  {
    term: "Service area",
    detail: "Fresno, Clovis, Madera, and North Fresno business corridors.",
  },
  {
    term: "Insurance",
    detail: "Liability insured; certificate of insurance (COI) available on request.",
  },
  {
    term: "Terms",
    detail: "Month-to-month terms, no long-term locked contracts.",
  },
  {
    term: "Proposals",
    detail: "On-site walkthrough or photo review followed by a written task list before scheduling.",
  },
];

const quoteService = "Office / commercial cleaning";
const source = "organic_commercial_cleaning_service";
const pagePath = "/services/commercial-cleaning";
const quoteHref = `/commercial-quote?service=${encodeURIComponent(quoteService)}&source=${source}`;

export default function CommercialCleaningPage() {
  const closingPhoto = bathroomResultPhotos[2];

  return (
    <div className="site-reference">
      <SiteHero
        title="Commercial and office cleaning in Fresno, Clovis, and Madera"
        description="Consistent, walkthrough-scoped commercial cleaning for offices, clinics, behavioral-health and recovery residences, retail spaces, and shared facilities on month-to-month terms with no long contracts."
        photo={homeResultPhotos[0]}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
        ]}
        proof={<ProofRow tone="light" />}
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
            Request a walkthrough
          </a>
          <MarketPhone
            className="site-hero-phone tabular-nums"
            location="commercial_service_hero"
          >
            Call{" "}
          </MarketPhone>
        </div>
        <p className="site-note">Serving Fresno, Clovis, and Madera.</p>
      </SiteHero>

      {/* Section 2: Sticky Walkthrough Request + Facility Fact Ledger */}
      <section
        className="site-section site-split site-rule"
        aria-labelledby="commercial-request-title"
      >
        <div className="site-copy lg:sticky lg:top-28 lg:self-start">
          <h2 id="commercial-request-title">Tell us about your workplace</h2>
          <p className="site-intro">
            We review your space, access, frequency, and priority areas before sending a written
            proposal. We carry liability insurance, provide a certificate of insurance (COI) on
            request, and bring our own cleaning supplies.
          </p>
          <dl className="mt-6 divide-y divide-hairline border-y border-hairline text-base leading-relaxed text-slate">
            {commercialFacts.map((fact) => (
              <div key={fact.term} className="grid gap-1 py-3.5 sm:grid-cols-12 sm:gap-4">
                <dt className="font-bold text-ink sm:col-span-4">{fact.term}</dt>
                <dd className="sm:col-span-8">{fact.detail}</dd>
              </div>
            ))}
          </dl>
          <p className="site-note">
            Month-to-month terms, no long contracts. Start with one paid cleaning to verify our work
            before setting up recurring visits.
          </p>
          <div className="site-links">
            <Link href={quoteHref}>Open the standalone request</Link>
          </div>
        </div>
        <div id="quote" className="site-form-panel scroll-mt-24">
          <CommercialQuoteForm
            defaultService={quoteService}
            source={source}
            title="Request a walkthrough"
            subtitle="Share your facility details. We confirm scope and schedule in writing before proposing work."
          />
        </div>
      </section>

      {/* Section 3: Architectural Horizontal Facility Zone Rows (Zero 3-Card SaaS Triplet) */}
      <section
        id="whats-included"
        className="site-muted border-y border-hairline bg-band-subtle scroll-mt-24"
        aria-labelledby="commercial-scope-title"
      >
        <div className="site-section">
          <div className="site-copy">
            <h2 id="commercial-scope-title">Workplace cleaning scope</h2>
            <p className="site-intro">
              During the walkthrough, we build a clear room-by-room task list around your staff,
              clients, and operating hours.
            </p>
          </div>

          <div className="mt-10 divide-y divide-hairline border-y border-hairline">
            {scopes.map((scope) => (
              <article
                key={scope.title}
                className="grid gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <div className="min-w-0 md:col-span-4">
                  <span className="block text-sm font-bold text-primary tabular-nums">
                    {scope.zone}
                  </span>
                  <h3 className="mt-1 text-xl font-bold leading-snug text-ink">
                    {scope.title}
                  </h3>
                </div>
                <p className="min-w-0 max-w-prose text-base leading-relaxed text-slate md:col-span-8">
                  {scope.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 site-disclosures">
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

      {/* Section 4: Industries & Facilities + Real Fresno Photography */}
      <section className="site-section" aria-labelledby="commercial-industries-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-7">
            <div className="site-copy">
              <h2 id="commercial-industries-title">Industries and facilities we clean</h2>
              <p className="site-intro">
                Locally owned in Fresno and responsive when your facility needs change. We work
                directly with office managers, clinic directors, and property managers.
              </p>
            </div>
            <div className="mt-8 grid gap-8 border-t border-hairline pt-8 sm:grid-cols-2">
              {industries.map((item) => (
                <article key={item.title} className="min-w-0">
                  <h3 className="text-lg font-bold leading-snug text-ink">{item.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-slate">{item.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <WorkPhoto photo={bathroomResultPhotos[1]} />
          </div>
        </div>
      </section>

      {/* Section 5: Process Steps */}
      <section
        className="site-muted border-y border-hairline bg-band-subtle"
        aria-labelledby="commercial-process-title"
      >
        <div className="site-section">
          <div className="site-copy">
            <h2 id="commercial-process-title">From walkthrough to start date</h2>
          </div>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step) => (
              <li key={step.title} className="border-t-2 border-navy pt-5">
                <span className="block text-sm font-bold text-primary tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-2 text-lg font-bold leading-snug text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-slate">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Section 6: Verified Fresno & Clovis Trust Proof */}
      <section className="border-b border-hairline bg-paper" aria-labelledby="commercial-reviews-title">
        <div className="site-section">
          <div className="ns-section-head">
            <h2 id="commercial-reviews-title" className="ns-h2">
              Trusted across Fresno and Clovis properties
            </h2>
            <GoogleRating prominent />
          </div>
          <ReviewCards reviews={commercialReviews} lead />
        </div>
      </section>

      {/* Section 7: Sticky Split FAQs */}
      <section
        className="site-section site-split"
        aria-labelledby="commercial-faq-title"
      >
        <div className="site-copy lg:sticky lg:top-28 lg:self-start">
          <h2 id="commercial-faq-title">Questions before the walkthrough</h2>
          <p className="site-note">We serve workplaces across Fresno, Clovis, and Madera:</p>
          <div className="site-links">
            <Link href="/cleaning-services-fresno">Fresno cleaning services</Link>
            <Link href="/cleaning-services-clovis">Clovis cleaning services</Link>
            <Link href="/cleaning-services-madera">Madera cleaning services</Link>
          </div>
          <div className="site-links">
            <Link href="/blog/commercial-cleaning-cost-fresno">Commercial cleaning cost guide</Link>
            <Link href="/services/post-construction-cleaning">
              Post-construction and remodel cleaning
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

      {/* Closing Stage: Signature Horizon Mat + .ns-closing-sheet */}
      <section className="ns-moon-haze" aria-labelledby="commercial-closing-title">
        <div className="home-wrap">
          <div className="ns-closing-sheet">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="min-w-0 lg:col-span-7">
                <h2 id="commercial-closing-title" className="ns-h2">
                  Request a walkthrough for your Fresno or Clovis workplace
                </h2>
                <p className="mt-4 max-w-prose text-lg leading-relaxed text-slate">
                  Tell us about your offices, restrooms, common areas, and preferred cleaning
                  schedule. We walk the facility or review photos first and put your written scope
                  and month-to-month pricing in writing.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a href="#quote" className="btn btn-primary">
                    Request a walkthrough
                  </a>
                  <a
                    href={business.phoneHref}
                    data-phone-location="commercial_closing_moon_haze"
                    className="btn btn-outline tabular-nums"
                  >
                    <Icon name="phone" />
                    <span>{business.phoneDisplay}</span>
                  </a>
                </div>
              </div>
              <div className="min-w-0 lg:col-span-5">
                <figure className="m-0 min-w-0" data-work-photo="detail">
                  <div className="relative aspect-4/3 overflow-hidden rounded-lg bg-band-subtle">
                    <Image
                      src={closingPhoto.src}
                      alt={closingPhoto.alt}
                      fill
                      loading="lazy"
                      decoding="async"
                      sizes="(min-width: 1024px) 480px, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="ns-sr">{closingPhoto.caption}</figcaption>
                </figure>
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${business.siteUrl}${pagePath}#service`,
            name: "Office & Commercial Cleaning",
            serviceType: "Commercial cleaning and office cleaning",
            description: pageDescription,
            url: `${business.siteUrl}${pagePath}`,
            provider: { "@id": `${business.siteUrl}/#localbusiness` },
            areaServed: businessAreaServed,
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }),
        }}
      />
    </div>
  );
}
