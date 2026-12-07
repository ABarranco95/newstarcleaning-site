import Link from "next/link";

type QuotePathPanelProps = {
  title?: string;
  body?: string;
  service?: string;
  city?: string;
  source?: string;
};

function quoteHref({
  city,
  service,
  source,
}: Pick<QuotePathPanelProps, "city" | "service" | "source">) {
  const params = new URLSearchParams();
  if (service) params.set("service", service);
  if (city) params.set("city", city);
  if (source) params.set("utm_source", source);
  const query = params.toString();
  return query ? `/book-now?${query}` : "/book-now";
}

export default function QuotePathPanel({
  title = "Want pricing?",
  body = "Send the basics and we will follow up with pricing and availability before anything is booked.",
  city,
  service,
  source,
}: QuotePathPanelProps) {
  const href = quoteHref({ city, service, source });

  return (
    <div className="rounded-lg border border-hairline border-t-2 border-t-primary bg-paper p-6 sm:p-7 lg:p-8">
      <h2 className="text-2xl leading-tight text-ink">
        {title}
      </h2>
      <p className="mt-3 text-base leading-relaxed text-slate">{body}</p>

      <ol className="mt-6 space-y-3">
        {[
          "Choose the service and city.",
          "Leave your name and best phone number.",
          "We confirm scope, pricing, and timing before you book.",
        ].map((item, index) => (
          <li key={item} className="flex gap-3 text-base leading-relaxed text-slate">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-selected text-sm font-bold text-primary tabular-nums">
              0{index + 1}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ol>

      <div className="mt-7 grid gap-3 sm:grid-cols-2">
        <Link href={href} className="btn btn-accent !min-h-12 !px-5 !text-sm">
          Request pricing
        </Link>
        <a
          href="tel:+15597852822"
          className="btn btn-outline !min-h-12 !px-5 !text-sm"
        >
          Call or text
        </a>
      </div>

      <p className="mt-4 text-center text-sm leading-relaxed text-slate">
        No long form. No payment required. No repeated popups.
      </p>
    </div>
  );
}
