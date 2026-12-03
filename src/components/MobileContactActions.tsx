"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import HomeQuoteLink from "@/components/HomeQuoteLink";
import HomeBookingLink from "@/components/HomeBookingLink";
import Icon from "@/components/Icon";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { business } from "@/lib/business";

const directBookingUrl = resolveDirectBookingUrl();

export default function MobileContactActions() {
  const pathname = usePathname();
  const [editing, setEditing] = useState(false);
  const [quoteInView, setQuoteInView] = useState<string | null>(null);

  useEffect(() => {
    const targets = document.querySelectorAll(
      "#quote-form, [data-quote-next], .qf-submit, .fresno-calc-cta, .site-links, .ns-moon-haze-stage, footer",
    );
    const visible = new Set<Element>();
    const syncInitial = () => {
      const vh = window.innerHeight || 0;
      const isShortPage = document.documentElement.scrollHeight <= vh + 160;
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.height > 0 && rect.top < vh && rect.bottom > 0) visible.add(el);
      });
      setQuoteInView(isShortPage || visible.size ? pathname : null);
    };
    syncInitial();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      const vh = window.innerHeight || 0;
      const isShortPage = document.documentElement.scrollHeight <= vh + 160;
      setQuoteInView(isShortPage || visible.size ? pathname : null);
    });
    targets.forEach((quote) => observer.observe(quote));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const viewport = window.visualViewport;
    const update = () =>
      setEditing(
        Boolean(
          document.activeElement?.matches(
            "input, textarea, select, [contenteditable='true']",
          ),
        ) || Boolean(viewport && window.innerHeight - viewport.height > 150),
      );
    update();
    document.addEventListener("focusin", update);
    document.addEventListener("focusout", update);
    viewport?.addEventListener("resize", update);
    return () => {
      document.removeEventListener("focusin", update);
      document.removeEventListener("focusout", update);
      viewport?.removeEventListener("resize", update);
    };
  }, []);

  // Paid pages own their submit bar; legal, SMS opt-in, commercial, and 404 routes
  // keep the top header or dedicated form CTA unobstructed on 390px screens.
  const isKnownResidentialRoute =
    pathname === "/" ||
    pathname === "/book-now" ||
    pathname === "/services" ||
    pathname === "/service-areas" ||
    pathname === "/our-work" ||
    pathname === "/about" ||
    pathname === "/contact" ||
    pathname === "/checklist" ||
    pathname === "/blog" ||
    pathname === "/services/standard-cleaning" ||
    pathname === "/services/deep-cleaning" ||
    pathname === "/services/move-out-cleaning" ||
    pathname.startsWith("/cleaning-services-") ||
    pathname.startsWith("/standard-cleaning-") ||
    pathname.startsWith("/deep-cleaning-") ||
    pathname.startsWith("/move-out-cleaning-") ||
    pathname.startsWith("/blog/");

  if (
    pathname.startsWith("/google-ads") ||
    pathname.startsWith("/lp") ||
    pathname === "/privacy" ||
    pathname === "/terms" ||
    pathname === "/sms-opt-in" ||
    pathname === "/commercial-quote" ||
    pathname === "/services/commercial-cleaning" ||
    pathname === "/services/post-construction-cleaning" ||
    !isKnownResidentialRoute
  ) {
    return null;
  }

  return (
    <>
      <div
        className="mobile-contact-spacer"
        aria-hidden="true"
        hidden={editing || quoteInView === pathname}
      />
      <nav
        aria-label="Contact New Star Cleaning"
        data-mobile-contact
        hidden={editing || quoteInView === pathname}
        className="mobile-contact-bar"
      >
        <div className="mobile-contact-inner">
          <a
            href={business.phoneHref}
            data-phone-location="mobile_contact_call"
            aria-label={`Call ${business.phoneDisplay}`}
            className="mobile-contact-icon"
          >
            <Icon name="phone" />
            <span className="ns-sr">Call {business.phoneDisplay}</span>
          </a>
          <a
            href={business.phoneHref.replace("tel:", "sms:")}
            data-phone-location="mobile_contact_sms"
            aria-label={`Text ${business.phoneDisplay}`}
            className="mobile-contact-icon"
          >
            <Icon name="message" />
            <span className="ns-sr">Text {business.phoneDisplay}</span>
          </a>
          {directBookingUrl ? (
            <HomeBookingLink placement="mobile" />
          ) : (
            <HomeQuoteLink className="mobile-contact-link">Get a quote</HomeQuoteLink>
          )}
        </div>
      </nav>
    </>
  );
}
