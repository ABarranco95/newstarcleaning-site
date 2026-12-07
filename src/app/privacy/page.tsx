import type { Metadata } from "next";
import Link from "next/link";
import { socialMetadata } from "@/lib/socialMeta";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import SiteHero from "@/components/SiteHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for New Star Cleaning LLC. Learn how we collect, use, and protect personal information.",
  alternates: { canonical: "/privacy" },
  ...socialMetadata({
    title: "Privacy Policy | New Star Cleaning",
    description: "Privacy Policy for New Star Cleaning LLC.",
    url: "https://newstarcleaning.com/privacy",
  }),
};

const privacySections = [
  { id: "privacy-1", number: "01", label: "Introduction" },
  { id: "privacy-2", number: "02", label: "Information we collect" },
  { id: "privacy-3", number: "03", label: "How we use your information" },
  { id: "privacy-4", number: "04", label: "SMS/text messaging policy" },
  { id: "privacy-5", number: "05", label: "Information sharing and disclosure" },
  { id: "privacy-6", number: "06", label: "Data security" },
  { id: "privacy-7", number: "07", label: "Data retention" },
  { id: "privacy-8", number: "08", label: "Cookies and tracking technologies" },
  { id: "privacy-9", number: "09", label: "Your rights (CCPA & opt-out)" },
  { id: "privacy-10", number: "10", label: "Children's privacy" },
  { id: "privacy-11", number: "11", label: "Changes to this privacy policy" },
  { id: "privacy-12", number: "12", label: "Contact us" },
] as const;

