import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import BookingPortalLink from "@/components/BookingPortalLink";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FaqList from "@/components/FaqList";
import GoogleRating from "@/components/GoogleRating";
import Icon from "@/components/Icon";
import PricePicker from "@/components/PricePicker";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
import SectionActionPair from "@/components/SectionActionPair";
import SiteHero from "@/components/SiteHero";
import WorkPhoto from "@/components/WorkPhoto";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { business, businessAreaServed } from "@/lib/business";
import { googleReviews } from "@/lib/googleReviews";
import { bathroomResultPhotos, homeResultPhotos } from "@/lib/realWorkPhotos";
import { socialMetadata } from "@/lib/socialMeta";

const PAGE_URL = `${business.siteUrl}/airbnb-cleaning-fresno`;
const PAGE_TITLE = "Airbnb & Rental Turnover Cleaning Fresno, CA | New Star";
const PAGE_DESCRIPTION =
  "Reliable Airbnb, VRBO, and furnished mid-term rental turnover cleaning in Fresno and Clovis from $165. Kitchen, bath, staging check, and photo notes.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/airbnb-cleaning-fresno" },
  ...socialMetadata({
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
  }),
};

const airbnbReviews = ["merle-f", "miranda-g", "daumdatta"].map(
  (id) => googleReviews.find((review) => review.id === id)!,
);

const hostPropertyTypes = [
  {
    area: "Tower District historic bungalows",
    detail:
      "Vintage Craftsman homes and duplex units hosting weekend dining, theater, and campus visitors. Careful cleaning around older hardwood, original tile, and narrow street parking with lockbox entry.",
  },
  {
    area: "Fig Garden & Old Town Clovis guest houses",
    detail:
      "Detached backyard casitas, ADUs, and quiet studio suites. Focused attention on tracked patio dust, outdoor-entry thresholds, glass shower doors, and compact kitchenette reset between stays.",
  },
  {
    area: "Woodward Park & North Fresno family rentals",
    detail:
      "Three- and four-bedroom Yosemite-corridor listings along Highway 41. Full sanitization across multi-bath layouts, large dining islands, and high-traffic family living areas.",
  },
  {
    area: "30-to-90-day medical & travel-nurse housing",
    detail:
      "Mid-term furnished rentals near Saint Agnes Medical Center, Community Regional Medical Center, and Clovis Community Medical Center. Deep Clean and Move-Out resets between clinician contracts restore ovens, refrigerators, baseboards, and bath glass.",
  },
];

const turnoverChecklist = [
  "Confirmed arrival windows Monday through Saturday (8am-6pm) coordinated with smart-lock or lockbox access",
  "Hair-free bathroom sanitization: toilets, vanities, mirrors, shower glass, tubs, and chrome fixtures wiped dry",
  "Kitchen and coffee-station reset: counters, stovetop, sink, microwave interior, fridge and dishwasher exteriors",
  "HEPA-grade floor vacuuming, damp mopping, reachable dry blind dusting, and accessible trash emptied",
  "Guest-ready visual check: check drawers and closets for forgotten guest items, verify lights and locks on exit",
  "Prompt text notice if the crew observes property damage, missing fixtures, or low host-supplied paper goods",
];

const scopeBoundaries = [
  "Off-site laundry and linen washing are not included. Unless specifically pre-arranged on-site in writing within a single visit window, hosts handle linen laundering or stage clean backup sets separately.",
  "Bed making, dishwashing, loading dishwashers, and guest-item packing are outside standard cleaning scope unless confirmed in writing prior to arrival.",
  "For 30-to-90-day mid-term medical turnovers, add Inside Refrigerator ($35), Inside Oven ($45), or Interior Windows and Tracks ($9/window) directly to your booking.",
  "Supplies, color-coded microfiber cloths, HEPA vacuums, and liability insurance (with COI available on request) are included on every visit.",
];

