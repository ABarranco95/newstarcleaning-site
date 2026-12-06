import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import Link from "next/link";
import HomeBookingLink from "@/components/HomeBookingLink";
import ProofRow from "@/components/ProofRow";
import HomeQuoteLink from "@/components/HomeQuoteLink";
import PriceCtaBand from "@/components/PriceCtaBand";
import SectionActionPair from "@/components/SectionActionPair";
import SiteHero from "@/components/SiteHero";

import { Suspense } from "react";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FresnoInteractiveChecklist from "@/components/FresnoInteractiveChecklist";
import { homeResultPhotos, kitchenSurfacesPhoto } from "@/lib/realWorkPhotos";
import "./../fresno-checklist.css";
import {
  clientPrepChecklist,
  getFullIncludedList,
  serviceLimitations,
  services,
} from "@/lib/services";

const siteUrl = "https://newstarcleaning.com";

export const metadata: Metadata = {
  title: { absolute: "45-Point House Cleaning Checklist | New Star Cleaning" },
  description:
    "Compare our room-by-room Standard, Deep, and Move-Out cleaning checklists for Fresno, Clovis & Madera homes. Supplies and dry blind dusting included.",
  alternates: {
    canonical: "/checklist",
  },
  ...socialMetadata({
    title: "45-Point House Cleaning Checklist | New Star Cleaning",
    description:
      "Compare our room-by-room Standard, Deep, and Move-Out cleaning checklists for Fresno, Clovis & Madera homes. Supplies and dry blind dusting included.",
    url: `${siteUrl}/checklist`,
  }),
};

const serviceLinks = {
  "standard-cleaning": "/services/standard-cleaning",
  "deep-cleaning": "/services/deep-cleaning",
  "move-out-cleaning": "/services/move-out-cleaning",
} as const;

const faqs = [
  {
    question: "Do you bring cleaning supplies and dust blinds?",
    answer:
      "Yes. Every visit includes all professional cleaning supplies, color-coded microfiber cloths, HEPA-grade vacuum equipment, and dry dusting of reachable blinds and window sills. Hand-washing stained or grease-coated blind slats is an optional $15/set upgrade.",
  },
  {
    question: "Do you do laundry, dishes, organizing, or bed making?",
    answer:
      "No. New Star Cleaning is a cleaning service, not a household task service. We do not wash dishes, load dishwashers, do laundry, fold clothes, change linens, make beds, organize belongings, pack, or unpack.",
  },
  {
    question: "Are add-ons included automatically?",
    answer:
      "No. Add-ons are included only when requested before the appointment and listed in your confirmed quote, so we reserve enough time and confirm your full price upfront.",
  },
  {
    question: "Which detail items are optional?",
    answer:
      "Inside the oven ($45), inside the refrigerator ($35), interior window glass and tracks ($6-$9/window), heavy hand-washed blind slats ($15/set), and carpet shampooing ($60/room) are optional add-ons. Cabinet, drawer, pantry shelf, and closet interiors are optional for standard and deep cleaning, and included when empty in Move-In / Move-Out Essentials Turnover. Move-outs can also add Complete Out-the-Door in 1 click to bundle Inside Fridge, Inside Oven, and Auto-Sized Interior Windows and Tracks.",
  },
  {
    question: "Does deep cleaning include every add-on?",
    answer:
      "No. Deep cleaning includes more detail than standard cleaning, such as baseboards, reachable vents, trim, fixtures, shower descaling, and buildup areas. The inside of the oven and refrigerator, cabinet interiors, heavy hand-washed blind slats, and interior window glass are add-ons unless the quote specifically includes them.",
  },
  {
    question: "Does move-out cleaning guarantee a deposit return?",
    answer:
      "No. We clean against a clear move-out scope, but a landlord or property manager controls deposit decisions. Damage, repairs, paint, carpet condition, lease rules, and wear are outside our control.",
  },
  {
    question: "What should I do before the cleaner arrives?",
    answer:
      "Please pick up loose items, clothing, toys, paperwork, dishes, valuables, and personal belongings so surfaces are accessible. For move-out cleaning, empty appliances, cabinets, drawers, closets, and rooms before the visit.",
  },
  {
    question: "What if the home has heavy buildup?",
    answer:
      "Heavy buildup can require deep cleaning, extra time, or a custom quote. Some stains, hard-water damage, mold, paint, grease damage, or worn surfaces may not fully come clean with normal cleaning.",
  },
];

