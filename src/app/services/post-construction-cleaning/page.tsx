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
import { emptyHomeResultPhotos, homeResultPhotos } from "@/lib/realWorkPhotos";

const pageDescription =
  "Post-construction and remodel final cleaning in Fresno, Clovis & Madera. Insured crews, COI on request, and written walkthrough proposals.";

export const metadata: Metadata = {
  title: { absolute: "Post-Construction Cleaning Fresno & Clovis | New Star" },
  description: pageDescription,
  alternates: { canonical: "/services/post-construction-cleaning" },
  ...socialMetadata({
    title: "Post-Construction Cleaning Fresno & Clovis | New Star",
    description: pageDescription,
    url: "https://newstarcleaning.com/services/post-construction-cleaning",
  }),
};

const postConstructionReviews = ["merle-f", "joel-s", "daumdatta"].map(
  (id) => googleReviews.find((review) => review.id === id)!,
);

const scopes = [
  {
    phase: "Phase 01",
    title: "Final interior clean",
    description:
      "Once dusty trades wrap up, we remove fine construction dust across accessible horizontal surfaces, kitchens, bathrooms, fixtures, trim, doors, baseboards, and finished floors.",
  },
  {
    phase: "Phase 02",
    title: "Turnover and presentation detail",
    description:
      "Empty cabinet and drawer interiors, appliance surfaces, closet shelving, reachable interior glass, manufacturer stickers, and light adhesive residue scoped cleanly into your written proposal.",
  },
  {
    phase: "Phase 03",
    title: "Punch-return visit",
    description:
      "Need a second pass after final trade touch-ups or client walkthroughs? We can price a targeted punch-return visit once trade traffic is complete.",
  },
];

const projectTypes = [
  {
    title: "New custom and production homes",
    description:
      "Pre-closing final cleans across Fresno, Clovis, and Madera residential builds so buyers walk into a clean, dust-free home.",
  },
  {
    title: "Kitchen, bath, and full-home remodels",
    description:
      "Detailed dust removal for remodelers and homeowners wrapping up cabinetry, tile, flooring, or paint upgrades.",
  },
  {
    title: "Commercial tenant improvements and offices",
    description:
      "Final interior handoff cleans for offices, clinics, and retail buildouts ahead of furniture delivery and opening day.",
  },
  {
    title: "Property-management renovations and turns",
    description:
      "Post-rehab cleaning for renovated rentals, duplexes, and multi-unit properties ready for leasing photos and move-in.",
  },
];

const process = [
  {
    number: "01",
    title: "Project intake",
    description:
      "Share the job address, square footage, build stage, required handoff date, site contact, and current photos or plans.",
  },
  {
    number: "02",
    title: "Walkthrough and scope",
    description:
      "We separate final clean, interior glass and sticker detail, and any return visits so the proposal matches the actual site condition.",
  },
  {
    number: "03",
    title: "Written proposal",
    description:
      "You receive included rooms, exclusions, utility and access assumptions, price, and handoff timing in writing before scheduling.",
  },
  {
    number: "04",
    title: "Handoff check",
    description:
      "Completed work is checked against the written scope. New dust created by later trade work can be handled as a separate return visit.",
  },
];

const faqs = [
  {
    question:
      "Do you provide post-construction cleaning for new homes and remodels in Fresno and Clovis?",
    answer:
      "Yes. We clean newly built homes, kitchen and whole-home remodels, and commercial tenant improvements across Fresno, Clovis, and Madera. We review the site or photos first so your proposal matches the condition and handoff deadline.",
  },
  {
    question: "Are you insured to work on active builder or contractor job sites?",
    answer:
      "Yes. We carry liability insurance, and a certificate of insurance (COI) is available on request. Share any site-entry or vendor documentation requirements during intake so we have everything ready before start.",
  },
  {
    question: "Is construction debris hauling included?",
    answer:
      "No. Contractors should clear lumber, drywall scraps, packaging, sharp debris, and bulk waste before final cleaning begins so our crew can focus on fine dust and finish surfaces.",
  },
  {
    question: "Can final window cleaning be included?",
    answer:
      "Reachable interior glass, sills, and accessible tracks can be scoped into your proposal. Exterior elevations, lifts, roof access, high ladder work, and damaged glass are separate specialty services.",
  },
  {
    question: "When should the final clean be scheduled?",
    answer:
      "Schedule final cleaning after dusty trades and major touch-ups are substantially complete, utilities (water and power) are on, surfaces are cured, and bulk debris is cleared.",
  },
  {
    question: "Can we start with one paid project?",
    answer:
      "Yes. Many builders and remodelers start with one home, unit, or remodel phase on month-to-month terms with no long contracts before using us on ongoing projects.",
  },
];

