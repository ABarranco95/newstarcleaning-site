"use client";

import Link from "next/link";
import { Suspense, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import BookingPortalLink from "@/components/BookingPortalLink";
import { bookingServiceName, isBusinessCleaning } from "@/lib/homeQuoteContext";
import { siteQuoteHref, siteQuoteParams } from "@/lib/siteQuoteContext";
import { useBookingHome } from "@/lib/quoteDraft";

type HomeBookingContextLinkProps = {
  baseUrl: string;
  onDark: boolean;
  placement: "hero" | "footer" | "header" | "mobile";
};

function buildSsrBookingHref(
  baseUrl: string,
  pathname: string,
  query: URLSearchParams,
  service?: string,
): string {
  try {
    const url = new URL(baseUrl);
    if (service) url.searchParams.set("nsc_service", service);
    const city = query.get("city");
    if (city) url.searchParams.set("nsc_city", city);
    const frequency = query.get("frequency");
    if (frequency) url.searchParams.set("nsc_frequency", frequency);
    const zip = query.get("zip");
    if (zip) {
      url.searchParams.set("zip", zip);
      url.searchParams.set("nsc_zip", zip);
    }
    const offer = query.get("offer");
    if (offer === "first_deep_20") {
      url.searchParams.set("offer", offer);
    }
    url.searchParams.set("market", "fresno");
    url.searchParams.set("nsc_market", "fresno");
    url.searchParams.set(
      "utm_source_page",
      pathname ? `newstarcleaning.com${pathname}` : "newstarcleaning.com",
    );
    return url.toString();
  } catch {
    return baseUrl;
  }
}

const subscribeEmpty = () => () => {};
const getClientSearch = () => window.location.search.replace(/^\?/, "");
const getServerSearch = () => null;

export default function HomeBookingContextLink({
  baseUrl,
  onDark,
  placement,
}: HomeBookingContextLinkProps) {
  const pathname = usePathname();
  const clientSearch = useSyncExternalStore(subscribeEmpty, getClientSearch, getServerSearch);
  const home = useBookingHome();

  const activeSearch = clientSearch ?? "";
  const query = siteQuoteParams(pathname, activeSearch);

  if (isBusinessCleaning(query.get("service"))) {
    // Business/construction demand never routes into residential self-booking.
    if (placement === "hero") return null;
    const isCommercialServiceRoute =
      pathname === "/services/commercial-cleaning" ||
      pathname === "/services/post-construction-cleaning";
    const walkthroughHref = isCommercialServiceRoute
      ? "#quote"
      : pathname === "/commercial-quote"
        ? "#quote-form"
        : siteQuoteHref(pathname, activeSearch);
    const label = placement === "mobile" ? "Walkthrough" : "Request walkthrough";
    const className =
      placement === "header"
        ? "home-header-booking"
        : placement === "mobile"
          ? "mobile-contact-link"
          : `home-text-link${onDark ? " home-text-link-light" : ""}`;
    return walkthroughHref.startsWith("#") ? (
      <a href={walkthroughHref} className={className}>
        {label}
      </a>
    ) : (
      <Link href={walkthroughHref} className={className}>
        {label}
      </Link>
    );
  }

  // Single unbroken text node across every placement so flex layouts never collapse spaces.
  const label = "Book online";
  const className =
    placement === "hero"
      ? "home-button"
      : placement === "header"
        ? "home-header-booking"
        : placement === "mobile"
          ? "mobile-contact-link"
          : `home-text-link${onDark ? " home-text-link-light" : ""}`;

  const resolvedService = home?.service || bookingServiceName(query.get("service"));
  const ssrHref = buildSsrBookingHref(baseUrl, pathname, query, resolvedService);
  const ssrAnchor = (
    <a href={ssrHref} className={className}>
      {label}
    </a>
  );

  // Server-render the plain semantic anchor (0 CSR bailout); mount BookingPortalLink after hydration.
  if (clientSearch === null) {
    return ssrAnchor;
  }

  return (
    <Suspense fallback={ssrAnchor}>
      <BookingPortalLink
        baseUrl={baseUrl}
        zip={query.get("zip") || undefined}
        service={resolvedService}
        city={query.get("city") || undefined}
        frequency={query.get("frequency") || undefined}
        sourcePage={pathname}
        ctaLocation={`home-${placement}`}
        label={label}
        showIcon={false}
        className={className}
      />
    </Suspense>
  );
}
