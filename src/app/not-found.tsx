import type { Metadata } from "next";
import Link from "next/link";
import MarketPhone from "@/components/MarketPhone";
import SiteHero from "@/components/SiteHero";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | New Star Cleaning" },
  description:
    "That page could not be found. Check flat-rate house cleaning prices in Fresno, Clovis, and Madera, browse our 45-point checklist, or call (559) 785-2822.",
  robots: { index: false, follow: true },
};

const recoveryLinks = [
  { href: "/", label: "Home" },
  { href: "/book-now", label: "Book online" },
  { href: "/services", label: "Cleaning services" },
  { href: "/service-areas", label: "Fresno, Clovis & Madera areas" },
  { href: "/checklist", label: "45-point checklist" },
  { href: "/our-work", label: "Before & after photos" },
  { href: "/contact", label: "Contact us" },
] as const;

export default function NotFound() {
  return (
    <div className="site-reference">
      <SiteHero
        eyebrow="404 | Page not found"
        title="That page is not here"
        description="The link may have moved. Use the links below to check flat-rate house cleaning prices in Fresno, Clovis, and Madera, or call our local desk directly."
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
        id="quote"
        data-quote-form="true"
        className="site-section pb-24"
        aria-labelledby="not-found-links"
      >
        <h2 id="not-found-links">Popular pages</h2>
        <nav
          aria-label="Page recovery"
          className="site-links mt-6 flex flex-wrap gap-3"
        >
          {recoveryLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[10px] border border-hairline bg-paper px-4 text-base font-bold text-navy underline underline-offset-4 lg:text-lg"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </section>
    </div>
  );
}
