import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import Link from "next/link";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import MarketAreas, { MarketAboutIntro } from "@/components/MarketAreas";
import HomeBookingLink from "@/components/HomeBookingLink";
import MarketPhone from "@/components/MarketPhone";
import PhotoStrip from "@/components/PhotoStrip";
import ProofRow from "@/components/ProofRow";
import SiteHero from "@/components/SiteHero";
import OwnerPhoto from "@/components/OwnerPhoto";
import HomeQuoteLink from "@/components/HomeQuoteLink";
import TrustStrip from "@/components/TrustStrip";
import { Suspense } from "react";
import {
  homeResultPhotos,
  bathroomResultPhotos,
  kitchenSurfacesPhoto,
} from "@/lib/realWorkPhotos";

const pageDescription =
  "Locally owned in Fresno since 2020. Insured house cleaners serving Fresno, Clovis & Madera with upfront flat rates and a 24-hour re-clean promise.";

export const metadata: Metadata = {
  title: { absolute: "About New Star Cleaning | Fresno, Clovis & Madera" },
  description: pageDescription,
  alternates: { canonical: "/about" },
  ...socialMetadata({
    title: "About New Star Cleaning | Fresno, Clovis & Madera",
    description: pageDescription,
    url: "https://newstarcleaning.com/about",
  }),
};

const steps = [
  {
    title: "Written checklist for every visit",
    note: "Room by room, so you know what is included before we arrive.",
  },
  {
    title: "Supplies and equipment included",
    note: "We bring our own cleaning supplies, microfiber cloths, and vacuums.",
  },
  {
    title: "24-hour make-it-right promise",
    note: "If something in the agreed scope was missed, tell us within 24 hours and we come back at no charge.",
  },
  {
    title: "Month-to-month, no contract",
    note: "You pay cleaning to cleaning, and nothing is charged when you book.",
  },
];

export default function AboutPage() {
  return (
    <div className="site-reference">
      <SiteHero
        eyebrow="About New Star Cleaning"
        title="Locally owned Fresno house cleaning"
        description={<MarketAboutIntro />}
        visual={<OwnerPhoto />}
        proof={<ProofRow tone="light" />}
        breadcrumbs={[{ label: "Home", href: "/" }]}
      >
        <div className="site-actions">
          <HomeBookingLink />
          <Suspense fallback={null}>
            <HomeQuoteLink className="home-button-secondary">Get a quote</HomeQuoteLink>
          </Suspense>
        </div>
        <MarketPhone className="site-hero-phone mt-4 tabular-nums" location="about_hero" />
      </SiteHero>

      <section className="site-section site-split">
        <div>
          <h2>How New Star Cleaning runs every visit</h2>
        </div>
        <div className="site-area-prose text-[#111927]">
          <p>
            When you book, tell us about the part of the house that bothers you most. A shower with
            buildup takes more time than a kitchen that just needs keeping up, and the price
            accounts for that.
          </p>
          <p>
            Every visit follows our written checklist, and we bring our own supplies. We carry
            liability insurance, and a certificate of insurance (COI) is available on request. If
            something in the agreed scope gets missed, tell us within 24 hours and we come back and
            make it right at no charge.
          </p>
          <p className="font-bold text-[#111927]">Angel Barranco, Owner</p>
        </div>
      </section>

      <TrustStrip />

      <section className="site-section">
        <div className="ns-section-head">
          <div>
            <h2>How the work gets done</h2>
          </div>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <article key={step.title} className="border-t border-[#E0E4EA] pt-6">
              <h3 className="text-[18px] font-bold leading-[1.35] text-[#111927]">{step.title}</h3>
              <p className="mt-3 text-[16px] leading-[1.55] text-[#525D6E]">{step.note}</p>
              {index === 0 ? (
                <Link href="/checklist" className="home-text-link mt-4">
                  See the checklist
                </Link>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section className="site-muted bg-[#F1F3F5]">
        <div className="ns-section">
          <div className="ns-section-head">
            <div>
              <h2 className="ns-h2">Rooms we have cleaned</h2>
            </div>
            <Link href="/our-work" className="home-text-link">
              See all of our work
            </Link>
          </div>
          <PhotoStrip
            photos={[
              homeResultPhotos[0],
              homeResultPhotos[2],
              bathroomResultPhotos[1],
              kitchenSurfacesPhoto,
            ]}
          />
        </div>
      </section>

      <MarketAreas />

      <section className="site-muted border-t border-[#E0E4EA] bg-[#F1F3F5]">
        <div className="site-section site-split">
          <h2>See your upfront price</h2>
          <div>
            <p className="site-intro">
              Pick the cleaning and your home size, then book a time online.
            </p>
            <div className="site-actions">
              <HomeBookingLink placement="footer" />
              <Suspense fallback={null}>
                <HomeQuoteLink className="home-button-secondary">Get a quote</HomeQuoteLink>
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://newstarcleaning.com" },
          { name: "About", url: "https://newstarcleaning.com/about" },
        ]}
      />
    </div>
  );
}
