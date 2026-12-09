"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type ChecklistTierFilter = "all" | "standard" | "deep" | "move-out";

type InclusionTier = "all-visits" | "deep-and-move" | "move-out-only";

type ChecklistTask = {
  id: number;
  task: string;
  note?: string;
  inclusion: InclusionTier;
};

type RoomSection = {
  id: string;
  number: string;
  spyLabel: string;
  title: string;
  subtitle: string;
  serviceHref: string;
  serviceLabel: string;
  tasks: ChecklistTask[];
};

const FILTER_TABS: {
  key: ChecklistTierFilter;
  label: string;
  quoteHref: string;
}[] = [
  {
    key: "all",
    label: "Compare all 3",
    quoteHref: "/book-now",
  },
  {
    key: "standard",
    label: "Standard",
    quoteHref: "/book-now?service=standard-cleaning",
  },
  {
    key: "deep",
    label: "Deep Clean",
    quoteHref: "/book-now?service=deep-cleaning",
  },
  {
    key: "move-out",
    label: "Move-In / Out",
    quoteHref: "/book-now?service=move-out-cleaning",
  },
];

const ROOM_SECTIONS: RoomSection[] = [
  {
    id: "room-kitchen",
    number: "01",
    spyLabel: "Kitchen & dining",
    title: "Kitchen and dining",
    subtitle:
      "Accessible counters, sinks, stovetops, appliance exteriors, floors, and empty-cabinet turnover work.",
    serviceHref: "/services/standard-cleaning",
    serviceLabel: "Standard cleaning details",
    tasks: [
      {
        id: 1,
        task: "Counters and backsplashes wiped where cleared",
        inclusion: "all-visits",
      },
      {
        id: 2,
        task: "Kitchen sink scrubbed and faucet fixtures polished",
        inclusion: "all-visits",
      },
      {
        id: 3,
        task: "Stovetop, burner grates, and control knobs cleaned",
        inclusion: "all-visits",
      },
      {
        id: 4,
        task: "Empty microwave interior wiped clean when accessible",
        inclusion: "all-visits",
      },
      {
        id: 5,
        task: "Range hood exterior degreased and wiped clean",
        inclusion: "all-visits",
      },
      {
        id: 6,
        task: "Dishwasher, refrigerator, and major appliance exteriors wiped",
        note: "Inside oven and inside refrigerator are optional add-ons or bundled in Complete Out-the-Door",
        inclusion: "all-visits",
      },
      {
        id: 7,
        task: "Cabinet and drawer fronts spot-cleaned",
        inclusion: "all-visits",
      },
      {
        id: 8,
        task: "Kitchen and dining floors vacuumed and mopped",
        inclusion: "all-visits",
      },
      {
        id: 9,
        task: "Accessible kitchen trash bins emptied",
        inclusion: "all-visits",
      },
      {
        id: 10,
        task: "Cabinet fronts, handles, and reachable small-appliance exteriors detailed",
        inclusion: "deep-and-move",
      },
      {
        id: 11,
        task: "Range hood filter degreased and dishwasher interior checked",
        inclusion: "move-out-only",
      },
      {
        id: 12,
        task: "Empty kitchen cabinet, pantry shelf, and drawer interiors wiped inside and out",
        note: "Included in Move-In / Move-Out Essentials Turnover; optional add-on on occupied homes",
        inclusion: "move-out-only",
      },
    ],
  },
  {
    id: "room-bathrooms",
    number: "02",
    spyLabel: "Bathrooms & tile",
    title: "Bathrooms and tile",
    subtitle:
      "Toilets, tubs, showers, mirrors, vanities, and reachable tile buildup across every bathroom.",
    serviceHref: "/services/deep-cleaning",
    serviceLabel: "Deep cleaning details",
    tasks: [
      {
        id: 13,
        task: "Toilets scrubbed and disinfected inside, behind, and around the base",
        inclusion: "all-visits",
      },
      {
        id: 14,
        task: "Tub and shower surfaces scrubbed and rinsed",
        inclusion: "all-visits",
      },
      {
        id: 15,
        task: "Vanity counters, sinks, and chrome fixtures cleaned and polished",
        inclusion: "all-visits",
      },
      {
        id: 16,
        task: "Bathroom mirrors and reachable glass cleaned",
        inclusion: "all-visits",
      },
      {
        id: 17,
        task: "Bathroom cabinet fronts spot-cleaned",
        inclusion: "all-visits",
      },
      {
        id: 18,
        task: "Bathroom floors vacuumed or swept and mopped",
        inclusion: "all-visits",
      },
      {
        id: 19,
        task: "Accessible bathroom trash bins emptied",
        inclusion: "all-visits",
      },
      {
        id: 20,
        task: "Shower glass mineral descaling, tile scrub, and light bathroom buildup detailed",
        note: "Permanent hard-water etching or damaged grout may remain",
        inclusion: "deep-and-move",
      },
      {
        id: 21,
        task: "Reachable grout lines and fixture bases detailed",
        inclusion: "deep-and-move",
      },
      {
        id: 22,
        task: "Bathroom floor edges and corners detailed",
        inclusion: "deep-and-move",
      },
      {
        id: 23,
        task: "Empty bathroom vanity cabinets, drawers, and medicine cabinets wiped inside and out",
        inclusion: "move-out-only",
      },
    ],
  },
  {
    id: "room-living",
    number: "03",
    spyLabel: "Bedrooms & living",
    title: "Bedrooms and living areas",
    subtitle:
      "Accessible dusting, reachable blinds and window sills, fans, mirrors, carpets, hardwood, tile, and LVP floor care.",
    serviceHref: "/services/standard-cleaning",
    serviceLabel: "Recurring upkeep details",
    tasks: [
      {
        id: 24,
        task: "Accessible dressers, nightstands, tables, and surfaces dusted",
        note: "We clean around personal items left out; organizing is not included",
        inclusion: "all-visits",
      },
      {
        id: 25,
        task: "Light fixtures and ceiling fans dusted within normal reach",
        inclusion: "all-visits",
      },
      {
        id: 26,
        task: "Mirrors and reachable interior glass surfaces cleaned",
        inclusion: "all-visits",
      },
      {
        id: 27,
        task: "Visible cobwebs removed within normal reach",
        inclusion: "all-visits",
      },
      {
        id: 28,
        task: "Carpeted rooms, stairs, and area rugs vacuumed",
        inclusion: "all-visits",
      },
      {
        id: 29,
        task: "Hardwood, tile, and LVP floors swept and mopped with clean microfiber pads",
        inclusion: "all-visits",
      },
      {
        id: 30,
        task: "Accessible bedroom and living-area trash bins emptied",
        inclusion: "all-visits",
      },
      {
        id: 31,
        task: "Reachable high ledges and shelf tops dusted",
        inclusion: "deep-and-move",
      },
      {
        id: 32,
        task: "Ceiling fan blades detailed within normal reach",
        inclusion: "deep-and-move",
      },
      {
        id: 33,
        task: "Under accessible furniture vacuumed without heavy moving",
        inclusion: "deep-and-move",
      },
      {
        id: 34,
        task: "Empty-room floors vacuumed edge to edge and mopped",
        inclusion: "move-out-only",
      },
    ],
  },
  {
    id: "room-details",
    number: "04",
    spyLabel: "Blinds, trim & closets",
    title: "Blinds, trim, doors and closets",
    subtitle:
      "Dry-dusted blinds and window sills on every visit, plus baseboards, vents, switch plates, door frames, and empty closets.",
    serviceHref: "/services/move-out-cleaning",
    serviceLabel: "Move-out turnover details",
    tasks: [
      {
        id: 35,
        task: "Entry handles and main high-touch door hardware wiped",
        inclusion: "all-visits",
      },
      {
        id: 36,
        task: "Open hallway floors and room transitions vacuumed and mopped",
        inclusion: "all-visits",
      },
      {
        id: 37,
        task: "Reachable blinds and window sills dry-dusted where intact and safe to handle",
        note: "Dry dusting is included on every visit; hand-washing stained or greasy slats is an optional upgrade",
        inclusion: "all-visits",
      },
      {
        id: 38,
        task: "Accessible baseboards hand-wiped across rooms and hallways",
        inclusion: "deep-and-move",
      },
      {
        id: 39,
        task: "Reachable vent covers and return air grilles wiped",
        inclusion: "deep-and-move",
      },
      {
        id: 40,
        task: "Light switch plates and outlet covers wiped",
        inclusion: "deep-and-move",
      },
      {
        id: 41,
        task: "Door frames, trim, and door fronts spot-cleaned and detailed",
        inclusion: "deep-and-move",
      },
      {
        id: 42,
        task: "Accessible interior window sills damp-wiped",
        inclusion: "deep-and-move",
      },
      {
        id: 43,
        task: "Floor edges and room corners detailed",
        inclusion: "deep-and-move",
      },
      {
        id: 44,
        task: "Empty closet shelves and hanging rods wiped",
        inclusion: "move-out-only",
      },
      {
        id: 45,
        task: "Empty hallway cabinets and built-in drawers wiped inside and out",
        inclusion: "move-out-only",
      },
    ],
  },
];

