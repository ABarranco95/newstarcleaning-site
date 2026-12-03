"use client";

import Image from "next/image";
import Link from "next/link";
import HomeBookingLink from "@/components/HomeBookingLink";
import HomeQuoteLink from "@/components/HomeQuoteLink";
import { business } from "@/lib/business";

type ShawEntityRecord = {
  streetAddress?: string;
  addressLocality?: string;
  addressRegion?: string;
  postalCode?: string;
  googleMapsUrl?: string;
};

type BusinessWithShawGate = typeof business & {
  shawEntityLive?: boolean;
  shawEntity?: ShawEntityRecord;
};

const groups = [
  {
    label: "Home cleaning",
    links: [
      ["Standard cleaning", "/services/standard-cleaning"],
      ["Deep cleaning", "/services/deep-cleaning"],
      ["Move-in / move-out", "/services/move-out-cleaning"],
      ["All services", "/services"],
      ["Service checklist", "/checklist"],
      ["Our work", "/our-work"],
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
      ["All cleaning guides", "/blog"],
      ["Commercial cleaning Fresno", "/services/commercial-cleaning"],
      ["Post-construction", "/services/post-construction-cleaning"],
      ["Commercial cost guide", "/blog/commercial-cleaning-cost-fresno"],
      ["Franchise vs local office", "/blog/janitorial-franchise-vs-local-commercial-cleaning-fresno"],
      ["Request a walkthrough", "/commercial-quote"],
    ],
  },
] as const;

export default function HomeFooter() {
  const biz = business as BusinessWithShawGate;
  const shawLive =
    "shawEntityLive" in business &&
    Boolean((business as { shawEntityLive?: boolean }).shawEntityLive);
  const activeMapsUrl =
    shawLive && biz.shawEntity?.googleMapsUrl
      ? biz.shawEntity.googleMapsUrl
      : business.googleMapsUrl;
  const shawStreetLine =
    shawLive &&
    biz.shawEntity?.streetAddress &&
    biz.shawEntity?.addressLocality &&
    biz.shawEntity?.addressRegion &&
    biz.shawEntity?.postalCode
      ? `${biz.shawEntity.streetAddress}, ${biz.shawEntity.addressLocality}, ${biz.shawEntity.addressRegion} ${biz.shawEntity.postalCode}`
      : null;

  return (
    <footer className="home-footer">
      <div className="home-footer-inner">
        <div className="home-footer-navigation">
          <div className="home-footer-brand">
            <Image
              src="/brand/nsc-lockup-horizontal-reverse.svg"
              alt="New Star Cleaning"
              width={176}
              height={41}
            />
            <p>{business.serviceAreaDescription}</p>
            <p className="home-footer-proof">
              Insured local crews trusted by hundreds of happy clients in Fresno, Clovis, and Madera. COI available on request.
            </p>
            <address>
              {shawStreetLine ? (
                <>
                  <span>{shawStreetLine}</span>
                  <br />
                </>
              ) : null}
              <a
                href={business.phoneHref}
                data-phone-location="footer_address"
                className="inline-flex min-h-[44px] min-w-[44px] items-center"
              >
                {business.phoneDisplay}
              </a>
              <br />
              {business.hoursDisplay}
            </address>
            <div className="home-footer-contact">
              <a
                href={business.phoneHref.replace("tel:", "sms:")}
                className="inline-flex min-h-[44px] min-w-[44px] items-center"
              >
                Text us
              </a>
              <HomeBookingLink placement="footer" onDark />
              <HomeQuoteLink className="home-text-link home-text-link-light inline-flex min-h-[44px] min-w-[44px] items-center">
                Get a quote
              </HomeQuoteLink>
              <a
                href={activeMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="home-text-link home-text-link-light inline-flex min-h-[44px] min-w-[44px] items-center"
              >
                Google Business Profile
              </a>
            </div>
          </div>

          <nav className="home-footer-nav" aria-label="Footer navigation">
            {groups.map((group) => (
              <div key={group.label} className="home-footer-column">
                <p className="home-footer-column-label">{group.label}</p>
                <ul>
                  {group.links.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href} className="inline-flex min-h-[44px] min-w-[44px] items-center">
                        {label}
                      </Link>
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
                      <Link href={href} className="inline-flex min-h-[44px] min-w-[44px] items-center">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </nav>
        </div>

        <div className="home-footer-legal">
          <span>© New Star Cleaning LLC</span>
          <div>
            <Link href="/privacy" className="inline-flex min-h-[44px] min-w-[44px] items-center">
              Privacy
            </Link>
            <Link href="/terms" className="inline-flex min-h-[44px] min-w-[44px] items-center">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
