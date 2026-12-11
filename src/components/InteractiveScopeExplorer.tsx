"use client";

import { useId, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import {
  FRESNO_ADDON_CATALOG,
  normalizeFresnoServiceParam,
  type FresnoResidentialService,
} from "@/lib/fresnoPricingEngine";

export type ScopeTier = FresnoResidentialService;
export type ScopeRoomKey = "kitchen" | "bathrooms" | "living" | "addons";

export interface InteractiveScopeExplorerProps {
  defaultTier?: ScopeTier;
  compact?: boolean;
  hidePricing?: boolean;
  id?: string;
}

interface TierOption {
  key: ScopeTier;
  name: string;
  shortName: string;
  priceTag: string;
  fullLabel: string;
  summary: string;
}

interface ScopeTask {
  text: string;
  addedIn: ScopeTier;
}

interface AddOnCard {
  name: string;
  priceLabel: string;
  detail: string;
  plainDetail?: string;
  moveOutIncluded?: boolean;
}

const TIER_ORDER: Record<ScopeTier, number> = {
  STANDARD: 0,
  DEEP: 1,
  MOVE_OUT: 2,
};

export const SCOPE_TIER_OPTIONS: ReadonlyArray<TierOption> = [
  {
    key: "STANDARD",
    name: "Standard",
    shortName: "Standard",
    priceTag: "Maintained homes",
    fullLabel: "Standard Cleaning",
    summary:
      "Maintained-home upkeep across kitchens, bathrooms, reachable blinds and window sills, dusting, and all floors.",
  },
  {
    key: "DEEP",
    name: "Deep Clean",
    shortName: "Deep",
    priceTag: "Full detail reset",
    fullLabel: "Deep Clean",
    summary:
      "Everything in Standard plus hand-wiped baseboards, door frames, switch plates, vents, ceiling fans, and heavy shower-glass mineral descaling.",
  },
  {
    key: "MOVE_OUT",
    name: "Empty Move-Out",
    shortName: "Move-Out",
    priceTag: "Vacant turnover",
    fullLabel: "Empty Move-Out",
    summary:
      "Standard Move-Out covers the full empty home: everything in Deep Clean plus inside and out of cleared kitchen and bath cabinets, drawers, pantry shelves, and closets.",
  },
];

export const SCOPE_ROOM_TABS: ReadonlyArray<{ key: ScopeRoomKey; label: string; mobileLabel: string }> = [
  { key: "kitchen", label: "Kitchen", mobileLabel: "Kitchen" },
  { key: "bathrooms", label: "Bathrooms", mobileLabel: "Bathrooms" },
  { key: "living", label: "Bedrooms & Living", mobileLabel: "Living" },
  { key: "addons", label: "Optional Add-Ons", mobileLabel: "Add-Ons" },
];

export const ROOM_SCOPE_TASKS: Record<Exclude<ScopeRoomKey, "addons">, ReadonlyArray<ScopeTask>> = {
  kitchen: [
    { text: "Counters and backsplashes wiped clean where cleared", addedIn: "STANDARD" },
    { text: "Stovetop, burner grates, control knobs, and range hood exterior cleaned", addedIn: "STANDARD" },
    { text: "Empty microwave interior wiped clean plus refrigerator and dishwasher exteriors polished", addedIn: "STANDARD" },
    { text: "Sink basin scrubbed, faucet fixtures polished dry, and cabinet fronts spot-cleaned", addedIn: "STANDARD" },
    { text: "Kitchen floors vacuumed and mopped; trash emptied", addedIn: "STANDARD" },
    {
      text: "Cabinet fronts, pulls, range hood, and backsplash grease buildup detailed by hand",
      addedIn: "DEEP",
    },
    {
      text: "Kitchen baseboards, door frames, switch plates, vents, and floor edges hand-wiped",
      addedIn: "DEEP",
    },
    {
      text: "Inside cleared kitchen cabinets, drawers, and pantry shelves wiped clean inside and out",
      addedIn: "MOVE_OUT",
    },
    {
      text: "Range hood filter degreased and dishwasher interior and filter checked where accessible",
      addedIn: "MOVE_OUT",
    },
  ],
  bathrooms: [
    { text: "Toilets scrubbed, sanitized, and wiped clean inside, behind, and around the base", addedIn: "STANDARD" },
    { text: "Tub, shower walls, vanity counters, sinks, mirrors, and chrome fixtures cleaned", addedIn: "STANDARD" },
    { text: "Cabinet fronts spot-cleaned, accessible trash emptied, and floors vacuumed and mopped", addedIn: "STANDARD" },
    {
      text: "Heavy shower-glass mineral descaling, tile scrub, and reachable grout detailing",
      addedIn: "DEEP",
    },
    {
      text: "Hand-wiped baseboards, door frames, switch plates, vents, and floor corners detailed",
      addedIn: "DEEP",
    },
    {
      text: "Inside cleared bathroom vanity cabinets, drawers, and medicine cabinets wiped inside and out",
      addedIn: "MOVE_OUT",
    },
  ],
  living: [
    { text: "Blinds and window sills dusted on every visit", addedIn: "STANDARD" },
    { text: "Accessible furniture tops, shelves, decor surfaces, and mirrors dusted and cleaned", addedIn: "STANDARD" },
    { text: "Reachable light fixtures, ceiling fans, and visible cobwebs dusted within normal reach", addedIn: "STANDARD" },
    { text: "Hardwood, tile, LVP, and carpeted floors vacuumed and mopped", addedIn: "STANDARD" },
    {
      text: "Hand-wiped baseboards, door frames, door fronts, switch plates, vents, ceiling fans, and damp-wiped window sills",
      addedIn: "DEEP",
    },
    {
      text: "Detail vacuuming along carpet edges and under accessible furniture (no heavy lifting)",
      addedIn: "DEEP",
    },
    {
      text: "Inside cleared bedroom, linen, and hallway closet shelves, hanging rods, and built-in drawers wiped clean",
      addedIn: "MOVE_OUT",
    },
    {
      text: "Empty-room floors vacuumed edge to edge and mopped across every cleared room",
      addedIn: "MOVE_OUT",
    },
  ],
};

const ADDON_ITEMS: ReadonlyArray<AddOnCard> = [
  {
    name: "Full Move-Out (adds oven, fridge & interior windows)",
    priceLabel: "Move-Out bundle",
    detail: `Adds Inside Refrigerator (+$${FRESNO_ADDON_CATALOG.inside_fridge.dollars}), Inside Oven (+$${FRESNO_ADDON_CATALOG.inside_oven.dollars}), and interior window glass & tracks (+$${FRESNO_ADDON_CATALOG.interior_windows_full.dollars}/window) on top of Standard Move-Out.`,
    plainDetail: "Adds Inside Refrigerator, Inside Oven, and interior window glass & tracks on top of Standard Move-Out.",
  },
  {
    name: "Inside oven",
    priceLabel: `+$${FRESNO_ADDON_CATALOG.inside_oven.dollars}`,
    detail: "Baked-on grease lifted from oven racks, interior walls, and door glass when cool and empty.",
  },
  {
    name: "Inside empty fridge",
    priceLabel: `+$${FRESNO_ADDON_CATALOG.inside_fridge.dollars}`,
    detail: "Shelves, crisper drawers, and interior walls washed clean once food items are cleared.",
  },
  {
    name: "Interior windows (glass + tracks)",
    priceLabel: `+$${FRESNO_ADDON_CATALOG.interior_windows_full.dollars}/window`,
    detail: `Included in our Full Move-Out option, or add +$${FRESNO_ADDON_CATALOG.interior_windows_glass.dollars}/window glass only and +$${FRESNO_ADDON_CATALOG.window_tracks.dollars}/window tracks within normal reach.`,
    plainDetail: "Included in our Full Move-Out option, or request glass only or tracks within normal reach with your quote.",
  },
  {
    name: "Heavy blind cleaning (hand-washed)",
    priceLabel: `+$${FRESNO_ADDON_CATALOG.blinds.dollars}/set`,
    detail: "Optional hand-washing for stained or grease-coated slats. Regular dusting of blinds and window sills is already included on every visit.",
  },
  {
    name: "Inside cleared cabinets & drawers",
    priceLabel: "Quoted by room",
    detail: "Optional for lived-in Standard or Deep visits when emptied ahead of time.",
    moveOutIncluded: true,
  },
  {
    name: "Carpet shampooing",
    priceLabel: `+$${FRESNO_ADDON_CATALOG.carpet_shampoo_room.dollars}/room`,
    detail: `Stairways +$${FRESNO_ADDON_CATALOG.carpet_shampoo_stairs.dollars} and hallways +$${FRESNO_ADDON_CATALOG.carpet_shampoo_hall.dollars} when requested before your visit.`,
    plainDetail: "Available for rooms, stairways, and hallways when requested before your visit.",
  },
];

function CheckMark() {
  return (
    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-selected text-primary">
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-3.5 w-3.5"
      >
        <path d="M16.5 5.5 8.25 13.75 4 9.5" />
      </svg>
    </span>
  );
}

const subscribeLocationSearch = () => () => {};
const readLocationSearch = () => window.location.search;
const serverLocationSearch = () => "";

export default function InteractiveScopeExplorer({
  defaultTier,
  compact = false,
  hidePricing = false,
  id,
}: InteractiveScopeExplorerProps) {
  const uid = useId();
  const locationSearch = useSyncExternalStore(
    subscribeLocationSearch,
    readLocationSearch,
    serverLocationSearch,
  );
  const [tierOverride, setTierOverride] = useState<{
    base: ScopeTier | undefined;
    value: ScopeTier;
  } | null>(null);
  const [activeTab, setActiveTab] = useState<ScopeRoomKey>("kitchen");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const urlTier: ScopeTier | null = (() => {
    if (defaultTier || !locationSearch) return null;
    const params = new URLSearchParams(locationSearch);
    const rawService = params.get("service") || params.get("nsc_service") || params.get("lane");
    return rawService ? normalizeFresnoServiceParam(rawService, "STANDARD") : null;
  })();

  const activeTier: ScopeTier =
    tierOverride && tierOverride.base === defaultTier
      ? tierOverride.value
      : defaultTier ?? urlTier ?? "STANDARD";

  const selectTier = (nextTier: ScopeTier) => {
    setTierOverride({ base: defaultTier, value: nextTier });
  };

  const currentTierMeta =
    SCOPE_TIER_OPTIONS.find((item) => item.key === activeTier) ?? SCOPE_TIER_OPTIONS[0];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = SCOPE_ROOM_TABS.length;
    let nextIndex = -1;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % count;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + count) % count;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = count - 1;

    if (nextIndex >= 0) {
      event.preventDefault();
      const nextTab = SCOPE_ROOM_TABS[nextIndex];
      setActiveTab(nextTab.key);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const roomTasks = activeTab === "addons" ? [] : ROOM_SCOPE_TASKS[activeTab];
  const includedTasks = roomTasks.filter(
    (task) => TIER_ORDER[task.addedIn] <= TIER_ORDER[activeTier],
  );
  const upgradeTasks = roomTasks.filter(
    (task) => TIER_ORDER[task.addedIn] > TIER_ORDER[activeTier],
  );

  const countForTab = (key: ScopeRoomKey): number => {
    if (key === "addons") return ADDON_ITEMS.length;
    return ROOM_SCOPE_TASKS[key].filter(
      (task) => TIER_ORDER[task.addedIn] <= TIER_ORDER[activeTier],
    ).length;
  };

  return (
    <div
      id={id}
      data-testid="interactive-scope-explorer"
      className={`min-w-0 rounded-lg border border-hairline bg-paper ${compact ? "p-4 sm:p-6" : "p-4 sm:p-7"}`}
    >
      {/* 1. Segmented Tier Switcher */}
      <div
        role="group"
        aria-label="Cleaning tier"
        className="grid grid-cols-3 gap-1 rounded-md border border-hairline bg-selected p-1"
      >
        {SCOPE_TIER_OPTIONS.map((tier) => {
          const selected = activeTier === tier.key;
          return (
            <button
              key={tier.key}
              type="button"
              aria-pressed={selected}
              onClick={() => selectTier(tier.key)}
              className={`flex min-h-12 cursor-pointer flex-col items-center justify-center rounded-sm px-2 py-1.5 text-center transition-[background-color,color,border-color] duration-150 sm:flex-row sm:gap-2 ${
                selected
                  ? "bg-primary font-bold text-on-primary"
                  : "bg-transparent font-medium text-ink hover:bg-paper"
              }`}
            >
              <span className="text-sm leading-tight font-bold sm:hidden">{tier.shortName}</span>
              <span className="hidden text-base font-bold sm:inline">{tier.name}</span>
              <span
                className={`text-xs leading-tight font-bold tabular-nums sm:text-sm ${
                  selected ? "text-white/90" : "text-slate"
                }`}
              >
                {tier.priceTag}
              </span>
            </button>
          );
        })}
      </div>

      {/* Live Tier Summary Line */}
      <p aria-live="polite" className="mt-3.5 text-sm leading-6 text-slate sm:text-base">
        <strong className="font-bold text-ink">{currentTierMeta.fullLabel}: </strong>
        <span>{currentTierMeta.summary}</span>
      </p>

      {activeTier === "MOVE_OUT" ? (
        <p className="mt-3 rounded-r-sm border-l-2 border-primary bg-selected px-3.5 py-2 text-sm leading-6 text-ink">
          <strong className="font-bold text-primary">Full Move-Out option: </strong>
          Add Inside Fridge, Inside Oven, and interior window glass &amp; tracks together when you request your quote.
        </p>
      ) : null}

      {/* 2. Sleek Single-Row Horizontally Scrollable Architectural Room Tab Bar */}
      <div
        role="tablist"
        aria-label="Room-by-room scope breakdown"
        className="ns-scroll-tabs mt-4 flex max-w-full flex-nowrap items-center justify-between gap-3 overflow-x-auto border-b border-hairline sm:justify-start sm:gap-8"
      >
        {SCOPE_ROOM_TABS.map((tab, index) => {
          const selected = activeTab === tab.key;
          const taskCount = countForTab(tab.key);
          return (
            <button
              key={tab.key}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={`${uid}-tab-${tab.key}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${uid}-panel-${tab.key}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => {
                setActiveTab(tab.key);
                tabRefs.current[index]?.scrollIntoView({
                  block: "nearest",
                  inline: "nearest",
                  behavior: "smooth",
                });
              }}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={`-mb-px inline-flex min-h-12 shrink-0 cursor-pointer items-center gap-1.5 border-b-2 px-0.5 text-sm whitespace-nowrap transition-[color,border-color] duration-150 sm:text-base ${
                selected
                  ? "border-primary font-bold text-primary"
                  : "border-transparent font-semibold text-slate hover:border-line-strong hover:text-ink"
              }`}
            >
              <span className="sm:hidden">{tab.mobileLabel}</span>
              <span className="hidden sm:inline">{tab.label}</span>
              <span
                className={`hidden text-xs font-bold tabular-nums sm:inline ${
                  selected ? "text-primary" : "text-slate"
                }`}
              >
                ({taskCount})
              </span>
            </button>
          );
        })}
      </div>

      {/* 3. Active Room or Optional Add-Ons Panel */}
      <div
        id={`${uid}-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`${uid}-tab-${activeTab}`}
        className="mt-1"
      >
        {activeTab === "addons" ? (
          <div>
            <div className="divide-y divide-hairline sm:grid sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0">
              {ADDON_ITEMS.map((addon, idx) => {
                const includedNow = Boolean(addon.moveOutIncluded && activeTier === "MOVE_OUT");
                const isLastRow =
                  ADDON_ITEMS.length % 2 === 0
                    ? idx >= ADDON_ITEMS.length - 2
                    : idx === ADDON_ITEMS.length - 1;
                return (
                  <div
                    key={addon.name}
                    className={`py-3.5 ${isLastRow ? "" : "sm:border-b sm:border-hairline"}`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-base font-bold text-ink">{addon.name}</h3>
                      <span
                        className={`shrink-0 rounded-sm px-2 py-0.5 text-xs font-bold tabular-nums ${
                          includedNow
                            ? "bg-band-tint text-primary"
                            : "bg-band-subtle text-primary"
                        }`}
                      >
                        {includedNow
                          ? hidePricing
                            ? "Included in Move-Out"
                            : "Included ($0)"
                          : hidePricing
                            ? "Optional add-on"
                            : addon.priceLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-5 text-slate">
                      {includedNow
                        ? "Inside cleared kitchen and bath cabinets, drawers, pantry shelves, and closets are included automatically in Empty Move-Out."
                        : hidePricing
                          ? addon.plainDetail ?? addon.detail
                          : addon.detail}
                    </p>
                  </div>
                );
              })}
            </div>
            <p className="border-t border-hairline pt-3 text-sm leading-5 text-slate">
              Let us know about any add-ons ahead of time so we include them in your flat rate and plan your visit.
            </p>
          </div>
        ) : (
          <div>
            <ul className="divide-y divide-hairline sm:grid sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0">
              {includedTasks.map((task, idx) => {
                const isDeepAddition = task.addedIn === "DEEP";
                const isMoveAddition = task.addedIn === "MOVE_OUT";
                const hideDesktopBottomBorder =
                  includedTasks.length % 2 === 0
                    ? idx >= includedTasks.length - 2
                    : idx === includedTasks.length - 1;
                return (
                  <li
                    key={task.text}
                    className={`flex items-start gap-2.5 py-3 text-sm leading-6 text-ink sm:text-base ${
                      hideDesktopBottomBorder ? "" : "sm:border-b sm:border-hairline"
                    }`}
                  >
                    <CheckMark />
                    <div className="min-w-0 flex-1">
                      <span>{task.text}</span>
                      {isDeepAddition ? (
                        <span className="ml-2 inline-block rounded-sm bg-selected px-2 py-0.5 text-xs font-bold text-primary align-middle">
                          Deep Clean
                        </span>
                      ) : null}
                      {isMoveAddition ? (
                        <span className="ml-2 inline-block rounded-sm bg-selected px-2 py-0.5 text-xs font-bold text-primary align-middle">
                          Move-Out
                        </span>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* Sleek collapsible upgrade disclosure instead of a 450px nested gray box */}
            {upgradeTasks.length > 0 ? (
              <details className="fresno-calc-details mt-2 border-t border-hairline pt-2">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 py-1 text-sm font-bold text-primary transition-colors duration-150 hover:text-ink [&::-webkit-details-marker]:hidden">
                  <span>
                    +{upgradeTasks.length} deeper {upgradeTasks.length === 1 ? "task" : "tasks"} in{" "}
                    {activeTier === "STANDARD" ? "Deep Clean & Move-Out" : "Empty Move-Out"}
                  </span>
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="fresno-calc-details-caret h-4 w-4 shrink-0 text-primary transition-transform duration-180"
                  >
                    <path d="m6 8 4 4 4-4" />
                  </svg>
                </summary>
                <ul className="mt-2 divide-y divide-hairline rounded-md bg-band-subtle px-3.5">
                  {upgradeTasks.map((task) => {
                    const targetShort =
                      task.addedIn === "DEEP"
                        ? "Deep Clean"
                        : "Empty Move-Out";
                    return (
                      <li
                        key={task.text}
                        className="flex flex-col gap-1.5 py-2.5 text-sm leading-5 text-slate sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                      >
                        <span className="min-w-0">{task.text}</span>
                        <button
                          type="button"
                          onClick={() => selectTier(task.addedIn)}
                          className="inline-flex min-h-9 shrink-0 cursor-pointer items-center self-start rounded-sm border border-hairline bg-paper px-2.5 py-1 text-xs font-bold whitespace-nowrap text-primary tabular-nums transition-[border-color,background-color] duration-120 hover:border-primary hover:bg-selected sm:self-center"
                        >
                          Switch to {targetShort}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </details>
            ) : null}
          </div>
        )}
      </div>

      {/* 4. Quiet Scope Boundary Footer */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-3.5 text-xs leading-5 text-slate sm:text-sm">
        <span>
          <strong className="font-bold text-ink">Not included:</strong> laundry, dishes, bed making, organizing, exterior windows, moving furniture over 25 lbs, or restoration work.
        </span>
        {activeTab !== "addons" ? (
          <button
            type="button"
            onClick={() => setActiveTab("addons")}
            className="min-h-10 shrink-0 cursor-pointer text-sm font-bold text-primary underline underline-offset-4 hover:text-ink"
          >
            {hidePricing
              ? "See oven & fridge add-ons"
              : `See oven (+$${FRESNO_ADDON_CATALOG.inside_oven.dollars}) & fridge (+$${FRESNO_ADDON_CATALOG.inside_fridge.dollars}) add-ons`}
          </button>
        ) : null}
      </div>
    </div>
  );
}
