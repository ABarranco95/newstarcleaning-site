import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { socialMetadata } from "@/lib/socialMeta";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FresnoInstantPriceCalculator from "@/components/FresnoInstantPriceCalculator";
import GoogleRating from "@/components/GoogleRating";
import Icon from "@/components/Icon";
import PricePicker from "@/components/PricePicker";
import ProofRow from "@/components/ProofRow";
import SiteHero from "@/components/SiteHero";
import { blogPosts, getBlogPost } from "@/lib/blogPosts";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { business } from "@/lib/business";

const directBookingUrl = resolveDirectBookingUrl();

function blogCalcService(
  slug: string,
  defaultService?: string,
): "STANDARD" | "DEEP" | "MOVE_OUT" {
  const signal = `${defaultService ?? ""} ${slug}`.toLowerCase();
  if (signal.includes("move-out") || signal.includes("move-in")) return "MOVE_OUT";
  if (signal.includes("deep")) return "DEEP";
  return "STANDARD";
}

function blogCalcCity(ctaQuoteHref?: string): string | undefined {
  if (!ctaQuoteHref || !ctaQuoteHref.includes("?")) return undefined;
  const query = new URLSearchParams(ctaQuoteHref.split("?")[1] ?? "");
  return query.get("city") || undefined;
}

interface RouteParams {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: RouteParams): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  return {
    title: { absolute: post.metaTitle },
    description: post.metaDescription,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    ...socialMetadata({
      type: "article",
      title: post.metaTitle,
      description: post.metaDescription,
      url: `https://newstarcleaning.com/blog/${post.slug}`,
      publishedTime: post.publishedAt,
    }),
  };
}

