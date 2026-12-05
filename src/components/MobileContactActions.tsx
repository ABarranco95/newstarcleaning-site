"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { usePathname } from "next/navigation";
import HomeQuoteLink from "@/components/HomeQuoteLink";
import HomeBookingLink from "@/components/HomeBookingLink";
import Icon from "@/components/Icon";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { business } from "@/lib/business";

const directBookingUrl = resolveDirectBookingUrl();

// Anything that already carries a primary action (heroes, inline CTAs, quote forms) or the
// page end (closing stage, footer). While any of these intersect the viewport the fixed
// thumb bar stays hidden, so it never paints over the hero photo at scrollY=0.
const CONFLICT_SELECTOR = [
  "[data-site-hero]",
  ".fresno-hero",
  ".site-actions",
  "#quote-form",
  "[data-quote-next]",
  ".qf-submit",
  ".fresno-calc-cta",
  ".site-links",
  ".ns-moon-haze-stage",
  "footer",
].join(", ");

// Fields that raise the on-screen keyboard. Checkboxes, radios and sliders do not.
const EDITING_SELECTOR =
  "input:not([type='checkbox']):not([type='radio']):not([type='range']):not([type='button']):not([type='submit']):not([type='reset']), textarea, select, [contenteditable='true']";

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function MobileContactActions() {
  const pathname = usePathname();
  const [editing, setEditing] = useState(false);
  // Starts as "in view" so the bar is hidden on the server render and first paint;
  // the observer below reveals it only once every conflicting surface has scrolled away.
  const [quoteInView, setQuoteInView] = useState<string | null>(pathname);

  useIsomorphicLayoutEffect(() => {
    const visible = new Set<Element>();
    const observed = new WeakSet<Element>();
    const isShortPage = () =>
      document.documentElement.scrollHeight <= (window.innerHeight || 0) + 160;
    const publish = () => setQuoteInView(isShortPage() || visible.size ? pathname : null);

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      publish();
    });

    const scan = () => {
      const vh = window.innerHeight || 0;
      document.querySelectorAll(CONFLICT_SELECTOR).forEach((el) => {
        if (observed.has(el)) return;
        observed.add(el);
        const rect = el.getBoundingClientRect();
        if (rect.height > 0 && rect.top < vh && rect.bottom > 0) visible.add(el);
        observer.observe(el);
      });
      for (const el of visible) {
        if (!el.isConnected) visible.delete(el);
      }
      publish();
    };
    scan();

    // Late-mounting CTAs (estimators, Suspense boundaries) get observed too.
    let frame = 0;
    const mutations = new MutationObserver(() => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        scan();
      });
    });
    const main = document.querySelector("main") ?? document.body;
    mutations.observe(main, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => {
    const viewport = window.visualViewport;
    const update = () =>
      setEditing(
        Boolean(document.activeElement?.matches(EDITING_SELECTOR)) ||
          Boolean(viewport && window.innerHeight - viewport.height > 150),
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
