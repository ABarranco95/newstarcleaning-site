import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import Link from "next/link";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { FaqSchema } from "@/components/SchemaMarkup";
import CommercialQuoteForm from "@/components/CommercialQuoteForm";
import ProofRow from "@/components/ProofRow";
import Icon from "@/components/Icon";
import { business } from "@/lib/business";

import "@/components/service-editorial.css";

const renderedTitle = "Request Commercial Cleaning Pricing | New Star Cleaning";
const metaDescription =
  "Request an on-site walkthrough and written proposal for office, clinic, or post-construction cleaning in Fresno, Clovis, and Madera. Month-to-month.";

export const metadata: Metadata = {
  title: { absolute: renderedTitle },
  description: metaDescription,
  alternates: { canonical: "/commercial-quote" },
  robots: { index: false, follow: false },
  ...socialMetadata({
    title: renderedTitle,
    description: metaDescription,
    url: "https://newstarcleaning.com/commercial-quote",
  }),
};

const walkthroughProofParagraphs = [
  "Commercial facilities and post-construction job sites cannot be priced accurately from a blind residential bedroom widget. Restroom fixture density, breakroom traffic, flooring types, security lockup rules, and trade completion timelines determine how many crew hours your building actually needs. Walking the property with you first lets us hand over a fixed written task list and flat proposal with zero surprise add-on invoices.",
  "Every ongoing office, dental or outpatient suite, behavioral-health or recovery residence, and property-management common-area schedule runs month-to-month, no long contracts. Facility managers and general contractors are welcome to start with one paid weekend deep reset, single unit turn, or initial build phase to inspect our crew's finished work firsthand before setting up recurring visits.",
  "New Star Cleaning is liability insured, with a certificate of insurance (COI) available on request for building owners, HOAs, and general contractors. Our local teams bring commercial HEPA vacuums, microfiber systems, and cleaning supplies, while scheduling flexibly around daytime business hours, evening lockups, or weekend windows.",
];

const facilityCategories = [
  {
    category: "Offices & professional suites",
    footprint: "Fresno, Clovis & Madera",
    scope:
      "Reception desks, conference rooms, private offices, breakrooms, restrooms, entry glass, and recurring floor care.",
  },
  {
    category: "Medical, dental & outpatient clinics",
    footprint: "Fresno, Clovis & Madera",
    scope:
      "Waiting rooms, admin offices, staff breakrooms, restrooms, and hard floors (excluding regulated medical waste).",
  },
  {
    category: "Behavioral-health & recovery residences",
    footprint: "Fresno, Clovis & Madera",
    scope:
      "Common living rooms, shared kitchens, restrooms, hallways, and turnover resets scheduled around resident routines.",
  },
  {
    category: "Post-construction & remodel final cleans",
    footprint: "Fresno, Clovis & Madera",
    scope:
      "Fine drywall dust removal across vents, trim, baseboards, cleared cabinets, fixtures, reachable interior glass, and finished floors.",
  },
  {
    category: "Property management & multi-unit common areas",
    footprint: "Fresno, Clovis & Madera",
    scope:
      "Leasing offices, clubhouses, hallways, laundry rooms, and vacant apartment turnovers ahead of move-in.",
  },
];

const scopeBoundaries = [
  "Included commercial categories: professional offices, outpatient and dental suites, group homes and recovery residences, retail storefronts, leasing clubhouses, and post-construction interior final cleans.",
  "Site readiness on builds: dusty trades complete, paint and grout cured, bulk construction lumber/trash hauled off, and active electricity, lighting, and running water.",
  "Outside commercial scope: regulated medical waste, sharps, biohazards, hazardous dust abatement (lead, asbestos, silica), machine floor stripping/waxing, exterior high-access glass, and pressure washing.",
];

const faqs = [
  {
    question: "Do we have to sign a 12-month janitorial contract for recurring office cleaning?",
    answer:
      "No. All recurring commercial, clinic, and facility cleaning runs month-to-month, no long contracts, and you can test our crew with a single paid visit first.",
  },
  {
    question: "Can you send a certificate of insurance (COI) before our walkthrough or start date?",
    answer:
      "Yes. New Star Cleaning is liability insured, with a certificate of insurance (COI) available on request for property managers, landlords, and general contractors.",
  },
  {
    question: "How fast can we schedule an on-site walkthrough in Fresno, Clovis, or Madera?",
    answer:
      "Submit your facility or project details above or call (559) 785-2822 (Mon-Fri 8 AM to 6 PM, Sat 8 AM to 5 PM). For straightforward remodels or smaller suites, you can also text site photos for a faster written proposal.",
  },
  {
    question: "Do your commercial crews work evenings and weekends?",
    answer:
      "Yes. During your walkthrough we confirm keys, alarm codes, parking, and daytime, after-hours evening, or weekend cleaning windows in writing.",
  },
];