const OPTIONAL_ADDONS = [
  {
    title: "Complete Out-the-Door (Move-Out)",
    price: "1-click bundle",
    description:
      "Pairs Essentials Turnover with Inside Refrigerator, Inside Oven, and Auto-Sized Interior Windows and Tracks.",
  },
  {
    title: "Inside Oven",
    price: "$45",
    description:
      "Interior oven racks, walls, and door glass cleaned when the oven is empty, cool, and safe to service.",
  },
  {
    title: "Inside Refrigerator",
    price: "$35",
    description:
      "Interior shelves, drawers, and walls washed clean when food is removed or consolidated before arrival.",
  },
  {
    title: "Interior Windows (Glass + Tracks)",
    price: "$9/window",
    description:
      "Reachable interior window glass and tracks and sills cleaned. Auto-sized for Move-Out Complete. Exterior windows and ladder work excluded.",
  },
  {
    title: "Heavy Blind Cleaning",
    price: "$15/set",
    description:
      "Optional hand-washing for stained or grease-coated slats. Dry dusting of reachable blinds and window sills is already included on every visit.",
  },
  {
    title: "Carpet Shampoo",
    price: "$60/room",
    description:
      "Optional per-room, stairway, or hallway carpet shampoo refresh when requested before your visit.",
  },
] as const;

