"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import BookingPortalLink from "@/components/BookingPortalLink";
import { bookingServiceName, homeQuoteParams } from "@/lib/homeQuoteContext";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";

const directBookingUrl = resolveDirectBookingUrl();
const choices = [
  {
    slug: "standard-cleaning",
    label: "Standard cleaning",
    shortLabel: "Standard",
    fit: "Regular upkeep weekly, every other week, or monthly.",
    includes: [
      "Kitchen counters, sink, stovetop, range hood, and empty microwave interior",
      "Bathrooms scrubbed and sanitized, mirrors polished, and floors vacuumed and mopped",
      "All cleaning supplies and equipment included, plus dusting of reachable blinds and window sills",
    ],
    photo: "kitchen-island-clean-new-star.webp",
    alt: "Kitchen island, cooktop and pendant lights",
  },
  {
    slug: "deep-cleaning",
    label: "Deep cleaning",
    shortLabel: "Deep Clean",
    fit: "A first visit or seasonal reset when buildup has set in.",
    includes: [
      "Everything in Standard plus heavy shower-glass mineral descaling and reachable tile detail",
      "Baseboards, door frames, door fronts, switch plates, vents, and ceiling fans hand-wiped",
      "Cabinet fronts, pulls, window sills, and floor edges detailed across every room",
    ],
    photo: "clean-bathroom-new-star.webp",
    alt: "Bathroom with marble shower and freestanding tub",
  },
  {
    slug: "move-out-cleaning",
    label: "Move-in / move-out",
    shortLabel: "Move-Out",
    fit: "Empty-home turnover before keys change hands.",
    includes: [
      "Full deep-cleaning scope across empty rooms, baseboards, doors, reachable blinds, and floors",
      "Empty kitchen and bath cabinets, drawers, pantry shelves, and closets wiped inside and out",
      "Optional Complete Out-the-Door bundle adds inside fridge, oven, and auto-sized interior windows",
    ],
    photo: "dining-kitchen-turnover-new-star.webp",
    alt: "Empty dining room and kitchen during a move-out cleaning",
  },
] as const;
type ServiceSlug = (typeof choices)[number]["slug"];

// `photos` lets a page swap a card photo so no frame shows twice on it.
export default function HomeServices({
  defaultCity,
  photos,
  children,
}: {
  defaultCity?: string;
  photos?: Partial<Record<ServiceSlug, { src: string; alt: string }>>;
  children?: ReactNode;
}) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    const syncIndex = () => {
      const cards = Array.from(track.querySelectorAll<HTMLElement>(".home-service-row"));
      if (cards.length === 0) return;
      const trackLeft = track.getBoundingClientRect().left;
      let bestIdx = 0;
      let bestDist = Number.POSITIVE_INFINITY;
      for (let i = 0; i < cards.length; i++) {
        const dist = Math.abs(cards[i].getBoundingClientRect().left - trackLeft);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      }
      setActiveIndex((prev) => (prev === bestIdx ? prev : bestIdx));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        syncIndex();
      });
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const jumpToService = (index: number) => {
    setActiveIndex(index);
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.querySelectorAll<HTMLElement>(".home-service-row"));
    const target = cards[index];
    if (!target) return;
    const padLeft = Number.parseFloat(window.getComputedStyle(track).paddingLeft || "0") || 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: Math.max(0, target.offsetLeft - padLeft),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <div className="home-services-shell">
      <div
        role="group"
        aria-label="Jump to cleaning service"
        className="home-service-deck-nav"
      >
        {choices.map((choice, index) => (
          <button
            key={choice.slug}
            type="button"
            aria-pressed={activeIndex === index}
            onClick={() => jumpToService(index)}
            className="home-service-deck-tab"
          >
            {choice.shortLabel}
          </button>
        ))}
      </div>

      <div ref={trackRef} className="home-service-rows">
        {choices.map((choice) => {
          const query = homeQuoteParams(searchParams.toString());
          query.set("service", choice.slug);
          query.delete("market");
          query.delete("nsc_market");
          query.set("market", "fresno");
          query.delete("nsc_service");
          if (defaultCity) {
            query.set("city", defaultCity);
            query.delete("nsc_city");
          }
          const photo = photos?.[choice.slug] ?? {
            src: `/photos/real-work/${choice.photo}`,
            alt: choice.alt,
          };
          return (
            <article key={choice.slug} className="home-service-row" data-service={choice.slug}>
              <div className="home-service-photo ns-scroll-media" data-work-photo="service">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 45vw, 88vw"
                />
              </div>
              <div className="home-service-content">
                <h3>{choice.label}</h3>
                <p>{choice.fit}</p>
                <p className="home-service-start">Priced for your ZIP and home.</p>
                <ul className="home-scope-includes">
                  {choice.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="home-service-row-actions">
                {directBookingUrl ? (
                  <BookingPortalLink
                    baseUrl={directBookingUrl}
                    service={bookingServiceName(choice.slug)}
                    city={query.get("city") || undefined}
                    frequency={query.get("frequency") || undefined}
                    sourcePage={pathname}
                    ctaLocation="service_row"
                    label="Book online"
                    showIcon={false}
                    className="home-service-book"
                  />
                ) : (
                  <Link href={`/book-now?${query.toString()}`} className="home-service-book">
                    Get a quote
                  </Link>
                )}
                <Link href={`/services/${choice.slug}#whats-included`} className="home-text-link">
                  What&apos;s included
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <div className="site-disclosures home-service-compare">
        <details>
          <summary>How the three differ</summary>
          <div>
            <p>The kitchen is the easiest place to see it.</p>
            <div className="home-service-compare-grid">
              {choices.map((choice) => (
                <div key={choice.slug}>
                  <h4>{choice.label}</h4>
                  <ul>
                    {choice.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {children}
          </div>
        </details>
      </div>
    </div>
  );
}
