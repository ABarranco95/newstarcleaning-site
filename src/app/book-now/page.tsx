import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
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
    a: "Pick your cleaning tier, bedrooms, bathrooms, home size, and buildup at the top of this page. Send your details and we will text or call you from (559) 785-2822 shortly with your firm flat-rate quote and open days.",
  },
  {
    q: "When am I charged?",
    a: "Nothing is charged today. Once you confirm a day, we place a hold before the visit and charge your card only after the cleaning is finished.",
  },
  {
    q: "Do you bring cleaning supplies and dust blinds?",
    a: "Yes. Every visit includes all cleaning supplies, equipment, and dusting of reachable blinds and window sills. Hand-washing stained or grease-coated slats is an optional upgrade.",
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
    a: "Pick Standard or Deep Clean on the form and add a quick note about the home. We recommend the right option based on the size, condition, and goals before you commit to anything.",
  },
];

export const metadata: Metadata = {
  title: "Book House Cleaning Online",
  description:
    "Get a flat-rate house cleaning quote for Fresno, Clovis & Madera sized to your home. Standard, Deep, and Move-Out cleaning with supplies included.",
  alternates: { canonical: "/book-now" },
  ...socialMetadata({
    title: "Book House Cleaning Online | New Star Cleaning",
    description:
      "Get a flat-rate house cleaning quote for Fresno, Clovis & Madera sized to your home. Standard, Deep, and Move-Out cleaning with supplies included.",
    url: "https://newstarcleaning.com/book-now",
  }),
};

export default function BookNow() {
  return (
    <div className="site-reference">
      <SiteHero
        eyebrow="Fresno, Clovis & Madera"
        title="Request your cleaning quote"
        description="Share your home details for a firm flat-rate quote before anything is booked. Nothing is charged today."
        photo={bathroomResultPhotos[0]}
        proof={<ProofRow tone="light" />}
        breadcrumbs={[{ label: "Home", href: "/" }]}
      >
        <PricePicker
          id="quote"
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
              Every visit includes all cleaning supplies, equipment, and dusting of reachable blinds
              and window sills.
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
                Send your home details, or text our team
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate">
                Send your home details in the form above for a firm flat-rate quote, or text our local team directly. Mon-Sat 8am to 6pm.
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
                <a href="#quote" className="home-button">
                  Send home details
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
