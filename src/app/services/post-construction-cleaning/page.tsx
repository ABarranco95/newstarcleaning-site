import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import Link from "next/link";
import SiteHero from "@/components/SiteHero";
import ProofRow from "@/components/ProofRow";
import MarketPhone from "@/components/MarketPhone";
import Icon from "@/components/Icon";
import CommercialQuoteForm from "@/components/CommercialQuoteForm";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { business, businessAreaServed } from "@/lib/business";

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

const scopes = [
  {
    title: "Final interior clean",
    description:
      "Once dusty trades wrap up, we remove fine construction dust across accessible horizontal surfaces, kitchens, bathrooms, fixtures, trim, doors, baseboards, and finished floors.",
  },
  {
    title: "Turnover and presentation detail",
    description:
      "Empty cabinet and drawer interiors, appliance surfaces, closet shelving, reachable interior glass, manufacturer stickers, and light adhesive residue scoped cleanly into your written proposal.",
  },
  {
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

const quoteService = "Post-construction cleaning";
const source = "organic_post_construction_service";
const pagePath = "/services/post-construction-cleaning";
const quoteHref = `/commercial-quote?service=${encodeURIComponent(quoteService)}&source=${source}`;

export default function PostConstructionCleaningPage() {
  return (
    <div className="site-reference">
      <SiteHero
        eyebrow="Fresno, Clovis, and Madera project cleaning"
        title="Post-construction cleaning in Fresno and Clovis"
        description="Final interior cleaning for new homes, remodels, and commercial tenant improvements across Fresno, Clovis, and Madera, scoped in writing around your handoff date."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
        ]}
        proof={<ProofRow tone="light" />}
        aside={
          <div className="rounded-[var(--radius-lg,14px)] border border-[#E0E4EA] bg-[#FFFFFF] p-6 text-[#111927]">
            <p className="text-[14px] font-normal text-[#525D6E]">Handoff summary</p>
            <h2 className="mt-2 text-[22px] font-bold leading-[1.25] text-[#111927]">
              Clean, dust-free handoffs on deadline
            </h2>
            <dl className="mt-5 divide-y divide-[#E0E4EA] text-[15px] leading-[1.55] text-[#525D6E]">
              <div className="pb-3">
                <dt className="font-bold text-[#111927]">Service area</dt>
                <dd className="mt-0.5">Fresno, Clovis, Madera, and North Fresno job sites.</dd>
              </div>
              <div className="py-3">
                <dt className="font-bold text-[#111927]">Insurance</dt>
                <dd className="mt-0.5">
                  Insured with liability insurance. Certificate of insurance (COI) available on
                  request.
                </dd>
              </div>
              <div className="py-3">
                <dt className="font-bold text-[#111927]">Scope options</dt>
                <dd className="mt-0.5">
                  Final interior clean, turnover detail, and punch-return visits.
                </dd>
              </div>
              <div className="pt-3">
                <dt className="font-bold text-[#111927]">Terms</dt>
                <dd className="mt-0.5">
                  Written walkthrough proposal before scheduling. Month-to-month terms, no long
                  contracts.
                </dd>
              </div>
            </dl>
          </div>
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
          <a
            href="#quote"
            className="inline-flex min-h-[52px] items-center justify-center rounded-[var(--radius-md,10px)] bg-[#E5A524] px-5 py-3 text-[18px] font-bold text-[#111927] transition-[transform,background-color] duration-120 hover:bg-[#cfa020] active:scale-[0.985]"
          >
            Request a walkthrough
          </a>
          <MarketPhone
            className="site-hero-phone tabular-nums !text-[#0E2A4D]"
            location="construction_service_hero"
          >
            Call{" "}
          </MarketPhone>
        </div>
        <p className="site-note">Serving Fresno, Clovis, and Madera.</p>
      </SiteHero>

      <section
        className="site-section site-split site-rule border-t border-[#E0E4EA]"
        aria-labelledby="construction-request-title"
      >
        <div className="site-copy">
          <h2 id="construction-request-title">What is the handoff date</h2>
          <p className="site-intro">
            For builders, general contractors, remodelers, and property owners preparing for
            occupancy. We carry liability insurance, provide a certificate of insurance (COI) on
            request, bring our own supplies, and confirm scope and timing in writing.
          </p>
          <p className="site-note">
            Start with one paid home, unit, renovation, or project phase. Interior glass detail and
            return visits are scoped clearly upfront.
          </p>
          <div className="site-links">
            <Link href={quoteHref}>Open the standalone request</Link>
          </div>
        </div>
        <div id="quote" className="site-form-panel">
          <CommercialQuoteForm
            defaultService={quoteService}
            source={source}
            title="Request a project walkthrough"
            subtitle="Share the site details and required handoff date. We confirm scope and schedule in writing before proposing work."
          />
        </div>
      </section>

      <section
        id="whats-included"
        className="site-muted border-y border-[#E0E4EA] bg-[#F1F3F5]"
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
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {scopes.map((scope) => (
              <article key={scope.title} className="border-t border-[#E0E4EA] pt-6">
                <h3 className="text-[20px] font-bold leading-[1.35] text-[#111927]">
                  {scope.title}
                </h3>
                <p className="mt-3 text-[16px] leading-[1.55] text-[#525D6E]">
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

      <section className="site-section" aria-labelledby="construction-projects-title">
        <div className="site-copy">
          <h2 id="construction-projects-title">Industries and projects we clean</h2>
          <p className="site-intro">
            From single-home remodels in Fig Garden and Clovis to commercial tenant improvements
            across Fresno, we match crew size to your walkthrough date.
          </p>
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          {projectTypes.map((item) => (
            <article key={item.title} className="border-t border-[#E0E4EA] pt-6">
              <h3 className="text-[20px] font-bold leading-[1.35] text-[#111927]">{item.title}</h3>
              <p className="mt-3 text-[16px] leading-[1.55] text-[#525D6E]">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="site-muted border-y border-[#E0E4EA] bg-[#F1F3F5]"
        aria-labelledby="construction-process-title"
      >
        <div className="site-section">
          <div className="site-copy">
            <h2 id="construction-process-title">From project intake to handoff</h2>
          </div>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step) => (
              <li key={step.title} className="border-t-2 border-[#0E2A4D] pt-5">
                <span className="block text-[15px] font-bold text-[#0E2A4D] tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-2 text-[18px] font-bold leading-[1.35] text-[#111927]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.55] text-[#525D6E]">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="site-section site-split"
        aria-labelledby="construction-faq-title"
      >
        <div>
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
