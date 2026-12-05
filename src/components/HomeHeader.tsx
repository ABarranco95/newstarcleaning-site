"use client";

import { usePathname } from "next/navigation";
import { siteQuoteParams } from "@/lib/siteQuoteContext";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import HomeQuoteLink from "@/components/HomeQuoteLink";
import HomeBookingLink from "@/components/HomeBookingLink";
import Icon from "@/components/Icon";
import { business } from "@/lib/business";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { captureReferralUrlHints } from "@/lib/bookingUrlHints";

const directBookingUrl = resolveDirectBookingUrl();

type NavLink = { label: string; href: string; sub?: string };

const residentialLinks: NavLink[] = [
  { label: "Standard cleaning", href: "/services/standard-cleaning", sub: "Weekly, bi-weekly, monthly or one-time" },
  { label: "Deep cleaning", href: "/services/deep-cleaning", sub: "Shower buildup, baseboards and fixtures" },
  { label: "Move-in / move-out", href: "/services/move-out-cleaning", sub: "Empty home plus inside cabinets" },
];

const businessLinks: NavLink[] = [
  { label: "Office & commercial", href: "/services/commercial-cleaning" },
  { label: "Post-construction", href: "/services/post-construction-cleaning" },
];

const navigation: (NavLink & { panel?: "services" })[] = [
  { label: "Services", href: "/services", panel: "services" },
  { label: "What's Included", href: "/checklist" },
  { label: "Our Work", href: "/our-work" },
  { label: "About", href: "/about" },
];

const centralValleyLinks: NavLink[] = ["Fresno", "Clovis", "Madera"].map((label) => ({
  label,
  href: `/cleaning-services-${label.toLowerCase()}`,
}));

const fresnoNeighborhoodLinks: NavLink[] = [
  { label: "North Fresno", href: "/cleaning-services-north-fresno" },
  { label: "Woodward Park", href: "/cleaning-services-woodward-park" },
  { label: "Fig Garden", href: "/cleaning-services-fig-garden" },
  { label: "Tower District", href: "/cleaning-services-tower-district" },
];

/**
 * Unified New Star lockup: gold 4-point star in a 30x30 rounded navy tile
 * (28x28 below 1024px) plus the Mona Sans wordmark at 680 / 112.5% width.
 * Identical markup and geometry ship on book.newstarcleaning.com.
 */
export function BrandLockup({ reverse = false }: { reverse?: boolean }) {
  return (
    <span className={`nsc-lockup${reverse ? " nsc-lockup-reverse" : ""}`}>
      <span className="nsc-lockup-mark" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" focusable="false">
          <path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z" />
        </svg>
      </span>
      <span className="nsc-lockup-word">New Star Cleaning</span>
    </span>
  );
}

