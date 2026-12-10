"use client";

import Link from "next/link";
import { Suspense } from "react";
import HomeBookingContextLink from "@/components/HomeBookingContextLink";

export default function HomeBookingLink({
  onDark = false,
  placement = "hero",
}: {
  onDark?: boolean;
  placement?: "hero" | "footer" | "header" | "mobile";
}) {
  const fallbackClass =
    placement === "hero"
      ? "home-button"
      : placement === "header"
        ? "home-header-booking"
        : placement === "mobile"
          ? "mobile-contact-link"
          : `home-text-link${onDark ? " home-text-link-light" : ""}`;

  return (
    <Suspense
      fallback={
        <Link href="/#quote" className={fallbackClass}>
          Get a quote
        </Link>
      }
    >
      <HomeBookingContextLink onDark={onDark} placement={placement} />
    </Suspense>
  );
}
