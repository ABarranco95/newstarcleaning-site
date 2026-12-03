import type { Metadata } from "next";
import Image from "next/image";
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
  "For standard maintained homes (from $165), deep cleaning resets (from $235), and vacant move-in or move-out turnovers (from $325) under 3,500 square feet, our online booking calculator shows your exact flat rate immediately and lets you lock an open Monday through Saturday 30-minute arrival window starting two days out with $0 charged today.",
  "Prefer a quick text or phone quote, or pricing a custom estate at 3,500+ square feet? Text or call (559) 785-2822 with your five-digit ZIP code, bedroom and bathroom count, approximate square footage, and if you want inside-oven (+$45), empty-refrigerator (+$35), interior-window (+$6-$9), or carpet-shampooing (+$60/room) extras. If heavy grease, hard-water scale, or remodel dust is involved, attaching two quick kitchen and bathroom photos lets us lock a firm number without guesswork.",
  "Office managers, clinic administrators, property managers, and general contractors can request an on-site walkthrough or photo review through our commercial intake page. Commercial schedules run month-to-month, no long contracts, and New Star Cleaning is liability insured with a certificate of insurance (COI) available on request.",
] as const;

const contactFaqs = [
  {
    question: "Does submitting the quote form on this page charge my card or lock a booking?",
    answer:
      "No. Submitting the assisted quote form sends your home details to our Fresno desk so we can text or call back with your confirmed flat price and open dates. To self-book an arrival window right away, use the online booking button.",
  },
  {
    question: "How do existing clients reschedule, pause, or update a card on file?",
    answer:
      "Use your customer hub link at book.newstarcleaning.com/hub or text (559) 785-2822 at least 24 hours before your scheduled arrival window to move or cancel a visit at no charge (50% fee inside 24 hours).",
  },
  {
    question: "Can property managers or builders request a certificate of insurance (COI)?",
    answer:
      `Yes. New Star Cleaning is liability insured, and a certificate of insurance (COI) is available on request via ${business.email} or during your commercial walkthrough.`,
  },
  {
    question: "What if we have a tight escrow closing inside 48 to 72 hours?",
    answer:
      "Call or text (559) 785-2822 with your property ZIP code, square footage, and handoff deadline so dispatch can check live multi-cleaner crew openings before you commit.",
  },
] as const;

export default function ContactPage() {
  return (
    <div className="site-reference">
      <SiteHero
        eyebrow="Fresno, Clovis & Madera dispatch desk"
        title="Call, text, or request an upfront quote"
        description="Reach our local Fresno dispatch desk directly by phone, text message, or online quote form. We confirm residential pricing, open arrival windows, and commercial walkthroughs across Fresno, Clovis, and Madera."
        visual={
          <figure className="site-hero-photo" data-work-photo="hero">
            <div className="site-hero-photo-frame">
              <Image
                src={homeResultPhotos[0].src}
                alt={homeResultPhotos[0].alt}
                fill
                sizes="(min-width: 1024px) 520px, 348px"
              />
            </div>
          </figure>
        }
        proof={<ProofRow tone="light" />}
        breadcrumbs={[{ label: "New Star", href: "/" }]}
      >
        <div className="grid divide-y divide-hairline rounded-[14px] border border-hairline bg-paper px-5 py-1 text-base lg:text-lg">
          <div className="py-2">
            <MarketPhone
              className="flex min-h-[48px] items-center justify-between gap-3 font-bold text-navy hover:underline"
              location="contact_hero"
            >
              <span>Call dispatch: </span>
            </MarketPhone>
            <p className="pb-2 text-sm text-slate">
              Direct local line for home quotes, short-notice move-outs, and active appointments
            </p>
          </div>

          <div className="py-2">
            <MarketPhone
              text
              className="flex min-h-[48px] items-center justify-between gap-3 font-bold text-navy hover:underline"
              location="contact_hero_text"
            >
              <span>Text our team: </span>
            </MarketPhone>
            <p className="pb-2 text-sm text-slate">
              Text your ZIP code, beds/baths, and target week (or room photos for large homes and buildup)
            </p>
          </div>

          <div className="py-2">
            <a
              href={`mailto:${business.email}`}
              className="flex min-h-[48px] flex-wrap items-center justify-between gap-x-3 gap-y-1 font-bold text-navy hover:underline"
            >
              <span>Email dispatch</span>
              <span className="break-all text-sm font-normal text-slate">
                {business.email}
              </span>
            </a>
            <p className="pb-2 text-sm text-slate">
              For commercial walkthrough packets, COI requests, realtor turnovers, and receipts
            </p>
          </div>

          <div className="py-3">
            <p className="text-sm font-bold text-ink tabular-nums">
              Dispatch hours: {business.hoursDisplay}
            </p>
            <p className="mt-1 text-sm text-slate">
              Closed Sundays; automated outbound messages never run outside 8:00 AM-8:00 PM Pacific
            </p>
          </div>

          {shawEntityLive ? (
            <div className="py-3">
              <p className="text-sm font-bold text-ink">Fresno office</p>
              <p className="mt-1 text-sm text-slate">{shawEntity.formattedAddress}</p>
            </div>
          ) : null}
        </div>
      </SiteHero>

      <section className="site-muted" aria-labelledby="contact-quote-title">
        <div className="site-section site-quote-layout">
          <div className="site-copy">
            <p className="ns-kicker">Assisted quote intake</p>
            <h2 id="contact-quote-title" className="mt-2">
              Fastest way to get an exact price or arrival window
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
          <p className="ns-kicker">Service footprint</p>
          <h2 id="contact-coverage-title" className="mt-2">
            Served Central Valley cities and ZIP codes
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
            <Link href="/commercial-quote">Request a commercial walkthrough</Link>
          </div>
          <MarketBusinessNote />
        </div>
        <GoogleMapEmbed areaName="Fresno, Clovis & Madera" />
      </section>

      <section className="site-muted" aria-labelledby="contact-faq-title">
        <div className="site-section site-split">
          <div>
            <p className="ns-kicker">Common questions</p>
            <h2 id="contact-faq-title" className="mt-2">
              Quotes, rescheduling, and COI requests
            </h2>
            <p className="site-intro">
              Need an answer right away? Call or text{" "}
              <a href={business.phoneHref} className="font-bold text-navy underline underline-offset-4">
                {business.phoneDisplay}
              </a>{" "}
              during Monday through Saturday dispatch hours.
            </p>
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
