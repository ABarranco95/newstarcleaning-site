import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import Link from "next/link";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { blogPosts } from "@/lib/blogPosts";
import SiteHero from "@/components/SiteHero";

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

export default function BlogIndexPage() {
  const posts = [...blogPosts].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
  const pricingGuides = posts.filter((post) => post.category === "Pricing guides");
  const neighborhoodGuides = posts.filter(
    (post) => post.category === "Neighborhood guides",
  );
  const otherGuides = posts.filter(
    (post) =>
      post.category !== "Pricing guides" &&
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
      lead: "Local housing stock, new-build drywall dust, hard-water glass scale, and route notes by ZIP code.",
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
        breadcrumbs={[{ label: "Home", href: "/" }]}
      >
        <div className="site-links">
          <Link href="/checklist" className="home-text-link">
            Room-by-room checklist
          </Link>
          <Link href="/service-areas" className="home-text-link">
            Fresno, Clovis and Madera areas
          </Link>
          <Link href="/book-now" className="home-text-link">
            Check your ZIP price
          </Link>
        </div>
      </SiteHero>

      {groups.map((group, groupIndex) => (
        <section
          key={group.id}
          id={group.id}
          className={
            groupIndex % 2 === 1
              ? "border-y border-[#E0E4EA] bg-[#F1F3F5]"
              : "bg-white"
          }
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
            </div>
            <div className="site-directory site-directory-cards mt-6">
              {group.items.map((post) => (
                <article key={post.slug}>
                  <Link href={`/blog/${post.slug}`}>
                    <p className="site-note tabular-nums">
                      {post.category} · {post.readMinutes} min read
                    </p>
                    <h3 className="text-xl font-bold text-[#0E2A4D]">
                      {post.title}
                    </h3>
                    <p>{post.excerpt}</p>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://newstarcleaning.com" },
          { name: "Blog", url: "https://newstarcleaning.com/blog" },
        ]}
      />
    </div>
  );
}
