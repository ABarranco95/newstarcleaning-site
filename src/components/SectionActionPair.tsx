import Link from "next/link";
import { Suspense } from "react";
import BookingPortalLink from "@/components/BookingPortalLink";
import Icon from "@/components/Icon";
import { business } from "@/lib/business";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";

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
  "inline-flex min-h-[48px] items-center justify-center rounded-[10px] bg-[#E5A524] px-5 py-2.5 text-[16px] font-bold leading-[1.35] text-[#111927] transition-[background-color,transform] duration-120 hover:bg-[#d2951c] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2A4D]";

const PHONE_CLASS =
  "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border border-[#E0E4EA] bg-[#FFFFFF] px-4 py-2.5 text-[16px] font-bold leading-[1.35] text-[#0E2A4D] tabular-nums transition-[border-color,background-color,transform] duration-120 hover:border-[#0E2A4D] hover:bg-[#F1F3F5] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2A4D]";

export default function SectionActionPair({
  primaryLabel = "See your price & book",
  priceAnchorHref = "#price",
  service,
  city,
  ctaLocation,
  phoneLocation,
  note,
  useDirectBooking = false,
  className = "",
}: SectionActionPairProps) {
  const directBookingUrl = resolveDirectBookingUrl();

  return (
    <div
      className={`mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#E0E4EA] pt-5 ${className}`.trim()}
    >
      <div className="flex flex-wrap items-center gap-3">
        {useDirectBooking && directBookingUrl ? (
          <Suspense
            fallback={
              <Link href={priceAnchorHref} className={PRIMARY_CLASS}>
                {primaryLabel}
              </Link>
            }
          >
            <BookingPortalLink
              baseUrl={directBookingUrl}
              service={service}
              city={city}
              ctaLocation={ctaLocation}
              label={primaryLabel}
              className={PRIMARY_CLASS}
            />
          </Suspense>
        ) : (
          <a href={priceAnchorHref} className={PRIMARY_CLASS}>
            {primaryLabel}
          </a>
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
        <p className="text-[14px] font-normal leading-[1.45] text-[#525D6E]">
          {note}
        </p>
      ) : null}
    </div>
  );
}
