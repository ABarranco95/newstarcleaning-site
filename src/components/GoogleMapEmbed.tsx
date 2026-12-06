import { business } from "@/lib/business";

const CANONICAL_GBP_PIN_EMBED_URL =
  "https://www.google.com/maps?q=New+Star+Cleaning+Fresno+CA&cid=17160713985942079636&output=embed";

export default function GoogleMapEmbed({
  areaName = "Fresno, Clovis & Madera",
  className = "",
}: {
  areaName?: string;
  className?: string;
}) {
  return (
    <figure className={`min-w-0 w-full ${className}`.trim()}>
      <div className="h-[280px] w-full max-w-full overflow-hidden rounded-[var(--radius-card)] border border-line bg-white sm:h-[360px]">
        <iframe
          src={CANONICAL_GBP_PIN_EMBED_URL}
          title={`New Star Cleaning service coverage in ${areaName}, CA`}
          width={800}
          height={360}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
        />
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm text-ink-soft">
        <span>
          Serving Fresno, Clovis, Madera, North Fresno, Woodward Park, Fig Garden &amp; Tower District.
        </span>
        <a
          href={business.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="home-text-link"
        >
          View our Google Maps profile{" "}
          <span aria-hidden="true">↗</span>
        </a>
      </figcaption>
    </figure>
  );
}
