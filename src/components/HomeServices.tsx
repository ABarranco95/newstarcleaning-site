"use client";

import Link from "next/link";
import { Suspense, useSyncExternalStore, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import BookingPortalLink from "@/components/BookingPortalLink";
import { bookingServiceName, homeQuoteParams } from "@/lib/homeQuoteContext";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";

const directBookingUrl = resolveDirectBookingUrl();

const choices = [
  {
    slug: "standard-cleaning",
    label: "Standard",
    floor: 165,
    fit: "Weekly, bi-weekly, monthly, or one-time upkeep",
  },
  {
    slug: "deep-cleaning",
    label: "Deep",
    floor: 235,
    fit: "First visits, seasonal resets, and built-up rooms",
  },
  {
    slug: "move-out-cleaning",
    label: "Move-In / Move-Out",
    floor: 325,
    fit: "Empty homes before keys change hands",
  },
] as const;

export type ServiceSlug = (typeof choices)[number]["slug"];

const scopeRows: ReadonlyArray<{
  area: string;
  values: Record<ServiceSlug, string>;
}> = [
  {
    area: "Kitchen",
    values: {
      "standard-cleaning":
        "Counters and cleared backsplashes wiped, stovetop, knobs, range hood, sink, exterior appliances, microwave interior, floors.",
      "deep-cleaning":
        "Everything in Standard, plus hand-scrubbed backsplash, cabinet fronts and handles, and detailed floor edges.",
      "move-out-cleaning":
        "Everything in Deep, plus empty cabinet and drawer interiors wiped inside and out, dishwasher interior and filter cleaned.",
    },
  },
  {
    area: "Bathrooms",
    values: {
      "standard-cleaning":
        "Toilets, tubs, showers, sinks, mirrors, fixtures, cabinet fronts spot-cleaned, and floors vacuumed and mopped.",
      "deep-cleaning":
        "Everything in Standard, plus detailed shower glass and tile buildup, reachable grout, and behind toilet bases.",
      "move-out-cleaning":
        "Everything in Deep, plus empty vanity cabinet and drawer interiors wiped clean.",
    },
  },
  {
    area: "Bedrooms, living & trim",
    values: {
      "standard-cleaning":
        "Accessible surfaces dusted, reachable ceiling fans and light fixtures dusted, mirrors, cobwebs removed, floors cleaned.",
      "deep-cleaning":
        "Everything in Standard, plus hand-wiped baseboards, door frames, switch plates, return vents, window sills, and trim.",
      "move-out-cleaning":
        "Everything in Deep, plus empty closet shelves and rods wiped, accessible blinds dusted, and edge-to-edge floors.",
    },
  },
  {
    area: "Cabinets & add-ons",
    values: {
      "standard-cleaning":
        "Inside oven (+$45), empty fridge (+$35), interior windows, empty cabinets, and carpet shampooing quoted before arrival.",
      "deep-cleaning":
        "Inside oven (+$45), empty fridge (+$35), interior windows, empty cabinets, and carpet shampooing quoted before arrival.",
      "move-out-cleaning":
        "Empty cabinet, drawer, and closet interiors included. Inside oven (+$45), empty fridge (+$35), interior windows, and carpet shampooing optional.",
    },
  },
];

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
          <thead className="hidden border-b border-hairline bg-band md:table-header-group">
            <tr>
              <th
                scope="col"
                className="w-[22%] px-5 py-5 align-bottom text-[14px] font-bold text-slate"
              >
                Room &amp; scope
              </th>
              {choices.map((choice) => (
                <th
                  key={choice.slug}
                  scope="col"
                  className="w-[26%] border-l border-hairline px-5 py-5 align-top"
                >
                  <span className="block text-base font-bold leading-[1.35] text-ink lg:text-lg">
                    {choice.label}
                  </span>
                  <span className="mt-1 block text-base font-bold text-navy tabular-nums lg:text-lg">
                    from ${choice.floor}
                  </span>
                  <span className="mt-1 block text-[14px] font-normal leading-[1.45] text-slate">
                    {choice.fit}
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="block md:table-row-group">
            {scopeRows.map((row) => (
              <tr
                key={row.area}
                className="block border-b border-hairline px-5 py-5 md:table-row md:p-0"
              >
                <th
                  scope="row"
                  className="block pb-3 text-base font-bold leading-[1.35] text-ink md:table-cell md:px-5 md:py-4 md:align-top lg:text-lg"
                >
                  {row.area}
                </th>
                {choices.map((choice) => (
                  <td
                    key={choice.slug}
                    className="block border-t border-hairline py-3 text-[14px] leading-[1.5] text-slate first-of-type:border-t-0 md:table-cell md:border-t-0 md:border-l md:border-hairline md:px-5 md:py-4 md:align-top"
                  >
                    <span className="mb-1 flex items-baseline justify-between gap-2 text-[14px] font-bold text-ink md:hidden">
                      <span>{choice.label}</span>
                      <span className="text-navy tabular-nums">from ${choice.floor}</span>
                    </span>
                    <span className="block">{row.values[choice.slug]}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>

          <tfoot className="block bg-band md:table-footer-group">
            <tr className="block px-5 py-5 md:table-row md:p-0">
              <th
                scope="row"
                className="hidden px-5 py-5 align-middle text-[14px] font-bold text-slate md:table-cell"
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
                  ? "inline-flex min-h-[44px] min-w-[44px] w-full items-center justify-center rounded-[10px] border border-gold bg-gold px-4 py-2.5 text-center text-base font-bold text-ink transition-colors hover:border-gold-hover hover:bg-gold-hover active:scale-[0.985] lg:text-lg"
                  : "inline-flex min-h-[44px] min-w-[44px] w-full items-center justify-center rounded-[10px] border border-navy bg-paper px-4 py-2.5 text-center text-base font-bold text-navy transition-colors hover:bg-band active:scale-[0.985] lg:text-lg";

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
                    className="block border-t border-hairline py-4 first-of-type:border-t-0 first-of-type:pt-0 last-of-type:pb-0 md:table-cell md:border-t-0 md:border-l md:border-hairline md:px-5 md:py-5 md:align-top"
                  >
                    <div className="mb-3 flex items-baseline justify-between gap-2 md:hidden">
                      <span className="text-base font-bold text-ink lg:text-lg">{choice.label}</span>
                      <span className="text-[14px] font-bold text-navy tabular-nums">
                        from ${choice.floor}
                      </span>
                    </div>
                    <div className="flex flex-col gap-2">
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
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[14px] font-bold text-navy underline underline-offset-4 hover:text-ink"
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