const comparisonRows = [
  { label: "Professional supplies, color-coded microfiber, HEPA vacuums", standard: true, deep: true, moveOut: true },
  { label: "Reachable blinds and window sills dry-dusted", standard: true, deep: true, moveOut: true },
  { label: "Kitchen counters, sink, stovetop, and range hood exterior", standard: true, deep: true, moveOut: true },
  { label: "Inside microwave (when empty)", standard: true, deep: true, moveOut: true },
  { label: "Bathrooms (toilet, tub, shower, vanity, mirrors)", standard: true, deep: true, moveOut: true },
  { label: "Floors vacuumed and mopped", standard: true, deep: true, moveOut: true },
  { label: "Dusting of accessible surfaces, light fixtures, and fans", standard: true, deep: true, moveOut: true },
  { label: "Trash emptied from accessible bins", standard: true, deep: true, moveOut: true },
  { label: "Baseboards, door frames, switch plates, and vents hand-wiped", standard: false, deep: true, moveOut: true },
  { label: "Heavy shower-glass descaling and reachable grout detail", standard: false, deep: true, moveOut: true },
  { label: "Window sills damp-wiped and floor edges detailed", standard: false, deep: true, moveOut: true },
  { label: "Under accessible furniture vacuumed (furnished homes)", standard: false, deep: true, moveOut: false },
  { label: "Empty kitchen and bath cabinets, drawers, and pantry shelves", standard: false, deep: false, moveOut: true },
  { label: "Empty closet shelves, rods, and hallway built-ins wiped", standard: false, deep: false, moveOut: true },
  { label: "Range hood filter degreased and dishwasher interior checked", standard: false, deep: false, moveOut: true },
];

