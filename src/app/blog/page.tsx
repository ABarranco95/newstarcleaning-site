import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import Icon from "@/components/Icon";
import SiteHero from "@/components/SiteHero";
import { blogPosts } from "@/lib/blogPosts";
import { business } from "@/lib/business";
import { homeResultPhotos } from "@/lib/realWorkPhotos";
import { socialMetadata } from "@/lib/socialMeta";

const PAGE_TITLE = "Fresno, Clovis & Madera Cleaning Guides | New Star Cleaning";
const PAGE_DESCRIPTION =
  "House cleaning cost guides, neighborhood checklists, and buyer comparisons for Fresno, Clovis, and Madera homes and offices from New Star Cleaning.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "/blog",
  },
  ...socialMetadata({
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${business.siteUrl}/blog`,
  }),
};

const CATEGORY_ORDER = [
  "Pricing guides",
  "Local guides",
  "Buyer guides",
  "Commercial guides",
  "Move-out",
  "Cleaning guides",
  "Tips",
] as const;

function categoryAnchorId(category: string): string {
  return `category-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

function formatPublishedDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function BlogIndexPage() {
  const sortedPosts = [...blogPosts].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );

  const groupedCategories = CATEGORY_ORDER.map((category) => ({
    category,
    id: categoryAnchorId(category),
    posts: sortedPosts.filter((post) => post.category === category),
  })).filter((group) => group.posts.length > 0);

  return (
    <div className="site-reference">
      <SiteHero
        eyebrow="Cleaning notes and pricing guides"
        title="House and commercial cleaning guides for Fresno, Clovis & Madera"
        description="Published 2026 pricing guides, neighborhood surface checklists, empty-home turnover rules, and workplace comparisons from New Star Cleaning."
        photo={homeResultPhotos[0]}
        breadcrumbs={[{ label: "New Star", href: "/" }]}
      >
        <nav
          aria-label="Guide categories"
          className="flex flex-wrap items-center gap-2"
        >
          {groupedCategories.map((group) => (
            <a
              key={group.id}
              href={`#${group.id}`}
              className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-[6px] border border-[#E0E4EA] bg-[#FFFFFF] px-3.5 py-2 text-[14px] font-bold text-[#0E2A4D] transition-colors hover:border-[#0E2A4D] hover:bg-[#F1F3F5]"
            >
              <span>{group.category}</span>
              <span className="tabular-nums font-normal text-[#525D6E]">
                {group.posts.length}
              </span>
            </a>
          ))}
        </nav>
      </SiteHero>

      <div className="mx-auto max-w-[1200px] px-5 py-12 md:px-8 lg:px-10 lg:py-16">
        {groupedCategories.map((group, groupIndex) => (
          <section
            key={group.id}
            id={group.id}
            aria-labelledby={`${group.id}-heading`}
            className={
              groupIndex === 0
                ? "scroll-mt-24"
                : "mt-16 scroll-mt-24 border-t border-[#E0E4EA] pt-12"
            }
          >
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
              <h2 id={`${group.id}-heading`} className="type-h2 text-[#111927]">
                {group.category}
              </h2>
              <p className="text-[14px] tabular-nums text-[#525D6E]">
                {group.posts.length}{" "}
                {group.posts.length === 1 ? "guide" : "guides"}
              </p>
            </div>

            <div className="divide-y divide-[#E0E4EA] border-y border-[#E0E4EA]">
              {group.posts.map((post) => (
                <article key={post.slug} className="py-6">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group grid min-h-[44px] gap-3 py-1 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start lg:gap-10"
                  >
                    <div className="min-w-0 max-w-[66ch]">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] tabular-nums text-[#525D6E]">
                        <time dateTime={post.publishedAt}>
                          {formatPublishedDate(post.publishedAt)}
                        </time>
                        <span>{post.readMinutes} min read</span>
                      </div>
                      <h3 className="mt-2 font-sans text-[16px] font-bold leading-[1.35] text-[#111927] group-hover:text-[#0E2A4D] group-hover:underline group-hover:underline-offset-4 lg:text-[18px]">
                        {post.title}
                      </h3>
                      <p className="mt-2 text-[16px] leading-[1.55] text-[#525D6E] lg:text-[18px] lg:leading-[1.6]">
                        {post.excerpt}
                      </p>
                    </div>
                    <span className="mt-1 inline-flex min-h-[44px] min-w-[44px] items-center text-[16px] font-bold text-[#0E2A4D] underline underline-offset-4 lg:mt-6 lg:text-[18px]">
                      Read guide
                    </span>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section
        className="ns-moon-haze-stage"
        aria-labelledby="blog-closing-heading"
      >
        <div className="relative z-10 mx-auto max-w-[1200px] px-5 md:px-8 lg:px-10">
          <div className="rounded-[14px] border border-hairline bg-paper p-6 text-ink lg:p-8">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
              <div className="max-w-[66ch]">
                <p className="text-[14px] text-[#525D6E]">
                  Serving {business.serviceAreaName}
                </p>
                <h2
                  id="blog-closing-heading"
                  className="type-h2 mt-2 text-[#111927]"
                >
                  Check your flat-rate price before you book
                </h2>
                <p className="mt-4 text-[16px] leading-[1.55] text-[#525D6E] lg:text-[18px] lg:leading-[1.6]">
                  Standard cleaning from{" "}
                  <strong className="tabular-nums text-[#111927]">$165</strong>,
                  deep cleaning from{" "}
                  <strong className="tabular-nums text-[#111927]">$235</strong>,
                  and empty-home move-out cleaning from{" "}
                  <strong className="tabular-nums text-[#111927]">$325</strong>.
                  Liability insured, certificate of insurance (COI) available on
                  request.
                </p>
                <div className="site-links mt-4">
                  <Link href="/cleaning-services-fresno">
                    Fresno house cleaning
                  </Link>
                  <Link href="/cleaning-services-clovis">
                    Clovis house cleaning
                  </Link>
                  <Link href="/cleaning-services-madera">
                    Madera house cleaning
                  </Link>
                  <Link href="/checklist">45-point cleaning checklist</Link>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link href="/book-now" className="home-button">
                  Book online
                </Link>
                <a
                  href={business.phoneHref}
                  className="home-button-secondary tabular-nums"
                  data-phone-location="blog_index_cta"
                >
                  <Icon name="phone" /> {business.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: business.siteUrl },
          { name: "Blog", url: `${business.siteUrl}/blog` },
        ]}
      />
    </div>
  );
}
