import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FresnoInteractiveChecklist from "@/components/FresnoInteractiveChecklist";
import HomeBookingLink from "@/components/HomeBookingLink";
import HomeQuoteLink from "@/components/HomeQuoteLink";
import MarketPhone from "@/components/MarketPhone";
import ProofRow from "@/components/ProofRow";
import SiteHero from "@/components/SiteHero";
import { business } from "@/lib/business";
import { kitchenSurfacesPhoto } from "@/lib/realWorkPhotos";
import { clientPrepChecklist, serviceLimitations } from "@/lib/services";
import { socialMetadata } from "@/lib/socialMeta";
import "./../fresno-checklist.css";

const renderedTitle = "45-Point Cleaning Checklist in Fresno | New Star Cleaning";
const metaDescription =
  "Compare all 45 room-by-room tasks across standard ($165+), deep ($235+), and move-out ($325+) house cleaning in Fresno, Clovis, and Madera, plus add-ons.";

export const metadata: Metadata = {
  title: { absolute: renderedTitle },
  description: metaDescription,
  alternates: {
    canonical: "/checklist",
  },
  ...socialMetadata({
    title: renderedTitle,
    description: metaDescription,
    url: `${business.siteUrl}/checklist`,
  }),
};

const faqs = [
  {
    question: "Do you do laundry, wash dishes, make beds, or organize clutter?",
    answer:
      "No. New Star Cleaning focuses strictly on surface, fixture, and floor cleaning. Dishes, laundry, changing sheets, bed making, organizing belongings, and packing are excluded so 100% of your visit goes toward scrubbing your home.",
  },
  {
    question: "Are inside the oven and refrigerator included in deep or move-out cleaning?",
    answer:
      "Empty microwave interiors are included when accessible. Inside-oven cleaning (+$45, cool and empty) and inside-refrigerator cleaning (+$35, cleared of food) are optional add-ons on every tier so you only pay for them when needed.",
  },
  {
    question: "When are cabinet and drawer interiors included automatically?",
    answer:
      "Wiping inside cleared kitchen cabinets, bathroom vanities, drawers, and closets is included automatically on our $325+ empty-home Move-In / Move-Out clean, and available as an optional add-on on furnished homes when shelves are emptied beforehand.",
  },
  {
    question: "Does move-out cleaning promise a security deposit return?",
    answer:
      "No cleaning service controls a landlord or property manager's deposit decision, because paint scuffs, carpet wear, repairs, and lease clauses sit outside cleaning scope. If any item on your agreed checklist is missed, report it within 24 hours and we return to fix it at no charge.",
  },
  {
    question: "Will deep cleaning remove permanent hard-water etching or damaged grout?",
    answer:
      "Deep cleaning lifts removable soap scum, mineral buildup, and surface grime, while permanent glass etching, failing caulk, rust bleeds, or stained grout require repair or restoration trades.",
  },
] as const;

export default function ChecklistPage() {
  return (
    <div className="site-reference">
      <SiteHero
        eyebrow="45-point residential specification"
        title="45-point room-by-room cleaning checklist"
        description="Every New Star Cleaning visit in Fresno, Clovis, and Madera follows this exact 45-point residential specification. Compare what is included in Standard ($165+), Deep ($235+), and empty-home Move-In / Move-Out ($325+) cleaning before you book."
        visual={
          <figure className="site-hero-photo" data-work-photo="hero">
            <div className="site-hero-photo-frame">
              <Image
                src={kitchenSurfacesPhoto.src}
                alt={kitchenSurfacesPhoto.alt}
                fill
                sizes="(min-width: 1024px) 520px, 348px"
              />
            </div>
          </figure>
        }
        proof={<ProofRow tone="light" />}
        breadcrumbs={[{ label: "New Star", href: "/" }]}
      >
        <div className="site-actions">
          <HomeBookingLink />
          <Suspense fallback={null}>
            <HomeQuoteLink className="home-button-secondary">Get a quote</HomeQuoteLink>
          </Suspense>
        </div>
        <div className="site-links">
          <a href="#interactive-checklist">Compare all 45 tasks</a>
          <Link href="/services/standard-cleaning">Standard ($165+)</Link>
          <Link href="/services/deep-cleaning">Deep ($235+)</Link>
          <Link href="/services/move-out-cleaning">Move-Out ($325+)</Link>
        </div>
      </SiteHero>

      <section id="interactive-checklist" className="site-section scroll-mt-24">
        <FresnoInteractiveChecklist />
      </section>

      <section className="site-muted">
        <div className="site-section site-split">
          <div>
            <h2>Before our crew arrives</h2>
            <p className="site-intro">
              Quick prep keeps counters and floors clear so your team spends the entire
              appointment scrubbing rooms instead of moving belongings.
            </p>
            <ul className="site-list">
              {clientPrepChecklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2>Not part of our cleaning service</h2>
            <p className="site-intro">
              We clean rooms, surfaces, fixtures, and floors. Laundry, dishes, bed making, organizing, packing, moving furniture, and restoration sit outside our scope.
            </p>
            <div className="site-disclosures mt-6">
              <details open>
                <summary>Not included</summary>
                <ul className="site-list">
                  {serviceLimitations.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </details>
            </div>
          </div>
        </div>
      </section>

      <section className="site-section site-split">
        <div>
          <h2>Scope questions</h2>
          <p className="site-intro">
            Clear rules on add-ons, cabinet interiors, and 24-hour re-clean coverage across
            Fresno, Clovis, and Madera.
          </p>
          <div className="site-links">
            <Link href="/services">Compare all cleaning services</Link>
            <Link href="/our-work">Inspect real before-and-after photos</Link>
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

      <section className="ns-moon-haze-stage" aria-labelledby="checklist-closing-title">
        <div className="relative z-10 mx-auto max-w-[1200px] px-5 md:px-8 lg:px-10">
          <div className="rounded-[14px] border border-hairline bg-paper p-6 text-ink lg:p-8 site-split">
            <div>
              <h2 id="checklist-closing-title">Ready to see your flat-rate price?</h2>
              <p className="site-intro">
                Choose Standard ($165+), Deep ($235+), or empty-home Move-Out ($325+), enter
                your Fresno, Clovis, or Madera ZIP code, and reserve online with $0 charged
                today.
              </p>
            </div>
            <div>
              <div className="site-actions mt-0">
                <HomeBookingLink placement="footer" />
                <Suspense fallback={null}>
                  <HomeQuoteLink className="home-button-secondary">Get a quote</HomeQuoteLink>
                </Suspense>
              </div>
              <MarketPhone className="site-hero-phone mt-4" location="checklist_closing" />
            </div>
          </div>
        </div>
      </section>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: business.siteUrl },
          { name: "45-Point Checklist", url: `${business.siteUrl}/checklist` },
        ]}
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
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }),
        }}
      />
    </div>
  );
}
