import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FresnoInstantPriceCalculator from "@/components/FresnoInstantPriceCalculator";
import GoogleRating from "@/components/GoogleRating";
import Icon from "@/components/Icon";
import PricePicker from "@/components/PricePicker";
import ProofRow from "@/components/ProofRow";
import { FaqSchema } from "@/components/SchemaMarkup";
import { blogAuthor, blogPosts, getBlogPost } from "@/lib/blogPosts";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { business } from "@/lib/business";
import { socialMetadata } from "@/lib/socialMeta";

const directBookingUrl = resolveDirectBookingUrl();

const SINGLE_SERVICE_COST_GUIDE_SLUGS = new Set([
  "apartment-move-out-cleaning-fresno",
  "deep-cleaning-cost-fresno",
  "move-out-cleaning-cost-fresno",
  "same-week-move-out-deep-cleaning-fresno-clovis",
]);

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

function stripTrailingPeriod(heading: string): string {
  return heading.replace(/\.+$/, "");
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
      url: `${business.siteUrl}/blog/${post.slug}`,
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
    ? [{ href: "/services/deep-cleaning", label: "Deep-cleaning scope" }]
    : post.slug.includes("move-out")
      ? [{ href: "/services/move-out-cleaning", label: "Move-out scope" }]
      : [{ href: "/services/standard-cleaning", label: "Standard cleaning scope" }];
  const scopeLinks = post.relatedLinks?.length
    ? post.relatedLinks
    : defaultScopeLinks;
  const quoteHref =
    post.ctaQuoteHref ??
    (isTurnoverGuide ? "/book-now?service=move-out-cleaning" : "/book-now");
  const isCommercialGuide = quoteHref.startsWith("/commercial-quote");
  const ctaHeadline = stripTrailingPeriod(
    post.ctaHeadline ??
      (isTurnoverGuide ? "Check your move-out cleaning price" : "Check your flat-rate cleaning price"),
  );
  const formattedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
  const costGuide = post.costGuide;
  const defaultCalcService = blogCalcService(
    post.slug,
    costGuide?.defaultService,
  );
  const defaultCalcCity = blogCalcCity(post.ctaQuoteHref);
  const useInlineInstantCalculator = Boolean(
    costGuide && post.category !== "Pricing guides",
  );
  const lockGuideService = SINGLE_SERVICE_COST_GUIDE_SLUGS.has(post.slug);
  const isApartmentMoveOut = post.slug === "apartment-move-out-cleaning-fresno";
  const quickAnswer = post.geoSummary ?? post.excerpt;
  const tocSections = post.body
    .map((section, index) =>
      section.heading ? { index, heading: stripTrailingPeriod(section.heading) } : null,
    )
    .filter((item): item is { index: number; heading: string } => item !== null);

  return (
    <div className="site-reference">
      {costGuide ? (
        <section className="site-hero-band">
          <div className="cost-guide-hero lg:grid-rows-[auto_1fr] lg:gap-y-6">
            <div className="cost-guide-copy lg:col-start-1 lg:row-start-1">
              <nav className="site-breadcrumbs" aria-label="Breadcrumb">
                <Link href="/" className="inline-flex min-h-[44px] min-w-[44px] items-center">
                  New Star
                </Link>
                <Link href="/blog">Cleaning guides</Link>
              </nav>
              <p className="site-eyebrow">
                {post.category} in Fresno, Clovis &amp; Madera
              </p>
              <h1 className="max-w-[18ch]">{stripTrailingPeriod(post.title)}</h1>
              <ProofRow tone="light" />
              <p className="cost-guide-lead">{costGuide.leadLine}</p>
            </div>
            <div className="cost-guide-picker lg:col-start-2 lg:row-start-1 lg:row-span-2">
              <Suspense fallback={null}>
                {useInlineInstantCalculator ? (
                  <FresnoInstantPriceCalculator
                    id="price"
                    compact
                    variant="hero"
                    defaultService={defaultCalcService}
                    defaultCity={defaultCalcCity}
                    defaultBeds={isApartmentMoveOut ? 2 : undefined}
                    defaultBaths={isApartmentMoveOut ? 1 : undefined}
                    defaultSqftId={isApartmentMoveOut ? "under-1200" : undefined}
                    lockService={lockGuideService}
                    directBookingUrl={directBookingUrl}
                    source={costGuide.priceSource}
                  />
                ) : (
                  <PricePicker
                    id="price"
                    source={costGuide.priceSource}
                    leadSource={costGuide.priceSource}
                    service={costGuide.defaultService}
                    lockService={lockGuideService}
                    defaultCity={defaultCalcCity}
                    defaultBedrooms={isApartmentMoveOut ? "2" : undefined}
                    defaultBathrooms={isApartmentMoveOut ? "1" : undefined}
                    defaultSize={isApartmentMoveOut ? "under-1000" : undefined}
                    directBookingUrl={directBookingUrl}
                    quoteHref="#price"
                  />
                )}
              </Suspense>
            </div>
            <div className="cost-guide-tiers mt-0 lg:col-start-1 lg:row-start-2">
              {costGuide.snapshotCards.map((card) => (
                <div key={card.label} className="cost-guide-tier">
                  <div className="cost-guide-tier-head">
                    <strong className="text-[16px] font-bold leading-[1.35] text-[#111927] lg:text-[18px]">
                      {card.label}
                    </strong>
                    <span className="cost-guide-tier-price">{card.price}</span>
                  </div>
                  <p>{card.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <header className="site-hero-band">
          <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 lg:px-10 lg:py-16">
            <nav className="site-breadcrumbs" aria-label="Breadcrumb">
              <Link href="/" className="inline-flex min-h-[44px] min-w-[44px] items-center">
                New Star
              </Link>
              <Link href="/blog">Cleaning guides</Link>
            </nav>
            <p className="site-eyebrow">
              {post.category} in Fresno, Clovis &amp; Madera
            </p>
            <h1 className="max-w-[18ch] text-[#111927]">
              {stripTrailingPeriod(post.title)}
            </h1>
            <ProofRow tone="light" />
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] tabular-nums text-[#525D6E]">
              <span>By {blogAuthor.name}</span>
              <time dateTime={post.publishedAt}>{formattedDate}</time>
              <span>{post.readMinutes} min read</span>
            </div>
            <div className="site-actions">
              <Link href={quoteHref} className="home-button">
                {isCommercialGuide ? "Request a commercial quote" : "Book online"}
              </Link>
              <a
                href={business.phoneHref}
                className="home-button-secondary tabular-nums"
                data-phone-location="blog_hero"
              >
                <Icon name="phone" /> {business.phoneDisplay}
              </a>
            </div>
          </div>
        </header>
      )}

      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 lg:px-10 lg:py-24">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,66ch)_280px] lg:justify-between lg:gap-12">
          <article className="min-w-0 max-w-[66ch] text-[16px] leading-[1.55] text-[#111927] lg:text-[18px] lg:leading-[1.6]">
            {costGuide ? (
              <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] tabular-nums text-[#525D6E]">
                <span>By {blogAuthor.name}</span>
                <time dateTime={post.publishedAt}>{formattedDate}</time>
                <span>{post.readMinutes} min read</span>
              </div>
            ) : null}

            <section
              aria-label="Quick answer"
              className="mb-8 border-y border-[#E0E4EA] py-5"
            >
              <p className="text-[14px] font-bold text-[#0E2A4D]">
                Quick answer
              </p>
              <p className="mt-2 text-[16px] leading-[1.55] text-[#111927] lg:text-[18px] lg:leading-[1.6]">
                {quickAnswer}
              </p>
            </section>

            {costGuide ? (
              <div
                className="cost-guide-table-wrap overflow-x-auto"
                tabIndex={0}
                role="region"
                aria-label={costGuide.comparisonTable.caption}
              >
                <table className="site-comparison w-full text-left text-[16px] leading-[1.55] lg:text-[18px] lg:leading-[1.6]">
                  <caption className="text-left text-[16px] font-bold lg:text-[18px]">
                    {costGuide.comparisonTable.caption}
                  </caption>
                  <thead>
                    <tr>
                      {costGuide.comparisonTable.headers.map((header) => (
                        <th
                          key={header}
                          scope="col"
                          className="type-meta text-left font-bold text-[#0E2A4D]"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {costGuide.comparisonTable.rows.map((row) => (
                      <tr key={row[0]}>
                        <th
                          scope="row"
                          className="text-left align-top font-bold text-[#111927]"
                        >
                          {row[0]}
                        </th>
                        <td className="text-left align-top tabular-nums text-[#111927]">
                          {row[1]}
                        </td>
                        <td className="text-left align-top text-[#525D6E]">
                          {row[2]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}

            {tocSections.length > 0 ? (
              <nav className="site-disclosures mb-8" aria-label="In this guide">
                <details>
                  <summary>In this guide</summary>
                  <ul className="site-list">
                    {tocSections.map((item) => (
                      <li key={item.index}>
                        <a
                          href={`#section-${item.index}`}
                          className="inline-flex min-h-[44px] min-w-[44px] items-center text-[#0E2A4D] underline underline-offset-4"
                        >
                          {item.heading}
                        </a>
                      </li>
                    ))}
                    {post.faqs && post.faqs.length > 0 ? (
                      <li>
                        <a
                          href="#guide-faqs"
                          className="inline-flex min-h-[44px] min-w-[44px] items-center text-[#0E2A4D] underline underline-offset-4"
                        >
                          Frequently asked questions
                        </a>
                      </li>
                    ) : null}
                  </ul>
                </details>
              </nav>
            ) : null}

            {post.body.map((section, i) => (
              <section
                id={`section-${i}`}
                key={i}
                className={i === 0 ? "scroll-mt-24" : "mt-16 scroll-mt-24"}
              >
                {section.heading ? (
                  <h2 className="mb-4 text-[#111927]">
                    {stripTrailingPeriod(section.heading)}
                  </h2>
                ) : null}

                {section.paragraphs.map((paragraph, j) => (
                  <p key={j} className={j === 0 ? "" : "mt-4"}>
                    {paragraph}
                  </p>
                ))}

                {section.items && section.items.length > 0 ? (
                  <ul className="site-list mt-4">
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}

                {section.note ? (
                  <p className="mt-4 text-[#525D6E]">{section.note}</p>
                ) : null}

                {section.table ? (
                  <div
                    className="cost-guide-table-wrap overflow-x-auto"
                    tabIndex={0}
                    role="region"
                    aria-label={section.table.caption}
                  >
                    <table className="site-comparison w-full text-left text-[16px] leading-[1.55] lg:text-[18px] lg:leading-[1.6]">
                      <caption className="text-left text-[16px] font-bold lg:text-[18px]">
                        {section.table.caption}
                      </caption>
                      <thead>
                        <tr>
                          {section.table.headers.map((header) => (
                            <th
                              key={header}
                              scope="col"
                              className="type-meta text-left font-bold text-[#0E2A4D]"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row) => (
                          <tr key={row[0]}>
                            <th
                              scope="row"
                              className="text-left align-top font-bold text-[#111927]"
                            >
                              {row[0]}
                            </th>
                            <td className="text-left align-top text-[#111927]">
                              {row[1]}
                            </td>
                            <td className="text-left align-top text-[#525D6E]">
                              {row[2]}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}

                {section.links && section.links.length > 0 ? (
                  <div className="site-links mt-5">
                    {section.links.map((link) => (
                      <Link
                        key={`${link.href}-${link.label}`}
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
                aria-labelledby="guide-faqs-title"
                className="mt-16 scroll-mt-24"
              >
                <h2 id="guide-faqs-title" className="mb-4 text-[#111927]">
                  Frequently asked questions
                </h2>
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
                className="mt-16 scroll-mt-24 border-t border-[#E0E4EA] pt-16"
                aria-labelledby="blog-calc-title"
              >
                <h2 id="blog-calc-title" className="mb-6 text-[#111927]">
                  Check your flat-rate price in 60 seconds
                </h2>
                <Suspense fallback={null}>
                  <FresnoInstantPriceCalculator
                    id="price"
                    compact
                    defaultService={defaultCalcService}
                    defaultCity={defaultCalcCity}
                    lockService={isTurnoverGuide}
                    directBookingUrl={directBookingUrl}
                    source={`blog_${post.slug}`}
                  />
                </Suspense>
              </section>
            ) : null}
          </article>

          <aside
            aria-label={
              isCommercialGuide
                ? "Commercial quote summary"
                : "Starting prices and booking rail"
            }
            className="hidden lg:block lg:sticky lg:top-[88px] lg:w-[280px]"
          >
            <div className="rounded-[14px] border border-[#E0E4EA] bg-[#FFFFFF] p-6">
              <p className="text-[14px] font-bold text-[#0E2A4D]">
                Fresno, Clovis &amp; Madera
              </p>
              <h3 className="mt-4 font-sans text-[16px] font-bold leading-[1.35] text-ink lg:text-[18px]">
                {isCommercialGuide
                  ? "Commercial & project quotes"
                  : "Starting prices"}
              </h3>

              {isCommercialGuide ? (
                <>
                  <p className="mt-2 text-[14px] leading-[1.45] text-[#525D6E]">
                    We quote commercial service on month-to-month terms with no
                    long contracts. Insured, with a certificate of insurance
                    (COI) available on request.
                  </p>
                  <dl className="mt-4 divide-y divide-[#E0E4EA] border-y border-[#E0E4EA] text-[14px]">
                    <div className="flex flex-col gap-1 py-3">
                      <dt className="font-bold text-[#111927]">Terms</dt>
                      <dd className="text-[#525D6E]">
                        Month-to-month, no long contracts
                      </dd>
                    </div>
                    <div className="flex flex-col gap-1 py-3">
                      <dt className="font-bold text-[#111927]">Insurance</dt>
                      <dd className="text-[#525D6E]">
                        COI available on request
                      </dd>
                    </div>
                    <div className="flex flex-col gap-1 py-3">
                      <dt className="font-bold text-[#111927]">Written scope</dt>
                      <dd className="text-[#525D6E]">
                        Quoted from sq ft, photos, or a site walk
                      </dd>
                    </div>
                  </dl>
                </>
              ) : (
                <>
                  <p className="mt-2 text-[14px] leading-[1.45] text-[#525D6E]">
                    Insured, with a certificate of insurance (COI) available on
                    request. $0 charged at booking, and free to cancel or
                    reschedule up to 24 hours before arrival (50% after).
                  </p>
                  <dl className="mt-4 divide-y divide-[#E0E4EA] border-y border-[#E0E4EA] text-[14px]">
                    <div className="flex items-baseline justify-between gap-3 py-3">
                      <dt className="font-bold text-[#111927]">Standard clean</dt>
                      <dd className="tabular-nums font-bold text-[#0E2A4D]">
                        From $165
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3 py-3">
                      <dt className="font-bold text-[#111927]">Deep clean</dt>
                      <dd className="tabular-nums font-bold text-[#0E2A4D]">
                        From $235
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3 py-3">
                      <dt className="font-bold text-[#111927]">
                        Move-in / move-out
                      </dt>
                      <dd className="tabular-nums font-bold text-[#0E2A4D]">
                        From $325
                      </dd>
                    </div>
                  </dl>
                </>
              )}

              <div className="mt-6 flex flex-col gap-3">
                <Link href={quoteHref} className="home-button w-full">
                  {isCommercialGuide ? "Request a commercial quote" : "Book online"}
                </Link>
                <a
                  href={business.phoneHref}
                  className="home-button-secondary w-full tabular-nums"
                  data-phone-location="blog_rail"
                >
                  <Icon name="phone" /> {business.phoneDisplay}
                </a>
              </div>

              <div className="mt-6 border-t border-[#E0E4EA] pt-4">
                <p className="text-[14px] font-bold text-[#111927]">
                  Related pages
                </p>
                <ul className="mt-2 grid gap-1">
                  {scopeLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center text-[14px] font-bold text-[#0E2A4D] underline underline-offset-4 hover:text-[#111927]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <section
        className="ns-moon-haze-stage"
        aria-labelledby="blog-post-closing-heading"
      >
        <div className="relative z-10 mx-auto max-w-[1200px] px-5 md:px-8 lg:px-10">
          <div className="rounded-[14px] border border-hairline bg-paper p-6 text-ink lg:p-8">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
              <div className="max-w-[66ch]">
                <GoogleRating />
                <h2
                  id="blog-post-closing-heading"
                  className="type-h2 mt-6 text-[#111927]"
                >
                  {ctaHeadline}
                </h2>
                <p className="mt-2 text-[16px] leading-[1.55] text-[#525D6E] lg:text-[18px] lg:leading-[1.6]">
                  {isCommercialGuide
                    ? "Send your property details and timeline for a written quote across Fresno, Clovis, and Madera. Ongoing commercial service runs month-to-month with no long contracts, and a COI is available on request."
                    : "Send your home details and preferred date to confirm your flat-rate scope before anything is booked. Serving Fresno, Clovis, and Madera."}
                </p>
                <div className="site-links mt-4">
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
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link href={quoteHref} className="home-button">
                  {isCommercialGuide ? "Request a commercial quote" : "Book online"}
                </Link>
                <a
                  href={business.phoneHref}
                  className="home-button-secondary tabular-nums"
                  data-phone-location="blog_cta"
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
            author: blogAuthor,
            publisher: {
              ...blogAuthor,
              logo: {
                "@type": "ImageObject",
                url: `${business.siteUrl}/logo.png`,
              },
            },
          }),
        }}
      />
      {post.faqs && post.faqs.length > 0 ? <FaqSchema faqs={post.faqs} /> : null}
    </div>
  );
}
