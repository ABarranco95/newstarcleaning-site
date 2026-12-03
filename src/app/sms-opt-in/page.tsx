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
      <section className="site-form-layout">
        <div className="site-form-heading">
          <nav className="site-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-current="page">SMS Opt-In</span>
          </nav>
          <h1>Text updates, if you want them</h1>
          <p>
            Opt in for appointment confirmations, arrival reminders, and quote updates from
            New Star Cleaning across Fresno, Clovis, and Madera. You can stop messages at
            any time by replying STOP.
          </p>
        </div>

        <div className="site-form-panel">
          <h2>Opt in to SMS notifications</h2>
          <div className="mt-6">
            <SmsOptInForm />
          </div>
          <div className="site-rule mt-6 pt-6">
            <p className="text-sm leading-relaxed text-slate">
              By submitting this form, you expressly consent to receive recurring automated
              text messages from New Star Cleaning at the phone number you provide. Message
              frequency varies (typically 1-4 messages per service interaction). Message and
              data rates may apply. Consent is not required to purchase goods or services.
              You can opt out at any time by replying STOP. For help, reply HELP or contact
              us using the links below.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <a
                href={`mailto:${business.email}`}
                className="inline-flex min-h-[44px] min-w-[44px] items-center font-bold text-navy underline underline-offset-4"
              >
                {business.email}
              </a>
              <a
                href={business.phoneHref}
                className="inline-flex min-h-[44px] min-w-[44px] items-center font-bold text-navy underline underline-offset-4 tabular-nums"
              >
                {business.phoneDisplay}
              </a>
              <Link
                href="/privacy"
                className="inline-flex min-h-[44px] min-w-[44px] items-center font-bold text-navy underline underline-offset-4"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="inline-flex min-h-[44px] min-w-[44px] items-center font-bold text-navy underline underline-offset-4"
              >
                Terms of Service
              </Link>
            </div>
          </div>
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
