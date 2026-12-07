import type { Metadata } from "next";
import Link from "next/link";
import { socialMetadata } from "@/lib/socialMeta";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import SiteHero from "@/components/SiteHero";
import SmsOptInForm from "./SmsOptInForm";

export const metadata: Metadata = {
  title: { absolute: "SMS Opt-In | New Star Cleaning" },
  description:
    "Opt in to receive text messages from New Star Cleaning about your cleaning service, appointments, and follow-ups.",
  alternates: { canonical: "/sms-opt-in" },
  // Compliance utility page reached from SMS disclosures, not a search target.
  robots: { index: false, follow: true },
  ...socialMetadata({
    title: "SMS Opt-In | New Star Cleaning",
    description: "Opt in to receive text messages from New Star Cleaning.",
    url: "https://newstarcleaning.com/sms-opt-in",
  }),
};

const messageExamples = [
  {
    title: "Appointment confirmations",
    detail: "Written scope, confirmed flat rate, and scheduled arrival window.",
  },
  {
    title: "Day-before reminders",
    detail: "Quick arrival window reminder before your crew heads out.",
  },
  {
    title: "Service check-ins",
    detail: "Direct follow-up from our Fresno office after your cleaning.",
  },
  {
    title: "Stop anytime",
    detail: "Reply STOP to any message to opt out immediately, or HELP for support.",
  },
] as const;

export default function SmsOptIn() {
  return (
    <div className="site-reference">
      <SiteHero
        title="Text updates, if you want them"
        description="Opt in for appointment confirmations, arrival reminders, and service follow-ups from New Star Cleaning. You can stop messages at any time."
        breadcrumbs={[{ label: "Home", href: "/" }]}
      />

      <section className="border-t border-hairline bg-band-subtle">
        <div className="site-section grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <aside className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <h2>What text updates cover</h2>
            <p className="mt-3 text-base leading-relaxed text-slate">
              We use SMS strictly to keep your cleaning appointments smooth and predictable, never to
              sell or share your mobile number with third parties.
            </p>
            <dl className="mt-6 divide-y divide-hairline border-y border-hairline">
              {messageExamples.map((item) => (
                <div key={item.title} className="py-4">
                  <dt className="text-base font-bold text-ink">{item.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-slate">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </aside>

          <div className="lg:col-span-7">
            <div className="qf">
              <div className="qf-head">
                <h2>Opt in to SMS notifications</h2>
                <p>Enter your contact details below to enable service text updates.</p>
              </div>
              <SmsOptInForm />
              <div className="site-rule mt-6 border-t border-hairline pt-5">
                <p className="text-sm leading-relaxed text-slate">
                  By submitting this form, you expressly consent to receive recurring automated text
                  messages from New Star Cleaning at the phone number you provide. Message frequency
                  varies (typically 1 to 4 messages per service interaction). Message and data rates
                  may apply. Consent is not required to purchase goods or services. You can opt out
                  at any time by replying STOP. For help, reply HELP or contact us at{" "}
                  <a
                    href="mailto:support@newstarcleaning.com"
                    className="font-bold text-primary underline"
                  >
                    support@newstarcleaning.com
                  </a>{" "}
                  or call{" "}
                  <a
                    href="tel:+15597852822"
                    className="font-bold text-primary underline tabular-nums"
                  >
                    (559) 785-2822
                  </a>
                  . See our{" "}
                  <Link href="/privacy" className="font-bold text-primary underline">
                    Privacy Policy
                  </Link>{" "}
                  and{" "}
                  <Link href="/terms" className="font-bold text-primary underline">
                    Terms of Service
                  </Link>{" "}
                  for more details.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://newstarcleaning.com" },
          { name: "SMS Opt-In", url: "https://newstarcleaning.com/sms-opt-in" },
        ]}
      />
    </div>
  );
}
