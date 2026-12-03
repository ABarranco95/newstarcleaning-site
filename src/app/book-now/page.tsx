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
      "Adds hand-wiped baseboards, door frames, switch plates, HVAC vents, ceiling fans, and shower buildup scrubbing.",
  },
  {
    name: "Empty-home Move-In / Move-Out",
    price: "From $325",
    summary:
      "Full vacant turnover including cleared kitchen and bathroom cabinets, drawers, and walk-in closet shelves.",
  },
] as const;

const bookNowFaqs = [
  {
    q: "How do I see my exact flat-rate price?",
    a: "Choose Standard ($165+), Deep ($235+), or Move-Out ($325+) in the intake sheet at the top of this page, then enter your bedrooms, bathrooms, square footage, and ZIP code. Eligible Fresno, Clovis, and Madera homes see an exact flat price immediately.",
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
    a: "Send your home details through the assisted quote option inside the intake sheet, or text photos to (559) 785-2822. Our Fresno desk reviews the space and sends a confirmed flat rate and open dates without auto-booking.",
  },
  {
    q: "What happens if an included item on my checklist is missed?",
    a: "Tell our Fresno desk within 24 hours of your completed visit at (559) 785-2822 and we return to fix any overlooked item from your agreed scope at no charge.",
  },
] as const;

export default function BookNow() {
  return (
    <div className="site-reference">
      <section className="site-hero-band" aria-labelledby="book-now-heading">
        <div className="cost-guide-hero pt-4 pb-10 gap-4 lg:pt-16 lg:pb-24 lg:gap-10">
          <div className="cost-guide-copy order-1 lg:col-start-1 lg:row-start-1">
            <nav className="site-breadcrumbs mb-1" aria-label="Breadcrumb">
              <Link href="/">New Star</Link>
              <span aria-current="page">Book online</span>
            </nav>
            <p className="site-eyebrow mb-1">
              Fresno, Clovis &amp; Madera flat-rate booking
            </p>
            <h1 id="book-now-heading">See your flat-rate price and book online</h1>
            <p className="cost-guide-lead mt-2 lg:mt-4">
              Check your exact price for standard ($165+), deep ($235+), or move-out ($325+)
              cleaning and book Mon-Sat with $0 charged today. Free cancel or reschedule up to
              24 hours before (50% after).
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
              aria-label="Published starting price floors"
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
                Prefer a text or phone quote first?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate">
                Send your home details in the calculator if your house is 3,500+ square feet,
                has heavy buildup you want reviewed by photo, or needs a custom date check.
                Our Fresno desk replies during Monday-Saturday hours without auto-booking.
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
            <p className="ns-kicker">Room-by-room clarity</p>
            <h2 id="book-now-scope-title" className="mt-2">
              What is included vs. optional add-ons
            </h2>
            <p className="site-intro">
              Compare Standard ($165+), Deep Clean ($235+), and Empty Move-Out ($325+) room
              by room before you pick an arrival window. Every crew brings all supplies and
              HEPA vacuums.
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
          <p className="ns-kicker">Before you book</p>
          <h2 id="book-now-faq-title" className="mt-2">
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
                <p className="ns-kicker">Ready when you are</p>
                <h2 id="book-now-closing-title" className="mt-2">
                  Book online at your flat rate, or text our Fresno desk
                </h2>
                <p className="site-intro">
                  Reserve your open arrival window online with $0 charged today. Free cancel or
                  reschedule up to 24 hours before (50% after). Jump back to the instant
                  calculator above or text us your home details. {business.hoursDisplay}.
                </p>
                <ul className="site-list">
                  <li>One-time or recurring: weekly, every other week, or monthly.</li>
                  <li>
                    Missed something in the agreed scope? Tell us within 24 hours and we
                    come back and make it right at no charge.
                  </li>
                </ul>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {directBookingUrl ? (
                    <Suspense
                      fallback={
                        <a href="#price" className="home-button">
                          Jump to instant calculator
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
                    Jump to instant calculator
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