const boundaries = [
  "No hazardous dust, lead, asbestos, mold remediation, biohazards, active demolition, or unsafe unfinished areas.",
  "Bulk construction debris, sharp materials, paint disposal, and hauling remain the contractor's responsibility.",
  "Exterior elevations, lifts, roof access, high glass, pressure washing, floor refinishing, and restoration are not part of final interior cleaning.",
  "The site needs working utilities, safe access, cured surfaces, and major dusty trades substantially complete before final cleaning.",
];

const heroPoints = [
  "Insured with liability insurance; certificate of insurance (COI) available on request",
  "Walkthrough or photo review before we quote",
  "Written scope, handoff deadline, and price confirmed before scheduling",
  "Month-to-month project scheduling, no long contracts",
];

const handoffFacts = [
  {
    term: "Service area",
    detail: "Fresno, Clovis, Madera, and North Fresno job sites.",
  },
  {
    term: "Insurance",
    detail: "Liability insured; certificate of insurance (COI) available on request.",
  },
  {
    term: "Scope phases",
    detail: "Final interior clean, turnover detail, and punch-return visits.",
  },
  {
    term: "Terms",
    detail: "Written walkthrough proposal before scheduling. Month-to-month terms, no long contracts.",
  },
];

const quoteService = "Post-construction cleaning";
const source = "organic_post_construction_service";
const pagePath = "/services/post-construction-cleaning";
const quoteHref = `/commercial-quote?service=${encodeURIComponent(quoteService)}&source=${source}`;