const SCROLL_SPY_ITEMS = [
  ...ROOM_SECTIONS.map((room) => ({
    id: room.id,
    number: room.number,
    label: room.spyLabel,
  })),
  { id: "optional-addons", number: "05", label: "Optional add-ons" },
  { id: "scope-boundaries", number: "06", label: "Prep & exclusions" },
] as const;

function isTaskIncluded(
  task: ChecklistTask,
  tier: Exclude<ChecklistTierFilter, "all">,
): boolean {
  if (tier === "standard") return task.inclusion === "all-visits";
  if (tier === "deep") {
    return task.inclusion === "all-visits" || task.inclusion === "deep-and-move";
  }
  return true;
}

function badgeForInclusion(inclusion: InclusionTier): {
  label: string;
  className: string;
} {
  if (inclusion === "all-visits") {
    return { label: "All visits", className: "fcl-tag fcl-tag-all" };
  }
  if (inclusion === "deep-and-move") {
    return { label: "Deep & Move-Out", className: "fcl-tag fcl-tag-deep" };
  }
  return { label: "Move-Out empty home", className: "fcl-tag fcl-tag-move" };
}

const TOTAL_TASKS = ROOM_SECTIONS.reduce((sum, room) => sum + room.tasks.length, 0);

export default function FresnoInteractiveChecklist() {
  const [activeTier, setActiveTier] = useState<ChecklistTierFilter>("all");
  const [activeSectionId, setActiveSectionId] = useState<string>(ROOM_SECTIONS[0].id);
  const spyNavRef = useRef<HTMLElement | null>(null);
  const spyLinkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const visibleIds = new Set<string>();
    const orderedIds = SCROLL_SPY_ITEMS.map((item) => item.id);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleIds.add(entry.target.id);
          } else {
            visibleIds.delete(entry.target.id);
          }
        }
        const nextActive = orderedIds.find((id) => visibleIds.has(id));
        if (nextActive) {
          setActiveSectionId(nextActive);
        }
      },
      {
        rootMargin: "-156px 0px -56% 0px",
        threshold: [0, 0.15],
      },
    );

    for (const id of orderedIds) {
      const target = document.getElementById(id);
      if (target) observer.observe(target);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const navEl = spyNavRef.current;
    const activeLinkEl = spyLinkRefs.current[activeSectionId];
    if (!navEl || !activeLinkEl) return;
    const targetLeft =
      activeLinkEl.offsetLeft - navEl.clientWidth / 2 + activeLinkEl.clientWidth / 2;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    navEl.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [activeSectionId]);

  const activeTab = FILTER_TABS.find((tab) => tab.key === activeTier) ?? FILTER_TABS[0];
  const includedCount =
    activeTier === "all"
      ? TOTAL_TASKS
      : ROOM_SECTIONS.reduce(
          (sum, room) =>
            sum + room.tasks.filter((t) => isTaskIncluded(t, activeTier)).length,
          0,
        );

  return (
    <div className="fcl-wrap">
      <div className="fcl-standards">
        <strong>Included across every visit:</strong>
        <span>All cleaning supplies and equipment, so there is nothing for you to buy or set out.</span>
      </div>

      <div className="fcl-sticky-bar">
        <div className="fcl-toolbar-top">
          <div
            className="fcl-tabs"
            role="tablist"
            aria-label="Filter room checklist by service tier"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeTier === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTier(tab.key)}
                  className={`fcl-tab${selected ? " is-active" : ""}`}
                >
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="fcl-counter" aria-live="polite">
            <strong>
              {activeTier === "all"
                ? `${TOTAL_TASKS} touchpoints`
                : `${includedCount} of ${TOTAL_TASKS} included`}
            </strong>
            <span>
              {activeTier === "all"
                ? "All 3 tiers side by side"
                : `${activeTab.label} scope`}
            </span>
          </div>
        </div>

        <nav
          ref={spyNavRef}
          className="fcl-spy-nav"
          aria-label="Jump to room checklist section"
        >
          {SCROLL_SPY_ITEMS.map((item) => {
            const isCurrent = activeSectionId === item.id;
            return (
              <a
                key={item.id}
                ref={(el) => {
                  spyLinkRefs.current[item.id] = el;
                }}
                href={`#${item.id}`}
                aria-current={isCurrent ? "location" : undefined}
                onClick={() => setActiveSectionId(item.id)}
                className={`fcl-spy-link${isCurrent ? " is-current" : ""}`}
              >
                <span className="fcl-spy-num">{item.number}</span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      </div>

      <div className="fcl-rooms-stack">
        {ROOM_SECTIONS.map((room) => {
          const roomIncludedCount =
            activeTier === "all"
              ? room.tasks.length
              : room.tasks.filter((t) => isTaskIncluded(t, activeTier)).length;

          return (
            <section
              key={room.id}
              id={room.id}
              tabIndex={-1}
              className="fcl-room-section"
              aria-labelledby={`${room.id}-heading`}
            >
              <header className="fcl-room-rail">
                <div className="fcl-room-rail-top">
                  <span className="fcl-room-kicker">Room {room.number}</span>
                  <span className="fcl-room-count">
                    {activeTier === "all"
                      ? `${room.tasks.length} items`
                      : `${roomIncludedCount}/${room.tasks.length} included`}
                  </span>
                </div>
                <h3 id={`${room.id}-heading`}>{room.title}</h3>
                <p>{room.subtitle}</p>
                <Link href={room.serviceHref} className="fcl-room-service-link">
                  {room.serviceLabel}
                </Link>
              </header>

              <ul className="fcl-task-list">
                {room.tasks.map((item) => {
                  const badge = badgeForInclusion(item.inclusion);
                  const included =
                    activeTier === "all" ? true : isTaskIncluded(item, activeTier);
                  const upgradeTier: Exclude<ChecklistTierFilter, "all"> =
                    item.inclusion === "deep-and-move" ? "deep" : "move-out";
                  const upgradeText =
                    item.inclusion === "deep-and-move"
                      ? "Switch to Deep Clean"
                      : "Switch to Move-Out";

                  return (
                    <li
                      key={item.id}
                      className={`fcl-task-row${included ? "" : " is-locked"}`}
                    >
                      <div className="fcl-task-main">
                        <span className="fcl-task-check" aria-hidden="true">
                          {included ? "✓" : "+"}
                        </span>
                        <div className="fcl-task-copy">
                          <strong>{item.task}</strong>
                          {item.note ? <small>{item.note}</small> : null}
                        </div>
                      </div>

                      {included && item.inclusion !== "all-visits" ? (
                        <div className="fcl-task-status">
                          <span className={badge.className}>{badge.label}</span>
                        </div>
                      ) : null}
                      {!included ? (
                        <div className="fcl-task-status">
                          <button
                            type="button"
                            onClick={() => setActiveTier(upgradeTier)}
                            className="fcl-upgrade-btn"
                          >
                            {upgradeText}
                          </button>
                        </div>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>

      <section
        id="optional-addons"
        tabIndex={-1}
        className="fcl-addons-section"
        aria-labelledby="fcl-addons-heading"
      >
        <div className="fcl-addons-head">
          <div>
            <h2 id="fcl-addons-heading">Optional add-ons priced upfront</h2>
          </div>
          <p>
            Request any add-on before your appointment so your confirmed quote and arrival window
            include the right crew time. Empty kitchen and bath cabinets, drawers, pantry shelves,
            and closets are already included in Move-In / Move-Out Essentials Turnover.
          </p>
        </div>

        <div className="fcl-addons-grid">
          {OPTIONAL_ADDONS.map((addon) => (
            <article key={addon.title} className="fcl-addon-row">
              <div className="fcl-addon-top">
                <strong>{addon.title}</strong>
                <span className="fcl-addon-price">{addon.price}</span>
              </div>
              <p>{addon.description}</p>
            </article>
          ))}
        </div>

        <div className="fcl-addons-note">
          <span>
            Need oven, fridge, interior windows, or heavy blind washing added? Pick them online
            before booking so your flat rate is confirmed upfront.
          </span>
          <Link href={activeTab.quoteHref} className="home-button">
            See your price with add-ons
          </Link>
        </div>
      </section>
    </div>
  );
}
