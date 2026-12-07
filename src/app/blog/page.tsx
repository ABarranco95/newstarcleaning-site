import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { socialMetadata } from "@/lib/socialMeta";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import HomeBookingLink from "@/components/HomeBookingLink";
import HomeQuoteLink from "@/components/HomeQuoteLink";
import Icon from "@/components/Icon";
import MarketPhone from "@/components/MarketPhone";
import ProofRow from "@/components/ProofRow";
import SiteHero from "@/components/SiteHero";
import { blogPosts } from "@/lib/blogPosts";

const description =
  "Local 2026 house cleaning price guides, move-out checklists, and neighborhood cleaning tips for Fresno, Clovis, and Madera homeowners and renters.";

export const metadata: Metadata = {
  title: "Fresno House Cleaning Price Guides",
  description,
  alternates: {
    canonical: "/blog",
  },
  ...socialMetadata({
    title: "Fresno House Cleaning Price Guides | New Star Cleaning",
    description,
    url: "https://newstarcleaning.com/blog",
  }),
};

const startingFloors = [
  {
    tier: "Standard cleaning",
    floor: "From $165",
    note: "Maintained homes & recurring upkeep (10-20% off Visit #2+)",
    href: "/services/standard-cleaning",
  },
  {
    tier: "Deep cleaning",
    floor: "From $235",
    note: "Baseboards, shower glass scale, vents, switch plates & trim",
    href: "/services/deep-cleaning",
  },
  {
    tier: "Empty move-in / move-out",
    floor: "From $325",
    note: "Empty rooms plus inside cleared cabinets, drawers & closets",
    href: "/services/move-out-cleaning",
  },
] as const;

