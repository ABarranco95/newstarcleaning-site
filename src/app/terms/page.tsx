import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { business, shawEntity, shawEntityLive } from "@/lib/business";
import { socialMetadata } from "@/lib/socialMeta";

const renderedTitle = "Residential & Commercial Service Terms | New Star Cleaning";
const metaDescription =
  "Review New Star Cleaning LLC service terms for Fresno, Clovis, and Madera: scope limits, 24-hour cancellation rules, post-clean billing, and SMS terms.";

export const metadata: Metadata = {
  title: { absolute: renderedTitle },
  description: metaDescription,
  alternates: { canonical: "/terms" },
  ...socialMetadata({
    title: renderedTitle,
    description: metaDescription,
    url: `${business.siteUrl}/terms`,
  }),
};

export default function TermsOfService() {
  return (
    <div className="site-reference">
      <div className="site-document">
        <nav aria-label="Breadcrumb" className="site-breadcrumbs">
          <Link href="/">Home</Link>
          <span aria-current="page">Terms of Service</span>
        </nav>
        <h1 className="font-bold text-ink mb-2">
          Terms of service
        </h1>
        <p className="text-sm text-slate mb-10">
          Last Updated: November 25, 2026
        </p>

        <div className="max-w-[66ch] space-y-8 text-base text-ink lg:text-lg">
          <section>
            <h2 className="font-bold text-ink mb-3">
              1. Agreement to terms
            </h2>
            <p className="text-ink leading-relaxed">
              These Terms of Service (&ldquo;Terms&rdquo;) constitute a legally binding
              agreement between you and NEW STAR CLEANING LLC (&ldquo;New Star
              Cleaning,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;), a California limited
              liability company, governing your use of our website
              (newstarcleaning.com) and cleaning services. By accessing our
              website or using our services, you agree to be bound by these
              Terms. If you do not agree, please do not use our website or
              services.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-ink mb-3">
              2. Services
            </h2>
            <p className="text-ink leading-relaxed mb-3">
              New Star Cleaning provides professional residential, office,
              commercial, and post-construction cleaning services in Fresno,
              Clovis, Madera, and nearby Fresno neighborhoods. Our services
              include:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-ink">
              <li>
                <strong>Recurring &amp; Standard House Cleaning:</strong> Regularly
                scheduled house cleaning on a weekly, bi-weekly, or monthly
                basis, or one-time maintenance visits
              </li>
              <li>
                <strong>Deep Cleaning:</strong> Detailed one-time or first-time
                reset cleaning of your home
              </li>
              <li>
                <strong>Move-In/Move-Out Cleaning:</strong> Detailed
                empty-home cleaning for properties being vacated or newly
                occupied
              </li>
              <li>
                <strong>Office &amp; Commercial Cleaning:</strong> Walkthrough-scoped
                one-time or recurring cleaning for offices, clinics, facilities,
                and commercial spaces under a written proposal
              </li>
              <li>
                <strong>Post-Construction Cleaning:</strong> Walkthrough-scoped
                final interior cleaning for new builds, remodels, and tenant
                improvements under a written proposal
              </li>
            </ul>
            <p className="mt-4 text-ink leading-relaxed">
              The service scope is limited to the work confirmed in your quote,
              booking, or written proposal before the appointment. Optional
              add-ons, including inside oven, inside refrigerator, cabinet
              interiors, interior window glass, and carpet shampooing, are
              included only when specifically requested and confirmed before
              service.
            </p>
            <p className="mt-4 text-ink leading-relaxed">
              We bring our own cleaning supplies. Let us know about delicate
              surfaces or product sensitivities before your visit.
            </p>
            <p className="mt-4 text-ink leading-relaxed">
              New Star Cleaning is a cleaning service, not a household task,
              organizing, moving, or restoration service. Unless expressly
              confirmed in writing, we do not provide laundry, folding,
              ironing, changing linens, bed making, washing dishes, loading
              dishwashers, organizing, decluttering, packing, unpacking,
              hauling trash, moving heavy furniture or appliances, exterior
              window cleaning, pressure washing, mold remediation, pest waste
              cleanup, biohazard cleanup, repairs, paint removal, or restoration
              work.
            </p>
            <p className="mt-4 text-ink leading-relaxed">
              Move-in and move-out cleaning does not determine any landlord,
              property manager, buyer, seller, or deposit decision. We clean
              against the agreed scope; damage, repairs, paint, carpet
              condition, lease terms, and third-party inspection decisions are
              outside our control.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-ink mb-3">
              3. Booking and scheduling
            </h2>
            <p className="text-ink leading-relaxed mb-3">
              Book through our website or contact us directly. Before booking,
              we confirm the cleaning scope and price. Please:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-ink">
              <li>Provide accurate details about your home and its condition</li>
              <li>
                Provide reasonable access to your property at the scheduled time
              </li>
              <li>
                Contact us about changes or cancellations before your visit
              </li>
            </ul>
            <p className="mt-4 text-ink leading-relaxed">
              Cancellation is free until 24 hours before your cleaning&apos;s
              arrival window. Cancel less than 24 hours before that window and
              50% of that visit&apos;s total is charged.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-ink mb-3">
              4. Payment terms
            </h2>
            <p className="text-ink leading-relaxed mb-3">
              There&apos;s no contract. You pay cleaning to cleaning. A card on
              file is required to book, and nothing is charged at booking.
              Within 24 hours before each cleaning, we place a hold for the
              visit total. Your bank may show it as pending. The hold becomes
              the charge after the cleaning is finished, usually within a few
              hours. The late-cancellation charge in section 3 applies if you
              cancel inside the 24-hour window.
            </p>
            <p className="text-ink leading-relaxed">
              Recurring service is charged after each cleaning, not as a
              monthly subscription. Any price changes will be communicated to
              you before your next scheduled visit.
            </p>

            <h3 className="font-bold text-ink mt-6 mb-3">
              4.1 Recurring service
            </h3>
            <p className="text-ink leading-relaxed mb-3">
              Recurring residential cleaning is cleaning to cleaning, with no contract or
              minimum-term commitment. You can pause or stop anytime by
              contacting us at least 24 hours before your next visit. There is
              no separate fee to end the plan; the late-cancellation policy
              applies to any visit cancelled with less than 24 hours&apos; notice.
            </p>
            <p className="text-ink leading-relaxed mb-3">
              Pausing or stopping a plan in the customer hub does not
              automatically cancel visits already on the schedule. Cancel
              those visits separately or contact us to handle them.
            </p>
            <p className="text-ink leading-relaxed">
              Your quote shows the price per visit and what&apos;s included
              each time. The price depends on whether we come weekly, every
              other week, or monthly. Changing frequency changes the per-visit
              price, which we confirm before the next scheduled visit.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-ink mb-3">
              5. Service concerns
            </h2>
            <p className="text-ink leading-relaxed">
              If something included in the agreed cleaning scope was missed,
              tell us within 24 hours of the completed service and we&apos;ll
              come back and make it right at no charge. Requests for work
              outside the confirmed scope are not included.
            </p>
          </section>

          <section className="rounded-[14px] border border-hairline bg-band p-6">
            <h2 className="mt-0 font-bold text-ink mb-3">
              6. SMS/text messaging terms
            </h2>
            <p className="text-ink leading-relaxed mb-4">
              By providing your phone number and opting in, you consent to
              receive automated text messages from New Star Cleaning. This
              section outlines the terms governing our SMS/text messaging
              communications.
            </p>

            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-ink">
                  Consent to receive messages
                </h3>
                <p className="text-ink leading-relaxed">
                  By providing your mobile phone number and checking the SMS
                  consent checkbox on our booking form, or by texting us to
                  initiate a conversation, you expressly consent to receive
                  automated text messages from New Star Cleaning. Your consent
                  is not a condition of purchasing any goods or services.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-ink">
                  Types of messages
                </h3>
                <p className="text-ink leading-relaxed mb-2">
                  You may receive the following types of text messages:
                </p>
                <ul className="list-disc pl-6 space-y-1 text-ink">
                  <li>Appointment confirmations and scheduling updates</li>
                  <li>Appointment reminders</li>
                  <li>Service follow-ups and satisfaction check-ins</li>
                  <li>Review and feedback requests</li>
                  <li>
                    News about our cleaning services (with your express consent)
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-ink">
                  Message frequency
                </h3>
                <p className="text-ink leading-relaxed">
                  Message frequency varies. You may receive approximately 1-4
                  messages per service interaction. Promotional messages are
                  limited to no more than 4 per month. Actual frequency depends
                  on your service schedule and interactions with our business.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-ink">
                  Message and data rates
                </h3>
                <p className="text-ink leading-relaxed">
                  <strong>Message and data rates may apply.</strong> Please
                  contact your wireless carrier for pricing details specific to
                  your plan. New Star Cleaning is not responsible for any charges
                  imposed by your carrier.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-ink">
                  Opt-out instructions
                </h3>
                <p className="text-ink leading-relaxed">
                  You can opt out of receiving text messages at any time by
                  replying <strong>STOP</strong> to any message from us. You
                  will receive a single confirmation message after opting out,
                  and no further messages will be sent unless you re-subscribe.
                  Opting out of text messages does not affect other
                  communications (email, phone calls) or your service
                  appointments.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-ink">
                  Help
                </h3>
                <p className="text-ink leading-relaxed">
                  For help with our text messaging program, reply{" "}
                  <strong>HELP</strong> to any message from us, call{" "}
                  <a
                    href={business.phoneHref}
                    className="font-bold text-navy underline underline-offset-4 tabular-nums"
                  >
                    {business.phoneDisplay}
                  </a>
                  , email{" "}
                  <a
                    href={`mailto:${business.email}`}
                    className="font-bold text-navy underline underline-offset-4"
                  >
                    {business.email}
                  </a>
                  , or contact us through our website at{" "}
                  <Link href="/contact" className="font-bold text-navy underline underline-offset-4">
                    newstarcleaning.com
                  </Link>
                  .
                </p>
              </div>

              <div>
                <h3 className="font-bold text-ink">
                  Carrier liability disclaimer
                </h3>
                <p className="text-ink leading-relaxed">
                  Wireless carriers, including but not limited to AT&amp;T,
                  T-Mobile, Verizon, and other major U.S. carriers, are
                  not liable for delayed or undelivered messages. Message
                  delivery is subject to effective transmission by your wireless
                  carrier. New Star Cleaning is not responsible for messages that
                  are not received due to carrier issues, device
                  incompatibility, or other factors outside our control.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-ink">
                  Compatible carriers
                </h3>
                <p className="text-ink leading-relaxed">
                  Our SMS messaging program is compatible with all major U.S.
                  wireless carriers, including AT&amp;T, Verizon, T-Mobile,
                  US Cellular, and most regional and prepaid carriers. Carrier
                  coverage and compatibility may vary by location.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-ink">
                  Age restriction
                </h3>
                <p className="text-ink leading-relaxed">
                  You must be 18 years of age or older to opt in to our text
                  messaging program. By consenting to receive text messages, you
                  confirm that you are at least 18 years old.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-ink">
                  Privacy
                </h3>
                <p className="text-ink leading-relaxed">
                  Your phone number and personal information collected through
                  our SMS program are subject to our{" "}
                  <Link href="/privacy" className="text-navy underline underline-offset-4">
                    Privacy Policy
                  </Link>
                  . We do not sell, rent, or share your phone number or opt-in
                  information with any third parties for marketing purposes.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-bold text-ink mb-3">
              7. Property access and security
            </h2>
            <p className="text-ink leading-relaxed">
              You are responsible for providing safe and reasonable access to
              your property for our cleaning team. Please secure valuables,
              inform us of any security systems or access codes, and make sure
              pets are safely secured during the cleaning. We are not responsible for
              damage to items not properly secured or for issues arising from
              inaccurate access instructions.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-ink mb-3">
              8. Liability and insurance
            </h2>
            <p className="text-ink leading-relaxed">
              New Star Cleaning is liability insured, with a certificate of
              insurance (COI) available on request. In the
              unlikely event of accidental damage to your property during a
              cleaning, please notify us within 24 hours. We will assess the
              situation and work with you to resolve the issue. Our liability is
              limited to the cost of repair or replacement of the damaged item,
              up to the coverage limits of our insurance policy.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-ink mb-3">
              9. Limitation of liability
            </h2>
            <p className="text-ink leading-relaxed">
              To the fullest extent permitted by law, New Star Cleaning, its
              members, employees, and contractors shall not be liable for any
              indirect, incidental, special, consequential, or punitive damages,
              including but not limited to loss of profits, data, or goodwill,
              arising out of or in connection with your use of our website or
              services. Our total liability for any claim arising out of these
              Terms shall not exceed the amount paid by you for the specific
              service giving rise to the claim.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-ink mb-3">
              10. Indemnification
            </h2>
            <p className="text-ink leading-relaxed">
              You agree to indemnify and hold harmless New Star Cleaning, its
              members, employees, and contractors from any claims, damages,
              losses, or expenses (including reasonable attorney&apos;s fees) arising
              out of your violation of these Terms, your misuse of our services,
              or your provision of inaccurate information.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-ink mb-3">
              11. Intellectual property
            </h2>
            <p className="text-ink leading-relaxed">
              All content on our website, including text, graphics, logos,
              images, and software, is the property of New Star Cleaning or its
              licensors and is protected by intellectual property laws. You may
              not reproduce, distribute, or create derivative works from our
              content without our prior written consent.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-ink mb-3">
              12. Governing law
            </h2>
            <p className="text-ink leading-relaxed">
              These Terms shall be governed by and construed in accordance with
              the laws of the State of California, without regard to its
              conflict of law principles. Any legal action or proceeding arising
              out of these Terms shall be brought exclusively in the state or
              federal courts located in Fresno County, California.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-ink mb-3">
              13. Changes to these terms
            </h2>
            <p className="text-ink leading-relaxed">
              We reserve the right to modify these Terms at any time. Any
              changes will be posted on this page with an updated &ldquo;Last
              Updated&rdquo; date. Your continued use of our website or services
              after changes are posted constitutes your acceptance of the
              revised Terms. We encourage you to review these Terms
              periodically.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-ink mb-3">
              14. Severability
            </h2>
            <p className="text-ink leading-relaxed">
              If any provision of these Terms is found to be unenforceable or
              invalid, that provision shall be limited or eliminated to the
              minimum extent necessary, and the remaining provisions shall
              remain in full force and effect.
            </p>
          </section>

          <section className="rounded-[14px] border border-hairline bg-band p-6">
            <h2 className="mt-0 font-bold text-ink mb-3">
              15. Contact us
            </h2>
            <p className="text-ink leading-relaxed mb-4">
              If you have any questions about these Terms of Service, please
              contact us:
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
          { name: "Terms of Service", url: `${business.siteUrl}/terms` },
        ]}
      />
    </div>
  );
}
