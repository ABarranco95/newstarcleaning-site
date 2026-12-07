"use client";

import { usePathname } from "next/navigation";
import { siteQuoteHref, siteQuoteParams } from "@/lib/siteQuoteContext";
import Image from "next/image";
import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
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

const specialtyLinks: NavLink[] = [
  { label: "Recurring maid service", href: "/maid-service-fresno" },
  { label: "Apartment & condo cleaning", href: "/apartment-cleaning-fresno" },
  { label: "Airbnb & rental turnovers", href: "/airbnb-cleaning-fresno" },
];

const businessLinks: NavLink[] = [
  { label: "Office & commercial", href: "/services/commercial-cleaning" },
  { label: "Post-construction", href: "/services/post-construction-cleaning" },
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

function ChevronIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="home-nav-caret"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export default function HomeHeader() {
  const serviceLinks = residentialLinks;
  const areaLinks = centralValleyLinks;
  const mobileGroups: { title: string; links: NavLink[] }[] = [
    { title: "Specialty home cleaning", links: specialtyLinks },
    { title: "Areas", links: [...areaLinks, ...fresnoNeighborhoodLinks, { label: "All service areas", href: "/service-areas" }] },
    {
      title: "Pricing, guides & company",
      links: [
        { label: "Pricing & cost guide", href: "/pricing" },
        { label: "Local cleaning guides", href: "/blog" },
        { label: "About New Star", href: "/about" },
        { label: "Contact", href: "/contact" },
        { label: "All services", href: "/services" },
      ],
    },
    { title: "Fresno-area businesses", links: [...businessLinks, { label: "Request a walkthrough", href: "/commercial-quote" }] },
  ];
  const pathname = usePathname();
  const quoteHref = siteQuoteHref(pathname, "");
  const routeService = siteQuoteParams(pathname, "").get("service");
  const localService = residentialLinks.find((link) => pathname !== link.href && link.href === `/services/${routeService}`);
  const specialtyCurrent = specialtyLinks.some((link) => pathname === link.href);
  const servicesCurrent = pathname === "/services" || pathname.startsWith("/services/") || specialtyCurrent || Boolean(localService);
  const currentLocation = (href: string): "page" | "location" | undefined => {
    if (pathname === href) return "page";
    if (localService && href === localService.href) return "location";
    if (href === "/service-areas" && (pathname.startsWith("/cleaning-services-") || pathname.startsWith("/service-areas/"))) return "location";
    if (href === "/blog" && pathname.startsWith("/blog/")) return "location";
    return undefined;
  };
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [areasOpen, setAreasOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const servicesTrigger = useRef<HTMLButtonElement>(null);
  const areasTrigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const areasPanel = useRef<HTMLDivElement>(null);
  const header = useRef<HTMLElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    captureReferralUrlHints();
  }, [pathname]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setScrolled(!entry.isIntersecting);
        }
      },
      { threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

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
    <>
      <div ref={sentinelRef} aria-hidden="true" className="home-header-sentinel" />
      <div className="home-navy-topbar" role="region" aria-label="New Star Cleaning local trust summary">
        <div className="home-navy-topbar-inner">
          <div className="home-navy-topbar-left">
            <span className="home-navy-topbar-rating">
              <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="home-navy-topbar-star">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292Z" />
              </svg>
              <strong>5.0</strong> Rated on Google
            </span>
            <span className="home-navy-topbar-sep" aria-hidden="true">|</span>
            <span>Fresno, Clovis &amp; Madera</span>
            <span className="home-navy-topbar-sep home-navy-topbar-desktop" aria-hidden="true">|</span>
            <span className="home-navy-topbar-desktop">Local &amp; Liability Insured</span>
          </div>
          <div className="home-navy-topbar-right">
            <span>24-Hour Make-It-Right Promise</span>
            <span className="home-navy-topbar-sep" aria-hidden="true">|</span>
            <strong>$0 Charged Today</strong>
          </div>
        </div>
      </div>
      <header
        ref={header}
        className="home-header"
        data-open={open}
        data-scrolled={scrolled ? "true" : undefined}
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
            <Image
              src="/brand/nsc-lockup-horizontal.svg"
              alt="New Star Cleaning"
              width={640}
              height={150}
              loading="eager"
              sizes="(min-width: 1200px) 164px, (min-width: 1024px) 148px, 148px"
            />
          </Link>

          <nav className="home-desktop-nav" aria-label="Main navigation">
            <Link href="/checklist" aria-current={currentLocation("/checklist")} className={currentLocation("/checklist") ? "is-active" : undefined}>
              What&apos;s Included
            </Link>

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
                Services <ChevronIcon />
              </button>
              <div id="home-services-panel" className="home-services-panel">
                <div className="home-services-panel-group">
                  <p className="home-services-panel-label">Home cleaning</p>
                  {serviceLinks.map((link) => (
                    <Link key={link.href} href={link.href} aria-current={currentLocation(link.href)} className="home-services-panel-link">
                      {link.label}
                    </Link>
                  ))}
                  {specialtyLinks.map((link) => (
                    <Link key={link.href} href={link.href} aria-current={currentLocation(link.href)} className="home-services-panel-link">
                      {link.label}
                    </Link>
                  ))}
                </div>
                <div className="home-services-panel-group">
                  <p className="home-services-panel-label">Fresno-area businesses</p>
                  {businessLinks.map((link) => (
                    <Link key={link.href} href={link.href} aria-current={currentLocation(link.href)} className="home-services-panel-link">
                      {link.label}
                    </Link>
                  ))}
                  <Link href="/commercial-quote" aria-current={currentLocation("/commercial-quote")} className="home-services-panel-more">
                    Request a walkthrough
                  </Link>
                </div>
                <div className="home-services-panel-group">
                  <p className="home-services-panel-label">Before you book</p>
                  <Link href="/pricing" aria-current={currentLocation("/pricing")} className="home-services-panel-more">Pricing &amp; cost guide</Link>
                  <Link href="/checklist" aria-current={currentLocation("/checklist")} className="home-services-panel-more">45-point checklist</Link>
                  <Link href="/our-work" aria-current={currentLocation("/our-work")} className="home-services-panel-more">Before &amp; after gallery</Link>
                  <Link href="/blog" aria-current={currentLocation("/blog")} className="home-services-panel-more">Local cleaning guides</Link>
                  <Link href="/services" aria-current={currentLocation("/services")} className="home-services-panel-more">All services</Link>
                </div>
              </div>
            </div>

            <Link href="/our-work" aria-current={currentLocation("/our-work")} className={currentLocation("/our-work") ? "is-active" : undefined}>
              Before &amp; After
            </Link>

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
                Areas <ChevronIcon />
              </button>
              <div id="home-areas-panel" className="home-services-panel home-areas-panel">
                <div className="home-services-panel-group">
                  <p className="home-services-panel-label">{business.serviceAreaName}</p>
                  {areaLinks.map((link) => (
                    <Link key={link.href} href={link.href} aria-current={currentLocation(link.href)} className="home-services-panel-link">
                      {link.label}
                    </Link>
                  ))}
                  <Link href="/service-areas" className="home-services-panel-more">All service areas</Link>
                </div>
                <div className="home-services-panel-group">
                  <p className="home-services-panel-label">Fresno neighborhoods</p>
                  {fresnoNeighborhoodLinks.map((link) => (
                    <Link key={link.href} href={link.href} aria-current={currentLocation(link.href)} className="home-services-panel-link">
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

            {directBookingUrl ? (
              <HomeBookingLink placement="header" />
            ) : (
              <Suspense fallback={<Link href={quoteHref} className="home-header-booking">Get a quote</Link>}>
                <HomeQuoteLink className="home-header-booking">Get a quote</HomeQuoteLink>
              </Suspense>
            )}

            <button
              type="button"
              ref={menu}
              className="home-menu-button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="home-mobile-menu"
              onClick={() => setOpen(!open)}
            >
              <span className="home-menu-label">{open ? "Close" : "Menu"}</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {open ? <path d="m5 5 14 14M5 19 19 5" /> : <path d="M3 8h18M3 16h18" />}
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
                  <Suspense fallback={<Link href={quoteHref} className="home-button">Get a quote</Link>}>
                    <HomeQuoteLink className="home-button">Get a quote</HomeQuoteLink>
                  </Suspense>
                )}
                {directBookingUrl ? (
                  <Suspense fallback={<Link href={quoteHref} className="home-button-secondary">Get a quote</Link>}>
                    <HomeQuoteLink className="home-button-secondary">Get a quote</HomeQuoteLink>
                  </Suspense>
                ) : null}
                <div className="home-mobile-contact-row">
                  <a href={business.phoneHref} data-phone-location="header_mobile">Call {business.phoneDisplay}</a>
                  <a href={business.phoneHref.replace("tel:", "sms:")} data-phone-location="mobile_menu">Text us</a>
                </div>
              </div>

              <div className="home-mobile-group">
                <p className="home-mobile-group-title">Residential cleaning</p>
                <div>
                  <Link href="/checklist" aria-current={currentLocation("/checklist")} onClick={() => setOpen(false)}>
                    <span className="font-bold text-primary">What&apos;s Included (45-Point Checklist)</span>
                  </Link>
                  <Link href="/pricing" aria-current={currentLocation("/pricing")} onClick={() => setOpen(false)}>
                    <span className="font-bold text-primary">Pricing &amp; cost guide</span>
                  </Link>
                  {serviceLinks.map((link) => (
                    <Link key={link.href} href={link.href} aria-current={currentLocation(link.href)} onClick={() => setOpen(false)}>
                      <span className="font-semibold text-ink">{link.label}</span>
                    </Link>
                  ))}
                  <Link href="/our-work" aria-current={currentLocation("/our-work")} onClick={() => setOpen(false)}>
                    <span className="font-bold text-primary">Before &amp; After Work Photos</span>
                  </Link>
                </div>
              </div>

              {mobileGroups.map((group) => (
                <div key={group.title} className={`home-mobile-group${group.title === "Areas" ? " home-mobile-areas" : ""}`}>
                  <p className="home-mobile-group-title">{group.title}</p>
                  <div>
                    {group.links.map((link) => (
                      <Link key={link.href} href={link.href} aria-current={currentLocation(link.href)} onClick={() => setOpen(false)}>
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </nav>
        ) : null}
      </header>
    </>
  );
}