export default function BlogIndexPage() {
  const posts = [...blogPosts].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );

  const featuredPost =
    posts.find((post) => post.slug === "house-cleaning-cost-fresno") ?? posts[0];

  const pricingGuides = posts.filter((post) => post.category === "Pricing guides");
  const neighborhoodGuides = posts.filter(
    (post) =>
      post.category === "Local guides" || post.category === "Neighborhood guides",
  );
  const otherGuides = posts.filter(
    (post) =>
      post.category !== "Pricing guides" &&
      post.category !== "Local guides" &&
      post.category !== "Neighborhood guides",
  );

  const groups = [
    {
      id: "pricing-guides",
      heading: "2026 Fresno and Clovis pricing guides",
      lead: "Upfront starting floors ($165 standard, $235 deep, $325 move-out), add-on rates, and what moves a flat-rate quote.",
      items: pricingGuides,
    },
    {
      id: "neighborhood-guides",
      heading: "Fresno, Clovis and Madera neighborhood guides",
      lead: "Local housing stock, new-build drywall dust, hard-water shower glass scale, and route notes by ZIP code.",
      items: neighborhoodGuides,
    },
    {
      id: "comparisons-checklists",
      heading: "Buyer comparisons, commercial guides and checklists",
      lead: "Side-by-side comparisons, preparation notes, and turnover checklists for homeowners and facility managers.",
      items: otherGuides,
    },
  ].filter((group) => group.items.length > 0);

  return (
    <div className="site-reference">
      <SiteHero
        title="Fresno and Clovis house cleaning guides"
        description="Upfront 2026 pricing breakdowns, room-by-room checklists, and neighborhood cleaning notes for Fresno, Clovis, and Madera."
        proof={<ProofRow tone="light" />}
        breadcrumbs={[{ label: "Home", href: "/" }]}
      >
        <nav className="site-links" aria-label="Guide categories">
          <a href="#pricing-guides">Pricing guides ({pricingGuides.length})</a>
          <a href="#neighborhood-guides">
            Neighborhood guides ({neighborhoodGuides.length})
          </a>
          <a href="#comparisons-checklists">
            Comparisons &amp; checklists ({otherGuides.length})
          </a>
          <Link href="/checklist">45-point checklist</Link>
        </nav>
      </SiteHero>

      {featuredPost ? (
        <section
          className="border-b border-hairline bg-paper"
          aria-labelledby="featured-guide-heading"
        >
          <div className="site-section grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <article className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate tabular-nums">
                <span className="font-bold text-primary">Featured 2026 cost guide</span>
                <span className="border-l border-hairline pl-4">
                  {featuredPost.readMinutes} min read
                </span>
              </div>
              <h2 id="featured-guide-heading" className="mt-3">
                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="hover:text-primary hover:underline hover:underline-offset-4"
                >
                  {featuredPost.title}
                </Link>
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate">
                {featuredPost.excerpt}
              </p>
              <div className="site-actions">
                <Link href={`/blog/${featuredPost.slug}`} className="home-button">
                  Read 2026 price guide
                </Link>
                <Link href="/pricing" className="home-text-link">
                  Interactive pricing table
                </Link>
              </div>
            </article>

            <aside
              className="rounded-lg border border-hairline bg-band-subtle p-6 lg:col-span-5"
              aria-label="2026 Fresno and Clovis starting floors"
            >
              <h3 className="text-lg font-bold text-ink">
                2026 starting floors at a glance
              </h3>
              <dl className="mt-4 divide-y divide-hairline border-t border-hairline">
                {startingFloors.map((row) => (
                  <div key={row.tier} className="py-3.5">
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="font-bold text-ink">
                        <Link
                          href={row.href}
                          className="hover:text-primary hover:underline hover:underline-offset-4"
                        >
                          {row.tier}
                        </Link>
                      </dt>
                      <dd className="shrink-0 font-bold text-primary tabular-nums">
                        {row.floor}
                      </dd>
                    </div>
                    <p className="mt-1 text-sm leading-snug text-slate">{row.note}</p>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-sm leading-snug text-slate">
                All supplies, color-coded microfiber, HEPA vacuums, and dry blind dusting included.
              </p>
            </aside>
          </div>
        </section>
      ) : null}

      {groups.map((group, groupIndex) => (
        <section
          key={group.id}
          id={group.id}
          className={`scroll-mt-24 ${
            groupIndex % 2 === 0
              ? "border-b border-hairline bg-band-subtle"
              : "border-b border-hairline bg-paper"
          }`}
          aria-labelledby={`${group.id}-title`}
        >
          <div className="site-section">
            <div className="ns-section-head">
              <div>
                <h2 id={`${group.id}-title`} className="ns-h2">
                  {group.heading}
                </h2>
                <p className="site-intro">{group.lead}</p>
              </div>
              <span className="text-sm font-bold text-slate tabular-nums">
                {group.items.length} guides
              </span>
            </div>

            <div className="mt-6 grid gap-x-10 gap-y-0 md:grid-cols-2">
              {group.items.map((post) => (
                <article key={post.slug} className="border-t border-hairline py-6">
                  <Link href={`/blog/${post.slug}`} className="group block">
                    <div className="flex items-center justify-between gap-3 text-sm text-slate tabular-nums">
                      <span>{post.category}</span>
                      <span>{post.readMinutes} min read</span>
                    </div>
                    <h3 className="mt-2 text-xl font-bold leading-snug text-ink transition-colors duration-150 group-hover:text-primary group-hover:underline group-hover:underline-offset-4">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-slate">
                      {post.excerpt}
                    </p>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="ns-moon-haze" aria-labelledby="blog-closing-heading">
        <div className="home-wrap">
          <div className="ns-closing-sheet grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 id="blog-closing-heading">Check your exact flat-rate price in 60 seconds</h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate">
                Enter your home size and Fresno, Clovis, or Madera ZIP code to see upfront pricing
                for Standard, Deep Clean, or Empty Move-Out with $0 charged today.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <Suspense
                fallback={
                  <Link href="/book-now" className="home-button">
                    See your price
                  </Link>
                }
              >
                <HomeQuoteLink className="home-button">See your price</HomeQuoteLink>
              </Suspense>
              <HomeBookingLink placement="footer" />
              <MarketPhone className="home-text-link tabular-nums" location="blog_index_cta">
                <Icon name="phone" />{" "}
              </MarketPhone>
            </div>
          </div>
        </div>
      </section>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://newstarcleaning.com" },
          { name: "Blog", url: "https://newstarcleaning.com/blog" },
        ]}
      />
    </div>
  );
}
