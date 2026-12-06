import type { Metadata } from "next";
import { Suspense } from "react";
import { socialMetadata } from "@/lib/socialMeta";
import Link from "next/link";
import { notFound } from "next/navigation";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { blogPosts, getBlogPost } from "@/lib/blogPosts";
import FresnoInstantPriceCalculator from "@/components/FresnoInstantPriceCalculator";
import GoogleRating from "@/components/GoogleRating";
import Icon from "@/components/Icon";
import PricePicker from "@/components/PricePicker";
import ProofRow from "@/components/ProofRow";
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

  return (
    <div className="site-reference">
      {costGuide ? (
        <>
          <section className="site-hero-band">
            <div className="cost-guide-hero">
              <div className="cost-guide-copy">
                <nav className="site-breadcrumbs" aria-label="Breadcrumb">
                  <Link href="/">Home</Link>
                  <Link href="/blog">Cleaning guides</Link>
                </nav>
                <p className="text-sm text-[#525D6E]">
                  {post.category} for Fresno, Clovis and Madera
                </p>
                <h1>{post.title}</h1>
                <ProofRow tone="light" />
                <p className="cost-guide-lead">{costGuide.leadLine}</p>
                <div className="cost-guide-tiers tabular-nums">
                  {costGuide.snapshotCards.map((card) => (
                    <div
                      key={card.label}
                      className="cost-guide-tier rounded-[10px] border border-[#E0E4EA] bg-white"
                    >
                      <div className="cost-guide-tier-head">
                        <strong>{card.label}</strong>
                        <span className="cost-guide-tier-price">
                          {card.price}
                        </span>
                      </div>
                      <p>{card.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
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
            </div>
          </section>
          <article className="site-document cost-guide-article">
            <p className="site-note tabular-nums">
              <time dateTime={post.publishedAt}>{formattedDate}</time> ·{" "}
              {post.readMinutes} min read
            </p>
            <div
              className="cost-guide-table-wrap rounded-[14px] border border-[#E0E4EA] bg-white"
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
            <nav className="site-disclosures" aria-label="In this guide">
              <details>
                <summary>In this guide</summary>
                <ul className="site-list">
                  {post.body.map((section, i) =>
                    section.heading ? (
                      <li key={i}>
                        <a href={`#section-${i}`}>{section.heading}</a>
                      </li>
                    ) : null,
                  )}
                  {post.faqs && post.faqs.length > 0 ? (
                    <li>
                      <a href="#guide-faqs">Frequently asked questions</a>
                    </li>
                  ) : null}
                </ul>
              </details>
            </nav>
            {post.body.map((section, i) => (
              <section id={`section-${i}`} key={i}>
                {section.heading ? <h2>{section.heading}</h2> : null}
                {section.paragraphs.map((paragraph, j) => (
                  <p key={j}>{paragraph}</p>
                ))}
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
              <section id="guide-faqs" aria-labelledby="guide-faqs-title">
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
            <aside className="site-cta-card">
              <GoogleRating />
              <h2>{ctaHeadline}</h2>
              <p>
                Send your home details and preferred date. We&apos;ll confirm
                the scope and price before anything is booked. Serving Fresno,
                Clovis, and Madera.
              </p>
              <div className="site-actions">
                <a
                  href="#price"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-[10px] bg-[#E5A524] px-5 text-base font-bold !text-[#111927] !no-underline transition-transform duration-150 active:scale-[0.985]"
                >
                  Check your ZIP price
                </a>
                <a
                  href={business.phoneHref}
                  className="home-text-link tabular-nums"
                  data-phone-location="blog_cta"
                >
                  <Icon name="phone" /> {business.phoneDisplay}
                </a>
              </div>
              <div className="site-links">
                {scopeLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="home-text-link"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </aside>
          </article>
        </>
      ) : (
        <article className="site-document">
          <nav className="site-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <Link href="/blog">Cleaning guides</Link>
          </nav>
          <p className="text-sm text-[#525D6E]">{post.category}</p>
          <h1>{post.title}</h1>
          <p className="site-note tabular-nums">
            <time dateTime={post.publishedAt}>{formattedDate}</time> ·{" "}
            {post.readMinutes} min read
          </p>
          <nav className="site-disclosures" aria-label="In this guide">
            <details>
              <summary>In this guide</summary>
              <ul className="site-list">
                {post.body.map((section, i) =>
                  section.heading ? (
                    <li key={i}>
                      <a href={`#section-${i}`}>{section.heading}</a>
                    </li>
                  ) : null,
                )}
                {post.faqs && post.faqs.length > 0 ? (
                  <li>
                    <a href="#guide-faqs">Frequently asked questions</a>
                  </li>
                ) : null}
              </ul>
            </details>
          </nav>
          {post.body.map((section, i) => (
            <section id={`section-${i}`} key={i}>
              {section.heading ? <h2>{section.heading}</h2> : null}
              {section.paragraphs.map((paragraph, j) => (
                <p key={j}>{paragraph}</p>
              ))}
              {section.table ? (
                <div
                  className="cost-guide-table-wrap rounded-[14px] border border-[#E0E4EA] bg-white"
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
            <section id="guide-faqs" aria-labelledby="guide-faqs-title">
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
          {!isCommercialGuide ? (
            <section
              id="instant-estimate"
              className="my-8"
              aria-labelledby="blog-calc-title"
            >
              <p className="text-sm text-[#525D6E]">
                Instant estimate for Fresno, Clovis and Madera
              </p>
              <h2 id="blog-calc-title" className="mt-1.5 mb-4">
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
          <aside className="site-cta-card">
            <GoogleRating />
            <h2>{ctaHeadline}</h2>
            <p>
              {quoteHref.startsWith("/commercial-quote")
                ? "Share your facility or project details and preferred timing. We review the scope on a walkthrough or photo check and put your month-to-month proposal in writing. Certificate of insurance (COI) available on request. Serving Fresno, Clovis, and Madera."
                : "Send your home details and preferred date. We'll confirm the scope and price before anything is booked. Serving Fresno, Clovis, and Madera."}
            </p>
            <div className="site-actions">
              <Link
                href={quoteHref}
                className="inline-flex min-h-[52px] items-center justify-center rounded-[10px] bg-[#E5A524] px-5 text-base font-bold !text-[#111927] !no-underline transition-transform duration-150 active:scale-[0.985]"
              >
                {quoteHref.startsWith("/commercial-quote")
                  ? "Request a walkthrough"
                  : "Check your price"}
              </Link>
              <a
                href={business.phoneHref}
                className="home-text-link tabular-nums"
                data-phone-location="blog_cta"
              >
                <Icon name="phone" /> {business.phoneDisplay}
              </a>
            </div>
            <div className="site-links">
              {scopeLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="home-text-link"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </aside>
        </article>
      )}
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
