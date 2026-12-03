import Link from "next/link";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { FaqSchema, ServiceSchema } from "@/components/SchemaMarkup";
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
  eyebrow: string;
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
  eyebrow,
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
        <div className="mx-auto max-w-[1200px] px-5 pb-14 pt-10 md:px-8 lg:px-10 lg:pb-20 lg:pt-14">
          <nav className="site-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">New Star</Link>
            <Link href="/services">Services</Link>
          </nav>
          <div className="grid items-start gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
            <div className="max-w-2xl">
              <p className="ns-kicker">{eyebrow} · Fresno, Clovis &amp; Madera</p>
              <h1 className="mt-3 text-ink">{h1}</h1>
              <p className="site-intro">{intro}</p>
              <div className="site-actions">
                <Link href={quoteHref} className="btn btn-accent">
                  Request a walkthrough
                </Link>
                <a href={business.phoneHref} className="btn btn-outline">
                  Call {business.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="border-t-2 border-navy pt-5 lg:border-t-0 lg:border-l-2 lg:pt-0 lg:pl-8">
              <h2>
                {pagePath.includes("construction")
                  ? "For the final handoff"
                  : "For the places you work"}
              </h2>
              <ul className="mt-4 space-y-3 text-base leading-relaxed text-slate lg:text-lg">
                {bestFor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="site-muted">
        <div className="site-section">
          <div className="site-copy">
            <h2>{fitTitle}</h2>
            <p className="site-intro">{fitIntro}</p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {scopes.map((scope) => (
              <article
                key={scope.title}
                className="rounded-[var(--radius-lg)] border border-hairline border-t-2 border-t-navy bg-paper p-6"
              >
                <h3>{scope.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-slate lg:text-lg">{scope.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-hairline bg-paper">
        <div className="site-section">
          <h2>From walkthrough to start date</h2>
          <ol className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <li key={step.title} className="border-t-2 border-hairline pt-4">
                <span className="block text-base font-bold text-navy tabular-nums lg:text-lg">
                  0{index + 1}
                </span>
                <strong className="mt-2 block text-base font-bold text-ink lg:text-lg">{step.title}</strong>
                <span className="mt-1.5 block text-base leading-relaxed text-slate lg:text-lg">
                  {step.description}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="site-muted">
        <div className="site-section max-w-3xl">
          <h2>Questions before the walkthrough</h2>
          <div className="mt-8 site-disclosures">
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

      <section className="border-t border-hairline bg-paper">
        <div className="site-section max-w-4xl">
          <h2>
            Let&apos;s talk about your {pagePath.includes("construction") ? "project" : "workplace"}
          </h2>
          <p className="site-intro">
            Tell us what needs cleaning and when. We review the details with you and put the work,
            schedule, and custom flat quote in writing, month-to-month, no long contracts.
          </p>
          <div className="site-actions">
            <Link href={quoteHref} className="btn btn-accent">
              Start the request
            </Link>
            <a href={business.phoneHref} className="btn btn-outline">
              Call {business.phoneDisplay}
            </a>
          </div>
          <p className="mt-6 text-base text-slate lg:text-lg">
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
      </section>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: business.siteUrl },
          { name: "Services", url: `${business.siteUrl}/services` },
          { name: serviceName, url: `${business.siteUrl}${pagePath}` },
        ]}
      />
      <ServiceSchema
        name={serviceName}
        serviceType={schemaServiceType}
        description={intro}
        url={`${business.siteUrl}${pagePath}`}
        areaServed={businessAreaServed}
      />
      <FaqSchema faqs={faqs} />
    </div>
  );
}
