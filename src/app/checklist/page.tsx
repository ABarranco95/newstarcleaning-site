import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import HomeBookingLink from "@/components/HomeBookingLink";
import MarketPhone from "@/components/MarketPhone";
import SiteHero from "@/components/SiteHero";
import UnifiedCleaningChecklist from "@/components/UnifiedCleaningChecklist";
import { business } from "@/lib/business";
import { CHECKLIST_POINT_TOTAL } from "@/lib/cleaningScope";
import { homeResultPhotos } from "@/lib/realWorkPhotos";
import { clientPrepChecklist, serviceLimitations } from "@/lib/services";
import { socialMetadata } from "@/lib/socialMeta";
import "./../fresno-checklist.css";

const renderedTitle = `${CHECKLIST_POINT_TOTAL}-Point Cleaning Checklist in Fresno | New Star Cleaning`;
const metaDescription = `See all ${CHECKLIST_POINT_TOTAL} room-by-room tasks in standard ($165+), deep ($235+), and move-out ($325+) house cleaning in Fresno, Clovis, and Madera, plus optional add-ons.`;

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
      "No. We clean surfaces, fixtures, and floors. Dishes, laundry, changing sheets, bed making, organizing, and packing are left out so your whole visit goes toward cleaning.",
  },
  {
    question: "Are the inside of the oven and fridge part of the 40 points?",
    answer:
      "No. They are optional add-ons on every service: inside oven +$45 (cool and empty) and inside fridge +$35 (cleared of food). The microwave interior is included when it is empty.",
  },
  {
    question: "When are cabinet and closet interiors included?",
    answer:
      "Every Move-Out clean wipes the inside of empty cabinets, drawers, vanities, closets, and the laundry area at no extra cost. On furnished Standard or Deep visits, cabinet interiors are quoted on request once they are emptied.",
  },
  {
    question: "Does move-out cleaning promise a security deposit return?",
    answer:
      "No cleaning service controls a landlord or property manager's deposit decision, because paint scuffs, carpet wear, repairs, and lease clauses sit outside cleaning scope. If any item on your agreed checklist is missed, tell us within 24 hours and we return to fix it at no charge.",
  },
  {
    question: "Will deep cleaning remove permanent hard-water etching or damaged grout?",
    answer:
      "Deep cleaning lifts removable soap scum, mineral buildup, and surface grime. Permanent glass etching, failing caulk, rust stains, or stained grout need repair or restoration trades.",
  },
] as const;

export default function ChecklistPage() {
  return (
    <div className="site-reference">
      <SiteHero
        eyebrow="Fresno, Clovis & Madera"
        title={`${CHECKLIST_POINT_TOTAL}-point room\u2011by\u2011room cleaning checklist`}
        description="Every visit follows this written checklist. Pick a service to see each task it includes, room by room."
        photo={homeResultPhotos[0]}
        compactPhoto
        breadcrumbs={[
          { label: "New Star", href: "/" },
          { label: "Checklist", href: "/checklist" },
        ]}
      >
        <div className="site-actions">
          <HomeBookingLink />
        </div>
      </SiteHero>

      <section
        id="interactive-checklist"
        className="ucc-page-section scroll-mt-24"
        aria-label={`${CHECKLIST_POINT_TOTAL}-point cleaning checklist`}
      >
        <UnifiedCleaningChecklist variant="full" showBoundaries={false} />
      </section>

      <section className="site-muted" aria-labelledby="checklist-faq-title">
        <div className="site-section site-split">
          <div>
            <h2 id="checklist-faq-title">Scope questions</h2>
            <p className="site-intro">
              We clean rooms, surfaces, fixtures, and floors. Laundry, dishes, bed making, organizing, packing, moving furniture, and restoration sit outside our scope.
            </p>
            <div className="site-links">
              <Link href="/services">Compare cleaning services</Link>
              <Link href="/our-work">See local before-and-after photos</Link>
            </div>
          </div>
          <div className="site-disclosures">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
            <details>
              <summary>Not included</summary>
              <ul className="site-list">
                {serviceLimitations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
            <details>
              <summary>Before our crew arrives</summary>
              <ul className="site-list">
                {clientPrepChecklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
          </div>
        </div>
      </section>

      <section className="ns-moon-haze-stage" aria-labelledby="checklist-closing-title">
        <div className="relative z-10 mx-auto max-w-[1200px] px-5 md:px-8 lg:px-10">
          <div className="rounded-[14px] border border-hairline bg-paper p-6 text-ink lg:p-8 site-split">
            <div>
              <h2 id="checklist-closing-title">See your flat&#8209;rate price online</h2>
              <p className="site-intro">
                Enter your home size, pick a time, and reserve with $0 charged today. Free cancel or reschedule up to 24 hours before (50% after).
              </p>
            </div>
            <div>
              <div className="site-actions mt-0">
                <HomeBookingLink />
              </div>
              <MarketPhone className="site-hero-phone mt-4" location="checklist_closing" />
            </div>
          </div>
        </div>
      </section>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: business.siteUrl },
          { name: `${CHECKLIST_POINT_TOTAL}-Point Checklist`, url: `${business.siteUrl}/checklist` },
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
