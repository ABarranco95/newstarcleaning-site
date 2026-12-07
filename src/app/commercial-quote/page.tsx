import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import CommercialQuoteForm from "@/components/CommercialQuoteForm";
import GoogleRating from "@/components/GoogleRating";
import Icon from "@/components/Icon";
import WorkPhoto from "@/components/WorkPhoto";
import { business } from "@/lib/business";
import { heroSafeRealWorkPhotos, pickHeroSafePhoto } from "@/lib/realWorkPhotos";
import { socialMetadata } from "@/lib/socialMeta";

export const metadata: Metadata = {
  title: { absolute: "Request Commercial Cleaning Pricing | New Star" },
  description:
    "Request a walkthrough for Fresno, Clovis, or Madera office, commercial, or post-construction cleaning. Insured crews, COI on request, month-to-month terms.",
  alternates: { canonical: "/commercial-quote" },
  robots: { index: false, follow: true },
  ...socialMetadata({
    title: "Request Commercial Cleaning Pricing | New Star",
    description:
      "Walkthrough-based proposals for Fresno, Clovis, and Madera office, commercial, and post-construction cleaning.",
    url: "https://newstarcleaning.com/commercial-quote",
  }),
};

const facilityPhoto = pickHeroSafePhoto(heroSafeRealWorkPhotos);

const COMMERCIAL_AUTHORITY_PROOFS = [
  {
    title: "Certificate of insurance (COI) on request",
    detail:
      "Liability insured local Fresno crews, with a certificate of insurance issued before we step onto your workplace or active job site.",
  },
  {
    title: "After-hours, weekend & occupied schedules",
    detail:
      "Evening, early-morning, and Saturday windows coordinated around your team, alarm codes, building keys, or trade handoff dates.",
  },
  {
    title: "Month-to-month terms, zero lock-in contracts",
    detail:
      "Written room-by-room task list, explicit exclusions, and flat pricing confirmed upfront before any start date.",
  },
] as const;

const SCOPING_STEPS = [
  {
    step: "01",
    title: "Share facility size & timing",
    detail:
      "Select your property type, approximate square footage, cleaning cadence or handoff deadline, and priority zones.",
  },
  {
    step: "02",
    title: "Walkthrough or floor-plan review",
    detail:
      "We walk active offices, clinics, and retail spaces in person, or review plans and site photos first for straightforward build handoffs.",
  },
  {
    step: "03",
    title: "Written scope & flat-rate proposal",
    detail:
      "Receive a clear written task list, access protocol, and flat pricing with month-to-month flexibility before scheduling a crew.",
  },
] as const;

export default function CommercialQuotePage() {
  return (
    <div className="site-reference">
      <section className="border-b border-hairline bg-band-subtle text-ink">
        <div className="home-wrap py-10 sm:py-14 lg:py-20">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="min-w-0 lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <nav className="site-breadcrumbs" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <Link href="/services">Services</Link>
              </nav>

              <h1>Request commercial cleaning pricing</h1>

              <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-slate">
                <GoogleRating />
                <span aria-hidden="true" className="h-3.5 w-px bg-hairline" />
                <span className="font-bold text-ink">Insured, COI on Request</span>
              </div>

              <p className="mt-4 text-base leading-relaxed text-slate lg:text-lg">
                Share your workplace or post-construction project details. We schedule an on-site
                walkthrough or photo review and send a written scope and flat-rate proposal before
                anything starts.
              </p>

              <div className="mt-6">
                <WorkPhoto photo={facilityPhoto} hero />
              </div>

              <dl className="mt-6 divide-y divide-hairline border-y border-hairline">
                {COMMERCIAL_AUTHORITY_PROOFS.map((item) => (
                  <div key={item.title} className="py-3.5">
                    <dt className="flex items-center gap-2 text-base font-bold text-ink">
                      <Icon name="check" className="h-4 w-4 shrink-0 text-primary" />
                      <span>{item.title}</span>
                    </dt>
                    <dd className="mt-1 pl-6 text-sm leading-relaxed text-slate">{item.detail}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                  <a
                    href={business.phoneHref}
                    data-phone-location="commercial_quote_sidebar"
                    className="inline-flex min-h-12 items-center gap-2 text-base font-bold text-primary tabular-nums underline-offset-4 hover:underline"
                  >
                    <Icon name="phone" className="h-4.5 w-4.5 shrink-0" />
                    <span>Call {business.phoneDisplay}</span>
                  </a>
                  <a
                    href={business.phoneHref.replace("tel:", "sms:")}
                    data-phone-location="commercial_quote_sidebar_sms"
                    className="inline-flex min-h-12 items-center gap-1.5 text-sm font-bold text-primary underline underline-offset-4 hover:text-ink"
                  >
                    <Icon name="message" className="h-4 w-4 shrink-0" />
                    <span>Text us</span>
                  </a>
                </div>
                <span className="text-sm text-slate tabular-nums">{business.hoursDisplay}</span>
              </div>
            </div>

            <div id="quote-form" className="site-form-panel min-w-0 lg:col-span-7">
              <CommercialQuoteForm
                title="Property and contact details"
                subtitle="No payment or booking with this request. Written scope and proposal confirmed before start."
                source="organic_commercial_quote_page"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper text-ink">
        <div className="home-wrap py-14 lg:py-20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2>Before a start date</h2>
              <p className="site-intro">
                We confirm the room-by-room task list, building access, exclusions, pricing, and
                schedule in writing before putting a crew on your calendar.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-bold">
              <Link
                href="/services/commercial-cleaning"
                className="inline-flex min-h-11 items-center text-primary underline underline-offset-4 hover:text-ink"
              >
                Office &amp; commercial scope
              </Link>
              <Link
                href="/services/post-construction-cleaning"
                className="inline-flex min-h-11 items-center text-primary underline underline-offset-4 hover:text-ink"
              >
                Post-construction scope
              </Link>
            </div>
          </div>

          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {SCOPING_STEPS.map((item) => (
              <li key={item.step} className="border-t border-hairline pt-5">
                <span className="block text-sm font-bold text-primary tabular-nums">
                  {item.step}
                </span>
                <h3 className="mt-2 text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-slate">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: business.siteUrl },
          { name: "Services", url: `${business.siteUrl}/services` },
          {
            name: "Request Commercial Cleaning Pricing",
            url: `${business.siteUrl}/commercial-quote`,
          },
        ]}
      />
    </div>
  );
}