const airbnbFaqs = [
  {
    question: "Do you wash linens, run laundry, or make beds on Airbnb turnovers?",
    answer:
      "New Star Cleaning does not provide off-site laundry or linen washing, and bed making or dishwashing are not part of standard cleaning unless pre-arranged on-site in writing within a single visit window. Most Fresno and Clovis hosts keep staged spare linen sets or use a separate linen runner so our crew puts 100% of the appointment into kitchen, bath, and floor sanitization.",
  },
  {
    question: "How reliable are arrival windows between guest checkout and check-in?",
    answer:
      "We operate Monday through Saturday from 8am to 6pm and confirm your arrival window ahead of time. Share smart-lock PINs, lockbox codes, and checkout timing when booking so we can route your turnover accurately. Because Sunday is outside standard hours, weekend hosts typically book Monday morning or Saturday turnovers.",
  },
  {
    question: "What tier should I book for a 30-to-90-day travel-nurse rental turnover?",
    answer:
      "Between short weekend stays in well-kept units, a Standard clean (from $165) resets kitchens, bathrooms, and floors cleanly. Between 30-to-90-day medical stays near Saint Agnes, Community Regional, or Clovis Community, hosts typically choose a Deep Clean (from $235) plus Inside Fridge ($35) and Inside Oven ($45) to clear longer-stay buildup.",
  },
  {
    question: "Will your crew notify me about guest damage or low supplies?",
    answer:
      "Yes. While cleaning, our crew performs a visual sweep for forgotten guest items, visible damage, or depleted host-supplied paper goods and texts your contact number right away if anything needs attention before the next arrival.",
  },
  {
    question: "Can co-hosts or property managers receive a certificate of insurance (COI)?",
    answer:
      "Yes. New Star Cleaning carries liability insurance and provides a certificate of insurance (COI) on request for property managers, co-hosts, and multi-unit rental operators in Fresno and Clovis.",
  },
];

const airbnbLinks = [
  { href: "/pricing", label: "2026 flat-rate pricing matrix" },
  { href: "/services/standard-cleaning", label: "Standard turnover scope" },
  { href: "/services/deep-cleaning", label: "Deep Clean between mid-term stays" },
  { href: "/services/move-out-cleaning", label: "Empty-property Move-Out clean" },
  { href: "/apartment-cleaning-fresno", label: "Apartment & condo cleaning" },
  { href: "/maid-service-fresno", label: "Recurring maid service" },
  { href: "/cleaning-services-fresno", label: "Fresno service area" },
  { href: "/cleaning-services-clovis", label: "Clovis service area" },
  { href: "/checklist", label: "Full 45-point cleaning checklist" },
];

