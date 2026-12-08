import Image from "next/image";
import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import Link from "next/link";
import { Suspense } from "react";
import MarketAreas from "@/components/MarketAreas";
import FaqList from "@/components/FaqList";
import GoogleRating from "@/components/GoogleRating";
import HomeServices from "@/components/HomeServices";
import HomeQuoteLink from "@/components/HomeQuoteLink";
import HowItWorks from "@/components/HowItWorks";
import Icon from "@/components/Icon";
import InteractiveScopeExplorer from "@/components/InteractiveScopeExplorer";
import PriceCtaBand from "@/components/PriceCtaBand";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
import ReviewCarouselShell from "@/components/ReviewCarouselShell";
import TrustStrip from "@/components/TrustStrip";
import FresnoInstantPriceCalculator from "@/components/FresnoInstantPriceCalculator";
import FresnoBeforeAfterSlider from "@/components/FresnoBeforeAfterSlider";
import { bathroomResultPhotos, homeResultPhotos } from "@/lib/realWorkPhotos";
import { business } from "@/lib/business";
import { googleReviews } from "@/lib/googleReviews";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import "./fresno-flagship.css";

const directBookingUrl = resolveDirectBookingUrl();

export const metadata: Metadata = {
  title: { absolute: "Fresno House Cleaning Services | New Star Cleaning" },
  description:
    "Upfront flat-rate house cleaning in Fresno, Clovis & Madera from $165. Standard, deep & move-out cleans with supplies included. Book online.",
  alternates: { canonical: "/" },
  ...socialMetadata({
    title: "Fresno House Cleaning Services | New Star Cleaning",
    description:
      "Upfront flat-rate house cleaning in Fresno, Clovis & Madera from $165. Standard, deep & move-out cleans with supplies included. Book online.",
    url: "https://newstarcleaning.com",
  }),
};

const faqs = [
  {
    question: "How do I get a price?",
    answer:
      "Pick your cleaning type, bedrooms, bathrooms, and home size in the calculator above for an instant Fresno and Clovis estimate, or enter your ZIP when booking online. You always see your confirmed total before you book.",
  },
  {
    question: "What is included in move-out vs regular cleaning?",
    answer:
      "Every visit follows our room-by-room checklist and includes all cleaning supplies, color-coded microfiber cloths, HEPA-grade vacuums, and dry dusting of reachable blinds and window sills. Empty cabinet, drawer, and closet interiors are included in move-in / move-out cleaning. Oven and refrigerator interiors, interior window glass, heavy hand-washed blind slats, and carpet shampooing are optional add-ons (or bundle fridge, oven, and auto-sized windows in Complete Out-the-Door). We do not haul trash, repair damage, or guarantee a deposit return.",
  },
  {
    question: "What isn't included?",
    answer:
      "Laundry, dishes, organizing, bed making, moving heavy furniture, exterior windows, pressure washing, biohazard, and repairs aren't included.",
  },
  {
    question: "Do I need to supply anything?",
    answer:
      "No. We bring all professional cleaning supplies, color-coded microfiber cloths, and HEPA-grade vacuum equipment.",
  },
  {
    question: "When am I charged?",
    answer:
      "Nothing is charged when you book. Within 24 hours before the cleaning we place a hold for the visit total, and it becomes the charge after the cleaning is finished.",
  },
  {
    question: "What if something was missed?",
    answer:
      "Tell us within 24 hours and we come back and make it right at no charge, as long as it was part of the agreed scope.",
  },
  {
    question: "Can I cancel or pause recurring cleaning?",
    answer:
      "Yes. Cancellation is free until 24 hours before your arrival window (inside 24 hours, 50% of that visit is charged). Recurring service has no contract: pause or stop with 24 hours' notice.",
  },
];

const reviews = ["merle-f", "daumdatta", "joel-s"].map(
  (id) => googleReviews.find((review) => review.id === id)!,
);
const hero = bathroomResultPhotos[0];
const closingBedroom = homeResultPhotos[2];

