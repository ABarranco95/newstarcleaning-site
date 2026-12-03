import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import HomeBookingLink from "@/components/HomeBookingLink";
import HomeQuoteLink from "@/components/HomeQuoteLink";
import MarketAreas from "@/components/MarketAreas";
import MarketPhone from "@/components/MarketPhone";
import OwnerPhoto from "@/components/OwnerPhoto";
import PhotoStrip from "@/components/PhotoStrip";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
import SiteHero from "@/components/SiteHero";
import { business, shawEntity, shawEntityLive } from "@/lib/business";
import { googleReviews } from "@/lib/googleReviews";
import {
  bathroomResultPhotos,
  homeResultPhotos,
  kitchenSurfacesPhoto,
} from "@/lib/realWorkPhotos";
import { socialMetadata } from "@/lib/socialMeta";

const renderedTitle = "About New Star Cleaning in Fresno, CA | Owner & Standards";
const metaDescription =
  "Founded in 2020 by Angel Barranco, New Star Cleaning serves Fresno, Clovis, and Madera with upfront flat-rate house and commercial cleaning. Insured.";

export const metadata: Metadata = {
  title: { absolute: renderedTitle },
  description: metaDescription,
  alternates: { canonical: "/about" },
  ...socialMetadata({
    title: renderedTitle,
    description: metaDescription,
    url: `${business.siteUrl}/about`,
  }),
};

const ownerStandardsLetter = [
  "When you invite a cleaning team into your home, two things usually cause frustration with traditional services: vague hourly estimates that climb once cleaners see your bathrooms, and rushed appointments where baseboards, shower corners, or stovetop grates get skipped without explanation. I founded New Star Cleaning in Fresno in 2020 to fix both problems with clear upfront math and honest scope rules.",
  "Before we put a visit on the calendar, you see your confirmed flat rate based on bedrooms, bathrooms, square footage, and current surface condition. A maintained house on a bi-weekly rhythm takes different hours than a first-time reset with Central Valley hard-water mineral scale on glass showers and summer AC dust along return vents. Pricing the real job upfront gives our two-to-three-person crews the scheduled hours needed to finish properly instead of racing a stopwatch.",
  "Every residential crew arrives with commercial HEPA vacuums, clean color-coded microfiber cloths, and surface-safe cleaners suited to the finishes we actually see here: travertine and marble primary baths in North Fresno and Clovis, site-finished oak planks and vintage glazed tile in Old Fig Garden and the Tower District, and textured LVP in Riverstone and Tesoro Viejo. For offices, clinics, recovery residences, and post-construction builds, we walk the site first and put your room-by-room proposal in writing, month-to-month, no long contracts.",
  "You pay $0 when booking online, and your card on file is captured only after your cleaning is completed. If any item included on your confirmed checklist is ever overlooked, call or text our Fresno desk at (559) 785-2822 within 24 hours and we send a crew back to make it right at no charge.",
] as const;

const companyFactRows: readonly [string, string][] = [
  ["Legal entity", "NEW STAR CLEANING LLC (California limited liability company)"],
  ["Owner & dispatch base", "Angel Barranco; locally owned and operated out of Fresno, CA"],
  ["Founded", "2020 (hundreds of happy clients across Fresno and Madera counties)"],
  ["Insurance", "Liability insured, certificate of insurance (COI) available on request"],
  [
    "Active route footprint",
    "Daily Mon-Sat routes in Fresno and Clovis; scheduled corridor routes in Madera (93636 & 93637)",
  ],
  [
    "Direct phone & text",
    "(559) 785-2822 (Monday-Friday 8:00 AM-6:00 PM, Saturday 8:00 AM-5:00 PM)",
  ],
  [
    "Published starting floors",
    "Standard from $165, Deep from $235, Empty-home Move-Out from $325 ($0 charged at booking)",
  ],
  [
    "Written scope & return policy",
    "45-point checklist, all supplies included, no residential contracts, 24-hr make-it-right return",
  ],
];

const standardsSteps = [
  {
    title: "Written 45-point room checklist",
    body: "Kitchens, bathrooms, bedrooms, and floors follow a published tier list so you know what is included and what is an optional add-on before we arrive.",
    link: { href: "/checklist", label: "Read the 45-point checklist" },
  },
  {
    title: "Supplies and HEPA vacuums included",
    body: "Our crews bring commercial vacuums, microfiber mops, and cleaning solutions. Flag natural stone, oiled wood, or scent preferences on your booking.",
  },
  {
    title: "Card billed only after completion",
    body: "Nothing is charged today when you reserve. A temporary hold runs within 24 hours of arrival and captures once your cleaning finishes.",
  },
  {
    title: "24-hour make-it-right return",
    body: "Spot an item from your confirmed scope that got missed? Let us know within 24 hours and we return to fix it at no additional cost.",
  },
] as const;

const aboutReviewIds = ["merle-f", "daumdatta", "nicholas-m"] as const;
const aboutReviews = aboutReviewIds
  .map((id) => googleReviews.find((review) => review.id === id))
  .filter((review): review is (typeof googleReviews)[number] => Boolean(review));