export default function PostConstructionCleaningPage() {
  const closingPhoto = homeResultPhotos[0];

  return (
    <div className="site-reference">
      <SiteHero
        title="Post-construction cleaning in Fresno and Clovis"
        description="Final interior cleaning for new homes, remodels, and commercial tenant improvements across Fresno, Clovis, and Madera, scoped in writing around your handoff date."
        photo={emptyHomeResultPhotos[5]}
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
            location="construction_service_hero"
          >
            Call{" "}
          </MarketPhone>
        </div>
        <p className="site-note">Serving Fresno, Clovis, and Madera.</p>
      </SiteHero>

      {/* Section 2: Sticky Walkthrough Request + Handoff Fact Sheet */}
      <section
        className="site-section site-split site-rule"
        aria-labelledby="construction-request-title"
      >
        <div className="site-copy lg:sticky lg:top-28 lg:self-start">
          <h2 id="construction-request-title">What is the handoff date?</h2>
          <p className="site-intro">
            For builders, general contractors, remodelers, and property owners preparing for
            occupancy. We carry liability insurance, provide a certificate of insurance (COI) on
            request, bring our own supplies, and confirm scope and timing in writing.
          </p>
          <dl className="mt-6 divide-y divide-hairline border-y border-hairline text-base leading-relaxed text-slate">
            {handoffFacts.map((fact) => (
              <div key={fact.term} className="grid gap-1 py-3.5 sm:grid-cols-12 sm:gap-4">
                <dt className="font-bold text-ink sm:col-span-4">{fact.term}</dt>
                <dd className="sm:col-span-8">{fact.detail}</dd>
              </div>
            ))}
          </dl>
          <p className="site-note">
            Start with one paid home, unit, renovation, or project phase. Interior glass detail and
            return visits are scoped clearly upfront.
          </p>
          <div className="site-links">
            <Link href={quoteHref}>Open the standalone request</Link>
          </div>
        </div>
        <div id="quote" className="site-form-panel scroll-mt-24">
          <CommercialQuoteForm
            defaultService={quoteService}
            source={source}
            title="Request a project walkthrough"
            subtitle="Share the site details and required handoff date. We confirm scope and schedule in writing before proposing work."
          />
        </div>
      </section>

      {/* Section 3: Architectural Horizontal Phase Rows (Zero 3-Card SaaS Triplet) */}
      <section
        id="whats-included"
        className="site-muted border-y border-hairline bg-band-subtle scroll-mt-24"
        aria-labelledby="construction-scope-title"
      >
        <div className="site-section">
          <div className="site-copy">
            <h2 id="construction-scope-title">Final cleaning, ready for handoff</h2>
            <p className="site-intro">
              Once dusty trades are finished and bulk debris is cleared, we focus on settled dust,
              fixtures, cabinetry, bathrooms, and finished floors.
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
                    {scope.phase}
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

      {/* Section 4: Project Types + Real Fresno Interior Photography */}
      <section className="site-section" aria-labelledby="construction-projects-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-7">
            <div className="site-copy">
              <h2 id="construction-projects-title">Industries and projects we clean</h2>
              <p className="site-intro">
                From single-home remodels in Fig Garden and Clovis to commercial tenant improvements
                across Fresno, we match crew size to your walkthrough date.
              </p>
            </div>
            <div className="mt-8 grid gap-8 border-t border-hairline pt-8 sm:grid-cols-2">
              {projectTypes.map((item) => (
                <article key={item.title} className="min-w-0">
                  <h3 className="text-lg font-bold leading-snug text-ink">{item.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-slate">{item.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <WorkPhoto photo={emptyHomeResultPhotos[1]} />
          </div>
        </div>
      </section>

      {/* Section 5: Process Steps */}
      <section
        className="site-muted border-y border-hairline bg-band-subtle"
        aria-labelledby="construction-process-title"
      >
        <div className="site-section">
          <div className="site-copy">
            <h2 id="construction-process-title">From project intake to handoff</h2>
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
      <section className="border-b border-hairline bg-paper" aria-labelledby="construction-reviews-title">
        <div className="site-section">
          <div className="ns-section-head">
            <h2 id="construction-reviews-title" className="ns-h2">
              Trusted across Fresno and Clovis properties
            </h2>
            <GoogleRating prominent />
          </div>
          <ReviewCards reviews={postConstructionReviews} lead />
        </div>
      </section>

      {/* Section 7: Sticky Split FAQs */}
      <section
        className="site-section site-split"
        aria-labelledby="construction-faq-title"
      >
        <div className="site-copy lg:sticky lg:top-28 lg:self-start">
          <h2 id="construction-faq-title">Questions before the final clean</h2>
          <p className="site-note">We support job sites across Fresno, Clovis, and Madera:</p>
          <div className="site-links">
            <Link href="/cleaning-services-fresno">Cleaning services in Fresno</Link>
            <Link href="/cleaning-services-clovis">Cleaning services in Clovis</Link>
            <Link href="/cleaning-services-madera">Cleaning services in Madera</Link>
          </div>
          <div className="site-links">
            <Link href="/services/commercial-cleaning">
              Office and commercial cleaning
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
      <section className="ns-moon-haze" aria-labelledby="construction-closing-title">
        <div className="home-wrap">
          <div className="ns-closing-sheet">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="min-w-0 lg:col-span-7">
                <h2 id="construction-closing-title" className="ns-h2">
                  Schedule your post-construction walkthrough
                </h2>
                <p className="mt-4 max-w-prose text-lg leading-relaxed text-slate">
                  Share your site address, approximate square footage, and target occupancy or
                  walkthrough date. We confirm the task list, schedule, and flat project price in
                  writing with a certificate of insurance (COI) available on request.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a href="#quote" className="btn btn-primary">
                    Request a walkthrough
                  </a>
                  <a
                    href={business.phoneHref}
                    data-phone-location="construction_closing_moon_haze"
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
          { name: "Post-Construction Cleaning", url: `${business.siteUrl}${pagePath}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${business.siteUrl}${pagePath}#service`,
            name: "Post-Construction Cleaning",
            serviceType: "Post-construction cleaning",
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
