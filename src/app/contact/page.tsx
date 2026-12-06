import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import Link from "next/link";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import GoogleMapEmbed from "@/components/GoogleMapEmbed";
import MarketPhone from "@/components/MarketPhone";
import ProofRow from "@/components/ProofRow";
import QuickQuoteForm from "@/components/QuickQuoteForm";
import SiteHero from "@/components/SiteHero";
import { ContactSchema } from "@/components/SchemaMarkup";
import { MarketCoverage, MarketBusinessNote } from "@/components/MarketAreas";
import { business } from "@/lib/business";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { homeResultPhotos } from "@/lib/realWorkPhotos";

const directBookingUrl = resolveDirectBookingUrl();

const description =
  "Call or text (559) 785-2822 or email New Star Cleaning for upfront house cleaning quotes in Fresno, Clovis & Madera. Open Mon-Sat 8am to 6pm.";

export const metadata: Metadata = {
  title: { absolute: "Contact New Star Cleaning | Fresno, Clovis & Madera" },
  description,
  alternates: { canonical: "/contact" },
  ...socialMetadata({
    title: "Contact New Star Cleaning | Fresno, Clovis & Madera",
    description,
    url: "https://newstarcleaning.com/contact",
  }),
};

export default function ContactPage() {
  return (
    <div className="site-reference">
      <SiteHero
        title="Call, text, or email New Star Cleaning"
        description="Have a question before you book? Call, text, or email our Fresno office about your home, scope, or commercial walkthrough."
        photo={homeResultPhotos[0]}
        proof={<ProofRow tone="light" />}
        breadcrumbs={[{ label: "Home", href: "/" }]}
      >
        <div className="grid divide-y divide-[#E0E4EA] rounded-[var(--radius-lg,14px)] border border-[#E0E4EA] bg-[#FFFFFF] px-5 py-1 text-[16px] font-bold">
          <MarketPhone
            className="flex min-h-[52px] items-center gap-2 text-[#0E2A4D] tabular-nums hover:underline"
            location="contact_hero"
          >
            Call{" "}
          </MarketPhone>
          <MarketPhone
            text
            className="flex min-h-[52px] items-center gap-2 text-[#0E2A4D] tabular-nums hover:underline"
            location="contact_hero_text"
          >
            Text{" "}
          </MarketPhone>
          <a
            href={`mailto:${business.email}`}
            className="flex min-h-[52px] flex-wrap items-center gap-x-3 gap-y-1 py-3 text-[#0E2A4D] hover:underline"
          >
            <span>Email New Star</span>
            <span className="break-all text-[15px] font-normal text-[#525D6E]">
              {business.email}
            </span>
          </a>
          <p className="py-4 text-[14px] font-normal leading-[1.45] text-[#525D6E] tabular-nums">
            Mon-Sat 8:00 AM to 6:00 PM, Sun closed
          </p>
        </div>
      </SiteHero>

      <section className="site-muted border-y border-[#E0E4EA] bg-[#F1F3F5]">
        <div className="site-section site-quote-layout">
          <div>
            <p className="text-[14px] font-normal text-[#525D6E]">Upfront pricing</p>
            <h2 className="mt-2">Tell us about your home</h2>
            <p className="site-intro">
              Enter your ZIP code to see your price right here. Submitting this form does not book
              an appointment.
            </p>
          </div>
          <QuickQuoteForm
            title="Tell us about your home"
            subtitle="We help with scope and pricing. This form does not book an appointment."
            source="contact_page"
            directBookingUrl={directBookingUrl}
            compact
          />
        </div>
      </section>

      <section className="site-section site-split">
        <div>
          <p className="text-[14px] font-normal text-[#525D6E]">Service areas</p>
          <h2 className="mt-2">Where we clean</h2>
          <p className="site-intro">
            <MarketCoverage />
          </p>
          <Link href="/service-areas" className="home-text-link mt-4">
            Check your area
          </Link>
          <MarketBusinessNote />
        </div>
        <GoogleMapEmbed areaName="Fresno, Clovis & Madera" />
      </section>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: business.siteUrl },
          { name: "Contact", url: `${business.siteUrl}/contact` },
        ]}
      />
      <ContactSchema />
    </div>
  );
}
