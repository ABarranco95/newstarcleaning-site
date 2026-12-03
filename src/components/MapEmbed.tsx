import Link from "next/link";
import { business } from "@/lib/business";

export default function MapEmbed({
  className = "",
  showAreasLink = true,
}: {
  className?: string;
  showAreasLink?: boolean;
}) {
  return (
    <div className={className}>
      <div className="overflow-hidden rounded-[var(--radius-lg,14px)] border border-[var(--color-hairline,#E0E4EA)] bg-[var(--color-paper,#FFFFFF)]">
        <iframe
          src={business.googleMapsCompactEmbedUrl}
          title="New Star Cleaning service area map covering Fresno, Clovis, and Madera"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-[300px] w-full border-0 sm:h-[360px]"
        />
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[14px] leading-[1.45] text-[var(--color-slate,#525D6E)]">
        <p>
          {business.streetAddress
            ? `${business.streetAddress}. ${business.serviceAreaDescription}, including North Fresno, Woodward Park, Fig Garden, and Tower District.`
            : `${business.serviceAreaDescription}, including North Fresno, Woodward Park, Fig Garden, and Tower District.`}
        </p>
        {showAreasLink ? (
          <Link
            href="/service-areas"
            className="home-text-link inline-flex min-h-[44px] items-center"
          >
            Check your service area
          </Link>
        ) : null}
      </div>
    </div>
  );
}
