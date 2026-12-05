import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import BookingPortalLink from "@/components/BookingPortalLink";
import FaqList from "@/components/FaqList";
import GoogleRating, { HeroProofChip } from "@/components/GoogleRating";
import HomeServices from "@/components/HomeServices";
import HomeQuoteLink from "@/components/HomeQuoteLink";
import HowItWorks from "@/components/HowItWorks";
import Icon from "@/components/Icon";
import ReviewCards from "@/components/ReviewCards";
import UnifiedCleaningChecklist from "@/components/UnifiedCleaningChecklist";
import UnifiedPriceEstimator from "@/components/UnifiedPriceEstimator";
import { FaqSchema } from "@/components/SchemaMarkup";
import FresnoBeforeAfterSlider from "@/components/FresnoBeforeAfterSlider";
import { bathroomResultPhotos, pickHeroSafePhoto, showerDetailPair } from "@/lib/realWorkPhotos";
import { business } from "@/lib/business";
import { googleReviews } from "@/lib/googleReviews";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { socialMetadata } from "@/lib/socialMeta";

const directBookingUrl = resolveDirectBookingUrl();

export const metadata: Metadata = {
  title: { absolute: "Fresno House Cleaning Services | New Star Cleaning" },
  description:
    "House cleaning services in Fresno, Clovis, and Madera from $165 standard, $235 deep, and $325 move-out. See your flat price online and book Mon-Sat.",
  alternates: { canonical: "https://newstarcleaning.com" },
  ...socialMetadata({
    title: "Fresno House Cleaning Services | New Star Cleaning",
    description:
      "House cleaning services in Fresno, Clovis, and Madera from $165 standard, $235 deep, and $325 move-out. See your flat price online and book Mon-Sat.",
    url: "https://newstarcleaning.com",
  }),
};

const faqs = [
  {
    question: "How do I get a price?",
    answer:
      "Choose your cleaning type, bedrooms, bathrooms, and home size in the estimator above for an instant Fresno, Clovis, or Madera flat rate. You always see your confirmed total before you book.",
  },
  {
    question: "What is included in move-out vs regular cleaning?",
    answer:
      "Every visit follows our room-by-room checklist. Empty cabinet, drawer, and closet interiors are included in move-in / move-out cleaning. Oven and refrigerator interiors, interior window glass, and carpet shampooing are optional add-ons. We do not haul trash, repair damage, or promise a deposit return.",
  },
  {
    question: "What is not included?",
    answer:
      "Laundry, dishes, organizing, bed making, moving heavy furniture, exterior windows, pressure washing, biohazard, and repairs are not included.",
  },
  {
    question: "Do I need to supply anything?",
    answer: "No. Our crew brings cleaning supplies and equipment to every visit.",
  },
  {
    question: "When am I charged?",
    answer:
      "Nothing is charged when you book. Within 24 hours before the cleaning we place a hold for the visit total, and it becomes the charge after the cleaning is finished.",
  },
  {
    question: "What if something was missed?",
    answer:
      "Tell us within 24 hours and we come back and make it right at no charge for anything in the agreed scope.",
  },
  {
    question: "Can I cancel or pause recurring cleaning?",
    answer:
      "Yes. Cancellation is free until 24 hours before your arrival window. Inside 24 hours, 50% of that visit is charged. Recurring service is cleaning to cleaning with no contracts, and you can pause or stop with 24 hours' notice.",
  },
] as const;

const coverageHubs = [
  { label: "Fresno house cleaning", href: "/cleaning-services-fresno" },
  { label: "Clovis house cleaning", href: "/cleaning-services-clovis" },
  { label: "Madera house cleaning", href: "/cleaning-services-madera" },
  { label: "North Fresno cleaning", href: "/cleaning-services-north-fresno" },
  { label: "Woodward Park cleaning", href: "/cleaning-services-woodward-park" },
  { label: "Fig Garden cleaning", href: "/cleaning-services-fig-garden" },
  { label: "Tower District cleaning", href: "/cleaning-services-tower-district" },
] as const;

const costGuides = [
  { label: "Fresno house cleaning cost guide", href: "/blog/house-cleaning-cost-fresno" },
  { label: "Fresno deep cleaning cost guide", href: "/blog/deep-cleaning-cost-fresno" },
  { label: "Fresno move-out cleaning cost guide", href: "/blog/move-out-cleaning-cost-fresno" },
] as const;

const reviews = ["merle-f", "daumdatta", "joel-s"].map(
  (id) => googleReviews.find((review) => review.id === id)!,
);
const hero = pickHeroSafePhoto(bathroomResultPhotos);

