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
import ReviewCards from "@/components/ReviewCards";
import ReviewCarouselShell from "@/components/ReviewCarouselShell";
import TrustStrip from "@/components/TrustStrip";
import FresnoInstantPriceCalculator from "@/components/FresnoInstantPriceCalculator";
import FresnoBeforeAfterSlider from "@/components/FresnoBeforeAfterSlider";
import { bathroomResultPhotos, homeResultPhotos } from "@/lib/realWorkPhotos";
import { business } from "@/lib/business";
import { reviewsByIds } from "@/lib/googleReviews";
import "./fresno-flagship.css";


export const metadata: Metadata = {
  title: { absolute: "Fresno House Cleaning Services | New Star Cleaning" },
  description:
    "Flat-rate house cleaning in Fresno, Clovis & Madera sized to your home. Standard, deep & move-out cleans with supplies included. Request a quote.",
  alternates: { canonical: "/" },
  ...socialMetadata({
    title: "Fresno House Cleaning Services | New Star Cleaning",
    description:
      "Flat-rate house cleaning in Fresno, Clovis & Madera sized to your home. Standard, deep & move-out cleans with supplies included. Request a quote.",
    url: "https://newstarcleaning.com",
  }),
};

const faqs = [
  {
    question: "How do I get a price?",
    answer:
      "Choose your cleaning and enter your bedroom and bathroom counts. Continue to online pricing for your exact total before booking, or request a phone quote.",
  },
  {
    question: "What is included in move-out vs regular cleaning?",
    answer:
      "Every visit follows our room-by-room checklist with all cleaning supplies and equipment included. Empty cabinet, drawer, and closet interiors are included in move-in / move-out cleaning. Oven and refrigerator interiors, interior window glass, heavy hand-washed blind slats, and carpet shampooing are optional add-ons (or bundle fridge, oven, and auto-sized windows in Complete Out-the-Door). We do not haul trash, repair damage, or guarantee a deposit return.",
  },
  {
    question: "What isn't included?",
    answer:
      "Laundry, dishes, organizing, bed making, moving heavy furniture, exterior windows, pressure washing, biohazard, and repairs aren't included.",
  },
  {
    question: "Do I need to supply anything?",
    answer:
      "No. We bring all cleaning supplies and equipment.",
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

const [featuredReview] = reviewsByIds(["anmol-r"]);
const reviews = reviewsByIds([
  "daniel",
  "merle-f",
  "kayla-c",
  "daviana-j",
  "joseph-b",
  "daumdatta",
]);
const hero = bathroomResultPhotos[1];
const closingBedroom = homeResultPhotos[2];

export default function Home() {
  return (
    <div className="home-reference">
      <section className="fresno-hero" aria-labelledby="home-title">
        <div className="fresno-container fresno-hero-grid">
          <div className="fresno-hero-copy min-w-0">
            <div className="home-local-proof">
              <GoogleRating prominent />
              <span>Hundreds of happy customers</span>
            </div>
            <h1 id="home-title">Top-rated house cleaning in Fresno</h1>
            <p className="fresno-hero-lead">
              We also clean homes in Clovis and Madera. Book online at your price or ask us for a phone quote.
            </p>
            <div className="home-service-assurance">
              <span><Icon name="shield" />Local &amp; insured</span>
              <a href="#home-reviews-title">Read customer reviews</a>
            </div>
          </div>

          <div className="fresno-hero-calc min-w-0">
            <Suspense fallback={<div className="fresno-calc-skeleton">Loading instant estimate</div>}>
              <FresnoInstantPriceCalculator
                id="quote"
                source="home_hero_calc"
                onlinePricing
                compact
              />
            </Suspense>
            {featuredReview && (
              <figure className="home-proof-quote">
                <blockquote>“{featuredReview.text}”</blockquote>
                <figcaption>
                  <strong>{featuredReview.author}</strong> · Google review, {featuredReview.label}
                </figcaption>
              </figure>
            )}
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
              <figcaption className="ns-sr">{hero.caption} by New Star Cleaning</figcaption>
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
                What our customers noticed
              </h2>
            </div>
            <GoogleRating prominent />
          </div>
          <ReviewCarouselShell count={reviews.length}>
            <ReviewCards reviews={reviews} lead />
          </ReviewCarouselShell>
          <div className="fresno-editorial-strip fresno-editorial-strip--seamless">
            <p className="fresno-editorial-note">
              Missed something on your checklist? Tell us within 24 hours and we’ll come back at no charge.
            </p>
            <div className="fresno-editorial-actions">
              <a href="#quote" className="fresno-editorial-cta">
                Get a quote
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
                Switch tiers and rooms below to check what is included. Every visit includes all
                cleaning supplies and equipment.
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
              <a href="#quote" className="home-text-link">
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
              <a href="#quote" className="fresno-editorial-cta">
                Get a quote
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
            <HomeServices>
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
              <a href="#quote" className="home-text-link">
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
      <div id="closing-cta">
        <PriceCtaBand
          photo={closingBedroom}
          line="Send your home details in 60 seconds for a firm flat-rate quote, backed by our 24-hour make-it-right promise."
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
