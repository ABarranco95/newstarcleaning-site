import Link from "next/link";
import Icon from "@/components/Icon";
import { business } from "@/lib/business";

export interface SectionActionPairProps {
  primaryLabel?: string;
  priceAnchorHref?: string;
  service?: string;
  city?: string;
  ctaLocation: string;
  phoneLocation: string;
  note?: string;
  useDirectBooking?: boolean;
  className?: string;
}

const PRIMARY_CLASS =
  "home-button min-h-12 px-5 py-2.5 text-base font-bold leading-snug focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const PHONE_CLASS =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-hairline bg-paper px-4 py-2.5 text-base font-bold leading-snug text-primary tabular-nums transition-[border-color,background-color,transform] duration-120 hover:border-primary hover:bg-selected active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function normalizeFlowALabel(label: string): string {
  if (/see your price|book online|book your clean/i.test(label)) {
    return "Get a quote";
  }
  return label;
}

function normalizeFlowAHref(href: string): string {
  if (href === "#price") return "#quote";
  if (href === "/#price") return "/#quote";
  return href;
}

export default function SectionActionPair({
  primaryLabel = "Get a quote",
  priceAnchorHref = "#quote",
  phoneLocation,
  note,
  className = "",
}: SectionActionPairProps) {
  const safeLabel = normalizeFlowALabel(primaryLabel);
  const safeHref = normalizeFlowAHref(priceAnchorHref);

  return (
    <div
      className={`mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-5 ${className}`.trim()}
    >
      <div className="flex flex-wrap items-center gap-3">
        {safeHref.startsWith("#") ? (
          <a href={safeHref} className={PRIMARY_CLASS}>
            {safeLabel}
          </a>
        ) : (
          <Link href={safeHref} className={PRIMARY_CLASS}>
            {safeLabel}
          </Link>
        )}

        <a
          href={business.phoneHref}
          data-phone-location={phoneLocation}
          className={PHONE_CLASS}
        >
          <Icon name="phone" />
          <span>{business.phoneDisplay}</span>
        </a>
      </div>

      {note ? (
        <p className="text-sm font-normal leading-normal text-slate">{note}</p>
      ) : null}
    </div>
  );
}
