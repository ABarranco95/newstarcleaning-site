import Link from "next/link";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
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
      <section className="border-b border-[#E0E4EA] bg-[#FFFFFF] text-[#111927]">
        <div className="mx-auto max-w-[1200px] px-5 pb-16 pt-10 md:px-8 lg:px-10 lg:pb-24 lg:pt-14">
          <nav className="mb-5 text-[14px] text-[#525D6E]" aria-label="Breadcrumb">
            <Link href="/" className="underline underline-offset-4 hover:text-[#0E2A4D]">
              Home
            </Link>
            <span className="px-2">/</span>
            <Link href="/services" className="underline underline-offset-4 hover:text-[#0E2A4D]">
              Services
            </Link>
            <span className="px-2">/</span>
            <span className="font-bold text-[#111927]">{serviceName}</span>
          </nav>

          <div className="grid items-start gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
            <div className="max-w-2xl">
              <p className="text-[14px] font-normal text-[#525D6E]">
                {eyebrow}, Fresno, Clovis, and Madera
              </p>
              <h1 className="mt-3 text-[#111927]">{h1}</h1>
              <p className="mt-4 text-[18px] leading-[1.6] text-[#525D6E]">{intro}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={quoteHref}
                  className="inline-flex min-h-[52px] items-center justify-center rounded-[var(--radius-md,10px)] bg-[#E5A524] px-5 py-3 text-[18px] font-bold text-[#111927] transition-[transform,background-color] duration-120 hover:bg-[#cfa020] active:scale-[0.985]"
                >
                  Request a walkthrough
                </Link>
                <a
                  href={business.phoneHref}
                  className="inline-flex min-h-[52px] items-center justify-center rounded-[var(--radius-md,10px)] border border-[#0E2A4D] bg-[#FFFFFF] px-5 py-3 text-[18px] font-bold text-[#0E2A4D] tabular-nums transition-[background-color] duration-120 hover:bg-[#F1F3F5]"
                >
                  Call {business.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="border-t-2 border-[#0E2A4D] pt-5 lg:border-t-0 lg:border-l-2 lg:pt-0 lg:pl-8">
              <h2 className="text-[22px] font-bold text-[#111927]">
                {pagePath.includes("construction") ? "For the final handoff" : "For the places you work"}
              </h2>
              <ul className="mt-4 space-y-3 text-[16px] leading-[1.55] text-[#525D6E]">
                {bestFor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="text-[#111927]">{fitTitle}</h2>
            <p className="mt-4 text-[18px] leading-[1.6] text-[#525D6E]">{fitIntro}</p>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {scopes.map((scope) => (
              <article key={scope.title} className="border-t border-[#E0E4EA] pt-6">
                <h3 className="text-[20px] font-bold leading-[1.35] text-[#111927]">{scope.title}</h3>
                <p className="mt-3 text-[16px] leading-[1.55] text-[#525D6E]">{scope.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#E0E4EA] bg-[#F1F3F5] py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8 lg:px-10">
          <h2 className="text-[#111927]">From walkthrough to start date</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <li key={step.title} className="border-t-2 border-[#0E2A4D] pt-4">
                <span className="block text-[16px] font-bold text-[#0E2A4D] tabular-nums">
                  0{index + 1}
                </span>
                <strong className="mt-2 block text-[18px] font-bold text-[#111927]">
                  {step.title}
                </strong>
                <span className="mt-2 block text-[15px] leading-[1.55] text-[#525D6E]">
                  {step.description}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-5 md:px-8 lg:px-10">
          <h2 className="text-[#111927]">Questions before the walkthrough</h2>
          <div className="mt-8 divide-y divide-[#E0E4EA] border-y border-[#E0E4EA]">
            <details className="group py-5">
              <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-bold text-[#111927] [&::-webkit-details-marker]:hidden">
                <span>Service limits and site preparation</span>
                <span aria-hidden="true" className="text-[#0E2A4D] transition-transform duration-180 group-open:rotate-45">
                  +
                </span>
              </summary>
              <ul className="mt-4 list-disc space-y-3 pl-5 text-[16px] leading-[1.6] text-[#525D6E]">
                {boundaries.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-bold text-[#111927] [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <span className="text-[#0E2A4D] transition-transform duration-180 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[16px] leading-[1.6] text-[#525D6E]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#E0E4EA] bg-[#F1F3F5] py-16 text-[#111927] lg:py-24">
        <div className="mx-auto max-w-4xl px-5 md:px-8 lg:px-10">
          <h2 className="text-[#111927]">
            Request a walkthrough for your {pagePath.includes("construction") ? "project" : "workplace"}
          </h2>
          <p className="mt-4 max-w-2xl text-[18px] leading-[1.6] text-[#525D6E]">
            Tell us what needs cleaning and when. We review the details with you and put the task
            list, schedule, and price in writing.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={quoteHref}
              className="inline-flex min-h-[52px] items-center justify-center rounded-[var(--radius-md,10px)] bg-[#E5A524] px-5 py-3 text-[18px] font-bold text-[#111927] transition-[transform,background-color] duration-120 hover:bg-[#cfa020] active:scale-[0.985]"
            >
              Start the request
            </Link>
            <a
              href={business.phoneHref}
              className="inline-flex min-h-[52px] items-center justify-center rounded-[var(--radius-md,10px)] border border-[#0E2A4D] bg-[#FFFFFF] px-5 py-3 text-[18px] font-bold text-[#0E2A4D] tabular-nums transition-[background-color] duration-120 hover:bg-[#FFFFFF]/80"
            >
              Call {business.phoneDisplay}
            </a>
          </div>
          <p className="mt-6 text-[15px] text-[#525D6E]">
            {pagePath.includes("construction")
              ? "Need ongoing workplace cleaning? "
              : "Finishing a build or renovation? "}
            <Link
              className="font-bold text-[#0E2A4D] underline underline-offset-4"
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
