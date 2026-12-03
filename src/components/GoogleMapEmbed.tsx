import { business } from "@/lib/business";

export default function GoogleMapEmbed({
  areaName = "Fresno, Clovis & Madera",
  className = "",
}: {
  areaName?: string;
  className?: string;
}) {
  const hasPhysicalAddress = Boolean(business.streetAddress);
  const mapsHref = hasPhysicalAddress
    ? business.googleMapsDirectionsUrl
    : business.googleMapsUrl;
  const mapsLabel = hasPhysicalAddress
    ? "Get directions on Google Maps"
    : "View our Google Maps profile";

  return (
    <div className={`min-w-0 w-full ${className}`.trim()}>
      <div className="h-[280px] w-full max-w-full overflow-hidden rounded-[var(--radius-lg,14px)] border border-[var(--color-hairline,#E0E4EA)] bg-[var(--color-paper,#FFFFFF)] sm:h-[360px]">
        <iframe
          src={business.googleMapsEmbedUrl}
          title={`New Star Cleaning service coverage in ${areaName}, CA`}
          width={800}
          height={360}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
        />
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[14px] leading-[1.45] text-[var(--color-slate,#525D6E)]">
        <span>
          {business.streetAddress
            ? `${business.streetAddress} (${business.hoursDisplay}). Serving Fresno, Clovis & Madera.`
            : "Serving Fresno, Clovis, Madera, North Fresno, Woodward Park, Fig Garden & Tower District."}
        </span>
        <a
          href={mapsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="home-text-link inline-flex min-h-[44px] min-w-[44px] items-center lg:text-[18px]"
        >
          {mapsLabel}
        </a>
      </div>
    </div>
  );
}
