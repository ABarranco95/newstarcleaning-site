import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import Link from "next/link";
import SiteHero from "@/components/SiteHero";
import ProofRow from "@/components/ProofRow";
import MarketPhone from "@/components/MarketPhone";
import Icon from "@/components/Icon";
import CommercialQuoteForm from "@/components/CommercialQuoteForm";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { FaqSchema, ServiceSchema } from "@/components/SchemaMarkup";
import { business, businessAreaServed } from "@/lib/business";

import "@/components/service-editorial.css";

const renderedTitle = "Post-Construction Cleaning in Fresno | New Star Cleaning";
const pageDescription =
  "Scoped post-construction and remodel final cleaning across Fresno, Clovis, and Madera. Liability insured, COI available on request. Written proposals.";

export const metadata: Metadata = {
  title: { absolute: renderedTitle },
  description: pageDescription,
  alternates: { canonical: "/services/post-construction-cleaning" },
  ...socialMetadata({
    title: renderedTitle,
    description: pageDescription,
    url: "https://newstarcleaning.com/services/post-construction-cleaning",
  }),
};

const scopeLedger = [
  {
    phase: "Final interior clean",
    details:
      "Once dusty trades wrap up, we remove fine construction dust across accessible horizontal surfaces, kitchens, bathrooms, fixtures, trim, doors, vents, baseboards, and finished floors.",
  },
  {
    phase: "Turnover & presentation detail",
    details:
      "Empty cabinet and drawer interiors, appliance surfaces, closet shelving, reachable interior glass, dusty tracks, manufacturer stickers, and light adhesive residue scoped cleanly into your written proposal.",
  },
  {
    phase: "Punch-return visit",
    details:
      "Need a second pass after final trade touch-ups or client walkthroughs? We price a targeted punch-return visit once trade traffic is complete.",
  },
  {
    phase: "Insurance & terms",
    details:
      "Liability insured, certificate of insurance (COI) available on request for general contractors, builders, and property owners. Repeat accounts run month-to-month, no long contracts.",
  },
];

const projectTypes = [
  {
    title: "New custom & production homes",
    description:
      "Pre-closing final cleans across Fresno, Clovis, and Madera residential builds so buyers walk into a clean, dust-free home.",
  },
  {
    title: "Kitchen, bath & full-home remodels",
    description:
      "Detailed dust removal for remodelers and homeowners wrapping up cabinetry, tile, flooring, or paint upgrades.",
  },
  {
    title: "Commercial tenant improvements & offices",
    description:
      "Final interior handoff cleans for offices, clinics, and retail buildouts ahead of furniture delivery and opening day.",
  },
  {
    title: "Property-management renovations & turns",
    description:
      "Post-rehab cleaning for renovated rentals, duplexes, and multi-unit properties ready for leasing photos and move-in.",
  },
];

const process = [
  {
    title: "1. Project intake",
    description:
      "Share the job address, square footage, build stage, required handoff date, site contact, and current photos or plans.",
  },
  {
    title: "2. Walkthrough & scope",
    description:
      "We separate final clean, interior glass and sticker detail, and any return visits so the proposal matches the actual site condition.",
  },
  {
    title: "3. Written flat proposal",
    description:
      "You get included rooms, exclusions, utility and access assumptions, custom flat quote, and handoff timing in writing before dispatch.",
  },
  {
    title: "4. Handoff check",
    description:
      "Completed work is checked against the written scope. New dust created by later trade work can be handled as a separate return visit.",
  },
];

const faqs = [
  {
    question:
      "Do you provide post-construction cleaning for new homes and remodels in Fresno, Clovis, and Madera?",
    answer:
      "Yes. We clean newly built homes, kitchen and whole-home remodels, and commercial tenant improvements across Fresno, Clovis, and Madera. We review the site or photos first so your custom flat proposal matches the condition and handoff deadline.",
  },
  {
    question: "Are you insured for active builder or contractor job sites?",
    answer:
      "Yes. New Star Cleaning is liability insured, with a certificate of insurance (COI) available on request before our crew steps onto your site.",
  },
  {
    question: "Is construction debris hauling included?",
    answer:
      "No. Contractors should clear lumber, drywall scraps, packaging, sharp debris, and bulk waste before final cleaning begins so our crew can focus on fine dust and finish surfaces.",
  },
  {
    question: "Can final window cleaning be included?",
    answer:
      "Reachable interior glass, sills, and accessible tracks can be scoped into your written proposal. Exterior elevations, lifts, roof access, high ladder work, and damaged glass are separate specialty services.",
  },
  {
    question: "When should the final clean be scheduled?",
    answer:
      "Schedule final cleaning after dusty trades and major touch-ups are substantially complete, utilities (water and power) are on, surfaces are cured, and bulk debris is cleared.",
  },
  {
    question: "Can we start with one paid project before ongoing work?",
    answer:
      "Yes. Builders, remodelers, and property managers can test our crew on one home, unit, or remodel phase first, and ongoing commercial or builder schedules run month-to-month, no long contracts.",
  },
];