export default function AirbnbCleaningFresnoPage() {
  const directBookingUrl = resolveDirectBookingUrl();
  const closingPhoto = homeResultPhotos[0];

  return (
    <div className="site-reference">
      {/* Section 1: Hero + Bedroom Real-Work Photo + PricePicker */}
      <SiteHero
        title="Airbnb and rental turnover cleaning in Fresno and Clovis"
        description="Dependable turnover cleaning for short-term vacation listings and 30-to-90-day furnished medical rentals across Fresno and Clovis. Hair-free bathrooms, sanitized kitchens, staging checks, and clear scope boundaries."
        photo={homeResultPhotos[2]}
        proof={<ProofRow tone="light" />}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Fresno", href: "/cleaning-services-fresno" },
        ]}
      >
        <PricePicker
          id="price"
          source="organic_airbnb_fresno_price"
          leadSource="organic_airbnb_fresno"
          defaultCity="Fresno"
          directBookingUrl={directBookingUrl}
          quoteHref="#price"
        />
      </SiteHero>

      {/* Section 2: Verbatim Google Reviews */}
      <section aria-labelledby="airbnb-reviews-title">
        <div className="site-section">
          <div className="ns-section-head">
            <h2 id="airbnb-reviews-title" className="ns-h2">
              Trusted by local property owners across Fresno and Clovis
            </h2>
            <GoogleRating prominent />
          </div>
          <ReviewCards reviews={airbnbReviews} lead />
          <SectionActionPair
            ctaLocation="airbnb_reviews"
            phoneLocation="airbnb_reviews"
            note="Insured crews with COI available on request for hosts, co-hosts, and property managers."
          />
        </div>
      </section>

      {/* Section 3: Short-Term & Mid-Term Rental Corridors */}
      <section
        className="border-y border-hairline bg-band-subtle"
        aria-labelledby="airbnb-corridors-title"
      >
        <div className="site-section">
          <div className="site-copy">
            <h2 id="airbnb-corridors-title" className="ns-h2">
              Short-term and furnished medical rentals we turn over
            </h2>
            <p className="site-intro">
              Whether you host weekend travelers heading to Yosemite or clinicians on 13-week
              hospital assignments, your listing stays booked when bathrooms, kitchens, and floors
              pass close guest inspection every stay.
            </p>
          </div>

          <div className="mt-8 grid gap-x-10 gap-y-8 border-t border-hairline pt-8 md:grid-cols-2">
            {hostPropertyTypes.map((item) => (
              <article key={item.area} className="min-w-0">
                <h3 className="text-lg font-bold text-ink">{item.area}</h3>
                <p className="mt-2 text-base leading-relaxed text-slate">{item.detail}</p>
              </article>
            ))}
          </div>

          <SectionActionPair
            ctaLocation="airbnb_corridors"
            phoneLocation="airbnb_corridors"
            note="Serving Fresno, Clovis, and Madera hosts Mon-Sat 8am-6pm with flat-rate pricing."
          />
        </div>
      </section>

      {/* Section 4: Turnover Protocol & Sticky Visual / Add-On Ledger */}
      <section aria-labelledby="airbnb-protocol-title">
        <div className="site-section">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="min-w-0 lg:col-span-7">
              <h2 id="airbnb-protocol-title" className="ns-h2">
                Turnover cleaning standards and clear scope boundaries
              </h2>
              <p className="site-intro">
                Hosts need two things from a cleaning partner: dependable arrival windows and zero
                confusion over what the crew handles on site. Here is exactly what our team delivers
                and what stays with the host.
              </p>

              <div className="mt-8 border-t border-hairline pt-6">
                <h3 className="text-lg font-bold text-ink">
                  Included on every rental turnover
                </h3>
                <ul className="site-list">
                  {turnoverChecklist.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-hairline pt-6">
                <h3 className="text-lg font-bold text-ink">
                  Honest boundaries on laundry, linens, and dishes
                </h3>
                <ul className="site-list">
                  {scopeBoundaries.map((boundary) => (
                    <li key={boundary}>{boundary}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="min-w-0 space-y-6 lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <WorkPhoto photo={bathroomResultPhotos[2]} />
              <div className="border-t border-hairline pt-5">
                <h3 className="text-lg font-bold text-ink">
                  Mid-term reset add-ons
                </h3>
                <p className="mt-2 text-base leading-relaxed text-slate tabular-nums">
                  Rotating out a 60-day or 90-day tenant? Add Inside Refrigerator ($35), Inside Oven
                  ($45), Interior Windows and Tracks ($9/window), or Carpet Shampooing ($60/room)
                  without switching vendors.
                </p>
                <div className="mt-3">
                  <Link href="/pricing" className="home-text-link">
                    View the full 2026 add-on price list
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <SectionActionPair
            ctaLocation="airbnb_protocol"
            phoneLocation="airbnb_protocol"
            note="If a scoped item is missed before check-in, let us know within 24 hours to make it right at no charge."
          />
        </div>
      </section>

      {/* Section 5: Sticky Internal Silo Links + Host FAQs */}
      <section
        className="border-t border-hairline bg-band-subtle"
        aria-labelledby="airbnb-faq-title"
      >
        <div className="site-section site-split">
          <div className="site-copy lg:sticky lg:top-28 lg:self-start">
            <h2 id="airbnb-faq-title" className="ns-h2">
              Questions from Fresno and Clovis rental hosts
            </h2>
            <p className="site-intro">
              Direct answers on linen scope, arrival timing, mid-term medical turnovers, damage
              reporting, and commercial documentation.
            </p>
            <div className="mt-8 border-t border-hairline pt-6">
              <h3 className="text-lg font-bold text-ink">
                Explore pricing and related services
              </h3>
              <div className="site-links">
                {airbnbLinks.map((item) => (
                  <Link key={item.href} href={item.href} className="home-text-link">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div>
            <FaqList faqs={airbnbFaqs} />
          </div>
        </div>
      </section>

      {/* Closing Stage: Signature Horizon Mat framing crisp #FFFFFF sheet */}
      <section className="ns-moon-haze" aria-labelledby="airbnb-closing-title">
        <div className="home-wrap">
          <div className="ns-closing-sheet">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="min-w-0 lg:col-span-7">
                <h2 id="airbnb-closing-title" className="ns-h2">
                  Schedule your next Fresno or Clovis rental turnover
                </h2>
                <p className="mt-4 max-w-prose text-lg leading-relaxed text-slate">
                  Lock in your flat-rate turnover window online with smart-lock access notes and $0
                  charged today, or call our local team to coordinate multi-unit or mid-term medical
                  rental schedules.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {directBookingUrl ? (
                    <Suspense
                      fallback={
                        <a href="#price" className="btn btn-primary">
                          See your price &amp; book
                        </a>
                      }
                    >
                      <BookingPortalLink
                        baseUrl={directBookingUrl}
                        city="Fresno"
                        sourcePage="/airbnb-cleaning-fresno"
                        ctaLocation="airbnb_closing_moon_haze"
                        label="Book rental turnover"
                        showIcon={false}
                        className="btn btn-primary"
                      />
                    </Suspense>
                  ) : (
                    <Link href="/book-now?city=Fresno" className="btn btn-primary">
                      Book rental turnover
                    </Link>
                  )}
                  <a
                    href={business.phoneHref}
                    data-phone-location="airbnb_closing_moon_haze"
                    className="btn btn-outline tabular-nums"
                  >
                    <Icon name="phone" />
                    <span>{business.phoneDisplay}</span>
                  </a>
                </div>
              </div>
              <div className="min-w-0 lg:col-span-5">
                <figure className="m-0 min-w-0" data-work-photo="detail">
                  <div className="relative aspect-4/3 overflow-hidden rounded-lg bg-band-subtle">
                    <Image
                      src={closingPhoto.src}
                      alt={closingPhoto.alt}
                      fill
                      loading="lazy"
                      decoding="async"
                      sizes="(min-width: 1024px) 480px, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="ns-sr">{closingPhoto.caption}</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: business.siteUrl },
          { name: "Fresno", url: `${business.siteUrl}/cleaning-services-fresno` },
          { name: "Airbnb & Rental Turnover Cleaning", url: PAGE_URL },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${PAGE_URL}#service`,
            url: PAGE_URL,
            name: "Airbnb and Furnished Rental Turnover Cleaning in Fresno and Clovis, CA",
            serviceType: "Vacation Rental Turnover Cleaning",
            description: PAGE_DESCRIPTION,
            provider: { "@id": `${business.siteUrl}/#localbusiness` },
            areaServed: businessAreaServed,
            offers: {
              "@type": "Offer",
              url: PAGE_URL,
              priceCurrency: "USD",
              priceSpecification: {
                "@type": "PriceSpecification",
                minPrice: 165,
                priceCurrency: "USD",
              },
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: airbnbFaqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }),
        }}
      />
    </div>
  );
}
