import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import BookingPortalLink from "@/components/BookingPortalLink";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FaqList from "@/components/FaqList";
import HowItWorks from "@/components/HowItWorks";
import Icon from "@/components/Icon";
import InteractiveScopeExplorer from "@/components/InteractiveScopeExplorer";
import { MarketCoverage } from "@/components/MarketAreas";
import PricePicker from "@/components/PricePicker";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
import WhyNewStarComparison from "@/components/WhyNewStarComparison";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { business } from "@/lib/business";
import { googleReviews } from "@/lib/googleReviews";
import { socialMetadata } from "@/lib/socialMeta";

const directBookingUrl = resolveDirectBookingUrl();
const featuredReview = googleReviews.find((review) => review.id === "merle-f")!;
const bookNowReviews = ["merle-f", "daumdatta", "joel-s"].map(
  (id) => googleReviews.find((review) => review.id === id)!,
);

const renderedTitle = "Book House Cleaning in Fresno & Clovis | New Star Cleaning";
const metaDescription =
  "Check your instant flat-rate price for standard ($165+), deep ($235+), or move-out ($325+) cleaning in Fresno, Clovis, and Madera, then book online.";

export const metadata: Metadata = {
  title: { absolute: renderedTitle },
  description: metaDescription,
  alternates: { canonical: "/book-now" },
  ...socialMetadata({
    title: renderedTitle,
    description: metaDescription,
    url: `${business.siteUrl}/book-now`,
  }),
};

const tierFloors = [
  {
    name: "Standard recurring & upkeep",
    price: "From $165",
    summary:
      "Kitchens, bathrooms, accessible dusting, and all floors on a weekly, bi-weekly, monthly, or one-time visit.",
  },
  {
    name: "Deep house cleaning",
    price: "From $235",
    summary:
      "Kitchens, bathrooms, and floors plus hand-wiped baseboards, door frames, switch plates, vents, ceiling fans, and shower scrubbing.",
  },
  {
    name: "Empty-home Move-In / Move-Out",
    price: "From $325",
    summary:
      "Vacant-home cleaning across kitchens, bathrooms, baseboards, and floors, plus inside cleared cabinets, drawers, and closets.",
  },
] as const;

const bookNowFaqs = [
  {
    q: "How do I see my exact flat-rate price?",
    a: "Choose Standard ($165+), Deep ($235+), or Move-Out ($325+) above, then enter your ZIP code, bedrooms, bathrooms, and square footage. Homes in Fresno, Clovis, and Madera see a flat price right away.",
  },
  {
    q: "When is my card charged?",
    a: "Nothing is charged when you book online. Within 24 hours before arrival we place a temporary authorization hold for the visit total, and it settles only after your cleaning finishes.",
  },
  {
    q: "What is your cancellation and rescheduling policy?",
    a: "Rescheduling or canceling is free up to 24 hours before your scheduled arrival window. Cancellations inside 24 hours incur a 50% fee for the reserved crew slot.",
  },
  {
    q: "What if my house is 3,500+ square feet or has heavy buildup?",
    a: "Enter your details in the quote form above or text photos to (559) 785-2822. We review what the home needs and follow up with a flat price and open days.",
  },
  {
    q: "What happens if an included item on my checklist is missed?",
    a: "Call or text us at (559) 785-2822 within 24 hours of your completed visit and we come back to fix any missed item from your agreed checklist at no charge.",
  },
] as const;

