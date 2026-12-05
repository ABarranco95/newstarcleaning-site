"use client";

import Link from "next/link";
import { Suspense, useSyncExternalStore, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import BookingPortalLink from "@/components/BookingPortalLink";
import { bookingServiceName, homeQuoteParams } from "@/lib/homeQuoteContext";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import {
  CHECKLIST_POINT_TOTAL,
  CLEANING_ROOMS,
  ROOM_TIER_SUMMARIES,
  SCOPE_TIER_META,
  TIER_TASK_COUNTS,
  type ScopeTier,
} from "@/lib/cleaningScope";

const directBookingUrl = resolveDirectBookingUrl();

const choices = [
  {
    tier: "STANDARD",
    slug: "standard-cleaning",
    label: "Standard",
    floor: SCOPE_TIER_META.STANDARD.floor,
    fit: "Weekly, bi-weekly, monthly, or one-time upkeep",
  },
  {
    tier: "DEEP",
    slug: "deep-cleaning",
    label: "Deep",
    floor: SCOPE_TIER_META.DEEP.floor,
    fit: "First visits, seasonal resets, and built-up rooms",
  },
  {
    tier: "MOVE_OUT",
    slug: "move-out-cleaning",
    label: "Move-In / Move-Out",
    floor: SCOPE_TIER_META.MOVE_OUT.floor,
    fit: "Empty homes before keys change hands",
  },
] as const satisfies ReadonlyArray<{
  tier: ScopeTier;
  slug: string;
  label: string;
  floor: number;
  fit: string;
}>;

export type ServiceSlug = (typeof choices)[number]["slug"];

const subscribeEmpty = () => () => {};
const getClientSearch = () =>
  typeof window !== "undefined" ? window.location.search.replace(/^\?/, "") : "";
const getServerSearch = (): string | null => null;

export function buildTierQuoteQuery(
  slug: ServiceSlug,
  search: string,
  defaultCity?: string,
): URLSearchParams {
  const query = homeQuoteParams(search);
  query.set("service", slug);
  query.delete("market");
  query.delete("nsc_market");
  query.set("market", "fresno");
  query.delete("nsc_service");
  if (defaultCity) {
    query.set("city", defaultCity);
    query.delete("nsc_city");
  }
  return query;
}

function buildSsrPortalHref(args: {
  baseUrl: string;
  service: string;
  city?: string;
  frequency?: string;
  utmSource?: string;
  pathname: string;
}): string {
  try {
    const url = new URL(args.baseUrl);
    url.searchParams.set("nsc_service", args.service);
    if (args.city) url.searchParams.set("nsc_city", args.city);
    if (args.frequency) url.searchParams.set("nsc_frequency", args.frequency);
    if (args.utmSource) url.searchParams.set("utm_source", args.utmSource);
    url.searchParams.set("market", "fresno");
    url.searchParams.set("nsc_market", "fresno");
    url.searchParams.set(
      "utm_source_page",
      args.pathname ? `newstarcleaning.com${args.pathname}` : "newstarcleaning.com",
    );
    return url.toString();
  } catch {
    return args.baseUrl;
  }
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mt-[3px] h-[18px] w-[18px] shrink-0 text-navy"
    >
      <path d="M4.5 10.5 8 14l7.5-8" />
    </svg>
  );
}

/**
 * Service comparison for the homepage and area hubs. Every cell is a
 * standalone description of that tier's work from the canonical scope in
 * lib/cleaningScope.ts. Desktop (>= 1024px) shows the comparison table; below
 * that each tier collapses to a single compact block with its own CTA.
 */
