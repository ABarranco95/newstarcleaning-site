import Link from "next/link";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import Icon from "@/components/Icon";
import { business, businessAreaServed } from "@/lib/business";

type Detail = {
  title: string;
  description: string;
};

type Faq = {
  question: string;
  answer: string;
};

type CommercialServicePageProps = {
  eyebrow?: string;
  h1: string;
  intro: string;
  serviceName: string;
  schemaServiceType: string;
  quoteService: string;
  source: string;
  fitTitle: string;
  fitIntro: string;
  scopes: Detail[];
  bestFor: string[];
  process: Detail[];
  boundaries: string[];
  faqs: Faq[];
};

export default function CommercialServicePage({
  h1,
  intro,
  serviceName,
  schemaServiceType,
  quoteService,
  source,
  fitTitle,
  fitIntro,
  scopes,
  bestFor,
  process,
  boundaries,
  faqs,
}: CommercialServicePageProps) {
  const quoteHref = `/commercial-quote?service=${encodeURIComponent(quoteService)}&source=${encodeURIComponent(source)}`;
  const pagePath = serviceName.toLowerCase().includes("construction")
    ? "/services/post-construction-cleaning"
    : "/services/commercial-cleaning";

  return (
    <div className="site-reference">
      <section className="border-b border-hairline bg-paper text-ink">
        <div className="site-section pb-16 pt-10 lg:pb-24 lg:pt-14">
          <nav className="mb-5 text-sm text-slate" aria-label="Breadcrumb">
            <Link href="/" className="underline underline-offset-4 hover:text-navy">
              Home
            </Link>
            <span className="px-2">/</span>
            <Link href="/services" className="underline underline-offset-4 hover:text-navy">
              Services
            </Link>
            <span className="px-2">/</span>
            <span className="font-bold text-ink">{serviceName}</span>
          </nav>

          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="min-w-0 lg:col-span-7">
              <h1 className="text-ink">{h1}</h1>
              <p className="mt-4 max-w-prose text-lg leading-relaxed text-slate">{intro}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href={quoteHref} className="btn btn-primary">
                  Request a walkthrough
                </Link>
                <a href={business.phoneHref} className="btn btn-outline tabular-nums">
                  <Icon name="phone" />
                  <span>Call {business.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="min-w-0 border-t-2 border-navy pt-5 lg:col-span-5 lg:border-t-0 lg:border-l-2 lg:pt-0 lg:pl-8">
              <h2 className="text-xl font-bold text-ink">
                {pagePath.includes("construction") ? "For the final handoff" : "For the places you work"}
              </h2>
              <ul className="mt-4 space-y-3 text-base leading-relaxed text-slate">
                {bestFor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="site-section">
          <div className="site-copy">
            <h2 className="text-ink">{fitTitle}</h2>
            <p className="site-intro">{fitIntro}</p>
          </div>
          <div className="mt-10 divide-y divide-hairline border-y border-hairline">
            {scopes.map((scope) => (
              <article
                key={scope.title}
                className="grid gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <h3 className="min-w-0 text-xl font-bold leading-snug text-ink md:col-span-4">
                  {scope.title}
                </h3>
                <p className="min-w-0 max-w-prose text-base leading-relaxed text-slate md:col-span-8">
                  {scope.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-hairline bg-band-subtle">
        <div className="site-section">
          <h2 className="text-ink">From walkthrough to start date</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <li key={step.title} className="border-t-2 border-navy pt-4">
                <span className="block text-sm font-bold text-primary tabular-nums">
                  0{index + 1}
                </span>
                <strong className="mt-2 block text-lg font-bold text-ink">
                  {step.title}
                </strong>
                <span className="mt-2 block text-base leading-relaxed text-slate">
                  {step.description}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-paper">
        <div className="site-section site-split">
          <div className="site-copy lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-ink">Questions before the walkthrough</h2>
            <p className="site-intro">
              Review scope limits, building access, insurance certificates, and scheduling terms
              across Fresno, Clovis, and Madera.
            </p>
          </div>
          <div className="site-disclosures">
            <details>
              <summary>Service limits and site preparation</summary>
              <ul>
                {boundaries.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="ns-moon-haze">
        <div className="home-wrap">
          <div className="ns-closing-sheet">
            <h2 className="ns-h2">
              Request a walkthrough for your {pagePath.includes("construction") ? "project" : "workplace"}
            </h2>
            <p className="mt-4 max-w-prose text-lg leading-relaxed text-slate">
              Tell us what needs cleaning and when. We review the details with you and put the task
              list, schedule, and price in writing.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href={quoteHref} className="btn btn-primary">
                Start the request
              </Link>
              <a href={business.phoneHref} className="btn btn-outline tabular-nums">
                <Icon name="phone" />
                <span>Call {business.phoneDisplay}</span>
              </a>
            </div>
            <p className="mt-6 text-base text-slate">
              {pagePath.includes("construction")
                ? "Need ongoing workplace cleaning? "
                : "Finishing a build or renovation? "}
              <Link
                className="font-bold text-navy underline underline-offset-4"
                href={
                  pagePath.includes("construction")
                    ? "/services/commercial-cleaning"
                    : "/services/post-construction-cleaning"
                }
              >
                {pagePath.includes("construction")
                  ? "See commercial cleaning"
                  : "See post-construction cleaning"}
              </Link>
            </p>
          </div>
        </div>
      </section>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: business.siteUrl },
          { name: "Services", url: `${business.siteUrl}/services` },
          { name: serviceName, url: `${business.siteUrl}${pagePath}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: serviceName,
            serviceType: schemaServiceType,
            url: `${business.siteUrl}${pagePath}`,
            provider: { "@id": `${business.siteUrl}/#localbusiness` },
            areaServed: businessAreaServed,
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }),
        }}
      />
    </div>
  );
}
