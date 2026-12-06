import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import Link from "next/link";
import CommercialQuoteForm from "@/components/CommercialQuoteForm";
import { business } from "@/lib/business";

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

export default function CommercialQuotePage() {
  return (
    <div className="site-reference">
      <section className="site-form-layout">
        <div className="site-form-heading">
          <nav className="site-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
          </nav>
          <h1>Request commercial cleaning pricing</h1>
          <p>
            Share your workplace or project details. We schedule an on-site walkthrough or photo
            review and send a written scope and proposal before anything starts.
          </p>
          <ul className="mt-6 space-y-3 border-t border-[#E0E4EA] pt-5 text-[16px] leading-[1.55] text-[#111927]">
            <li>Insured with liability insurance; certificate of insurance (COI) available on request.</li>
            <li>Month-to-month terms, no long contracts.</li>
            <li>Written task list, access instructions, and schedule confirmed before start.</li>
          </ul>
          <div className="site-links mt-6">
            <a href={business.phoneHref} className="tabular-nums">
              Call {business.phoneDisplay}
            </a>
          </div>
        </div>
        <div id="quote-form" className="site-form-panel">
          <CommercialQuoteForm
            title="Property and contact details"
            subtitle="No payment or booking with this request."
            source="organic_commercial_quote_page"
          />
        </div>
      </section>

      <section className="site-section site-split site-rule border-t border-[#E0E4EA]">
        <h2>Before a start date</h2>
        <p className="site-intro">
          We confirm the room-by-room task list, building access, exclusions, pricing, and schedule
          in writing before putting a crew on your calendar.
        </p>
      </section>
    </div>
  );
}