export default function Home() {
  return (
    <div className="home-reference">
      {/* Section 1: Sunlit Sky Architectural Hero & Pricing Workbench */}
      <section className="fresno-hero" aria-labelledby="home-title">
        <div className="fresno-container fresno-hero-grid">
          <div className="fresno-hero-copy min-w-0">
            <h1 id="home-title">Fresno, Clovis &amp; Madera house cleaning services</h1>

            <ProofRow tone="light" />

            <p className="fresno-hero-lead">
              Local house cleaners in Fresno, Clovis, and Madera for recurring upkeep, deep cleans,
              and move-outs with all supplies included.
            </p>
          </div>

          <div className="fresno-hero-calc min-w-0">
            <Suspense fallback={<div className="fresno-calc-skeleton">Loading instant estimate</div>}>
              <FresnoInstantPriceCalculator
                id="price"
                directBookingUrl={directBookingUrl}
                source="home_hero_calc"
                compact
              />
            </Suspense>
          </div>

          <div className="fresno-hero-showcase min-w-0">
            <figure className="hx-photo" data-work-photo="hero">
              <div className="hx-photo-frame">
                <Image
                  src={hero.src}
                  alt={hero.alt}
                  fill preload fetchPriority="high"
                  sizes="(min-width: 1024px) 580px, 100vw"
                />
              </div>
              <figcaption className="ns-sr">{hero.caption} - New Star work</figcaption>
            </figure>

            <div className="fresno-hero-bar">
              <div className="fresno-hero-contact">
                <a
                  href={business.phoneHref}
                  className="fresno-hero-phone"
                  data-phone-location="home_hero"
                >
                  <Icon name="phone" />
                  <span>{business.phoneDisplay}</span>
                </a>
                <span className="fresno-hero-hours">Mon-Sat 8am-6pm</span>
              </div>

              <div className="fresno-hero-links">
                <Link href="/checklist" className="home-text-link">
                  45-point checklist
                </Link>
                <Suspense
                  fallback={
                    <Link href="/book-now" className="home-text-link">
                      Request a quote
                    </Link>
                  }
                >
                  <HomeQuoteLink className="home-text-link">Request a quote</HomeQuoteLink>
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Verbatim Google Reviews on Crisp Gallery Paper */}
      <section id="reviews" className="fresno-band" aria-labelledby="home-reviews-title">
        <div className="fresno-container">
          <div className="fresno-section-head">
            <div>
              <h2 id="home-reviews-title" className="fresno-h2">
                What Fresno and Clovis homeowners say
              </h2>
            </div>
            <GoogleRating prominent />
          </div>
          <ReviewCarouselShell count={reviews.length}>
            <ReviewCards reviews={reviews} lead />
          </ReviewCarouselShell>
          <div className="fresno-editorial-strip fresno-editorial-strip--seamless">
            <p className="fresno-editorial-note">
              Exact flat-rate quote confirmed before arrival, $0 charged when you book.
            </p>
            <div className="fresno-editorial-actions">
              <a href="#price" className="fresno-editorial-cta">
                See your price &amp; book
              </a>
              <a
                href={business.phoneHref}
                data-phone-location="home_reviews_pair_phone"
                className="fresno-editorial-phone"
              >
                <Icon name="phone" />
                <span>{business.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Interactive Room-by-Room Scope on Daylight Sky */}
      <section id="whats-included" className="fresno-band-soft" aria-labelledby="home-scope-title">
        <div className="fresno-container">
          <div className="fresno-section-head">
            <div>
              <h2 id="home-scope-title" className="fresno-h2">
                What is included in every room
              </h2>
              <p className="fresno-sublead">
                Switch tiers and rooms below to check exact tasks. Every visit includes all
                supplies, color-coded microfiber cloths, HEPA vacuums, and dry dusting of
                reachable blinds and sills.
              </p>
            </div>
            <Link href="/checklist" className="home-text-link">
              Compare all 45 checklist tasks
            </Link>
          </div>

          <InteractiveScopeExplorer />

          <div className="fresno-editorial-strip">
            <p className="fresno-editorial-note">
              Have a custom request or bigger home? Call or text for an exact walkthrough scope.
            </p>
            <div className="fresno-editorial-actions">
              <a href="#price" className="home-text-link">
                Check your flat rate
              </a>
              <a
                href={business.phoneHref}
                data-phone-location="home_scope_pair_phone"
                className="fresno-editorial-phone"
              >
                <Icon name="phone" />
                <span>{business.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Before & After Real-Work Stage on Crisp Gallery Paper */}
      <section id="results" className="fresno-band" aria-labelledby="home-results-title">
        <div className="fresno-container">
          <div className="fresno-section-head">
            <div>
              <h2 id="home-results-title" className="fresno-h2">
                Real kitchen and bath results from Fresno-area homes
              </h2>
              <p className="fresno-sublead">
                Every photo comes from a real New Star Cleaning appointment in Fresno, Clovis, or
                Madera.
              </p>
            </div>
            <Link href="/our-work" className="home-text-link">
              See all of our work
            </Link>
          </div>

          <FresnoBeforeAfterSlider
            showFooterLink={false}
            leadBeforeImage={
              <Image
                src="/photos/before1.jpg"
                alt="Shower before a New Star deep cleaning"
                fill
                sizes="(min-width: 1024px) 720px, 94vw"
              />
            }
            leadAfterImage={
              <Image
                src="/photos/after1.jpg"
                alt="The same shower after a New Star deep cleaning"
                fill
                sizes="(min-width: 1024px) 720px, 94vw"
              />
            }
          />

          <div className="fresno-editorial-strip">
            <p className="fresno-editorial-note">
              Backed by our 24-hour make-it-right promise on your confirmed scope.
            </p>
            <div className="fresno-editorial-actions">
              <a href="#price" className="fresno-editorial-cta">
                See your price &amp; book
              </a>
              <a
                href={business.phoneHref}
                data-phone-location="home_results_pair_phone"
                className="fresno-editorial-phone"
              >
                <Icon name="phone" />
                <span>{business.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Stacked Architectural Tier Rows & Commercial Sheet on Daylight Sky */}
      <section id="services" className="fresno-band-soft" aria-labelledby="home-services-title">
        <div className="fresno-container">
          <div className="fresno-section-head">
            <div>
              <h2 id="home-services-title" className="fresno-h2">
                House cleaning services for every visit
              </h2>
              <p className="fresno-sublead">
                Compare standard recurring upkeep, deep cleaning resets, and empty-home move-out
                cleaning from our local crews.
              </p>
            </div>
            <Link href="/checklist" className="home-text-link">
              Compare 45-point checklist
            </Link>
          </div>

          <Suspense fallback={null}>
            <HomeServices photos={{ "deep-cleaning": bathroomResultPhotos[1] }}>
              <p className="home-service-notes">
                Empty cabinet, drawer, and closet interiors are included in move-in / move-out
                cleaning. Oven and fridge interiors, interior window glass, heavy hand-washed blind
                slats, carpet shampooing, and cabinet interiors on standard or deep cleans are
                optional add-ons. We do not guarantee a deposit return.
              </p>
            </HomeServices>
          </Suspense>

          <div className="home-commercial-band">
            <div>
              <h3>Commercial and office cleaning in Fresno</h3>
              <p>
                Recurring office janitorial and post-construction final cleaning on month-to-month
                terms with no long contracts, a written walkthrough scope, and a certificate of
                insurance (COI) available on request.
              </p>
            </div>
            <div className="home-commercial-actions">
              <Link href="/services/commercial-cleaning" className="home-text-link">
                Commercial cleaning in Fresno
              </Link>
              <Link href="/services/post-construction-cleaning" className="home-text-link">
                Post-construction cleaning
              </Link>
              <Link href="/commercial-quote" className="home-service-book">
                Request a walkthrough
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Three-Step Process on Crisp Gallery Paper + Trust Ledger on Daylight Sky */}
      <div className="fresno-how-stage">
        <HowItWorks />
      </div>

      <TrustStrip />

      {/* Section 7: Service Areas on Crisp Gallery Paper */}
      <div className="fresno-areas-band">
        <MarketAreas home />
        <div className="fresno-container fresno-areas-action">
          <div className="fresno-editorial-strip fresno-editorial-strip--seamless mt-0">
            <p className="fresno-editorial-note">
              Local crews serving Fresno, Clovis, and Madera Monday through Saturday.
            </p>
            <div className="fresno-editorial-actions">
              <a href="#price" className="home-text-link">
                Check your ZIP &amp; rate
              </a>
              <a
                href={business.phoneHref}
                data-phone-location="home_areas_pair_phone"
                className="fresno-editorial-phone"
              >
                <Icon name="phone" />
                <span>{business.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Section 8: Sticky Asymmetric FAQ Split on Daylight Sky */}
      <section className="fresno-band-soft" aria-labelledby="home-faq-title">
        <div className="fresno-container grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="min-w-0 lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <h2 id="home-faq-title" className="fresno-h2">
              Questions before your visit
            </h2>
            <p className="fresno-sublead">
              Clear answers on flat-rate estimates, included supplies, move-out boundaries, and how
              post-visit billing works.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link href="/checklist" className="home-text-link">
                See the full checklist
              </Link>
              <Link href="/pricing" className="home-text-link">
                View flat-rate matrix
              </Link>
            </div>
          </div>
          <div className="min-w-0 lg:col-span-7">
            <FaqList faqs={faqs} />
          </div>
        </div>
      </section>

      {/* Section 9: Closing Conversion Stage */}
      <div id="quote">
        <PriceCtaBand
          photo={closingBedroom}
          line="Book online at your price in 60 seconds with $0 charged today, backed by our 24-hour make-it-right promise."
          phoneLocation="home_quote"
        />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: { "@type": "Answer", text: item.answer },
            })),
          }),
        }}
      />
    </div>
  );
}