export default function CommercialQuotePage() {
  return (
    <div className="site-reference">
      <div className="service-editorial">
      <section className="border-b border-hairline bg-paper">
        <div className="se-intake-grid">
          <div className="se-intake-head">
            <nav className="site-breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">New Star</Link>
              <Link href="/services">Services</Link>
            </nav>
            <h1 className="mt-1">Request a commercial walkthrough</h1>
            <ProofRow tone="light" />
            <p className="site-intro mt-3">
              Share your workplace, clinic, multi-unit turnover, or post-construction project
              details for a written room-by-room proposal across Fresno, Clovis, and Madera.
            </p>
          </div>

          <div id="quote-form" className="site-form-panel se-intake-form se-intake-form-sticky">
            <CommercialQuoteForm
              title="Facility or project intake"
              subtitle="No payment or card required to request a walkthrough and written proposal."
              source="organic_commercial_quote_page"
            />
          </div>

          <div className="se-intake-details">
            <div className="se-intake-facts">
              <dl>
                <div>
                  <dt>Direct dispatch</dt>
                  <dd>
                    <a
                      href={business.phoneHref}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center font-bold text-navy underline underline-offset-4 tabular-nums"
                      data-phone-location="commercial_quote_direct"
                    >
                      {business.phoneDisplay}
                    </a>{" "}
                    <span>({business.hoursDisplay})</span>
                  </dd>
                </div>
                <div>
                  <dt>Vendor terms</dt>
                  <dd>Month-to-month, no long contracts. Test our crew with one paid clean first.</dd>
                </div>
                <div>
                  <dt>Insurance</dt>
                  <dd>
                    Liability insured, certificate of insurance (COI) available on request for
                    property managers, landlords, and general contractors.
                  </dd>
                </div>
                <div>
                  <dt>Email packet</dt>
                  <dd>
                    <a
                      href={`mailto:${business.email}`}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center font-bold text-navy underline underline-offset-4"
                    >
                      {business.email}
                    </a>{" "}
                    <span>for site plans, COI requests, or multi-site schedules.</span>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href={business.phoneHref}
                className="btn btn-outline min-h-[44px] min-w-[44px]"
                data-phone-location="commercial_quote_call_cta"
              >
                <Icon name="phone" />
                <span>Call {business.phoneDisplay}</span>
              </a>
              <a
                href={business.phoneHref.replace("tel:", "sms:")}
                className="home-text-link min-h-[44px] min-w-[44px] inline-flex items-center gap-2"
                data-phone-location="commercial_quote_text_cta"
              >
                <Icon name="message" />
                <span>Text site photos to {business.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="site-muted" aria-labelledby="walkthrough-process-title">
        <div className="site-section">
          <div className="site-copy">
            <p className="ns-kicker">Written scope before start date</p>
            <h2 id="walkthrough-process-title" className="mt-2">
              How commercial and builder scoping works
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate lg:text-lg">
              {walkthroughProofParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div
            className="mt-8 se-ledger-wrap overflow-x-auto"
            tabIndex={0}
            role="region"
            aria-label="Commercial and post-construction facility types"
          >
            <table className="se-ledger">
              <caption className="sr-only">
                Fresno, Clovis, and Madera commercial and post-construction facility types
              </caption>
              <thead>
                <tr>
                  <th scope="col">Facility or project type</th>
                  <th scope="col">Service area</th>
                  <th scope="col">Typical walkthrough scope</th>
                </tr>
              </thead>
              <tbody>
                {facilityCategories.map((item) => (
                  <tr key={item.category}>
                    <th scope="row">{item.category}</th>
                    <td data-label="Service area">{item.footprint}</td>
                    <td data-label="Typical walkthrough scope">{item.scope}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="site-section site-split site-rule" aria-labelledby="commercial-quote-faq-title">
        <div className="site-copy">
          <p className="ns-kicker">Clear scope boundaries</p>
          <h2 id="commercial-quote-faq-title" className="mt-2">
            Before a start date
          </h2>
          <p className="site-intro">
            We confirm the room-by-room task list, keys and alarm access, exclusions, custom flat
            quote, and schedule in writing before assigning a crew.
          </p>
          <ul className="site-list mt-6">
            {scopeBoundaries.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="site-links mt-6">
            <Link href="/services/commercial-cleaning">Office &amp; commercial cleaning</Link>
            <Link href="/services/post-construction-cleaning">Post-construction cleaning</Link>
            <Link href="/services">All cleaning services</Link>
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
          { name: "Request Commercial Pricing", url: `${business.siteUrl}/commercial-quote` },
        ]}
      />
      <FaqSchema faqs={faqs} />
      </div>
    </div>
  );
}
