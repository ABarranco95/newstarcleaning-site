import Link from "next/link";
import MarketPhone from "@/components/MarketPhone";
import SiteHero from "@/components/SiteHero";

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

      <section className="site-section" aria-labelledby="not-found-links">
        <h2 id="not-found-links">Popular pages</h2>
        <nav aria-label="Page recovery" className="site-links mt-6">
          <Link href="/">Home</Link>
          <Link href="/book-now">Book online</Link>
          <Link href="/services">Cleaning services</Link>
          <Link href="/service-areas">Fresno, Clovis &amp; Madera areas</Link>
          <Link href="/checklist">45-point checklist</Link>
          <Link href="/our-work">Before &amp; after photos</Link>
          <Link href="/contact">Contact us</Link>
        </nav>
      </section>
    </div>
  );
}
