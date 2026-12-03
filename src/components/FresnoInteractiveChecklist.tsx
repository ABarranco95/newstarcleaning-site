"use client";

import Link from "next/link";
import { useState } from "react";

export type ChecklistTierFilter = "all" | "standard" | "deep" | "move-out";

export type ChecklistRow = {
  task: string;
  standard: string;
  deep: string;
  moveOut: string;
};

export type ChecklistRoomTable = {
  id: string;
  shortLabel: string;
  h2: string;
  rows: readonly ChecklistRow[];
};

const FILTER_TABS: readonly {
  key: ChecklistTierFilter;
  label: string;
  quoteHref: string;
}[] = [
  {
    key: "all",
    label: "All tiers side by side",
    quoteHref: "/book-now",
  },
  {
    key: "standard",
    label: "Standard ($165+)",
    quoteHref: "/book-now?service=standard-cleaning",
  },
  {
    key: "deep",
    label: "Deep ($235+)",
    quoteHref: "/book-now?service=deep-cleaning",
  },
  {
    key: "move-out",
    label: "Move-Out ($325+)",
    quoteHref: "/book-now?service=move-out-cleaning",
  },
];

export const CHECKLIST_ROOM_TABLES: readonly ChecklistRoomTable[] = [
  {
    id: "room-kitchen",
    shortLabel: "Kitchen (13)",
    h2: "Kitchen tasks (13 points)",
    rows: [
      {
        task: "Cleared countertops and backsplash wiped and sanitized",
        standard: "Included",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "Kitchen sink basin scrubbed and chrome faucet polished",
        standard: "Included",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "Stovetop surface, burner grates, and control knobs cleaned",
        standard: "Included",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "Range hood exterior wiped",
        standard: "Included",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "Microwave exterior and empty accessible interior wiped",
        standard: "Included",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "Refrigerator and dishwasher exteriors wiped",
        standard: "Included",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "Cabinet and drawer fronts spot-cleaned at pulls",
        standard: "Included",
        deep: "Full wipe",
        moveOut: "Full wipe",
      },
      {
        task: "Full cabinet faces, handles, and small-appliance exteriors detailed",
        standard: "Not in base",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "Kitchen baseboards, door casings, and floor edges hand-wiped",
        standard: "Not in base",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "Cleared kitchen cabinet, pantry, and drawer interiors wiped",
        standard: "Add-on",
        deep: "Add-on",
        moveOut: "Included",
      },
      {
        task: "Range hood filter removed and degreased where accessible",
        standard: "Not in base",
        deep: "Not in base",
        moveOut: "Included",
      },
      {
        task: "Accessible empty dishwasher interior and filter wiped",
        standard: "Not in base",
        deep: "Not in base",
        moveOut: "Included",
      },
      {
        task: "Accessible trash bin emptied and kitchen floor vacuumed and mopped",
        standard: "Included",
        deep: "Included",
        moveOut: "Included",
      },
    ],
  },
  {
    id: "room-bathrooms",
    shortLabel: "Bathrooms (11)",
    h2: "Bathroom tasks (11 points)",
    rows: [
      {
        task: "Toilets scrubbed and disinfected inside bowl, seat, lid, and exterior",
        standard: "Included",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "Tubs and shower walls cleaned and rinsed",
        standard: "Included",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "Shower glass doors wiped and mirrors polished streak-free",
        standard: "Included",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "Vanity countertops, sinks, and faucets scrubbed and dried",
        standard: "Included",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "Vanity cabinet fronts spot-cleaned",
        standard: "Included",
        deep: "Full wipe",
        moveOut: "Full wipe",
      },
      {
        task: "Extended scrubbing on hard-water glass spots, soap scum, and reachable grout",
        standard: "Not in base",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "Behind toilet base, hinges, and tight bathroom floor corners detailed",
        standard: "Not in base",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "Bathroom baseboards, switch plates, door frames, and exhaust vent cover wiped",
        standard: "Not in base",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "Cleared vanity cabinets, medicine cabinets, and drawers wiped inside",
        standard: "Add-on",
        deep: "Add-on",
        moveOut: "Included",
      },
      {
        task: "Towel bars, paper holders, and reachable light fixtures dusted/wiped",
        standard: "Included",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "Accessible bathroom trash emptied and floor vacuumed and mopped",
        standard: "Included",
        deep: "Included",
        moveOut: "Included",
      },
    ],
  },
  {
    id: "room-living-bedrooms",
    shortLabel: "Bedrooms & living (12)",
    h2: "Bedrooms and living areas (12 points)",
    rows: [
      {
        task: "Accessible horizontal furniture surfaces, dressers, and tables dusted",
        standard: "Included",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "Ceiling fan blades and light fixtures dusted within normal reach",
        standard: "Included",
        deep: "Hand-wiped",
        moveOut: "Hand-wiped",
      },
      {
        task: "Interior mirrors and reachable glass tabletops cleaned",
        standard: "Included",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "Visible cobwebs cleared from corners and doorways within reach",
        standard: "Included",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "Window sills and lock ledges wiped across rooms",
        standard: "Not in base",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "Baseboards hand-wiped room by room",
        standard: "Not in base",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "Door frames, door panels, and light switch plates wiped",
        standard: "Not in base",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "HVAC return vents and accessible register covers wiped",
        standard: "Not in base",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "Stair handrails, balusters, and reachable high shelf tops wiped",
        standard: "Not in base",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "Under accessible furniture vacuumed without moving heavy pieces",
        standard: "Not in base",
        deep: "Included",
        moveOut: "Vacant floor",
      },
      {
        task: "Accessible window blinds lightly dusted",
        standard: "Add-on",
        deep: "Add-on",
        moveOut: "Included",
      },
      {
        task: "Carpets vacuumed and hard floors vacuumed and damp-mopped",
        standard: "Included",
        deep: "Included",
        moveOut: "Included",
      },
    ],
  },
  {
    id: "room-entry-closets-floors",
    shortLabel: "Entry & add-ons (9)",
    h2: "Entryways, closets, laundry & optional add-ons (9 points)",
    rows: [
      {
        task: "Front entry foyer, laundry room exterior surfaces, and hallways cleaned",
        standard: "Included",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "Floor edges and tight room corners detailed with crevice vacuum",
        standard: "Not in base",
        deep: "Included",
        moveOut: "Included",
      },
      {
        task: "Cleared bedroom, hallway, and linen closet shelves and hanging rods wiped",
        standard: "Not in base",
        deep: "Not in base",
        moveOut: "Included",
      },
      {
        task: "Inside oven racks and door glass degreased (cool and empty)",
        standard: "+$45 add-on",
        deep: "+$45 add-on",
        moveOut: "+$45 add-on",
      },
      {
        task: "Inside empty refrigerator shelves, bins, and drawers washed",
        standard: "+$35 add-on",
        deep: "+$35 add-on",
        moveOut: "+$35 add-on",
      },
      {
        task: "Reachable interior window glass panes (+$6) or glass + tracks (+$9)",
        standard: "+$6-$9/win",
        deep: "+$6-$9/win",
        moveOut: "+$6-$9/win",
      },
      {
        task: "Hot-water carpet shampooing (+$60/room, +$45/stairway, +$30/hallway)",
        standard: "Priced add-on",
        deep: "Priced add-on",
        moveOut: "Priced add-on",
      },
      {
        task: "Heavy slat-by-slat blind washing or empty garage/patio sweeping",
        standard: "Custom add-on",
        deep: "Custom add-on",
        moveOut: "Custom add-on",
      },
      {
        task: "Final room-by-room walkthrough check against your confirmed scope",
        standard: "Included",
        deep: "Included",
        moveOut: "Included",
      },
    ],
  },
];