export default function AboutPage() {
  return (
    <div className="site-reference">
      <SiteHero
        eyebrow="About New Star Cleaning | Founded in Fresno in 2020"
        title="Locally owned in Fresno by Angel Barranco"
        description="New Star Cleaning started in Fresno in 2020 with a plain premise: show homeowners the real flat price upfront, send an insured crew with every tool and supply needed, and stand behind a written room-by-room checklist across Fresno, Clovis, and Madera."
        visual={<OwnerPhoto />}
        proof={<ProofRow tone="light" />}
        breadcrumbs={[{ label: "New Star", href: "/" }]}
      >
        <div className="site-actions">
          <HomeBookingLink />
          <Suspense fallback={null}>
            <HomeQuoteLink className="home-button-secondary">Get a quote</HomeQuoteLink>
          </Suspense>
        </div>
        <MarketPhone className="site-hero-phone mt-4" location="about_hero" />
      </SiteHero>

      <section className="site-section site-split" aria-labelledby="owner-letter-title">
        <div>
          <h2 id="owner-letter-title">How we run every house and workplace visit</h2>
          <p className="site-intro">
            5.0 Rated on Google with hundreds of happy clients across Fresno, Clovis, and
            Madera. Liability insured, with a certificate of insurance (COI) available on
            request.
          </p>
        </div>
        <div className="site-area-prose">
          {ownerStandardsLetter.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="font-bold text-ink">Angel Barranco, Owner, New Star Cleaning</p>
        </div>
      </section>

      <section className="site-muted" aria-labelledby="company-facts-title">
        <div className="site-section">
          <div className="ns-section-head">
            <div>
              <h2 id="company-facts-title" className="ns-h2">
                Company facts and operating standards
              </h2>
            </div>
          </div>

          <dl
            className="divide-y divide-hairline rounded-[14px] border border-hairline bg-paper"
            aria-label="New Star Cleaning company facts"
          >
            {companyFactRows.map(([label, value]) => (
              <div
                key={label}
                className="grid gap-1 px-5 py-4 sm:grid-cols-[minmax(0,260px)_minmax(0,1fr)] sm:gap-6 sm:px-6"
              >
                <dt className="text-base font-bold text-ink lg:text-lg">{label}</dt>
                <dd className="text-base text-slate tabular-nums lg:text-lg">{value}</dd>
              </div>
            ))}
            {shawEntityLive ? (
              <div className="grid gap-1 px-5 py-4 sm:grid-cols-[minmax(0,260px)_minmax(0,1fr)] sm:gap-6 sm:px-6">
                <dt className="text-base font-bold text-ink lg:text-lg">Fresno office address</dt>
                <dd className="text-base text-slate lg:text-lg">{shawEntity.formattedAddress}</dd>
              </div>
            ) : null}
          </dl>
        </div>
      </section>

      <section className="site-section" aria-labelledby="four-standards-title">
        <div className="ns-section-head">
          <div>
            <h2 id="four-standards-title" className="ns-h2">
              Four standards on every appointment
            </h2>
          </div>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {standardsSteps.map((step) => (
            <article key={step.title} className="border-t border-hairline pt-6">
              <h3>{step.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-slate lg:text-lg">{step.body}</p>
              {"link" in step && step.link ? (
                <Link href={step.link.href} className="home-text-link mt-4">
                  {step.link.label}
                </Link>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section className="site-muted" aria-labelledby="about-reviews-title">
        <div className="ns-section">
          <div className="ns-section-head">
            <div>
              <h2 id="about-reviews-title" className="ns-h2">
                What Fresno, Clovis, and Madera clients say
              </h2>
            </div>
          </div>
          <ReviewCards reviews={aboutReviews} />
        </div>
      </section>

      <section className="site-section" aria-labelledby="about-photos-title">
        <div className="ns-section-head">
          <div>
            <h2 id="about-photos-title" className="ns-h2">
              Rooms cleaned by our crews
            </h2>
          </div>
          <Link href="/our-work" className="home-text-link">
            See all before-and-after photos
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
      </section>

      <MarketAreas />

      <section className="ns-moon-haze-stage" aria-labelledby="about-closing-title">
        <div className="relative z-10 mx-auto max-w-[1200px] px-5 md:px-8 lg:px-10">
          <div className="rounded-[14px] border border-hairline bg-paper p-6 text-ink lg:p-8 site-split">
            <div>
              <h2 id="about-closing-title">See your upfront flat-rate price</h2>
              <p className="site-intro">
                Select Standard ($165+), Deep ($235+), or empty-home Move-Out ($325+) and
                pick an open Monday through Saturday window online with $0 charged today.
                Free cancel or reschedule up to 24 hours before (50% after).
              </p>
            </div>
            <div>
              <div className="site-actions mt-0">
                <HomeBookingLink />
                <Suspense fallback={null}>
                  <HomeQuoteLink className="home-button-secondary">Get a quote</HomeQuoteLink>
                </Suspense>
              </div>
              <MarketPhone className="site-hero-phone mt-4" location="about_closing" />
            </div>
          </div>
        </div>
      </section>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: business.siteUrl },
          { name: "About", url: `${business.siteUrl}/about` },
        ]}
      />
    </div>
  );
}