export default function ChecklistPage() {
  return (
    <div className="site-reference">
      <SiteHero
        eyebrow="Fresno, Clovis & Madera"
        title="House cleaning checklist for Fresno and Clovis homes"
        description="See every included task across Standard, Deep Clean, and Empty Move-Out, plus supplies and dry blind dusting included on every visit."
        photo={kitchenSurfacesPhoto}
        proof={<ProofRow tone="light" />}
        breadcrumbs={[{ label: "Home", href: "/" }]}
      >
        <div className="site-actions">
          <HomeBookingLink />
          <Suspense fallback={null}>
            <HomeQuoteLink className="home-button-secondary">Get a quote</HomeQuoteLink>
          </Suspense>
        </div>
        <div className="site-actions">
          <a href="#interactive-checklist" className="home-text-link">
            Jump to 45-point checklist
          </a>
          <Link href="/pricing" className="home-text-link">
            See flat-rate pricing by home size
          </Link>
        </div>
      </SiteHero>

      <section id="interactive-checklist" className="site-section scroll-mt-24">
        <FresnoInteractiveChecklist />
        <SectionActionPair
          useDirectBooking
          priceAnchorHref="/book-now"
          ctaLocation="checklist_hero"
          phoneLocation="checklist_hero"
          note="All supplies, HEPA vacuums, and dry blind dusting included."
        />
      </section>

      <section id="services" className="site-section scroll-mt-24">
        <div className="ns-section-head">
          <div>
            <h2>What is included, room by room</h2>
            <p className="site-intro">
              Standard maintains your home week to week. Deep adds baseboards, trim, vents, and
              shower descaling. Move-out adds empty kitchen and bath cabinets, drawers, pantry
              shelves, and closets inside and out.
            </p>
          </div>
          <Link href="/pricing" className="home-text-link">
            See flat-rate pricing by home size
          </Link>
        </div>
        <div className="site-disclosures">
          {services.map((service, index) => (
            <details key={service.slug} open={index === 0}>
              <summary>
                <h3>{service.name}</h3>
              </summary>
              <p>{service.description}</p>
              <ul className="site-list">
                {service.scopeNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
              <div className="my-8 grid gap-6 sm:grid-cols-2">
                {getFullIncludedList(service.slug).map((group) => (
                  <div
                    key={group.title}
                    className="rounded-[14px] border border-[#E0E4EA] bg-white p-6 last:sm:col-span-2"
                  >
                    <h4 className="text-lg font-bold text-[#0E2A4D]">{group.title}</h4>
                    <ul className="site-list">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <Link href={serviceLinks[service.slug]} className="home-text-link">
                {service.shortName} details
              </Link>
            </details>
          ))}
        </div>
        <SectionActionPair
          useDirectBooking
          priceAnchorHref="/book-now"
          ctaLocation="checklist_breakdown"
          phoneLocation="checklist_breakdown"
          note="Upfront flat rate confirmed before arrival, $0 charged today."
        />
      </section>

      <section className="site-muted">
        <div className="site-section">
          <div className="ns-section-head">
            <div>
              <h2>Optional add-ons priced before the visit</h2>
              <p className="site-intro">
                An add-on is part of your cleaning only when you pick it before the appointment and
                it appears in your confirmed price.
              </p>
            </div>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {services.map((service) => (
              <article key={service.slug} className="border-t border-[#E0E4EA] pt-5">
                <h3>{service.name}</h3>
                <dl className="mt-5 space-y-5">
                  {service.availableAddOns.map((addOn) => (
                    <div key={addOn.title}>
                      <dt className="font-bold text-[#111927]">{addOn.title}</dt>
                      <dd className="mt-1.5 leading-relaxed text-[#525D6E]">{addOn.description}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section site-split">
        <div>
          <h2>Not part of the job</h2>
          <p className="site-intro">
            We clean rooms, surfaces, fixtures, and floors. Laundry, dishes, bed making, organizing, packing, moving furniture, and restoration are not part of it.
          </p>
        </div>
        <div className="site-disclosures">
          <details open>
            <summary>Not included</summary>
            <ul className="site-list">
              {serviceLimitations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </details>
        </div>
      </section>

      <section className="site-muted">
        <div className="site-section">
          <div className="ns-section-head">
            <div>
              <h2>Standard, deep, and move-out side by side</h2>
            </div>
          </div>
          <div
            className="overflow-x-auto rounded-[14px] border border-[#E0E4EA] bg-white"
            tabIndex={0}
            role="region"
            aria-label="Service comparison table"
          >
            <table className="site-comparison">
              <caption>Included in the base cleaning scope</caption>
              <thead>
                <tr>
                  <th scope="col">Work</th>
                  <th scope="col">Standard</th>
                  <th scope="col">Deep</th>
                  <th scope="col">Move-out</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td>{row.standard ? "Included" : "Not included"}</td>
                    <td>{row.deep ? "Included" : "Not included"}</td>
                    <td>{row.moveOut ? "Included" : "Not included"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="site-section site-split">
        <h2>Before we arrive</h2>
        <ul className="site-list">
          {clientPrepChecklist.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="site-section site-split site-rule">
        <h2>Scope questions</h2>
        <div className="site-disclosures">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <PriceCtaBand
        photo={homeResultPhotos[0]}
        line="Pick your cleaning tier and home size to see your confirmed flat rate online, with $0 charged when you book."
        phoneLocation="checklist_cta"
      />

      <BreadcrumbSchema
        items={[
          { name: "Home", url: siteUrl },
          { name: "Service Checklist", url: `${siteUrl}/checklist` },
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
