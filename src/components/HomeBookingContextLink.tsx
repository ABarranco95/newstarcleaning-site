"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { isBusinessCleaning } from "@/lib/homeQuoteContext";
import { siteQuoteHref, siteQuoteParams } from "@/lib/siteQuoteContext";

type HomeBookingContextLinkProps = {
  baseUrl?: string;
  onDark: boolean;
  placement: "hero" | "footer" | "header" | "mobile";
};

const LOCAL_QUOTE_FORM_ROUTES = new Set([
  "/",
  "/contact",
  "/book-now",
  "/pricing",
]);

function hasOnPageResidentialForm(pathname: string): boolean {
  if (LOCAL_QUOTE_FORM_ROUTES.has(pathname)) return true;
  if (pathname.startsWith("/services/")) return true;
  if (pathname.startsWith("/service-areas/")) return true;
  if (pathname.startsWith("/maid-service-")) return true;
  if (pathname.startsWith("/apartment-cleaning-")) return true;
  if (pathname.startsWith("/airbnb-cleaning-")) return true;
  if (pathname.startsWith("/blog/") && pathname !== "/blog") return true;
  return false;
}

export default function HomeBookingContextLink({
  onDark,
  placement,
}: HomeBookingContextLinkProps) {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const query = siteQuoteParams(pathname, search);

  const className =
    placement === "hero"
      ? "home-button"
      : placement === "header"
        ? "home-header-booking"
        : placement === "mobile"
          ? "mobile-contact-link"
          : `home-text-link${onDark ? " home-text-link-light" : ""}`;

  if (isBusinessCleaning(query.get("service"))) {
    if (placement === "hero") return null;
    const isCommercialServiceRoute =
      pathname === "/services/commercial-cleaning" ||
      pathname === "/services/post-construction-cleaning";
    const walkthroughHref = isCommercialServiceRoute
      ? "#quote"
      : pathname === "/commercial-quote"
        ? "#quote-form"
        : siteQuoteHref(pathname, search);
    const label = placement === "mobile" ? "Walkthrough" : "Request walkthrough";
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

  const href = hasOnPageResidentialForm(pathname)
    ? "#quote"
    : siteQuoteHref(pathname, search);

  return href.startsWith("#") ? (
    <a href={href} className={className}>
      Get a quote
    </a>
  ) : (
    <Link href={href} className={className}>
      Get a quote
    </Link>
  );
}
