import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FaqList from "@/components/FaqList";
import GoogleMapEmbed from "@/components/GoogleMapEmbed";
import { MarketBusinessNote } from "@/components/MarketAreas";
import MarketPhone from "@/components/MarketPhone";
import ProofRow from "@/components/ProofRow";
import QuickQuoteForm from "@/components/QuickQuoteForm";
import { ContactSchema } from "@/components/SchemaMarkup";
import SiteHero from "@/components/SiteHero";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { business, shawEntity, shawEntityLive } from "@/lib/business";
import { homeResultPhotos } from "@/lib/realWorkPhotos";
import { socialMetadata } from "@/lib/socialMeta";

const directBookingUrl = resolveDirectBookingUrl();

const renderedTitle = "Contact New Star Cleaning | Fresno, Clovis & Madera, CA";
const metaDescription =
  "Call or text (559) 785-2822 or request an upfront cleaning quote across Fresno, Clovis, and Madera. Open Monday-Friday 8am-6pm and Saturday 8am-5pm.";

export const metadata: Metadata = {
  title: { absolute: renderedTitle },
  description: metaDescription,
  alternates: { canonical: "/contact" },
  ...socialMetadata({
    title: renderedTitle,
    description: metaDescription,
    url: `${business.siteUrl}/contact`,
  }),
};

const dispatchProse = [
  "For standard maintained homes (from $165), deep cleaning resets (from $235), and vacant move-in or move-out turnovers (from $325) under 3,500 square feet, our online booking calculator shows your exact flat rate immediately and lets you lock an open Monday through Saturday 30-minute arrival window starting two days out with $0 charged today. Free cancel or reschedule up to 24 hours before (50% after).",
  "If you want a quote by text or phone, or if your home is 3,500 square feet or larger, text or call (559) 785-2822 with your ZIP code, bedrooms, bathrooms, and approximate square footage. Let us know if you want inside-oven (+$45), empty-refrigerator (+$35), interior-window (+$6 to +$9), or carpet-shampooing (+$60/room) add-ons, and send a couple of kitchen or bathroom photos if there is heavy buildup.",
  "For offices, clinics, rental turnovers, and post-construction jobs, send your property details through our commercial quote page or call us to set up a walkthrough. Commercial service runs month-to-month with no long contracts, and we are insured with a certificate of insurance (COI) available on request.",
] as const;

const contactFaqs = [
  {
    question: "Does submitting the quote form on this page charge my card or lock a booking?",
    answer:
      "No. Submitting the quote form sends your home details to our local team in Fresno so we can text or call back with your confirmed flat price and open dates. To book an arrival window right away, use the online booking page.",
  },
  {
    question: "How do existing clients reschedule, pause, or update a card on file?",
    answer:
      "Use your customer hub link at book.newstarcleaning.com/hub or text (559) 785-2822 at least 24 hours before your scheduled arrival window to move or cancel a visit at no charge (50% fee inside 24 hours).",
  },
  {
    question: "Can property managers or builders request a certificate of insurance (COI)?",
    answer:
      `Yes. New Star Cleaning is insured, and we can send a certificate of insurance (COI) on request by email at ${business.email} or with your commercial quote.`,
  },
  {
    question: "What if we have a tight escrow closing inside 48 to 72 hours?",
    answer:
      "Call or text (559) 785-2822 with your ZIP code, square footage, and handoff deadline so we can check open crew times before you book.",
  },
] as const;

