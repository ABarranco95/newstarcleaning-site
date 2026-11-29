import { business } from "@/lib/business";
import { googleRating } from "@/lib/googleRating";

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
    <figure className={className}>
      <div className="aspect-[16/10] h-[300px] w-full overflow-hidden rounded-[var(--radius-card)] border border-line bg-white sm:h-[360px]">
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
          View our 5.0-star Google Maps profile ({googleRating.reviewCount} reviews){" "}
          <span aria-hidden="true">↗</span>
        </a>
      </figcaption>
    </figure>
  );
}