export default function HomeHeader() {
  const serviceLinks = residentialLinks;
  const areaLinks = centralValleyLinks;
  const mobileGroups: { title: string; links: NavLink[] }[] = [
    {
      title: "Areas",
      links: [...areaLinks, ...fresnoNeighborhoodLinks, { label: "Service areas", href: "/service-areas" }],
    },
    {
      title: "Company & guides",
      links: [
        { label: "About New Star", href: "/about" },
        { label: "Contact", href: "/contact" },
        { label: "Cleaning cost guides", href: "/blog" },
        { label: "All services", href: "/services" },
      ],
    },
    {
      title: "Fresno-area businesses",
      links: [...businessLinks, { label: "Request a walkthrough", href: "/commercial-quote" }],
    },
  ];

  const pathname = usePathname();
  const routeService = siteQuoteParams(pathname, "").get("service");
  const localService = residentialLinks.find(
    (link) => pathname !== link.href && link.href === `/services/${routeService}`,
  );
  const servicesCurrent =
    pathname === "/services" || pathname.startsWith("/services/") || Boolean(localService);

  const currentLocation = (href: string): "page" | "location" | undefined => {
    if (pathname === href) return "page";
    if (localService && href === localService.href) return "location";
    if (
      href === "/service-areas" &&
      (pathname.startsWith("/cleaning-services-") || pathname.startsWith("/service-areas/"))
    ) {
      return "location";
    }
    return undefined;
  };

  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [areasOpen, setAreasOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const servicesTrigger = useRef<HTMLButtonElement>(null);
  const areasTrigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const areasPanel = useRef<HTMLDivElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    captureReferralUrlHints();
  }, [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const reset = () => {
      setOpen(false);
      setServicesOpen(false);
      setAreasOpen(false);
    };
    desktop.addEventListener("change", reset);
    return () => desktop.removeEventListener("change", reset);
  }, []);

  // Scroll-direction chrome: below 1024px the header slides away while reading down and
  // returns on any upward scroll. Written straight to data attributes (no re-render), and
  // mirrored on <html data-nsc-header> so in-page sticky bars dock at --nsc-sticky-top.
  useEffect(() => {
    const el = header.current;
    if (!el) return;
    const root = document.documentElement;
    let lastY = window.scrollY;
    let frame = 0;
    const apply = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const delta = y - lastY;
      const menuOpen = el.dataset.open === "true";
      el.dataset.scrolled = y > 4 ? "true" : "false";
      let hidden = el.dataset.hidden === "true";
      if (menuOpen || y < el.offsetHeight * 2) hidden = false;
      else if (delta > 8) hidden = true;
      else if (delta < -4) hidden = false;
      if (Math.abs(delta) > 4 || hidden === false) lastY = y;
      el.dataset.hidden = hidden ? "true" : "false";
      root.dataset.nscHeader = hidden ? "hidden" : "shown";
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      delete root.dataset.nscHeader;
    };
  }, []);

  useEffect(() => {
    if (!open && !servicesOpen && !areasOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setServicesOpen(false);
        setAreasOpen(false);
        (open ? menu : servicesOpen ? servicesTrigger : areasTrigger).current?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (open && !header.current?.contains(target)) setOpen(false);
      if (servicesOpen && !panel.current?.contains(target)) setServicesOpen(false);
      if (areasOpen && !areasPanel.current?.contains(target)) setAreasOpen(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open, servicesOpen, areasOpen]);

  return (
    <header
      ref={header}
      className="home-header"
      data-open={open}
      onClickCapture={(event) => {
        if ((event.target as Element).closest("a")) {
          setOpen(false);
          setServicesOpen(false);
          setAreasOpen(false);
        }
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
          setServicesOpen(false);
          setAreasOpen(false);
        }
      }}
    >
      <div className="home-header-inner">
        <Link href="/" aria-label="New Star Cleaning home" className="home-wordmark">
          <BrandLockup />
        </Link>

        <nav className="home-desktop-nav" aria-label="Main navigation">
          <div
            ref={panel}
            className={`home-nav-item home-nav-panel${servicesOpen ? " is-open" : ""}`}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false);
            }}
          >
            <button
              type="button"
              className={`home-nav-trigger${servicesCurrent ? " is-active" : ""}`}
              ref={servicesTrigger}
              aria-expanded={servicesOpen}
              aria-controls="home-services-panel"
              aria-current={servicesCurrent ? "location" : undefined}
              onClick={() => {
                setServicesOpen(!servicesOpen);
                setAreasOpen(false);
              }}
            >
              Services <span aria-hidden="true" className="home-nav-caret">▾</span>
            </button>
            <div id="home-services-panel" className="home-services-panel">
              <div className="home-services-panel-group">
                <p className="home-services-panel-label">Home cleaning</p>
                {serviceLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={currentLocation(link.href)}
                    className="home-services-panel-link"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="home-services-panel-group">
                <p className="home-services-panel-label">Fresno-area businesses</p>
                {businessLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={currentLocation(link.href)}
                    className="home-services-panel-link"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="home-services-panel-group">
                <p className="home-services-panel-label">Before you book</p>
                <Link href="/checklist" className="home-services-panel-more">
                  40-point checklist
                </Link>
                <Link href="/our-work" className="home-services-panel-more">
                  Before and after gallery
                </Link>
                <Link href="/services" className="home-services-panel-more">
                  All services
                </Link>
              </div>
            </div>
          </div>

          {navigation
            .filter((link) => !link.panel)
            .map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={currentLocation(link.href)}
                className={currentLocation(link.href) ? "is-active" : undefined}
              >
                {link.label}
              </Link>
            ))}

          <div
            ref={areasPanel}
            className={`home-nav-panel${areasOpen ? " is-open" : ""}`}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setAreasOpen(false);
            }}
          >
            <button
              type="button"
              ref={areasTrigger}
              className="home-nav-trigger"
              aria-expanded={areasOpen}
              aria-controls="home-areas-panel"
              aria-current={currentLocation("/service-areas")}
              onClick={() => {
                setAreasOpen(!areasOpen);
                setServicesOpen(false);
              }}
            >
              Areas <span aria-hidden="true" className="home-nav-caret">▾</span>
            </button>
            <div id="home-areas-panel" className="home-services-panel home-areas-panel">
              <div className="home-services-panel-group">
                <p className="home-services-panel-label">{business.serviceAreaName}</p>
                {areaLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={currentLocation(link.href)}
                    className="home-services-panel-link"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link href="/service-areas" className="home-services-panel-more">
                  All service areas
                </Link>
              </div>
              <div className="home-services-panel-group">
                <p className="home-services-panel-label">Fresno neighborhoods</p>
                {fresnoNeighborhoodLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={currentLocation(link.href)}
                    className="home-services-panel-link"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>

        <div className="home-header-actions">
          <a
            href={business.phoneHref}
            className="home-header-phone"
            data-phone-location="header_desktop"
            aria-label={`Call ${business.phoneDisplay}`}
          >
            <Icon name="phone" />
            <span className="home-header-phone-number">{business.phoneDisplay}</span>
          </a>

          {/* Desktop only: below 1024px the gold CTA lives in the thumb bar. */}
          <div className="home-header-book">
            {directBookingUrl ? (
              <HomeBookingLink placement="header" />
            ) : (
              <HomeQuoteLink className="home-header-booking">Get a quote</HomeQuoteLink>
            )}
          </div>

          <button
            type="button"
            ref={menu}
            className="home-menu-button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="home-mobile-menu"
            onClick={() => setOpen(!open)}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? <path d="M6 6l12 12M6 18 18 6" /> : <path d="M4 8.5h16M4 15.5h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <nav id="home-mobile-menu" className="home-mobile-menu" aria-label="Mobile navigation">
          <div className="home-mobile-menu-inner">
            <div className="home-mobile-contact">
              {directBookingUrl ? (
                <HomeBookingLink />
              ) : (
                <HomeQuoteLink className="home-button">Get a quote</HomeQuoteLink>
              )}
              <div className="home-mobile-contact-row">
                <a href={business.phoneHref} data-phone-location="header_mobile">
                  Call {business.phoneDisplay}
                </a>
                <a
                  href={business.phoneHref.replace("tel:", "sms:")}
                  data-phone-location="mobile_menu"
                >
                  Text us
                </a>
              </div>
            </div>

            <div className="home-mobile-group">
              <p className="home-mobile-group-title">Residential cleaning</p>
              <div>
                {serviceLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={currentLocation(link.href)}
                    onClick={() => setOpen(false)}
                  >
                    <span className="grid gap-0.5">
                      <span className="home-mobile-link-title">{link.label}</span>
                      {link.sub ? <span className="home-mobile-link-sub">{link.sub}</span> : null}
                    </span>
                  </Link>
                ))}
                <Link
                  href="/checklist"
                  aria-current={currentLocation("/checklist")}
                  onClick={() => setOpen(false)}
                >
                  <span className="home-mobile-link-title">What&apos;s Included (40-point checklist)</span>
                </Link>
                <Link
                  href="/our-work"
                  aria-current={currentLocation("/our-work")}
                  onClick={() => setOpen(false)}
                >
                  <span className="home-mobile-link-title">Before and after work photos</span>
                </Link>
              </div>
            </div>

            {mobileGroups.map((group) => (
              <div
                key={group.title}
                className={`home-mobile-group${group.title === "Areas" ? " home-mobile-areas" : ""}`}
              >
                <p className="home-mobile-group-title">{group.title}</p>
                <div>
                  {group.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={currentLocation(link.href)}
                      onClick={() => setOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            <div className="mt-4">
              <HomeQuoteLink className="home-text-link">Get a quote</HomeQuoteLink>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