export default async function BlogPostPage({ params }: RouteParams) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const isTurnoverGuide =
    post.slug === "move-out-cleaning-checklist-before-inspection";
  const defaultScopeLinks = post.slug.includes("deep")
    ? [{ href: "/services/deep-cleaning", label: "See the deep-cleaning scope" }]
    : post.slug.includes("move-out")
      ? [{ href: "/services/move-out-cleaning", label: "See the move-out scope" }]
      : [{ href: "/services/standard-cleaning", label: "Review the scope" }];
  const scopeLinks = post.relatedLinks?.length
    ? post.relatedLinks
    : defaultScopeLinks;
  const quoteHref =
    post.ctaQuoteHref ??
    (isTurnoverGuide ? "/book-now?service=move-out-cleaning" : "/book-now");
  const ctaHeadline =
    post.ctaHeadline ??
    (isTurnoverGuide ? "Planning a move?" : "Ready for a cleaning quote?");
  const formattedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
  const costGuide = post.costGuide;
  const isCommercialGuide = quoteHref.startsWith("/commercial-quote");
  const defaultCalcService = blogCalcService(
    post.slug,
    costGuide?.defaultService,
  );
  const defaultCalcCity = blogCalcCity(post.ctaQuoteHref);
  const useInlineInstantCalculator = Boolean(
    costGuide && post.category !== "Pricing guides",
  );

  const tocItems: { id: string; label: string }[] = [];
  post.body.forEach((section, index) => {
    if (section.heading) {
      tocItems.push({ id: `section-${index}`, label: section.heading });
    }
  });
  if (post.faqs && post.faqs.length > 0) {
    tocItems.push({ id: "guide-faqs", label: "Frequently asked questions" });
  }
  if (!costGuide && !isCommercialGuide) {
    tocItems.push({
      id: "instant-estimate",
      label: "Check your flat-rate price in 60 seconds",
    });
  }

  const heroCalculatorVisual = costGuide ? (
    <div className="cost-guide-picker">
      <Suspense fallback={null}>
        {useInlineInstantCalculator ? (
          <FresnoInstantPriceCalculator
            id="price"
            compact
            defaultService={defaultCalcService}
            defaultCity={defaultCalcCity}
            directBookingUrl={directBookingUrl}
            source={costGuide.priceSource}
          />
        ) : (
          <PricePicker
            id="price"
            source={costGuide.priceSource}
            leadSource={costGuide.priceSource}
            service={costGuide.defaultService}
            directBookingUrl={directBookingUrl}
            quoteHref="#price"
          />
        )}
      </Suspense>
    </div>
  ) : undefined;

  return (
    <div className="site-reference">
      <SiteHero
        title={post.title}
        description={costGuide ? costGuide.leadLine : post.excerpt}
        proof={<ProofRow tone="light" />}
        visual={heroCalculatorVisual}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Cleaning guides", href: "/blog" },
        ]}
      >
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate tabular-nums">
          <time dateTime={post.publishedAt}>{formattedDate}</time>
          <span className="border-l border-hairline pl-4">
            {post.readMinutes} min read
          </span>
          <span className="border-l border-hairline pl-4">{post.category}</span>
        </div>

        {costGuide ? (
          <div className="cost-guide-tiers tabular-nums">
            {costGuide.snapshotCards.map((card) => (
              <div
                key={card.label}
                className="cost-guide-tier rounded-md border border-hairline bg-paper"
              >
                <div className="cost-guide-tier-head">
                  <strong>{card.label}</strong>
                  <span className="cost-guide-tier-price">{card.price}</span>
                </div>
                <p>{card.detail}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="site-actions">
            {isCommercialGuide ? (
              <Link href={quoteHref} className="home-button">
                Request a walkthrough
              </Link>
            ) : (
              <a href="#instant-estimate" className="home-button">
                Check your flat-rate price
              </a>
            )}
            <a
              href={business.phoneHref}
              className="home-text-link tabular-nums"
              data-phone-location="blog_hero"
            >
              <Icon name="phone" /> {business.phoneDisplay}
            </a>
          </div>
        )}
      </SiteHero>

      <div className="site-section grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        <aside className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
          <nav className="site-disclosures lg:hidden" aria-label="In this guide">
            <details>
              <summary>In this guide ({tocItems.length})</summary>
              <ul className="site-list">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </details>
          </nav>

          <div className="hidden rounded-lg border border-hairline bg-band-subtle p-6 lg:block">
            <nav aria-label="Table of contents">
              <p className="text-sm font-bold text-ink">In this guide</p>
              <ol className="mt-4 divide-y divide-hairline border-t border-hairline">
                {tocItems.map((item, idx) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="group flex items-baseline gap-3 py-3 text-sm leading-snug text-ink transition-colors duration-150 hover:text-primary"
                    >
                      <span className="shrink-0 text-xs font-bold text-primary tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="group-hover:underline group-hover:underline-offset-4">
                        {item.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="mt-5 border-t border-hairline pt-5">
              {costGuide ? (
                <a href="#price" className="home-button w-full text-base">
                  Check your ZIP price
                </a>
              ) : isCommercialGuide ? (
                <Link href={quoteHref} className="home-button w-full text-base">
                  Request a walkthrough
                </Link>
              ) : (
                <a href="#instant-estimate" className="home-button w-full text-base">
                  Check your ZIP price
                </a>
              )}
              <a
                href={business.phoneHref}
                className="home-text-link mt-3 w-full justify-center tabular-nums"
                data-phone-location="blog_toc"
              >
                <Icon name="phone" /> {business.phoneDisplay}
              </a>
            </div>
          </div>
        </aside>

        <article className="site-document max-w-none p-0 lg:col-span-8">
          {costGuide ? (
            <div
              className="cost-guide-table-wrap mt-0 rounded-lg border border-hairline bg-paper"
              tabIndex={0}
              role="region"
              aria-label={costGuide.comparisonTable.caption}
            >
              <table className="site-comparison tabular-nums">
                <caption>{costGuide.comparisonTable.caption}</caption>
                <thead>
                  <tr>
                    {costGuide.comparisonTable.headers.map((header) => (
                      <th key={header} scope="col">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {costGuide.comparisonTable.rows.map((row) => (
                    <tr key={row[0]}>
                      <th scope="row">{row[0]}</th>
                      <td>{row[1]}</td>
                      <td>{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}

          {post.body.map((section, i) => (
            <section
              id={`section-${i}`}
              key={i}
              tabIndex={-1}
              className="scroll-mt-28"
            >
              {section.heading ? (
                <h2 className={i === 0 && !costGuide ? "!mt-0" : undefined}>
                  {section.heading}
                </h2>
              ) : null}
              {section.paragraphs.map((paragraph, j) => (
                <p key={j}>{paragraph}</p>
              ))}
              {section.table ? (
                <div
                  className="cost-guide-table-wrap rounded-lg border border-hairline bg-paper"
                  tabIndex={0}
                  role="region"
                  aria-label={section.table.caption}
                >
                  <table className="site-comparison tabular-nums">
                    <caption>{section.table.caption}</caption>
                    <thead>
                      <tr>
                        {section.table.headers.map((header) => (
                          <th key={header} scope="col">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row) => (
                        <tr key={row[0]}>
                          <th scope="row">{row[0]}</th>
                          <td>{row[1]}</td>
                          <td>{row[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
              {section.links && section.links.length > 0 ? (
                <div className="site-links">
                  {section.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="home-text-link"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </section>
          ))}

          {post.faqs && post.faqs.length > 0 ? (
            <section
              id="guide-faqs"
              tabIndex={-1}
              className="scroll-mt-28"
              aria-labelledby="guide-faqs-title"
            >
              <h2 id="guide-faqs-title">Frequently asked questions</h2>
              <div className="site-disclosures">
                {post.faqs.map((faq) => (
                  <details key={faq.question}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          ) : null}

          {!costGuide && !isCommercialGuide ? (
            <section
              id="instant-estimate"
              tabIndex={-1}
              className="mt-12 scroll-mt-28 border-t border-hairline pt-8"
              aria-labelledby="blog-calc-title"
            >
              <h2 id="blog-calc-title" className="!mt-0 mb-4">
                Check your flat-rate price in 60 seconds
              </h2>
              <Suspense fallback={null}>
                <FresnoInstantPriceCalculator
                  id="price"
                  compact
                  defaultService={defaultCalcService}
                  defaultCity={defaultCalcCity}
                  directBookingUrl={directBookingUrl}
                  source={`blog_${post.slug}`}
                />
              </Suspense>
            </section>
          ) : null}

          <div className="mt-10 border-t border-hairline pt-6">
            <div className="site-links">
              {scopeLinks.map((link) => (
                <Link key={link.href} href={link.href} className="home-text-link">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </article>
      </div>

      <section className="ns-moon-haze" aria-labelledby="blog-post-closing-heading">
        <div className="home-wrap">
          <div className="ns-closing-sheet grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <GoogleRating />
              <h2 id="blog-post-closing-heading" className="mt-3">
                {ctaHeadline}
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate">
                {isCommercialGuide
                  ? "Share your facility or project details and preferred timing. We review the scope on a walkthrough or photo check and put your month-to-month proposal in writing. Certificate of insurance (COI) available on request. Serving Fresno, Clovis, and Madera."
                  : "Send your home details and preferred date. We confirm the scope and flat-rate price before anything is booked, with $0 charged today. Serving Fresno, Clovis, and Madera."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              {costGuide ? (
                <a href="#price" className="home-button">
                  Check your ZIP price
                </a>
              ) : (
                <Link href={quoteHref} className="home-button">
                  {isCommercialGuide ? "Request a walkthrough" : "Check your price"}
                </Link>
              )}
              <a
                href={business.phoneHref}
                className="home-text-link tabular-nums"
                data-phone-location="blog_cta"
              >
                <Icon name="phone" /> {business.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: business.siteUrl },
          { name: "Blog", url: `${business.siteUrl}/blog` },
          { name: post.title, url: `${business.siteUrl}/blog/${post.slug}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.metaDescription,
            image: `${business.siteUrl}/og-image.png`,
            datePublished: post.publishedAt,
            dateModified: post.publishedAt,
            mainEntityOfPage: `${business.siteUrl}/blog/${post.slug}`,
            author: {
              "@type": "Organization",
              "@id": `${business.siteUrl}/#organization`,
              name: business.name,
            },
            publisher: {
              "@type": "Organization",
              "@id": `${business.siteUrl}/#organization`,
              name: business.name,
              logo: {
                "@type": "ImageObject",
                url: `${business.siteUrl}/logo.png`,
              },
            },
          }),
        }}
      />
      {post.faqs && post.faqs.length > 0 ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: post.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            }),
          }}
        />
      ) : null}
    </div>
  );
}
