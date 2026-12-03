import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { business, shawEntity, shawEntityLive } from "@/lib/business";
import { socialMetadata } from "@/lib/socialMeta";

const renderedTitle = "Website & SMS Privacy Policy | New Star Cleaning LLC";
const metaDescription =
  "Read the New Star Cleaning LLC privacy policy covering residential and commercial quote requests, payment card handling, website analytics, and SMS data.";

export const metadata: Metadata = {
  title: { absolute: renderedTitle },
  description: metaDescription,
  alternates: { canonical: "/privacy" },
  ...socialMetadata({
    title: renderedTitle,
    description: metaDescription,
    url: `${business.siteUrl}/privacy`,
  }),
};

export default function PrivacyPolicy() {
  return (
    <div className="site-reference">
      <div className="site-document">
        <nav aria-label="Breadcrumb" className="site-breadcrumbs">
          <Link href="/">Home</Link>
          <span aria-current="page">Privacy Policy</span>
        </nav>
        <h1 className="font-bold text-ink mb-2">
          Privacy policy
        </h1>
        <p className="text-sm text-slate mb-10">
          Last Updated: November 25, 2026
        </p>

        <div className="max-w-[66ch] space-y-8 text-base text-ink lg:text-lg">
          <section>
            <h2 className="font-bold text-ink mb-3">
              1. Introduction
            </h2>
            <p className="text-ink leading-relaxed">
              NEW STAR CLEANING LLC (&ldquo;New Star Cleaning,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or
              &ldquo;our&rdquo;) is committed to protecting your privacy. This Privacy
              Policy describes how we collect, use, disclose, and safeguard your
              personal information when you visit our website
              (newstarcleaning.com), use our services, or communicate with us,
              including via SMS/text messaging.
            </p>
            <p className="text-ink leading-relaxed mt-3">
              By using our website or services, you consent to the data
              practices described in this policy. If you do not agree with the
              terms of this Privacy Policy, please do not use our services.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-ink mb-3">
              2. Information we collect
            </h2>
            <p className="text-ink leading-relaxed mb-3">
              We may collect the following types of personal information:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-ink">
              <li>
                <strong>Contact Information:</strong> Name, phone number, email
                address, and mailing/service address
              </li>
              <li>
                <strong>Service Information:</strong> Details about the cleaning
                services you request, scheduling preferences, and special
                instructions
              </li>
              <li>
                <strong>Payment Information:</strong> Billing address and payment
                method details (processed securely through our third-party
                payment processor)
              </li>
              <li>
                <strong>Communication Records:</strong> Records of
                communications between you and New Star Cleaning, including
                phone calls, emails, and text messages
              </li>
              <li>
                <strong>Website Usage Data:</strong> IP address, browser type,
                pages visited, time spent on pages, and other analytical data
                collected through cookies and similar technologies
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-bold text-ink mb-3">
              3. How we use your information
            </h2>
            <p className="text-ink leading-relaxed mb-3">
              We use the information we collect for the following purposes:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-ink">
              <li>To provide, maintain, and improve our cleaning services</li>
              <li>
                To communicate with you about appointments, including
                confirmations, reminders, and follow-ups via phone, email, or
                text message
              </li>
              <li>To process payments and send invoices</li>
              <li>
                To send you news about our cleaning services
                (with your consent)
              </li>
              <li>To request feedback and reviews about our services</li>
              <li>To respond to your inquiries and provide customer support</li>
              <li>To comply with legal obligations</li>
            </ul>
          </section>

          <section className="rounded-[14px] border border-hairline bg-band p-6">
            <h2 className="mt-0 font-bold text-ink mb-3">
              4. SMS/text messaging policy
            </h2>
            <p className="text-ink leading-relaxed mb-4">
              When you provide your phone number and consent to receive text
              messages from New Star Cleaning, you may receive the following
              types of messages:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-ink mb-4">
              <li>Appointment confirmations and scheduling updates</li>
              <li>Appointment reminders</li>
              <li>Service follow-ups and satisfaction check-ins</li>
              <li>Review and feedback requests</li>
              <li>
                News about our cleaning services (only with your express
                consent)
              </li>
            </ul>

            <div className="space-y-4 mt-6">
              <div>
                <h3 className="font-bold text-ink">
                  Message frequency
                </h3>
                <p className="text-ink leading-relaxed">
                  Message frequency varies based on your service interactions.
                  Typically, you may receive 1-4 messages per service
                  interaction (booking, reminder, follow-up, review request).
                  Promotional messages are sent no more than 4 times per month.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-ink">
                  Message and data rates
                </h3>
                <p className="text-ink leading-relaxed">
                  Message and data rates may apply. Please contact your wireless
                  carrier for details about your messaging plan.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-ink">
                  Opt-out instructions
                </h3>
                <p className="text-ink leading-relaxed">
                  You may opt out of receiving text messages at any time by
                  replying <strong>STOP</strong> to any message you receive from
                  us. After opting out, you will receive a one-time confirmation
                  message, and no further text messages will be sent unless you
                  re-subscribe.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-ink">
                  Help
                </h3>
                <p className="text-ink leading-relaxed">
                  For help or questions about our text messaging program, reply{" "}
                  <strong>HELP</strong> to any message or contact us using the
                  information provided at the bottom of this policy.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-ink">
                  No mobile information sharing
                </h3>
                <p className="text-ink leading-relaxed">
                  We do not sell, rent, loan, trade, lease, or otherwise transfer
                  for profit any phone numbers or personal information collected
                  through our SMS/text messaging program to any third party.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-bold text-ink mb-3">
              5. Information sharing and disclosure
            </h2>
            <p className="text-ink leading-relaxed mb-3">
              We do not sell your personal information. We may share your
              information only in the following circumstances:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-ink">
              <li>
                <strong>Service Providers:</strong> With vetted third-party
                service providers who assist us in operating our business (e.g.,
                payment processors, scheduling software, SMS messaging
                platforms). These providers are contractually obligated to
                protect your information.
              </li>
              <li>
                <strong>Legal Requirements:</strong> When required by law, court
                order, or governmental regulation, or when we believe disclosure
                is necessary to protect our rights, your safety, or the safety
                of others.
              </li>
              <li>
                <strong>Business Transfers:</strong> In connection with a
                merger, acquisition, or sale of assets, in which case your
                personal information may be transferred to the acquiring entity.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-bold text-ink mb-3">
              6. Data security
            </h2>
            <p className="text-ink leading-relaxed">
              We implement reasonable administrative, technical, and physical
              security measures to protect your personal information from
              unauthorized access, alteration, disclosure, or destruction. However,
              no method of transmission over the internet or electronic storage
              is 100% secure, and we cannot promise absolute security.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-ink mb-3">
              7. Data retention
            </h2>
            <p className="text-ink leading-relaxed">
              We retain your personal information for as long as necessary to
              fulfill the purposes for which it was collected, including to
              satisfy legal, accounting, or reporting requirements. Service
              records are retained for a minimum of 3 years. You may request
              deletion of your personal information at any time by contacting us.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-ink mb-3">
              8. Cookies and tracking technologies
            </h2>
            <p className="text-ink leading-relaxed">
              Our website may use cookies and similar tracking technologies to
              enhance your browsing experience and collect usage data. You can
              control cookie preferences through your browser settings. Disabling
              cookies may affect the functionality of our website.
            </p>
            <p className="text-ink leading-relaxed mt-3">
              We use Microsoft Clarity and Microsoft Advertising to see how
              visitors use our website, including clicks, scrolling and page
              behavior, through behavioral metrics, heatmaps and session
              replay. Text you type into forms is masked and not recorded by
              Clarity. Website usage data is collected using first and
              third-party cookies and other tracking technologies. For more
              information about how Microsoft collects and uses your data,
              visit the{" "}
              <a
                href="https://www.microsoft.com/privacy/privacystatement"
                target="_blank"
                rel="noopener noreferrer"
                className="text-navy underline underline-offset-4"
              >
                Microsoft Privacy Statement
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-bold text-ink mb-3">
              9. Your rights
            </h2>
            <p className="text-ink leading-relaxed mb-3">
              Depending on your location, you may have the following rights
              regarding your personal information:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-ink">
              <li>The right to access your personal information</li>
              <li>The right to correct inaccurate information</li>
              <li>The right to request deletion of your information</li>
              <li>The right to opt out of marketing communications</li>
              <li>
                The right to opt out of text messages by replying STOP at any
                time
              </li>
            </ul>
            <p className="text-ink leading-relaxed mt-3">
              California residents may have additional rights under the
              California Consumer Privacy Act (CCPA). To exercise any of these
              rights, please contact us using the information below.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-ink mb-3">
              10. Children&apos;s privacy
            </h2>
            <p className="text-ink leading-relaxed">
              Our services are not directed to individuals under the age of 18.
              We do not knowingly collect personal information from children
              under 18. If we learn that we have collected personal information
              from a child under 18, we will take steps to delete that
              information promptly.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-ink mb-3">
              11. Changes to this privacy policy
            </h2>
            <p className="text-ink leading-relaxed">
              We may update this Privacy Policy from time to time. Any changes
              will be posted on this page with an updated &ldquo;Last Updated&rdquo; date.
              We encourage you to review this policy periodically. Your
              continued use of our services after changes are posted constitutes
              your acceptance of the revised policy.
            </p>
          </section>

          <section className="rounded-[14px] border border-hairline bg-band p-6">
            <h2 className="mt-0 font-bold text-ink mb-3">
              12. Contact us
            </h2>
            <p className="text-ink leading-relaxed mb-4">
              If you have any questions about this Privacy Policy, our data
              practices, or your rights, please contact us:
            </p>
            <div className="text-ink space-y-2">
              <p>
                <strong>NEW STAR CLEANING LLC</strong>
              </p>
              <p>{shawEntityLive ? shawEntity.formattedAddress : "Fresno, CA"}</p>
              <p className="flex flex-wrap items-center gap-x-2">
                <span>Phone:</span>
                <a
                  href={business.phoneHref}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center font-bold text-navy underline underline-offset-4 tabular-nums"
                >
                  {business.phoneDisplay}
                </a>
              </p>
              <p className="flex flex-wrap items-center gap-x-2">
                <span>Email:</span>
                <a
                  href={`mailto:${business.email}`}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center font-bold text-navy underline underline-offset-4 break-all"
                >
                  {business.email}
                </a>
              </p>
              <p className="flex flex-wrap items-center gap-x-2">
                <span>Website:</span>
                <a
                  href={business.siteUrl}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center font-bold text-navy underline underline-offset-4"
                >
                  newstarcleaning.com
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: business.siteUrl },
          { name: "Privacy Policy", url: `${business.siteUrl}/privacy` },
        ]}
      />
    </div>
  );
}
