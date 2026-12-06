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
  "inline-flex min-h-12 items-center justify-center rounded-md bg-gold px-5 py-2.5 text-base font-bold leading-snug text-on-gold transition-[background-color,transform] duration-120 hover:bg-gold-hover active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy";

const PHONE_CLASS =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-hairline bg-paper px-4 py-2.5 text-base font-bold leading-snug text-navy tabular-nums transition-[border-color,background-color,transform] duration-120 hover:border-navy hover:bg-band-subtle active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy";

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
      className={`mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-5 ${className}`.trim()}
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
        <p className="text-sm font-normal leading-normal text-slate">
          {note}
        </p>
      ) : null}
    </div>
  );
}