export default function BookNow() {
  return (
    <div className="site-reference">
      <section className="site-hero-band" aria-labelledby="book-now-heading">
        <div className="cost-guide-hero pt-4 pb-10 gap-4 lg:pt-10 lg:pb-16 lg:gap-8">
          <div className="cost-guide-copy order-1 lg:col-start-1 lg:row-start-1">
            <nav className="site-breadcrumbs mb-1" aria-label="Breadcrumb">
              <Link href="/">New Star</Link>
              <span aria-current="page">Book online</span>
            </nav>
            <p className="site-eyebrow mb-1">
              Online price check &amp; booking
            </p>
            <h1 id="book-now-heading">Book house cleaning in Fresno, Clovis &amp; Madera</h1>
            <p className="cost-guide-lead mt-2 lg:mt-4">
              Enter your ZIP code and home details to see your flat rate, then pick an open Monday
              through Saturday spot with $0 charged today. Standard starts at $165, deep cleaning
              at $235, and empty move-outs at $325.
            </p>
            <div className="mt-3 lg:mt-4">
              <ProofRow tone="light" />
            </div>
          </div>

          <div className="cost-guide-picker order-2 lg:col-start-2 lg:row-start-1 lg:row-span-2">
            <PricePicker
              id="price"
              source="organic_book_now_price"
              leadSource="organic_quote_page"
              directBookingUrl={directBookingUrl}
              quoteHref="#price"
            />
          </div>

          <div className="order-3 min-w-0 lg:col-start-1 lg:row-start-2">
            <dl
              className="mt-2 divide-y divide-hairline border-y border-hairline lg:mt-0"
              aria-label="Starting cleaning rates"
            >
              {tierFloors.map((tier) => (
                <div
                  key={tier.name}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 gap-y-1 py-3.5"
                >
                  <dt className="text-base font-bold text-ink lg:text-lg">{tier.name}</dt>
                  <dd className="shrink-0 text-sm font-bold text-navy tabular-nums">
                    {tier.price}
                  </dd>
                  <dd className="col-span-2 text-sm leading-relaxed text-slate">{tier.summary}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 border-t border-hairline pt-5">
              <p className="text-base font-bold text-ink lg:text-lg">
                Homes over 3,500 sq ft or heavy buildup
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate">
                If your home is 3,500+ sq ft or has heavy buildup you want us to review by photo,
                request a quote by text or call us directly. We reply Monday through Saturday with
                a clear flat price.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
                <a
                  href={business.phoneHref}
                  className="site-hero-phone"
                  data-phone-location="book_now_hero"
                >
                  <Icon name="phone" />
                  <span>Call {business.phoneDisplay}</span>
                </a>
                <a
                  href={business.phoneHref.replace("tel:", "sms:")}
                  className="site-hero-phone"
                  data-phone-location="book_now_hero_text"
                >
                  <Icon name="message" />
                  <span>Text {business.phoneDisplay}</span>
                </a>
                <span className="site-hero-hours tabular-nums">{business.hoursDisplay}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="reviews"
        className="border-t border-hairline bg-band"
        aria-labelledby="book-now-reviews-title"
      >
        <div className="site-section">
          <div className="mb-6">
            <h2 id="book-now-reviews-title">
              What Fresno, Clovis &amp; Madera homeowners say
            </h2>
          </div>
          <ReviewCards reviews={bookNowReviews} showRating />
        </div>
      </section>

      <div className="bg-paper [&_.site-muted]:bg-paper">
        <HowItWorks />
      </div>

      <section
        id="whats-included"
        className="border-t border-hairline bg-band"
        aria-labelledby="book-now-scope-title"
      >
        <div className="site-section">
          <div className="mb-6 max-w-2xl">
            <h2 id="book-now-scope-title">
              What is included vs. optional add-ons
            </h2>
            <p className="site-intro">
              See what each service covers room by room before you book. Our crews bring all
              cleaning supplies and vacuums to every visit.
            </p>
          </div>
          <InteractiveScopeExplorer />
        </div>
      </section>

      <section
        id="why-new-star"
        className="border-t border-hairline bg-paper"
        aria-labelledby="book-now-compare-title"
      >
        <div className="site-section">
          <WhyNewStarComparison headingId="book-now-compare-title" />
        </div>
      </section>

      <section className="site-section site-split site-rule" aria-labelledby="book-now-faq-title">
        <div>
          <h2 id="book-now-faq-title">
            Pricing, billing, and cancellation rules
          </h2>
          <p className="site-intro">
            <MarketCoverage booking />
          </p>
          <div className="site-links">
            <Link href="/checklist">Read the full 45-point checklist</Link>
            <Link href="/our-work">Inspect real before-and-after photos</Link>
          </div>
        </div>
        <FaqList faqs={bookNowFaqs.map((faq) => ({ question: faq.q, answer: faq.a }))} />
      </section>

      <section
        id="quote-form"
        className="ns-moon-haze-stage"
        aria-labelledby="book-now-closing-title"
      >
        <div className="relative z-10 mx-auto max-w-[1200px] px-5 md:px-8 lg:px-10">
          <div className="rounded-[14px] border border-hairline bg-paper p-6 text-ink lg:p-8">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div className="site-copy">
                <h2 id="book-now-closing-title">
                  Book online, or call or text us directly
                </h2>
                <p className="site-intro">
                  Pick your day online with $0 charged today. Cancel or reschedule free up to 24
                  hours before your visit (50% within 24 hours). {business.hoursDisplay}.
                </p>
                <ul className="site-list">
                  <li>One-time or recurring: weekly, every other week, or monthly.</li>
                  <li>
                    If anything in your agreed scope is missed, tell us within 24 hours and we
                    come back to make it right at no charge.
                  </li>
                </ul>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {directBookingUrl ? (
                    <Suspense
                      fallback={
                        <a href="#price" className="home-button">
                          See price form
                        </a>
                      }
                    >
                      <BookingPortalLink
                        baseUrl={directBookingUrl}
                        sourcePage="/book-now"
                        ctaLocation="book_now_closing"
                        label="Book online at your price"
                        showIcon={false}
                        className="home-button"
                      />
                    </Suspense>
                  ) : null}
                  <a href="#price" className="home-button-secondary">
                    See price form
                  </a>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <a
                    href={business.phoneHref.replace("tel:", "sms:")}
                    className="home-text-link lg:text-lg"
                    data-phone-location="book_now_closing_text"
                  >
                    <Icon name="message" />
                    <span>Text {business.phoneDisplay}</span>
                  </a>
                  <a
                    href={business.phoneHref}
                    className="home-text-link lg:text-lg"
                    data-phone-location="book_now_closing_call"
                  >
                    <Icon name="phone" />
                    <span>Call {business.phoneDisplay}</span>
                  </a>
                </div>
              </div>
              <div className="[&_.ns-reviews]:grid-cols-1">
                <ReviewCards reviews={[featuredReview]} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: business.siteUrl },
          { name: "Book Now", url: `${business.siteUrl}/book-now` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: bookNowFaqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          }),
        }}
      />
    </div>
  );
}
