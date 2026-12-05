import type { Metadata } from "next";
import Link from "next/link";
import MarketPhone from "@/components/MarketPhone";
import SiteHero from "@/components/SiteHero";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | New Star Cleaning" },
  description:
    "That page could not be found. Check flat-rate house cleaning prices in Fresno, Clovis, and Madera, browse our 40-point checklist, or call (559) 785-2822.",
  robots: { index: false, follow: true },
};

const recoveryLinks = [
  { href: "/services", label: "Cleaning services" },
  { href: "/service-areas", label: "Fresno, Clovis & Madera areas" },
  { href: "/checklist", label: "40-point checklist" },
  { href: "/our-work", label: "Before & after photos" },
  { href: "/about", label: "About New Star Cleaning" },
  { href: "/contact", label: "Contact us" },
] as const;

export default function NotFound() {
  return (
    <div className="site-reference">
      <SiteHero
        eyebrow="404 page not found"
        title="We couldn't find that page"
        description="The link may be outdated or moved. You can check flat-rate house cleaning prices in Fresno, Clovis, and Madera online, or call or text us at (559) 785-2822."
      >
        <div className="site-actions">
          <Link href="/book-now" className="home-button">
            See your flat-rate price
          </Link>
          <Link href="/" className="home-button-secondary">
            Return home
          </Link>
        </div>
        <MarketPhone className="site-hero-phone mt-4" location="not_found" />
      </SiteHero>

      <section
        className="site-section pb-24"
        aria-labelledby="not-found-links"
      >
        <h2 id="not-found-links">Popular pages</h2>
        <nav
          aria-label="Page recovery"
          className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {recoveryLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex min-h-[48px] items-center border-b border-hairline py-2 text-base font-bold text-navy transition-colors hover:underline hover:underline-offset-4 lg:text-lg"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </section>
    </div>
  );
}
