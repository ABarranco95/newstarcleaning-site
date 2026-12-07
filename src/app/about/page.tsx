import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { socialMetadata } from "@/lib/socialMeta";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import GoogleRating from "@/components/GoogleRating";
import HomeBookingLink from "@/components/HomeBookingLink";
import HomeQuoteLink from "@/components/HomeQuoteLink";
import Icon from "@/components/Icon";
import MarketAreas, { MarketAboutIntro } from "@/components/MarketAreas";
import MarketPhone from "@/components/MarketPhone";
import OwnerPhoto from "@/components/OwnerPhoto";
import PhotoStrip from "@/components/PhotoStrip";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
import SiteHero from "@/components/SiteHero";
import {
  bathroomResultPhotos,
  emptyHomeResultPhotos,
  homeResultPhotos,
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

const operatingStandards = [
  {
    number: "01",
    title: "Written 45-point room checklist on every visit",
    detail:
      "Every Standard, Deep Clean, and Empty Move-Out visit follows a clear room-by-room scope so nothing is left to guesswork before our crew arrives.",
    href: "/checklist",
    linkLabel: "Inspect the 45-point checklist",
  },
  {
    number: "02",
    title: "All cleaning supplies, microfiber, and HEPA vacuums included",
    detail:
      "Our local 1-2 person crews bring professional cleaning products, color-coded microfiber cloths, HEPA-grade vacuum equipment, and dry blind dusting on every visit.",
  },
  {
    number: "03",
    title: "Liability insured with COI available on request",
    detail:
      "New Star Cleaning carries commercial liability insurance for residential, commercial, and post-construction work across Fresno, Clovis, and Madera.",
  },
  {
    number: "04",
    title: "24-hour make-it-right re-clean and zero contracts",
    detail:
      "You pay cleaning to cleaning with $0 charged when you book. If anything included in your confirmed scope was missed, tell us within 24 hours and we come back at no charge.",
  },
] as const;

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

      <section className="site-section" aria-labelledby="about-founder-heading">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <h2 id="about-founder-heading">How New Star Cleaning runs every visit</h2>
            <p className="mt-4 text-base leading-relaxed text-slate">
              Direct local communication, upfront flat-rate pricing before anyone steps through your
              door, and accountable follow-through from our Fresno office.
            </p>
            <div className="mt-6 border-t border-hairline pt-5">
              <p className="text-base font-bold text-ink">Angel Barranco</p>
              <p className="mt-0.5 text-sm text-slate">Owner, New Star Cleaning LLC (Fresno, CA)</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="site-area-prose text-ink">
              <p>
                When you book, tell us about the part of the house that bothers you most. A shower
                with mineral buildup takes more time than a kitchen that just needs regular upkeep,
                and an honest upfront flat rate accounts for that difference before we arrive.
              </p>
              <p>
                We built New Star Cleaning for Fresno, Clovis, and Madera homeowners who want clear
                written scope, reliable arrival windows, and direct communication with a local owner
                rather than a national call center or unvetted gig listing.
              </p>
            </div>

            <dl className="mt-10 divide-y divide-hairline border-y border-hairline">
              {operatingStandards.map((standard) => (
                <div
                  key={standard.number}
                  className="grid gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <dt className="flex items-baseline gap-3 sm:col-span-5">
                    <span className="text-sm font-bold text-primary tabular-nums">
                      {standard.number}
                    </span>
                    <span className="text-base font-bold leading-snug text-ink">
                      {standard.title}
                    </span>
                  </dt>
                  <dd className="sm:col-span-7">
                    <p className="text-base leading-relaxed text-slate">{standard.detail}</p>
                    {"href" in standard && standard.href ? (
                      <Link href={standard.href} className="home-text-link mt-2">
                        {standard.linkLabel}
                      </Link>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-y border-hairline bg-band-subtle" aria-labelledby="about-work-heading">
        <div className="ns-section">
          <div className="ns-section-head">
            <div>
              <h2 id="about-work-heading" className="ns-h2">
                Rooms we have cleaned across Fresno and Clovis
              </h2>
            </div>
            <Link href="/our-work" className="home-text-link">
              See all real job photos
            </Link>
          </div>
          <PhotoStrip
            photos={[
              homeResultPhotos[0],
              homeResultPhotos[2],
              bathroomResultPhotos[1],
              emptyHomeResultPhotos[5],
            ]}
          />
        </div>
      </section>

      <section className="site-section" aria-labelledby="about-reviews-heading">
        <div className="ns-section-head">
          <div>
            <h2 id="about-reviews-heading" className="ns-h2">
              What local homeowners say on Google
            </h2>
          </div>
          <GoogleRating prominent />
        </div>
        <ReviewCards topic="home" />
      </section>

      <div className="border-t border-hairline bg-band-subtle">
        <MarketAreas />
      </div>

      <section className="ns-moon-haze" aria-labelledby="about-closing-heading">
        <div className="home-wrap">
          <div className="ns-closing-sheet grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 id="about-closing-heading">See your upfront flat-rate price</h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate">
                Pick your cleaning tier and home size to check your flat rate online, with $0
                charged when you book.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <HomeBookingLink placement="footer" />
              <Suspense fallback={null}>
                <HomeQuoteLink className="home-button-secondary">Get a quote</HomeQuoteLink>
              </Suspense>
              <MarketPhone className="home-text-link tabular-nums" location="about_cta">
                <Icon name="phone" />{" "}
              </MarketPhone>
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
