import type { Metadata } from "next";
import { Suspense } from "react";
import { socialMetadata } from "@/lib/socialMeta";
import BookingPortalLink from "@/components/BookingPortalLink";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FaqList from "@/components/FaqList";
import GoogleRating from "@/components/GoogleRating";
import HowItWorks from "@/components/HowItWorks";
import Icon from "@/components/Icon";
import InteractiveScopeExplorer from "@/components/InteractiveScopeExplorer";
import { MarketCoverage } from "@/components/MarketAreas";
import PricePicker from "@/components/PricePicker";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
import SiteHero from "@/components/SiteHero";
import WhyNewStarComparison from "@/components/WhyNewStarComparison";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { business } from "@/lib/business";
import { bathroomResultPhotos } from "@/lib/realWorkPhotos";

const directBookingUrl = resolveDirectBookingUrl();

const bookNowFaqs = [
  {
    q: "How do I get a price?",
    a: "Pick the cleaning tier, bedrooms, bathrooms, home size, and ZIP at the top of this page. If your ZIP has an online price, you see your flat rate right away and can pick an arrival window. If it does not, text us the address and we will confirm coverage.",
  },
  {
    q: "When am I charged?",
    a: "Nothing is charged when you book. Within 24 hours before the cleaning we place a hold for the visit total, and it becomes the charge after the cleaning is finished.",
  },
  {
    q: "Do you bring cleaning supplies and dust blinds?",
    a: "Yes. Every visit includes all professional cleaning supplies, color-coded microfiber cloths, HEPA-grade vacuums, and dry dusting of reachable blinds and window sills. Hand-washing stained or grease-coated slats is an optional $15/set upgrade.",
  },
  {
    q: "Can I cancel?",
    a: "Yes, free until 24 hours before your arrival window. Inside 24 hours, 50% of that visit is charged.",
  },
  {
    q: "What happens after I send a quote request?",
    a: "We review your home details and follow up with a flat rate and open times. If it is urgent, call us. A quote request does not reserve a time.",
  },
  {
    q: "What if I am not sure which cleaning I need?",
    a: "Pick Not sure yet on the form and describe the home. We recommend standard, deep, or move-out cleaning based on the size, condition, and goals before you commit to anything.",
  },
];

export const metadata: Metadata = {
  title: "Book House Cleaning Online",
  description:
    "See your upfront flat-rate house cleaning price for Fresno, Clovis & Madera and book online in 60 seconds. Standard $165+, Deep $235+, Move-Out $325+.",
  alternates: { canonical: "/book-now" },
  ...socialMetadata({
    title: "Book House Cleaning Online | New Star Cleaning",
    description:
      "See your upfront flat-rate house cleaning price for Fresno, Clovis & Madera and book online in 60 seconds. Standard $165+, Deep $235+, Move-Out $325+.",
    url: "https://newstarcleaning.com/book-now",
  }),
};

export default function BookNow() {
  return (
    <div className="site-reference">
      <SiteHero
        eyebrow="Fresno, Clovis & Madera"
        title="See your price and book"
        description="Pick the cleaning tier and your home size. You see your flat rate before choosing a time, and $0 is charged when you book."
        photo={bathroomResultPhotos[0]}
        proof={<ProofRow tone="light" />}
        breadcrumbs={[{ label: "Home", href: "/" }]}
      >
        <PricePicker
          id="price"
          source="organic_book_now_price"
          leadSource="organic_quote_page"
          directBookingUrl={directBookingUrl}
          quoteHref="#price"
        />
      </SiteHero>

      <div className="bg-paper">
        <HowItWorks />
      </div>

      <section
        id="whats-included"
        className="border-t border-hairline bg-band-subtle"
        aria-labelledby="book-now-scope-title"
      >
        <div className="site-section">
          <div className="mb-8 max-w-2xl">
            <h2 id="book-now-scope-title">What is included vs. optional add-ons</h2>
            <p className="site-intro">
              Compare Standard, Deep Clean, and Empty Move-Out room by room before choosing a time.
              Every visit includes all cleaning supplies, color-coded microfiber cloths, HEPA-grade
              vacuums, and dry dusting of reachable blinds and window sills.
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

      <section
        className="border-y border-hairline bg-band-subtle"
        aria-labelledby="book-now-reviews-title"
      >
        <div className="site-section">
          <div className="ns-section-head">
            <div>
              <h2 id="book-now-reviews-title" className="ns-h2">
                What Fresno and Clovis homeowners say
              </h2>
            </div>
            <GoogleRating prominent />
          </div>
          <ReviewCards topic="home" />
        </div>
      </section>

      <section className="site-section site-split" aria-labelledby="book-now-faq-title">
        <div>
          <h2 id="book-now-faq-title">Before you book</h2>
          <p className="site-intro">
            <MarketCoverage booking />
          </p>
        </div>
        <FaqList faqs={bookNowFaqs.map((faq) => ({ question: faq.q, answer: faq.a }))} />
      </section>

      <section id="quote-form" className="ns-moon-haze" aria-labelledby="book-now-closing-title">
        <div className="home-wrap">
          <div className="ns-closing-sheet grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 id="book-now-closing-title">
                Book online at your flat rate, or text our team
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate">
                Reserve your open arrival window online for $0 today, jump back to the instant
                calculator above, or text us your home details. Mon-Sat 8am to 6pm.
              </p>
              <ul className="site-list">
                <li>One-time or recurring: weekly, every other week, or monthly with no contracts.</li>
                <li>
                  Missed something in the agreed scope? Tell us within 24 hours and we return and
                  make it right at no charge.
                </li>
              </ul>
            </div>

            <div className="grid gap-4 lg:col-span-5">
              <div className="flex flex-wrap items-center gap-3">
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
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href={business.phoneHref.replace("tel:", "sms:")}
                  className="home-text-link tabular-nums"
                  data-phone-location="book_now_closing_text"
                >
                  <Icon name="message" />
                  <span>Text {business.phoneDisplay}</span>
                </a>
                <a
                  href={business.phoneHref}
                  className="home-text-link tabular-nums"
                  data-phone-location="book_now_hero"
                >
                  <Icon name="phone" />
                  <span>Call {business.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: business.siteUrl },
          { name: "Book Online", url: `${business.siteUrl}/book-now` },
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
