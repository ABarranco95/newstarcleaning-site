import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { socialMetadata } from "@/lib/socialMeta";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FresnoInteractiveChecklist from "@/components/FresnoInteractiveChecklist";
import HomeBookingLink from "@/components/HomeBookingLink";
import HomeQuoteLink from "@/components/HomeQuoteLink";
import Icon from "@/components/Icon";
import MarketPhone from "@/components/MarketPhone";
import ProofRow from "@/components/ProofRow";
import SectionActionPair from "@/components/SectionActionPair";
import SiteHero from "@/components/SiteHero";
import { homeResultPhotos } from "@/lib/realWorkPhotos";
import { clientPrepChecklist, serviceLimitations } from "@/lib/services";
import "./../fresno-checklist.css";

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

export default function ChecklistPage() {
  return (
    <div className="site-reference">
      <SiteHero
        eyebrow="Fresno, Clovis & Madera"
        title="House cleaning checklist for Fresno and Clovis homes"
        description="See every included task across Standard, Deep Clean, and Empty Move-Out, plus supplies and dry blind dusting included on every visit."
        photo={homeResultPhotos[0]}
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

      <section
        id="scope-boundaries"
        tabIndex={-1}
        className="border-y border-hairline bg-band-subtle scroll-mt-36"
        aria-labelledby="scope-boundaries-heading"
      >
        <div className="site-section grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <h2>Before we arrive</h2>
            <p className="site-intro">
              Five minutes of quick surface prep keeps counters and floors open so your crew spends
              the visit cleaning surfaces rather than working around loose items.
            </p>
            <ul className="site-list">
              {clientPrepChecklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 id="scope-boundaries-heading">Not part of the job</h2>
            <p className="site-intro">
              We clean rooms, surfaces, fixtures, and floors. Laundry, dishes, bed making, organizing, packing, moving furniture, and restoration are not part of it.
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

      <section className="site-section site-split" aria-labelledby="checklist-faqs-heading">
        <div>
          <h2 id="checklist-faqs-heading">Scope questions</h2>
          <p className="site-intro">
            Clear answers on supplies, dry blind dusting, optional appliance interiors, and empty
            move-out turnovers across Fresno, Clovis, and Madera.
          </p>
          <div className="site-links">
            <Link href="/services" className="home-text-link">
              Compare service tiers
            </Link>
            <Link href="/our-work" className="home-text-link">
              See real job photos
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

      <section className="ns-moon-haze" aria-labelledby="checklist-closing-heading">
        <div className="home-wrap">
          <div className="ns-closing-sheet grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 id="checklist-closing-heading">See your flat-rate price before you book</h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate">
                Pick your cleaning tier and home size to see your confirmed flat rate online in 60
                seconds, with $0 charged when you reserve your arrival window.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <Suspense
                fallback={
                  <Link href="/book-now" className="home-button">
                    See your price
                  </Link>
                }
              >
                <HomeQuoteLink className="home-button">See your price</HomeQuoteLink>
              </Suspense>
              <HomeBookingLink placement="footer" />
              <MarketPhone className="home-text-link tabular-nums" location="checklist_cta">
                <Icon name="phone" />{" "}
              </MarketPhone>
            </div>
          </div>
        </div>
      </section>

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