export default function PrivacyPolicy() {
  return (
    <div className="site-reference">
      <SiteHero
        title="Privacy policy"
        description="How New Star Cleaning LLC collects, uses, and protects your contact, service, and SMS opt-in information."
        breadcrumbs={[{ label: "Home", href: "/" }]}
      >
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate tabular-nums">
          <span>Last updated: November 25, 2026</span>
          <Link
            href="/terms"
            className="border-l border-hairline pl-4 font-bold text-primary underline underline-offset-4 hover:text-ink"
          >
            Terms of service
          </Link>
          <Link
            href="/sms-opt-in"
            className="border-l border-hairline pl-4 font-bold text-primary underline underline-offset-4 hover:text-ink"
          >
            SMS opt-in preferences
          </Link>
        </div>
      </SiteHero>

      <div className="site-section grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        <aside className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
          <nav className="site-disclosures lg:hidden" aria-label="Jump to section">
            <details>
              <summary>Sections in this policy ({privacySections.length})</summary>
              <ul className="site-list">
                {privacySections.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </details>
          </nav>

          <nav
            aria-label="Privacy policy sections"
            className="hidden rounded-lg border border-hairline bg-band-subtle p-6 lg:block"
          >
            <p className="text-sm font-bold text-ink">Sections</p>
            <ol className="mt-4 divide-y divide-hairline border-t border-hairline">
              {privacySections.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="group flex items-baseline gap-3 py-2.5 text-sm leading-snug text-ink transition-colors duration-150 hover:text-primary"
                  >
                    <span className="shrink-0 text-xs font-bold text-primary tabular-nums">
                      {item.number}
                    </span>
                    <span className="group-hover:underline group-hover:underline-offset-4">
                      {item.label}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="site-document max-w-none p-0 lg:col-span-8">
          <div className="space-y-10">
            <section id="privacy-1" tabIndex={-1} className="scroll-mt-28">
              <h2 className="!mt-0 mb-3 text-ink">1. Introduction</h2>
              <p className="leading-relaxed text-ink">
                NEW STAR CLEANING LLC (&ldquo;New Star Cleaning,&rdquo; &ldquo;we,&rdquo;
                &ldquo;us,&rdquo; or &ldquo;our&rdquo;) is committed to protecting your privacy. This
                Privacy Policy describes how we collect, use, disclose, and safeguard your personal
                information when you visit our website (newstarcleaning.com), use our services, or
                communicate with us, including via SMS/text messaging.
              </p>
              <p className="mt-3 leading-relaxed text-ink">
                By using our website or services, you consent to the data practices described in this
                policy. If you do not agree with the terms of this Privacy Policy, please do not use
                our services.
              </p>
            </section>

            <section
              id="privacy-2"
              tabIndex={-1}
              className="scroll-mt-28 border-t border-hairline pt-8"
            >
              <h2 className="!mt-0 mb-3 text-ink">2. Information we collect</h2>
              <p className="mb-3 leading-relaxed text-ink">
                We may collect the following types of personal information:
              </p>
              <ul className="list-disc space-y-2 pl-6 text-ink">
                <li>
                  <strong>Contact Information:</strong> Name, phone number, email address, and
                  mailing/service address
                </li>
                <li>
                  <strong>Service Information:</strong> Details about the cleaning services you
                  request, scheduling preferences, and special instructions
                </li>
                <li>
                  <strong>Payment Information:</strong> Billing address and payment method details
                  (processed securely through our third-party payment processor)
                </li>
                <li>
                  <strong>Communication Records:</strong> Records of communications between you and
                  New Star Cleaning, including phone calls, emails, and text messages
                </li>
                <li>
                  <strong>Website Usage Data:</strong> IP address, browser type, pages visited, time
                  spent on pages, and other analytical data collected through cookies and similar
                  technologies
                </li>
              </ul>
            </section>

            <section
              id="privacy-3"
              tabIndex={-1}
              className="scroll-mt-28 border-t border-hairline pt-8"
            >
              <h2 className="!mt-0 mb-3 text-ink">3. How we use your information</h2>
              <p className="mb-3 leading-relaxed text-ink">
                We use the information we collect for the following purposes:
              </p>
              <ul className="list-disc space-y-2 pl-6 text-ink">
                <li>To provide, maintain, and improve our cleaning services</li>
                <li>
                  To communicate with you about appointments, including confirmations, reminders, and
                  follow-ups via phone, email, or text message
                </li>
                <li>To process payments and send invoices</li>
                <li>To send you news about our cleaning services (with your consent)</li>
                <li>To request feedback and reviews about our services</li>
                <li>To respond to your inquiries and provide customer support</li>
                <li>To comply with legal obligations</li>
              </ul>
            </section>

            <section
              id="privacy-4"
              tabIndex={-1}
              className="scroll-mt-28 rounded-lg border border-hairline bg-band-subtle p-6"
            >
              <h2 className="!mt-0 mb-3 text-ink">4. SMS/text messaging policy</h2>
              <p className="mb-4 leading-relaxed text-ink">
                When you provide your phone number and consent to receive text messages from New Star
                Cleaning, you may receive the following types of messages:
              </p>
              <ul className="mb-4 list-disc space-y-2 pl-6 text-ink">
                <li>Appointment confirmations and scheduling updates</li>
                <li>Appointment reminders</li>
                <li>Service follow-ups and quality check-ins</li>
                <li>Review and feedback requests</li>
                <li>News about our cleaning services (only with your express consent)</li>
              </ul>

              <div className="mt-6 space-y-4">
                <div>
                  <h3 className="font-bold text-ink">Message frequency</h3>
                  <p className="text-base text-slate">
                    Message frequency varies based on your service interactions. Typically, you may
                    receive 1 to 4 messages per service interaction (booking, reminder, follow-up,
                    review request). Promotional messages are sent no more than 4 times per month.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-ink">Message and data rates</h3>
                  <p className="text-base text-slate">
                    Message and data rates may apply. Please contact your wireless carrier for
                    details about your messaging plan.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-ink">Opt-out instructions</h3>
                  <p className="text-base text-slate">
                    You may opt out of receiving text messages at any time by replying{" "}
                    <strong>STOP</strong> to any message you receive from us. After opting out, you
                    will receive a one-time confirmation message, and no further text messages will
                    be sent unless you re-subscribe.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-ink">Help</h3>
                  <p className="text-base text-slate">
                    For help or questions about our text messaging program, reply{" "}
                    <strong>HELP</strong> to any message or contact us using the information provided
                    at the bottom of this policy.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-ink">No mobile information sharing</h3>
                  <p className="text-base text-slate">
                    We do not sell, rent, loan, trade, lease, or otherwise transfer for profit any
                    phone numbers or personal information collected through our SMS/text messaging
                    program to any third party.
                  </p>
                </div>
              </div>
            </section>

            <section
              id="privacy-5"
              tabIndex={-1}
              className="scroll-mt-28 border-t border-hairline pt-8"
            >
              <h2 className="!mt-0 mb-3 text-ink">5. Information sharing and disclosure</h2>
              <p className="mb-3 leading-relaxed text-ink">
                We do not sell your personal information. We may share your information only in the
                following circumstances:
              </p>
              <ul className="list-disc space-y-2 pl-6 text-ink">
                <li>
                  <strong>Service Providers:</strong> With trusted third-party service providers who
                  assist us in operating our business (such as payment processors, scheduling
                  software, and SMS messaging platforms). These providers are contractually obligated
                  to protect your information.
                </li>
                <li>
                  <strong>Legal Requirements:</strong> When required by law, court order, or
                  governmental regulation, or when we believe disclosure is necessary to protect our
                  rights, your safety, or the safety of others.
                </li>
                <li>
                  <strong>Business Transfers:</strong> In connection with a merger, acquisition, or
                  sale of assets, in which case your personal information may be transferred to the
                  acquiring entity.
                </li>
              </ul>
            </section>

            <section
              id="privacy-6"
              tabIndex={-1}
              className="scroll-mt-28 border-t border-hairline pt-8"
            >
              <h2 className="!mt-0 mb-3 text-ink">6. Data security</h2>
              <p className="leading-relaxed text-ink">
                We implement reasonable administrative, technical, and physical security measures to
                protect your personal information from unauthorized access, alteration, disclosure,
                or destruction. However, no method of transmission over the internet or electronic
                storage is 100% secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section
              id="privacy-7"
              tabIndex={-1}
              className="scroll-mt-28 border-t border-hairline pt-8"
            >
              <h2 className="!mt-0 mb-3 text-ink">7. Data retention</h2>
              <p className="leading-relaxed text-ink">
                We retain your personal information for as long as necessary to fulfill the purposes
                for which it was collected, including to satisfy legal, accounting, or reporting
                requirements. Service records are retained for a minimum of 3 years. You may request
                deletion of your personal information at any time by contacting us.
              </p>
            </section>

            <section
              id="privacy-8"
              tabIndex={-1}
              className="scroll-mt-28 border-t border-hairline pt-8"
            >
              <h2 className="!mt-0 mb-3 text-ink">8. Cookies and tracking technologies</h2>
              <p className="leading-relaxed text-ink">
                Our website may use cookies and similar tracking technologies to enhance your
                browsing experience and collect usage data. You can control cookie preferences
                through your browser settings. Disabling cookies may affect the functionality of our
                website.
              </p>
              <p className="mt-3 leading-relaxed text-ink">
                We use Microsoft Clarity and Microsoft Advertising to see how visitors use our
                website, including clicks, scrolling, and page behavior, through behavioral metrics,
                heatmaps, and session replay. Text you type into forms is masked and not recorded by
                Clarity. Website usage data is collected using first and third-party cookies and
                other tracking technologies. For more information about how Microsoft collects and
                uses your data, visit the{" "}
                <a
                  href="https://www.microsoft.com/privacy/privacystatement"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-primary underline"
                >
                  Microsoft Privacy Statement
                </a>
                .
              </p>
            </section>

            <section
              id="privacy-9"
              tabIndex={-1}
              className="scroll-mt-28 border-t border-hairline pt-8"
            >
              <h2 className="!mt-0 mb-3 text-ink">9. Your rights</h2>
              <p className="mb-3 leading-relaxed text-ink">
                Depending on your location, you may have the following rights regarding your personal
                information:
              </p>
              <ul className="list-disc space-y-2 pl-6 text-ink">
                <li>The right to access your personal information</li>
                <li>The right to correct inaccurate information</li>
                <li>The right to request deletion of your information</li>
                <li>The right to opt out of marketing communications</li>
                <li>The right to opt out of text messages by replying STOP at any time</li>
              </ul>
              <p className="mt-3 leading-relaxed text-ink">
                California residents may have additional rights under the California Consumer Privacy
                Act (CCPA). To exercise any of these rights, please contact us using the information
                below.
              </p>
            </section>

            <section
              id="privacy-10"
              tabIndex={-1}
              className="scroll-mt-28 border-t border-hairline pt-8"
            >
              <h2 className="!mt-0 mb-3 text-ink">10. Children&apos;s privacy</h2>
              <p className="leading-relaxed text-ink">
                Our services are not directed to individuals under the age of 18. We do not knowingly
                collect personal information from children under 18. If we learn that we have
                collected personal information from a child under 18, we will take steps to delete
                that information promptly.
              </p>
            </section>

            <section
              id="privacy-11"
              tabIndex={-1}
              className="scroll-mt-28 border-t border-hairline pt-8"
            >
              <h2 className="!mt-0 mb-3 text-ink">11. Changes to this privacy policy</h2>
              <p className="leading-relaxed text-ink">
                We may update this Privacy Policy from time to time. Any changes will be posted on
                this page with an updated &ldquo;Last updated&rdquo; date. We encourage you to review
                this policy periodically. Your continued use of our services after changes are posted
                constitutes your acceptance of the revised policy.
              </p>
            </section>

            <section
              id="privacy-12"
              tabIndex={-1}
              className="scroll-mt-28 rounded-lg border border-hairline bg-band-subtle p-6"
            >
              <h2 className="!mt-0 mb-3 text-ink">12. Contact us</h2>
              <p className="mb-4 leading-relaxed text-ink">
                If you have any questions about this Privacy Policy, our data practices, or your
                rights, please contact us:
              </p>
              <div className="space-y-1 text-ink">
                <p>
                  <strong>NEW STAR CLEANING LLC</strong>
                </p>
                <p>Fresno, CA</p>
                <p>
                  Phone:{" "}
                  <a
                    href="tel:+15597852822"
                    className="font-bold text-primary underline tabular-nums"
                  >
                    (559) 785-2822
                  </a>
                </p>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:support@newstarcleaning.com"
                    className="font-bold text-primary underline"
                  >
                    support@newstarcleaning.com
                  </a>
                </p>
                <p>
                  Website:{" "}
                  <a href="https://newstarcleaning.com" className="font-bold text-primary underline">
                    newstarcleaning.com
                  </a>
                </p>
              </div>
            </section>
          </div>
        </article>
      </div>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://newstarcleaning.com" },
          { name: "Privacy Policy", url: "https://newstarcleaning.com/privacy" },
        ]}
      />
    </div>
  );
}
