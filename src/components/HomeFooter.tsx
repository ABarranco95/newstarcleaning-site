"use client";

import { usePathname } from "next/navigation";
import { siteQuoteHref } from "@/lib/siteQuoteContext";
import Image from "next/image";
import Link from "next/link";
import HomeBookingLink from "@/components/HomeBookingLink";
import HomeQuoteLink from "@/components/HomeQuoteLink";
import { Suspense } from "react";
import { business } from "@/lib/business";

const groups = [
  {
    label: "Home cleaning",
    links: [
      ["What's included checklist", "/checklist"],
      ["Standard cleaning", "/services/standard-cleaning"],
      ["Deep cleaning", "/services/deep-cleaning"],
      ["Move-in / move-out", "/services/move-out-cleaning"],
      ["Recurring maid service", "/maid-service-fresno"],
      ["Apartment & condo cleaning", "/apartment-cleaning-fresno"],
      ["Airbnb & rental turnovers", "/airbnb-cleaning-fresno"],
      ["Before & after gallery", "/our-work"],
      ["All services", "/services"],
    ],
  },
  {
    label: "Service areas",
    links: [
      ["Fresno house cleaning", "/cleaning-services-fresno"],
      ["Clovis house cleaning", "/cleaning-services-clovis"],
      ["Madera house cleaning", "/cleaning-services-madera"],
      ["North Fresno cleaning", "/cleaning-services-north-fresno"],
      ["Woodward Park cleaning", "/cleaning-services-woodward-park"],
      ["Fig Garden cleaning", "/cleaning-services-fig-garden"],
      ["Tower District cleaning", "/cleaning-services-tower-district"],
      ["All service areas", "/service-areas"],
    ],
  },
  {
    label: "Pricing & local",
    links: [
      ["Pricing & cost guide", "/pricing"],
      ["Fresno cleaning cost", "/blog/house-cleaning-cost-fresno"],
      ["Clovis cleaning cost", "/blog/house-cleaning-cost-clovis"],
      ["Deep cleaning cost", "/blog/deep-cleaning-cost-fresno"],
      ["Move-out cleaning cost", "/blog/move-out-cleaning-cost-fresno"],
      ["Compare Fresno cleaners", "/blog/best-house-cleaners-fresno-clovis"],
      ["Deep cleaning in Fresno", "/deep-cleaning-fresno"],
      ["Deep cleaning in Clovis", "/deep-cleaning-clovis"],
      ["Move-out cleaning Clovis", "/move-out-cleaning-clovis"],
      ["Move-out cleaning Fresno", "/move-out-cleaning-fresno"],
    ],
  },
  {
    label: "New Star",
    links: [
      ["About", "/about"],
      ["Contact", "/contact"],
      ["Local cleaning guides", "/blog"],
      ["Commercial cleaning Fresno", "/services/commercial-cleaning"],
      ["Post-construction", "/services/post-construction-cleaning"],
      ["Commercial cost guide", "/blog/commercial-cleaning-cost-fresno"],
      ["Franchise vs local office", "/blog/janitorial-franchise-vs-local-commercial-cleaning-fresno"],
      ["Request a walkthrough", "/commercial-quote"],
    ],
  },
] as const;

export default function HomeFooter() {
  const pathname = usePathname();
  const quoteHref = siteQuoteHref(pathname, "");

  return (
    <footer className="home-footer">
      <div className="home-footer-inner">
        <div className="home-footer-navigation">
          <div className="home-footer-brand">
            <Image
              src="/brand/nsc-lockup-horizontal-reverse.svg"
              alt="New Star Cleaning"
              width={640}
              height={150}
            />
            <p>{business.serviceAreaDescription}</p>
            <p className="home-footer-proof">
              Cleaning homes since 2020. Insured, with a certificate of insurance available on request.
            </p>
            <address>
              <a href={business.phoneHref} data-phone-location="footer_address">
                {business.phoneDisplay}
              </a>
              <br />
              Mon-Sat 8am-6pm
            </address>
            <div className="home-footer-contact">
              <a href={business.phoneHref.replace("tel:", "sms:")}>Text us</a>
              <HomeBookingLink placement="footer" onDark />
              <Suspense fallback={<Link href={quoteHref}>Get a quote</Link>}>
                <HomeQuoteLink className="home-text-link home-text-link-light">Get a quote</HomeQuoteLink>
              </Suspense>
            </div>
          </div>

          <nav className="home-footer-nav" aria-label="Footer navigation">
            {groups.map((group) => (
              <div key={group.label} className="home-footer-column">
                <p className="home-footer-column-label">{group.label}</p>
                <ul>
                  {group.links.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href}>{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <nav className="home-footer-nav-mobile" aria-label="Footer navigation">
            {groups.map((group) => (
              <details key={group.label} className="home-footer-group">
                <summary>
                  {group.label}
                  <span aria-hidden="true">+</span>
                </summary>
                <ul>
                  {group.links.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href}>{label}</Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </nav>
        </div>

        <div className="home-footer-legal">
          <span>&copy; New Star Cleaning LLC</span>
          <div>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
