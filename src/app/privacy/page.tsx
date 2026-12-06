import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";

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

export default function PrivacyPolicy() {
  return (
    <div className="site-reference">
      <div className="site-document">
        <h1 className="mb-2 text-[#111927]">Privacy policy</h1>
        <p className="mb-12 text-[14px] text-[#525D6E]">Last updated: November 25, 2026</p>

        <div className="space-y-8">
          <section>
            <h2 className="mb-3 text-[#111927]">1. Introduction</h2>
            <p className="leading-[1.6] text-[#111927]">
              NEW STAR CLEANING LLC (&ldquo;New Star Cleaning,&rdquo; &ldquo;we,&rdquo;
              &ldquo;us,&rdquo; or &ldquo;our&rdquo;) is committed to protecting your privacy. This
              Privacy Policy describes how we collect, use, disclose, and safeguard your personal
              information when you visit our website (newstarcleaning.com), use our services, or
              communicate with us, including via SMS/text messaging.
            </p>
            <p className="mt-3 leading-[1.6] text-[#111927]">
              By using our website or services, you consent to the data practices described in this
              policy. If you do not agree with the terms of this Privacy Policy, please do not use
              our services.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-[#111927]">2. Information we collect</h2>
            <p className="mb-3 leading-[1.6] text-[#111927]">
              We may collect the following types of personal information:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-[#111927]">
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

          <section>
            <h2 className="mb-3 text-[#111927]">3. How we use your information</h2>
            <p className="mb-3 leading-[1.6] text-[#111927]">
              We use the information we collect for the following purposes:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-[#111927]">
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

          <section className="rounded-[var(--radius-lg,14px)] border border-[#E0E4EA] bg-[#F1F3F5] p-6">
            <h2 className="mb-3 !mt-0 text-[#111927]">4. SMS/text messaging policy</h2>
            <p className="mb-4 leading-[1.6] text-[#111927]">
              When you provide your phone number and consent to receive text messages from New Star
              Cleaning, you may receive the following types of messages:
            </p>
            <ul className="mb-4 list-disc space-y-2 pl-6 text-[#111927]">
              <li>Appointment confirmations and scheduling updates</li>
              <li>Appointment reminders</li>
              <li>Service follow-ups and quality check-ins</li>
              <li>Review and feedback requests</li>
              <li>News about our cleaning services (only with your express consent)</li>
            </ul>

            <div className="mt-6 space-y-4">
              <div>
                <h3 className="font-bold text-[#111927]">Message frequency</h3>
                <p className="text-[15px] text-[#525D6E]">
                  Message frequency varies based on your service interactions. Typically, you may
                  receive 1 to 4 messages per service interaction (booking, reminder, follow-up,
                  review request). Promotional messages are sent no more than 4 times per month.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-[#111927]">Message and data rates</h3>
                <p className="text-[15px] text-[#525D6E]">
                  Message and data rates may apply. Please contact your wireless carrier for details
                  about your messaging plan.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-[#111927]">Opt-out instructions</h3>
                <p className="text-[15px] text-[#525D6E]">
                  You may opt out of receiving text messages at any time by replying{" "}
                  <strong>STOP</strong> to any message you receive from us. After opting out, you
                  will receive a one-time confirmation message, and no further text messages will be
                  sent unless you re-subscribe.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-[#111927]">Help</h3>
                <p className="text-[15px] text-[#525D6E]">
                  For help or questions about our text messaging program, reply{" "}
                  <strong>HELP</strong> to any message or contact us using the information provided
                  at the bottom of this policy.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-[#111927]">No mobile information sharing</h3>
                <p className="text-[15px] text-[#525D6E]">
                  We do not sell, rent, loan, trade, lease, or otherwise transfer for profit any
                  phone numbers or personal information collected through our SMS/text messaging
                  program to any third party.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-3 text-[#111927]">5. Information sharing and disclosure</h2>
            <p className="mb-3 leading-[1.6] text-[#111927]">
              We do not sell your personal information. We may share your information only in the
              following circumstances:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-[#111927]">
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

          <section>
            <h2 className="mb-3 text-[#111927]">6. Data security</h2>
            <p className="leading-[1.6] text-[#111927]">
              We implement reasonable administrative, technical, and physical security measures to
              protect your personal information from unauthorized access, alteration, disclosure, or
              destruction. However, no method of transmission over the internet or electronic
              storage is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-[#111927]">7. Data retention</h2>
            <p className="leading-[1.6] text-[#111927]">
              We retain your personal information for as long as necessary to fulfill the purposes
              for which it was collected, including to satisfy legal, accounting, or reporting
              requirements. Service records are retained for a minimum of 3 years. You may request
              deletion of your personal information at any time by contacting us.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-[#111927]">8. Cookies and tracking technologies</h2>
            <p className="leading-[1.6] text-[#111927]">
              Our website may use cookies and similar tracking technologies to enhance your browsing
              experience and collect usage data. You can control cookie preferences through your
              browser settings. Disabling cookies may affect the functionality of our website.
            </p>
            <p className="mt-3 leading-[1.6] text-[#111927]">
              We use Microsoft Clarity and Microsoft Advertising to see how visitors use our
              website, including clicks, scrolling, and page behavior, through behavioral metrics,
              heatmaps, and session replay. Text you type into forms is masked and not recorded by
              Clarity. Website usage data is collected using first and third-party cookies and other
              tracking technologies. For more information about how Microsoft collects and uses your
              data, visit the{" "}
              <a
                href="https://www.microsoft.com/privacy/privacystatement"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#0E2A4D] underline"
              >
                Microsoft Privacy Statement
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-[#111927]">9. Your rights</h2>
            <p className="mb-3 leading-[1.6] text-[#111927]">
              Depending on your location, you may have the following rights regarding your personal
              information:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-[#111927]">
              <li>The right to access your personal information</li>
              <li>The right to correct inaccurate information</li>
              <li>The right to request deletion of your information</li>
              <li>The right to opt out of marketing communications</li>
              <li>The right to opt out of text messages by replying STOP at any time</li>
            </ul>
            <p className="mt-3 leading-[1.6] text-[#111927]">
              California residents may have additional rights under the California Consumer Privacy
              Act (CCPA). To exercise any of these rights, please contact us using the information
              below.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-[#111927]">10. Children&apos;s privacy</h2>
            <p className="leading-[1.6] text-[#111927]">
              Our services are not directed to individuals under the age of 18. We do not knowingly
              collect personal information from children under 18. If we learn that we have collected
              personal information from a child under 18, we will take steps to delete that
              information promptly.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-[#111927]">11. Changes to this privacy policy</h2>
            <p className="leading-[1.6] text-[#111927]">
              We may update this Privacy Policy from time to time. Any changes will be posted on
              this page with an updated &ldquo;Last updated&rdquo; date. We encourage you to review
              this policy periodically. Your continued use of our services after changes are posted
              constitutes your acceptance of the revised policy.
            </p>
          </section>

          <section className="rounded-[var(--radius-lg,14px)] border border-[#E0E4EA] bg-[#F1F3F5] p-6">
            <h2 className="mb-3 !mt-0 text-[#111927]">12. Contact us</h2>
            <p className="mb-4 leading-[1.6] text-[#111927]">
              If you have any questions about this Privacy Policy, our data practices, or your
              rights, please contact us:
            </p>
            <div className="space-y-1 text-[#111927]">
              <p>
                <strong>NEW STAR CLEANING LLC</strong>
              </p>
              <p>Fresno, CA</p>
              <p>
                Phone:{" "}
                <a href="tel:+15597852822" className="font-bold text-[#0E2A4D] underline tabular-nums">
                  (559) 785-2822
                </a>
              </p>
              <p>
                Email:{" "}
                <a
                  href="mailto:support@newstarcleaning.com"
                  className="font-bold text-[#0E2A4D] underline"
                >
                  support@newstarcleaning.com
                </a>
              </p>
              <p>
                Website:{" "}
                <a href="https://newstarcleaning.com" className="font-bold text-[#0E2A4D] underline">
                  newstarcleaning.com
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
