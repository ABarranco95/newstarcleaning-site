import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { business } from "@/lib/business";
import { socialMetadata } from "@/lib/socialMeta";
import SmsOptInForm from "./SmsOptInForm";

const renderedTitle = "SMS Text Message Opt-In & Preferences | New Star Cleaning";
const metaDescription =
  "Opt in to receive appointment confirmations, arrival reminders, and quote text messages from New Star Cleaning at (559) 785-2822. Reply STOP anytime.";

export const metadata: Metadata = {
  title: { absolute: renderedTitle },
  description: metaDescription,
  alternates: { canonical: "/sms-opt-in" },
  robots: { index: false, follow: false },
  ...socialMetadata({
    title: renderedTitle,
    description: metaDescription,
    url: `${business.siteUrl}/sms-opt-in`,
  }),
};

export default function SmsOptIn() {
  return (
    <div className="site-reference">
      <div className="mx-auto max-w-[1200px] px-5 pt-4 md:px-8 lg:px-10 lg:pt-8">
        <nav className="site-breadcrumbs mb-0" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-current="page">SMS Opt-In</span>
        </nav>
      </div>
      <section className="site-form-layout !pt-2 !gap-5 lg:!pt-6 lg:!gap-x-16 lg:!gap-y-6">
        <div className="site-form-heading">
          <h1>Appointment and quote text updates</h1>
          <p>
            Sign up for appointment confirmations, arrival reminders, and quote texts from
            our team across Fresno, Clovis, and Madera. Reply STOP anytime to opt out.
          </p>
        </div>

        <div className="site-form-panel">
          <h2>Get text updates on your phone</h2>
          <div className="mt-4">
            <SmsOptInForm />
          </div>
        </div>

        <div className="site-form-aside">
          <p className="border-t border-hairline pt-4 text-sm leading-relaxed text-slate">
            For help with text messages, reply <strong className="text-ink">HELP</strong> or
            reach our Fresno team at{" "}
            <a
              href={business.phoneHref}
              className="inline-flex min-h-[44px] items-center font-bold text-navy underline underline-offset-4 tabular-nums"
            >
              {business.phoneDisplay}
            </a>{" "}
            or{" "}
            <a
              href={`mailto:${business.email}`}
              className="inline-flex min-h-[44px] items-center font-bold text-navy underline underline-offset-4 break-all"
            >
              {business.email}
            </a>
            .
          </p>
        </div>
      </section>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: business.siteUrl },
          { name: "SMS Opt-In", url: `${business.siteUrl}/sms-opt-in` },
        ]}
      />
    </div>
  );
}
