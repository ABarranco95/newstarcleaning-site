import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { socialMetadata } from "@/lib/socialMeta";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import GoogleMapEmbed from "@/components/GoogleMapEmbed";
import HomeBookingLink from "@/components/HomeBookingLink";
import HomeQuoteLink from "@/components/HomeQuoteLink";
import Icon from "@/components/Icon";
import { MarketBusinessNote, MarketCoverage } from "@/components/MarketAreas";
import MarketPhone from "@/components/MarketPhone";
import ProofRow from "@/components/ProofRow";
import QuickQuoteForm from "@/components/QuickQuoteForm";
import { ContactSchema } from "@/components/SchemaMarkup";
import SiteHero from "@/components/SiteHero";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { business } from "@/lib/business";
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
        eyebrow="Fresno, Clovis & Madera"
        title="Call, text, or email New Star Cleaning"
        description="Have a question before you book? Reach our local Fresno office directly by phone, text, or email about residential scope, add-ons, or commercial walkthroughs."
        photo={homeResultPhotos[0]}
        proof={<ProofRow tone="light" />}
        breadcrumbs={[{ label: "Home", href: "/" }]}
      >
        <div className="site-actions">
          <MarketPhone className="home-button tabular-nums" location="contact_hero">
            <Icon name="phone" /> Call{" "}
          </MarketPhone>
          <MarketPhone
            text
            className="home-button-secondary tabular-nums"
            location="contact_hero_text"
          >
            <Icon name="message" /> Text{" "}
          </MarketPhone>
        </div>
      </SiteHero>

      <section
        className="border-y border-hairline bg-band-subtle"
        aria-labelledby="contact-ledger-heading"
      >
        <div className="site-section grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <aside className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <h2 id="contact-ledger-heading">Direct office lines and hours</h2>
            <p className="mt-3 text-base leading-relaxed text-slate">
              Fastest response by text or call during dispatch hours. Messages sent after hours are
              answered the next morning starting at 8:00 AM.
            </p>

            <dl className="mt-6 divide-y divide-hairline border-y border-hairline text-base">
              <div className="flex flex-wrap items-baseline justify-between gap-2 py-4">
                <dt className="font-bold text-ink">Call our office</dt>
                <dd>
                  <MarketPhone
                    className="inline-flex min-h-12 items-center font-bold text-primary underline underline-offset-4 tabular-nums hover:text-ink"
                    location="contact_ledger_call"
                  />
                </dd>
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-2 py-4">
                <dt className="font-bold text-ink">Text for a quick reply</dt>
                <dd>
                  <MarketPhone
                    text
                    className="inline-flex min-h-12 items-center font-bold text-primary underline underline-offset-4 tabular-nums hover:text-ink"
                    location="contact_ledger_text"
                  />
                </dd>
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-2 py-4">
                <dt className="font-bold text-ink">Email</dt>
                <dd>
                  <a
                    href={`mailto:${business.email}`}
                    className="inline-flex min-h-12 items-center break-all font-bold text-primary underline underline-offset-4 hover:text-ink"
                  >
                    {business.email}
                  </a>
                </dd>
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-2 py-4">
                <dt className="font-bold text-ink">Dispatch hours</dt>
                <dd className="text-slate tabular-nums">Mon-Sat 8:00 AM to 6:00 PM (Sun closed)</dd>
              </div>

              <div className="py-4">
                <dt className="font-bold text-ink">Active corridors</dt>
                <dd className="mt-1 text-sm leading-relaxed text-slate">
                  Fresno, Clovis, Madera, Woodward Park, Old Fig Garden, Tower District, North
                  Fresno, Copper River, Harlan Ranch, and Tesoro Viejo.
                </dd>
              </div>
            </dl>

            <div className="site-links mt-4">
              <Link href="/checklist" className="home-text-link">
                45-point checklist
              </Link>
              <Link href="/commercial-quote" className="home-text-link">
                Commercial walkthroughs
              </Link>
            </div>
          </aside>

          <div className="lg:col-span-7">
            <QuickQuoteForm
              title="Check your flat-rate price or send a question"
              subtitle="Enter your home size and area to see pricing right here. Submitting a question does not book an appointment."
              source="contact_page"
              directBookingUrl={directBookingUrl}
              compact
            />
          </div>
        </div>
      </section>

      <section className="site-section site-split" aria-labelledby="contact-coverage-heading">
        <div>
          <h2 id="contact-coverage-heading">Where we clean</h2>
          <p className="site-intro">
            <MarketCoverage />
          </p>
          <Link href="/service-areas" className="home-text-link mt-4">
            Explore service areas
          </Link>
          <MarketBusinessNote />
        </div>
        <GoogleMapEmbed areaName="Fresno, Clovis & Madera" />
      </section>

      <section className="ns-moon-haze" aria-labelledby="contact-closing-heading">
        <div className="home-wrap">
          <div className="ns-closing-sheet grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 id="contact-closing-heading">Ready to see your flat rate online?</h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate">
                Compare Standard, Deep Clean, and Empty Move-Out pricing in 60 seconds and pick an
                arrival window with $0 charged today.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <HomeBookingLink placement="footer" />
              <Suspense fallback={null}>
                <HomeQuoteLink className="home-button-secondary">See your price</HomeQuoteLink>
              </Suspense>
            </div>
          </div>
        </div>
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