const boundaries = [
  "No hazardous dust, lead, asbestos, mold remediation, biohazards, active demolition, or unsafe unfinished areas.",
  "Bulk construction debris, sharp materials, paint disposal, and hauling remain the contractor's responsibility.",
  "Exterior elevations, lifts, roof access, high glass, pressure washing, floor refinishing, and restoration are not part of final interior cleaning.",
  "The site needs working utilities, safe access, cured surfaces, and major dusty trades substantially complete before final cleaning.",
];

const heroPoints = [
  "Liability insured, certificate of insurance (COI) available on request",
  "Walkthrough or photo review before we quote",
  "Walkthrough-based custom flat quote with written handoff scope",
  "Start with one build; repeat accounts run month-to-month, no long contracts",
];

const quoteService = "Post-construction cleaning";
const source = "organic_post_construction_service";
const pagePath = "/services/post-construction-cleaning";
const quoteHref = `/commercial-quote?service=${encodeURIComponent(quoteService)}&source=${source}`;

export default function PostConstructionCleaningPage() {
  return (
    <div className="site-reference">
      <SiteHero
        eyebrow="Fresno, Clovis & Madera project cleaning"
        title="Post-construction cleaning in Fresno, Clovis & Madera"
        description="Final interior cleaning for new homes, remodels, and commercial tenant improvements across Fresno, Clovis, and Madera, scoped in writing around your handoff date."
        breadcrumbs={[
          { label: "New Star", href: "/" },
          { label: "Services", href: "/services" },
        ]}
        proof={<ProofRow tone="light" />}
        aside={
          <div className="rounded-[var(--radius-lg)] border border-hairline bg-white p-6 text-ink">
            <p className="ns-kicker">Handoff summary</p>
            <h2 className="mt-2">Clean, dust-free handoffs on deadline</h2>
            <dl className="mt-4 space-y-3 text-base leading-relaxed text-slate lg:text-lg">
              <div>
                <dt className="font-bold text-ink">Service area</dt>
                <dd>Fresno, Clovis, and Madera job sites.</dd>
              </div>
              <div>
                <dt className="font-bold text-ink">Insurance</dt>
                <dd>Liability insured, certificate of insurance (COI) available on request.</dd>
              </div>
              <div>
                <dt className="font-bold text-ink">Terms</dt>
                <dd>Single build or repeat builder accounts, month-to-month, no long contracts.</dd>
              </div>
              <div>
                <dt className="font-bold text-ink">Proposals</dt>
                <dd>Site walkthrough or photo review with a written custom flat quote.</dd>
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
          <a href="#quote" className="home-button">
            Request a walkthrough
          </a>
          <MarketPhone className="site-hero-phone" location="construction_service_hero">
            Call{" "}
          </MarketPhone>
        </div>
        <p className="site-note">Serving Fresno, Clovis &amp; Madera.</p>
      </SiteHero>

      <section
        className="site-section site-split site-rule"
        aria-labelledby="construction-request-title"
      >
        <div className="site-copy">
          <h2 id="construction-request-title">What is your handoff date?</h2>
          <p className="site-intro">
            For builders, general contractors, remodelers, and property owners preparing for
            occupancy. New Star Cleaning is liability insured, certificate of insurance (COI)
            available on request, and confirms scope, custom flat pricing, and timing in writing.
          </p>
          <p className="site-note">
            Start with one paid home, unit, renovation, or project phase. Repeat accounts run
            month-to-month, no long contracts.
          </p>
          <div className="site-links">
            <Link href={quoteHref}>Open the standalone commercial intake sheet</Link>
          </div>
        </div>
        <div id="quote" className="site-form-panel">
          <CommercialQuoteForm
            defaultService={quoteService}
            source={source}
            title="Request a project walkthrough"
            subtitle="Share the site details and required handoff date. We confirm scope and schedule before proposing work."
          />
        </div>
      </section>

      <section
        id="whats-included"
        className="site-muted"
        aria-labelledby="construction-scope-title"
      >
        <div className="site-section service-editorial">
          <div className="site-copy">
            <p className="ns-kicker">Written handoff specification</p>
            <h2 id="construction-scope-title" className="mt-2">
              Final cleaning, ready for handoff
            </h2>
            <p className="site-intro">
              Once dusty trades are finished and bulk debris is cleared, we focus on settled dust,
              fixtures, cabinetry, bathrooms, and finished floors.
            </p>
          </div>
          <div
            className="mt-8 se-ledger-wrap"
            tabIndex={0}
            role="region"
            aria-label="Post-construction cleaning phases and scope"
          >
            <table className="se-ledger">
              <caption className="sr-only">Post-construction cleaning phases and scope</caption>
              <thead>
                <tr>
                  <th scope="col">Phase</th>
                  <th scope="col">Written proposal specification</th>
                </tr>
              </thead>
              <tbody>
                {scopeLedger.map((row) => (
                  <tr key={row.phase}>
                    <th scope="row">{row.phase}</th>
                    <td>{row.details}</td>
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

      <section className="site-section" aria-labelledby="construction-projects-title">
        <div className="site-copy">
          <p className="ns-kicker">Projects &amp; properties</p>
          <h2 id="construction-projects-title" className="mt-2">
            Industries &amp; projects we clean
          </h2>
          <p className="site-intro">
            From single-home remodels in Fig Garden and Clovis to commercial tenant improvements
            across Fresno and Madera, we match crew size to your walkthrough date.
          </p>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {projectTypes.map((item) => (
            <article
              key={item.title}
              className="rounded-[var(--radius-lg)] border border-hairline bg-white p-6"
            >
              <h3>{item.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-slate lg:text-lg">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="site-muted" aria-labelledby="construction-process-title">
        <div className="site-section">
          <div className="site-copy">
            <p className="ns-kicker">How it works</p>
            <h2 id="construction-process-title" className="mt-2">
              From project intake to handoff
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

      <section
        className="site-section site-split site-rule"
        aria-labelledby="construction-faq-title"
      >
        <div>
          <h2 id="construction-faq-title">Before the final clean</h2>
          <p className="site-note">We support job sites across our core service footprint:</p>
          <div className="site-links">
            <Link href="/cleaning-services-fresno">Cleaning services in Fresno</Link>
            <Link href="/cleaning-services-clovis">Cleaning services in Clovis</Link>
            <Link href="/cleaning-services-madera">Cleaning services in Madera</Link>
          </div>
          <div className="site-links">
            <Link href="/blog/post-construction-cleaning-cost-fresno">
              Post-construction cleaning cost guide
            </Link>
            <Link href="/services/commercial-cleaning">
              Need ongoing workplace cleaning? See commercial cleaning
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

      <section className="ns-moon-haze-stage" aria-labelledby="construction-closing-title">
        <div className="relative z-10 mx-auto max-w-[1200px] px-5 md:px-8 lg:px-10">
          <div className="rounded-[14px] border border-hairline bg-paper p-6 text-ink lg:p-8">
            <div className="site-split items-center">
              <div>
                <p className="ns-kicker">
                  Liability insured, COI available on request · Written flat proposals
                </p>
                <h2 id="construction-closing-title" className="mt-2">
                  Lock in your project walkthrough
                </h2>
                <p className="site-intro">
                  Send your build stage and handoff date online, or call our Fresno dispatch desk at{" "}
                  {business.phoneDisplay}.
                </p>
              </div>
              <div className="site-actions">
                <Link href={quoteHref} className="home-button">
                  Request walkthrough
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
          { name: "Post-Construction Cleaning", url: `${business.siteUrl}${pagePath}` },
        ]}
      />
      <ServiceSchema
        id={`${business.siteUrl}${pagePath}#service`}
        name="Post-Construction Cleaning"
        serviceType="Post-construction cleaning"
        description={pageDescription}
        url={`${business.siteUrl}${pagePath}`}
        offerDescription="Written walkthrough proposal and custom flat quote for new builds, remodels, and tenant improvements."
        areaServed={businessAreaServed}
      />
      <FaqSchema faqs={faqs} />
    </div>
  );
}