export default function ContactPage() {
  return (
    <div className="site-reference">
      <SiteHero
        eyebrow="Fresno, Clovis & Madera"
        title="Call, text, or request an upfront quote"
        description="Call or text our team in Fresno, or send your home details online for a flat-rate quote. We handle residential cleanings, empty move-outs, and commercial quotes across Fresno, Clovis, and Madera."
        photo={homeResultPhotos[0]}
        proof={<ProofRow tone="light" />}
        breadcrumbs={[{ label: "New Star", href: "/" }]}
      >
        <div className="grid divide-y divide-hairline rounded-[14px] border border-hairline bg-paper px-4 py-0.5 text-base sm:px-5 sm:py-1 lg:text-lg">
          <div className="py-1.5 sm:py-2">
            <MarketPhone
              className="flex min-h-[44px] min-w-[44px] items-center justify-between gap-3 font-bold text-navy hover:underline"
              location="contact_hero"
            >
              <span>Call us</span>
            </MarketPhone>
            <p className="pb-1.5 text-sm text-slate sm:pb-2">
              Direct local line for home quotes, short-notice move-outs, and active appointments
            </p>
          </div>

          <div className="py-1.5 sm:py-2">
            <MarketPhone
              text
              className="flex min-h-[44px] min-w-[44px] items-center justify-between gap-3 font-bold text-navy hover:underline"
              location="contact_hero_text"
            >
              <span>Text us</span>
            </MarketPhone>
            <p className="pb-1.5 text-sm text-slate sm:pb-2">
              Text your ZIP code, beds/baths, and target week (or room photos for large homes and buildup)
            </p>
          </div>

          <div className="py-1.5 sm:py-2">
            <a
              href={`mailto:${business.email}`}
              className="flex min-h-[44px] min-w-[44px] flex-wrap items-center justify-between gap-x-3 gap-y-1 font-bold text-navy hover:underline"
            >
              <span>Email us</span>
              <span className="break-all text-sm font-normal text-slate">
                {business.email}
              </span>
            </a>
            <p className="pb-1.5 text-sm text-slate sm:pb-2">
              For commercial quotes, COI requests, realtor turnovers, and receipts
            </p>
          </div>

          <div className="py-2.5 sm:py-3">
            <p className="text-sm font-bold text-ink tabular-nums">
              Hours: {business.hoursDisplay}
            </p>
            <p className="mt-1 text-sm text-slate">
              Closed Sundays. If you text or email after hours, we reply the next business morning.
            </p>
          </div>

          {shawEntityLive ? (
            <div className="py-2.5 sm:py-3">
              <p className="text-sm font-bold text-ink">Fresno office</p>
              <p className="mt-1 text-sm text-slate">{shawEntity.formattedAddress}</p>
            </div>
          ) : null}
        </div>
      </SiteHero>

      <section className="site-muted" aria-labelledby="contact-quote-title">
        <div className="site-section site-quote-layout">
          <div className="site-copy">
            <h2 id="contact-quote-title">
              Get an exact price or open arrival window
            </h2>
            <div className="site-area-prose mt-4">
              {dispatchProse.map((paragraph) => (
                <p key={paragraph} className="text-slate">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <QuickQuoteForm
            title="Tell us about your home"
            subtitle="Enter your ZIP and home size for your upfront price. Submitting this form does not charge your card or auto-book."
            source="contact_page"
            directBookingUrl={directBookingUrl}
            compact
          />
        </div>
      </section>

      <section className="site-section site-split" aria-labelledby="contact-coverage-title">
        <div>
          <h2 id="contact-coverage-title">
            Served Fresno, Clovis, and Madera ZIP codes
          </h2>
          <p className="site-intro">
            We serve Fresno (93711, 93720, 93727, 93728, 93730, and central blocks including
            Woodward Park, Copper River, Old Fig Garden, Palm Bluffs, Sunnyside, and Tower
            District), Clovis (93611, 93612, 93619 including Old Town, Harlan Ranch, Loma
            Vista, Heritage Grove, and Quail Lake), and Madera (93636 and 93637 including
            Tesoro Viejo, Riverstone, Madera Ranchos, Parkwood, and Downtown Madera).
          </p>
          <div className="site-links">
            <Link href="/service-areas">Check all served cities &amp; neighborhoods</Link>
            <Link href="/commercial-quote">Request a commercial quote</Link>
          </div>
          <MarketBusinessNote />
        </div>
        <GoogleMapEmbed areaName="Fresno, Clovis & Madera" />
      </section>

      <section className="site-muted" aria-labelledby="contact-faq-title">
        <div className="site-section site-split">
          <div>
            <h2 id="contact-faq-title">
              Quotes, rescheduling, and COI requests
            </h2>
            <p className="site-intro">
              For a quick answer, call or text us Monday through Saturday during business
              hours.
            </p>
            <MarketPhone className="site-hero-phone mt-4" location="contact_faq" />
          </div>
          <FaqList faqs={[...contactFaqs]} />
        </div>
      </section>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: business.siteUrl },
          { name: "Contact", url: `${business.siteUrl}/contact` },
        ]}
      />
      <ContactSchema />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: contactFaqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }),
        }}
      />
    </div>
  );
}