export default function HomeServices({
  defaultCity,
  photos: _photos,
  initialSearch,
  children,
}: {
  defaultCity?: string;
  photos?: Partial<Record<ServiceSlug, { src: string; alt: string }>>;
  initialSearch?: string;
  children?: ReactNode;
}) {
  void _photos;
  const pathname = usePathname();
  const clientSearch = useSyncExternalStore(subscribeEmpty, getClientSearch, getServerSearch);
  const hydrated = clientSearch !== null;
  const effectiveSearch = initialSearch !== undefined ? initialSearch : (clientSearch ?? "");

  return (
    <div className="space-y-6" data-service-comparison-matrix>
      <div className="overflow-hidden rounded-[14px] border border-hairline bg-paper">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">
            Comparison of Standard, Deep, and Move-In / Move-Out house cleaning scope and starting
            prices
          </caption>
          <thead className="hidden border-b border-hairline bg-band lg:table-header-group">
            <tr>
              <th
                scope="col"
                className="w-[22%] px-5 py-5 align-bottom text-[14px] font-[560] text-slate"
              >
                Room &amp; scope
              </th>
              {choices.map((choice) => (
                <th
                  key={choice.slug}
                  scope="col"
                  className="w-[26%] border-l border-hairline px-5 py-5 align-top"
                >
                  <span className="block text-lg font-[600] leading-[1.35] text-ink">
                    {choice.label}
                  </span>
                  <span className="mt-1 block text-lg font-[650] text-navy tabular-nums">
                    from ${choice.floor}
                  </span>
                  <span className="mt-1 block text-[14px] font-[420] leading-[1.45] text-slate">
                    {TIER_TASK_COUNTS[choice.tier]} of {CHECKLIST_POINT_TOTAL} checklist tasks.{" "}
                    {choice.fit}
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="hidden lg:table-row-group">
            {CLEANING_ROOMS.map((room) => (
              <tr key={room.id} className="border-b border-hairline">
                <th
                  scope="row"
                  className="px-5 py-4 align-top text-lg font-[600] leading-[1.35] text-ink"
                >
                  {room.name}
                </th>
                {choices.map((choice) => (
                  <td
                    key={choice.slug}
                    className="border-l border-hairline px-5 py-4 align-top text-[15px] leading-[1.55] text-slate"
                  >
                    <span className="flex gap-2.5">
                      <CheckIcon />
                      <span>{ROOM_TIER_SUMMARIES[room.id][choice.tier]}</span>
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>

          <tfoot className="block bg-paper lg:table-footer-group lg:bg-band">
            <tr className="block lg:table-row">
              <th
                scope="row"
                className="hidden px-5 py-5 align-middle text-[14px] font-[560] text-slate lg:table-cell"
              >
                Select tier
              </th>
              {choices.map((choice) => {
                const query = buildTierQuoteQuery(choice.slug, effectiveSearch, defaultCity);
                const portalService = bookingServiceName(choice.slug) ?? choice.label;
                const cityValue = query.get("city") || undefined;
                const frequencyValue = query.get("frequency") || undefined;
                const utmSourceValue = query.get("utm_source") || undefined;
                const isPrimary = choice.slug === "deep-cleaning";
                const buttonClassName = isPrimary
                  ? "inline-flex min-h-[48px] min-w-[44px] w-full items-center justify-center rounded-[10px] border border-gold bg-gold px-4 py-2.5 text-center text-base font-[600] text-navy-900 transition-colors hover:border-gold-hover hover:bg-gold-hover active:scale-[0.985]"
                  : "inline-flex min-h-[48px] min-w-[44px] w-full items-center justify-center rounded-[10px] border border-navy bg-paper px-4 py-2.5 text-center text-base font-[600] text-navy transition-colors hover:bg-band active:scale-[0.985]";

                const ssrPortalAnchor = directBookingUrl ? (
                  <a
                    href={buildSsrPortalHref({
                      baseUrl: directBookingUrl,
                      service: portalService,
                      city: cityValue,
                      frequency: frequencyValue,
                      utmSource: utmSourceValue,
                      pathname: pathname || "/",
                    })}
                    className={buttonClassName}
                  >
                    Book online
                  </a>
                ) : null;

                return (
                  <td
                    key={choice.slug}
                    data-service={choice.slug}
                    className="block border-t border-hairline px-5 py-5 first-of-type:border-t-0 lg:table-cell lg:border-t-0 lg:border-l lg:border-hairline lg:align-top"
                  >
                    <div className="mb-4 flex items-baseline justify-between gap-3 lg:hidden">
                      <span className="text-[17px] font-[600] text-ink">{choice.label}</span>
                      <span className="text-[17px] font-[650] text-navy tabular-nums">
                        from ${choice.floor}
                      </span>
                    </div>
                    <p className="-mt-2 mb-4 text-[15px] leading-[1.5] text-slate lg:hidden">
                      {TIER_TASK_COUNTS[choice.tier]} of {CHECKLIST_POINT_TOTAL} checklist tasks.{" "}
                      {choice.fit}
                    </p>
                    <div className="flex flex-col gap-1">
                      {directBookingUrl ? (
                        hydrated ? (
                          <Suspense fallback={ssrPortalAnchor}>
                            <BookingPortalLink
                              baseUrl={directBookingUrl}
                              service={portalService}
                              city={cityValue}
                              frequency={frequencyValue}
                              sourcePage={pathname}
                              ctaLocation="service_row"
                              label="Book online"
                              showIcon={false}
                              className={buttonClassName}
                            />
                          </Suspense>
                        ) : (
                          ssrPortalAnchor
                        )
                      ) : (
                        <Link href={`/book-now?${query.toString()}`} className={buttonClassName}>
                          Get a quote
                        </Link>
                      )}
                      <Link
                        href={`/services/${choice.slug}#whats-included`}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[15px] font-[600] text-navy underline decoration-hairline decoration-2 underline-offset-[6px] hover:decoration-current"
                      >
                        What&apos;s included
                      </Link>
                    </div>
                  </td>
                );
              })}
            </tr>
          </tfoot>
        </table>
      </div>

      {children ? <div>{children}</div> : null}
    </div>
  );
}
