"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import BookingPortalLink from "@/components/BookingPortalLink";
import { bookingServiceName, homeQuoteParams } from "@/lib/homeQuoteContext";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";

const directBookingUrl = resolveDirectBookingUrl();
const choices = [
  {
    slug: "standard-cleaning",
    label: "Standard cleaning",
    fit: "Regular upkeep weekly, every other week, or monthly.",
    includes: [
      "Kitchen counters, sink, stovetop, range hood, and empty microwave interior",
      "Bathrooms scrubbed and sanitized, mirrors polished, and floors vacuumed and mopped",
      "All supplies, HEPA vacuums, and dry dusting of reachable blinds and window sills included",
    ],
    photo: "kitchen-island-clean-new-star.webp",
    alt: "Kitchen island, cooktop and pendant lights",
  },
  {
    slug: "deep-cleaning",
    label: "Deep cleaning",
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
  return (
    <div className="home-service-rows">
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
            <div className="home-service-photo" data-work-photo="service">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 400px, (min-width: 640px) 45vw, 100vw"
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
