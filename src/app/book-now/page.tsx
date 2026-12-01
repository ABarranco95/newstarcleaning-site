import type { Metadata } from "next";
import { Suspense } from "react";
import { socialMetadata } from "@/lib/socialMeta";
import { MarketCoverage } from "@/components/MarketAreas";

import BookingPortalLink from "@/components/BookingPortalLink";
import FaqList from "@/components/FaqList";
import HowItWorks from "@/components/HowItWorks";
import Icon from "@/components/Icon";
import InteractiveScopeExplorer from "@/components/InteractiveScopeExplorer";
import WhyNewStarComparison from "@/components/WhyNewStarComparison";
import PricePicker from "@/components/PricePicker";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
import SiteHero from "@/components/SiteHero";
import { bathroomResultPhotos } from "@/lib/realWorkPhotos";

import { business } from "@/lib/business";
import { googleReviews } from "@/lib/googleReviews";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";

const directBookingUrl = resolveDirectBookingUrl();
const featuredReview = googleReviews.find((review) => review.id === "merle-f")!;

const bookNowFaqs = [
  {
    q: "How do I get a price?",
    a: "Pick the cleaning, bedrooms, bathrooms, home size and ZIP at the top of this page. If your ZIP has an online price, you'll see it and can book a time. If it doesn't, text us the address and we'll check.",
  },
  {
    q: "When am I charged?",
    a: "Nothing is charged when you book. Within 24 hours before the cleaning we place a hold for the visit total, and it becomes the charge after the cleaning is finished.",
  },
  {
    q: "Can I cancel?",
    a: "Yes, free until 24 hours before your arrival window. Inside 24 hours, 50% of that visit is charged.",
  },
  {
    q: "What happens after I send the form?",
    a: "We look over the home details and get back to you with a price and open times. If it's urgent, call us. A quote request doesn't reserve a time.",
  },
  {
    q: "What if I'm not sure which cleaning I need?",
    a: "Pick \"Not sure yet\" on the form and describe the home. We'll recommend standard, deep or move-out cleaning based on the size, condition and what you want done, before you commit to anything.",
  },
];

export const metadata: Metadata = {
  title: "Book House Cleaning Online",
  description:
    "See your price for standard, deep or move-out cleaning in Fresno, Clovis and Madera, then pick a time online.",
  alternates: { canonical: "/book-now" },
  ...socialMetadata({
    title: "Book House Cleaning Online | New Star Cleaning",
    description:
      "See your price for standard, deep or move-out cleaning in Fresno, Clovis and Madera, then pick a time online.",
    url: "https://newstarcleaning.com/book-now",
  }),
};

export default function BookNow() {
  return (
    <div className="site-reference">
      <SiteHero eyebrow="Book online" title="See your price and book." description="Pick the cleaning and your home size. You'll see the price before you choose a time, and nothing is charged when you book." photo={bathroomResultPhotos[0]} proof={<ProofRow tone="light" />} breadcrumbs={[{ label: "Home", href: "/" }]}>
        <PricePicker id="price" source="organic_book_now_price" leadSource="organic_quote_page" directBookingUrl={directBookingUrl} quoteHref="#price" />
      </SiteHero>
      <div className="bg-white [&_.site-muted]:bg-white"><HowItWorks /></div>
      <section id="whats-included" className="border-t border-line bg-cream-2" aria-labelledby="book-now-scope-title">
        <div className="site-section">
          <div className="mb-6 max-w-2xl">
            <p className="ns-kicker">Room-by-room clarity</p>
            <h2 id="book-now-scope-title" className="mt-2">What&apos;s included vs. optional add-ons.</h2>
            <p className="site-intro">Compare Standard, Deep Clean, and Empty Move-Out room by room before you choose a time. Every supply and tool comes with our crew.</p>
          </div>
          <InteractiveScopeExplorer />
        </div>
      </section>
      <section id="why-new-star" className="border-t border-line bg-white" aria-labelledby="book-now-compare-title">
        <div className="site-section">
          <WhyNewStarComparison headingId="book-now-compare-title" />
        </div>
      </section>
      <section id="quote-form" className="site-muted" aria-labelledby="book-now-closing-title">
        <div className="site-section">
          <div className="rounded-[24px] border border-[#dde5f0] bg-white p-6 shadow-[0_1px_3px_rgb(15_28_46/4%),0_18px_40px_-20px_rgb(15_28_46/12%)] sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div className="site-copy">
                <p className="ns-kicker">Ready when you are</p>
                <h2 id="book-now-closing-title" className="mt-2">Book online at your flat rate, or text our team.</h2>
                <p className="site-intro">
                  Reserve your open arrival window online for $0 today, jump back to the instant calculator above, or text us your home details. Mon-Sat 8am-6pm.
                </p>
                <ul className="site-list">
                  <li>One-time or recurring: weekly, every other week or monthly.</li>
                  <li>Missed something in the agreed scope? Tell us within 24 hours and we come back and make it right at no charge.</li>
                </ul>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {directBookingUrl ? (
                    <Suspense fallback={<a href="#price" className="home-button">Jump to instant calculator ↑</a>}>
                      <BookingPortalLink
                        baseUrl={directBookingUrl}
                        sourcePage="/book-now"
                        ctaLocation="book_now_closing"
                        label="Book online at your price →"
                        showIcon={false}
                        className="home-button"
                      />
                    </Suspense>
                  ) : null}
                  <a href="#price" className="home-button-secondary">
                    Jump to instant calculator ↑
                  </a>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <a
                    href={business.phoneHref.replace("tel:", "sms:")}
                    className="home-text-link"
                    data-phone-location="book_now_closing_text"
                  >
                    <Icon name="message" />
                    <span>Text {business.phoneDisplay}</span>
                  </a>
                  <a
                    href={business.phoneHref}
                    className="home-text-link"
                    data-phone-location="book_now_hero"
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
      <section className="site-section site-split"><div><p className="ns-kicker">Questions</p><h2 className="mt-3">Before you book.</h2><p className="site-intro"><MarketCoverage booking /></p></div><FaqList faqs={bookNowFaqs.map((faq) => ({ question: faq.q, answer: faq.a }))} /></section>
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