const TOTAL_POINTS = CHECKLIST_ROOM_TABLES.reduce(
  (sum, room) => sum + room.rows.length,
  0,
);

function isBaseIncluded(value: string): boolean {
  return (
    value === "Included" ||
    value === "Full wipe" ||
    value === "Hand-wiped" ||
    value === "Vacant floor"
  );
}

function statusClassName(value: string): string {
  if (isBaseIncluded(value)) return "fcl-status fcl-status-included";
  if (value === "Not in base") return "fcl-status fcl-status-excluded";
  return "fcl-status fcl-status-addon";
}

function countIncludedForTier(
  rows: readonly ChecklistRow[],
  tier: Exclude<ChecklistTierFilter, "all">,
): number {
  return rows.filter((row) => {
    const val = tier === "standard" ? row.standard : tier === "deep" ? row.deep : row.moveOut;
    return isBaseIncluded(val);
  }).length;
}

export default function FresnoInteractiveChecklist() {
  const [activeTier, setActiveTier] = useState<ChecklistTierFilter>("all");

  const activeTab = FILTER_TABS.find((tab) => tab.key === activeTier) ?? FILTER_TABS[0];
  const includedTotal =
    activeTier === "all"
      ? TOTAL_POINTS
      : CHECKLIST_ROOM_TABLES.reduce(
          (sum, room) => sum + countIncludedForTier(room.rows, activeTier),
          0,
        );

  return (
    <div className="fcl-wrap">
      <div className="fcl-sticky-bar">
        <div
          className="fcl-tabs"
          role="tablist"
          aria-label="Filter room checklist by cleaning tier"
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
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="fcl-meta-row" aria-live="polite">
          <div className="fcl-counter">
            <strong>
              {activeTier === "all"
                ? `${TOTAL_POINTS} total points`
                : `${includedTotal} base points included`}
            </strong>
            <span>
              {activeTier === "all"
                ? "Standard ($165+), Deep ($235+), and Move-Out ($325+)"
                : `Highlighting ${activeTab.label}`}
            </span>
          </div>

          <nav className="fcl-room-nav" aria-label="Jump to room checklist">
            {CHECKLIST_ROOM_TABLES.map((room) => (
              <a key={room.id} href={`#${room.id}`}>
                {room.shortLabel}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="fcl-tables-stack">
        {CHECKLIST_ROOM_TABLES.map((room) => {
          const roomIncluded =
            activeTier === "all"
              ? room.rows.length
              : countIncludedForTier(room.rows, activeTier);

          return (
            <div
              key={room.id}
              id={room.id}
              className="fcl-room-section"
            >
              <div className="fcl-room-head">
                <h2 id={`${room.id}-heading`}>{room.h2}</h2>
                <span className="fcl-room-count">
                  {activeTier === "all"
                    ? `${room.rows.length} tasks`
                    : `${roomIncluded} of ${room.rows.length} in base scope`}
                </span>
              </div>

              <div
                className="fcl-table-wrap"
                tabIndex={0}
                role="region"
                aria-label={`${room.h2} comparison table`}
              >
                <table className="fcl-table">
                  <thead>
                    <tr>
                      <th scope="col">Room task</th>
                      {activeTier === "all" || activeTier === "standard" ? (
                        <th
                          scope="col"
                          className={activeTier === "standard" ? "is-selected-col" : undefined}
                        >
                          Standard ($165+)
                        </th>
                      ) : null}
                      {activeTier === "all" || activeTier === "deep" ? (
                        <th
                          scope="col"
                          className={activeTier === "deep" ? "is-selected-col" : undefined}
                        >
                          Deep ($235+)
                        </th>
                      ) : null}
                      {activeTier === "all" || activeTier === "move-out" ? (
                        <th
                          scope="col"
                          className={activeTier === "move-out" ? "is-selected-col" : undefined}
                        >
                          Move-Out ($325+)
                        </th>
                      ) : null}
                    </tr>
                  </thead>
                  <tbody>
                    {room.rows.map((row) => (
                      <tr key={row.task}>
                        <th scope="row">{row.task}</th>
                        {activeTier === "all" || activeTier === "standard" ? (
                          <td
                            data-tier="Standard ($165+)"
                            className={activeTier === "standard" ? "is-selected-col" : undefined}
                          >
                            <span className={statusClassName(row.standard)}>
                              {row.standard}
                            </span>
                          </td>
                        ) : null}
                        {activeTier === "all" || activeTier === "deep" ? (
                          <td
                            data-tier="Deep ($235+)"
                            className={activeTier === "deep" ? "is-selected-col" : undefined}
                          >
                            <span className={statusClassName(row.deep)}>{row.deep}</span>
                          </td>
                        ) : null}
                        {activeTier === "all" || activeTier === "move-out" ? (
                          <td
                            data-tier="Move-Out ($325+)"
                            className={activeTier === "move-out" ? "is-selected-col" : undefined}
                          >
                            <span className={statusClassName(row.moveOut)}>
                              {row.moveOut}
                            </span>
                          </td>
                        ) : null}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })}
      </div>

      <div className="fcl-cta-row">
        <p>
          Optional add-ons (inside oven +$45, empty fridge +$35, interior windows +$6-$9,
          or carpet shampooing +$60/room) are included when requested ahead of arrival so
          your confirmed flat rate and crew hours match.
        </p>
        <Link href={activeTab.quoteHref} className="home-button">
          See your flat-rate price
        </Link>
      </div>
    </div>
  );
}