export default function Home() {
  return (
    <div className="home-reference">
      <section className="fresno-hero" aria-labelledby="home-title" data-site-hero="">
        <div className="fresno-container fresno-hero-grid py-4 gap-4 lg:py-10 lg:gap-y-5">
          <div className="fresno-hero-copy min-w-0">
            <h1 id="home-title">Fresno, Clovis &amp; Madera house cleaning</h1>

            <p className="fresno-hero-lead mt-2.5 lg:mt-4">
              We bring our own supplies and clean on a clear room-by-room checklist across Fresno,
              Clovis, and Madera. Set your home details to see your flat rate before you book.
            </p>

            <div className="ns-proof-row mt-3 lg:mt-4" data-vector-trust-strip>
              <div className="ns-trust-strip">
                <span className="inline-flex items-center gap-1.5 text-[14px] leading-[1.45] text-ink">
                  <Icon name="check" className="ns-trust-icon" />
                  <span>24-hour make-it-right promise</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[14px] leading-[1.45] text-ink">
                  <Icon name="shield" className="ns-trust-icon" />
                  <span>COI available on request</span>
                </span>
              </div>
            </div>

            <div className="fresno-hero-contact mt-3 lg:mt-4">
              <a
                href={business.phoneHref}
                className="fresno-hero-phone lg:text-lg"
                data-phone-location="home_hero"
              >
                <Icon name="phone" />
                <span>Call or text {business.phoneDisplay}</span>
              </a>
              <span className="fresno-hero-hours">{business.hoursDisplay}</span>
            </div>
          </div>

          <div className="fresno-hero-calc min-w-0">
            <UnifiedPriceEstimator
              id="price"
              directBookingUrl={directBookingUrl}
              source="home_hero_estimator"
            />
          </div>

          <div className="fresno-hero-showcase min-w-0">
            <figure className="hx-photo" data-work-photo="hero">
              <div className="hx-photo-frame aspect-[16/10] lg:aspect-[4/5]">
                <Image
                  src={hero.src}
                  alt={hero.alt}
                  width={1536}
                  height={2048}
                  priority
                  sizes="(min-width: 1024px) 520px, (min-width: 640px) 90vw, 100vw"
                  className="h-full w-full object-cover object-center"
                />
                <HeroProofChip />
              </div>
            </figure>
          </div>
        </div>
      </section>

      <section id="checklist" className="fresno-band" aria-labelledby="home-checklist-title">
        <div className="fresno-container">
          <div className="fresno-section-head">
            <div>
              <h2 id="home-checklist-title" className="fresno-h2">
                What every clean covers
              </h2>
              <p className="fresno-sublead">
                Compare Standard, Deep, and Move-Out room by room, then add anything extra.
              </p>
            </div>
            <Link href="/checklist" className="home-text-link lg:text-lg">
              See the full checklist
            </Link>
          </div>
          <UnifiedCleaningChecklist variant="preview" directBookingUrl={directBookingUrl} />
        </div>
      </section>

      <section id="reviews" className="fresno-band-soft" aria-labelledby="home-reviews-title">
        <div className="ns-section">
          <div className="ns-section-head">
            <div>
              <h2 id="home-reviews-title" className="ns-h2">
                What Fresno, Clovis &amp; Madera homeowners say
              </h2>
            </div>
            <GoogleRating prominent />
          </div>
          <div className="ue-swipe">
            <ReviewCards reviews={reviews} lead />
          </div>
        </div>
      </section>

      <section id="results" className="fresno-band" aria-labelledby="home-results-title">
        <div className="fresno-container">
          <div className="fresno-section-head">
            <div>
              <h2 id="home-results-title" className="fresno-h2">
                Before and after results from local homes
              </h2>
              <p className="fresno-sublead">
                Real shower, tub, kitchen, and vent work from homes we have cleaned in Fresno,
                Clovis, and Madera.
              </p>
            </div>
            <Link href="/our-work" className="home-text-link lg:text-lg">
              See all our work
            </Link>
          </div>

          <FresnoBeforeAfterSlider
            leadBeforeImage={
              <Image
                src={showerDetailPair.before.src}
                alt={showerDetailPair.before.alt}
                fill
                sizes="(min-width: 1024px) 720px, 94vw"
              />
            }
            leadAfterImage={
              <Image
                src={showerDetailPair.after.src}
                alt={showerDetailPair.after.alt}
                fill
                sizes="(min-width: 1024px) 720px, 94vw"
              />
            }
          />
        </div>
      </section>

      <section
        id="services"
        className="fresno-band fresno-band-soft"
        aria-labelledby="home-services-title"
      >
        <div className="fresno-container">
          <div className="fresno-section-head">
            <div>
              <h2 id="home-services-title" className="fresno-h2">
                Cleaning options for your home
              </h2>
              <p className="fresno-sublead">
                Pick regular upkeep, a deep clean, or an empty-home move-out clean, then see your
                flat rate in the estimator above.
              </p>
            </div>
          </div>

          <HomeServices>
            <p className="home-service-notes">
              Empty cabinet, drawer, and closet interiors are included in move-in / move-out
              cleaning. Oven and refrigerator interiors, interior window glass, carpet shampooing,
              and cabinet interiors on standard or deep cleans are optional add-ons. We do not
              promise a deposit return.
            </p>
          </HomeServices>

          <div className="home-commercial-band">
            <div>
              <h3 className="text-base lg:text-lg">
                Commercial &amp; post-construction cleaning in Fresno, Clovis &amp; Madera
              </h3>
              <p className="text-base lg:text-lg">
                We quote offices, clinics, and post-construction cleanups from your square footage,
                scope, and photos, or a quick site walk when needed. Recurring accounts are
                month-to-month, no long contracts, and we are insured with a COI available on
                request.
              </p>
            </div>
            <div className="home-commercial-actions">
              <Link href="/services/commercial-cleaning" className="home-text-link lg:text-lg">
                Commercial cleaning
              </Link>
              <Link href="/services/post-construction-cleaning" className="home-text-link lg:text-lg">
                Post-construction cleaning
              </Link>
              <Link href="/commercial-quote" className="home-service-book lg:text-lg">
                Request a commercial quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="areas" className="fresno-band" aria-labelledby="home-local-title">
        <div className="fresno-container">
          <div className="fresno-section-head">
            <div>
              <h2 id="home-local-title" className="fresno-h2">
                Where we clean in Fresno, Clovis &amp; Madera
              </h2>
              <p className="fresno-sublead">
                Our crews clean across Fresno and Clovis Monday through Saturday, plus Madera,
                Riverstone, Tesoro Viejo, and Madera Ranchos along Highway 41 and Avenue 12 at the
                same flat rates.
              </p>
            </div>
            <Link href="/service-areas" className="home-text-link lg:text-lg">
              All service areas
            </Link>
          </div>

          <nav className="ns-city-links" aria-label="Fresno, Clovis and Madera cleaning areas">
            {coverageHubs.map((hub) => (
              <Link key={hub.href} href={hub.href} className="lg:text-lg">
                {hub.label}
              </Link>
            ))}
          </nav>

          <div className="mt-8 grid gap-6 border-t border-hairline pt-6 lg:grid-cols-2 lg:items-start">
            <div>
              <h3 className="text-base font-bold text-ink lg:text-lg">Fresno cleaning cost guides</h3>
              <div className="mt-2 flex flex-col items-start gap-1">
                {costGuides.map((guide) => (
                  <Link key={guide.href} href={guide.href} className="home-text-link lg:text-lg">
                    {guide.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-base font-bold text-ink lg:text-lg">Google Business Profile</h3>
              <p className="mt-2 max-w-[54ch] text-base leading-[1.55] text-slate lg:text-lg lg:leading-[1.6]">
                See our active service-area listing, hours, and customer feedback on Google Maps.
              </p>
              <div className="mt-2">
                <a
                  href={business.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="home-text-link lg:text-lg"
                >
                  View our Google Business Profile
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HowItWorks />

      <section id="faq" className="fresno-band" aria-labelledby="home-faq-title">
        <div className="fresno-container">
          <div className="fresno-section-head">
            <h2 id="home-faq-title" className="fresno-h2">
              Common questions before your visit
            </h2>
            <Link href="/checklist" className="home-text-link lg:text-lg">
              See the full checklist
            </Link>
          </div>
          <FaqList faqs={faqs} />
        </div>
      </section>

      <section id="quote" className="ns-moon-haze-stage" aria-labelledby="home-quote-title">
        <div className="relative z-10 mx-auto max-w-[1200px] px-5 md:px-8 lg:px-10">
          <div className="rounded-[14px] border border-hairline bg-paper p-6 text-ink lg:p-8">
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div className="site-copy">
                <p className="ns-kicker">
                  Upfront flat rate, $0 charged today. Free cancel or reschedule up to 24 hours
                  before (50% after).
                </p>
                <h2 id="home-quote-title" className="ns-h2">
                  Book your cleaning online
                </h2>
                <p className="ns-lead">
                  Pick a day that works for you online, or call or text us directly if you have
                  questions about your home. {business.hoursDisplay}.
                </p>
                <div className="mt-4">
                  <HomeQuoteLink className="home-text-link lg:text-lg">
                    Request a custom quote
                  </HomeQuoteLink>
                </div>
              </div>
              <div className="grid gap-3">
                {directBookingUrl ? (
                  <Suspense
                    fallback={
                      <a href={directBookingUrl} className="home-button w-full">
                        Book online at your price
                      </a>
                    }
                  >
                    <BookingPortalLink
                      baseUrl={directBookingUrl}
                      sourcePage="/"
                      ctaLocation="home_closing_band"
                      sessionHome
                      label="Book online at your price"
                      showIcon={false}
                      className="home-button w-full"
                    />
                  </Suspense>
                ) : (
                  <Link href="/book-now" className="home-button w-full">
                    Book online at your price
                  </Link>
                )}
                <a href="#price" className="home-button-secondary w-full">
                  See price calculator
                </a>
                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-1">
                  <a
                    href={business.phoneHref.replace("tel:", "sms:")}
                    className="home-text-link lg:text-lg"
                    data-phone-location="home_quote"
                  >
                    <Icon name="message" />
                    <span>Text us</span>
                  </a>
                  <a
                    href={business.phoneHref}
                    className="home-text-link lg:text-lg"
                    data-phone-location="home_quote_call"
                  >
                    <Icon name="phone" />
                    <span>Call us</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSchema faqs={faqs} />
    </div>
  );
}
