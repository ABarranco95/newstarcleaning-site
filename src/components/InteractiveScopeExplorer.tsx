"use client";

import { useId, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import {
  FRESNO_ADDON_CATALOG,
  FRESNO_RATE_CARD,
  normalizeFresnoServiceParam,
  type FresnoResidentialService,
} from "@/lib/fresnoPricingEngine";

export type ScopeTier = FresnoResidentialService;
export type ScopeRoomKey = "kitchen" | "bathrooms" | "living" | "addons";

export interface InteractiveScopeExplorerProps {
  defaultTier?: ScopeTier;
  compact?: boolean;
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
    priceTag: `from $${FRESNO_RATE_CARD.STANDARD.floor}`,
    fullLabel: `Standard from $${FRESNO_RATE_CARD.STANDARD.floor}`,
    summary:
      "Maintained-home upkeep across kitchens, bathrooms, reachable blinds and window sills, dusting, and all floors. All supplies, color-coded microfiber cloths, and HEPA-grade vacuums included.",
  },
  {
    key: "DEEP",
    name: "Deep Clean",
    shortName: "Deep",
    priceTag: `from $${FRESNO_RATE_CARD.DEEP.floor}`,
    fullLabel: `Deep Clean from $${FRESNO_RATE_CARD.DEEP.floor}`,
    summary:
      "Everything in Standard plus hand-wiped baseboards, door frames, switch plates, vents, ceiling fans, and heavy shower-glass mineral descaling.",
  },
  {
    key: "MOVE_OUT",
    name: "Empty Move-Out",
    shortName: "Move-Out",
    priceTag: `from $${FRESNO_RATE_CARD.MOVE_OUT.floor}`,
    fullLabel: `Empty Move-Out from $${FRESNO_RATE_CARD.MOVE_OUT.floor}`,
    summary:
      "Essentials Turnover covers the full empty home: everything in Deep Clean plus inside and out of cleared kitchen and bath cabinets, drawers, pantry shelves, and closets.",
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
    { text: "Kitchen floors vacuumed with HEPA-grade equipment and mopped; accessible trash emptied", addedIn: "STANDARD" },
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
    { text: "Dry dusting of reachable blinds and window sills included on every visit", addedIn: "STANDARD" },
    { text: "Accessible furniture tops, shelves, decor surfaces, and mirrors dusted and cleaned", addedIn: "STANDARD" },
    { text: "Reachable light fixtures, ceiling fans, and visible cobwebs dusted within normal reach", addedIn: "STANDARD" },
    { text: "Hardwood, tile, LVP, and carpeted floors vacuumed with HEPA-grade equipment and mopped", addedIn: "STANDARD" },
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
    name: "Complete Out-the-Door (Move-Out bundle)",
    priceLabel: "1-click bundle",
    detail: `Combines Inside Refrigerator (+$${FRESNO_ADDON_CATALOG.inside_fridge.dollars}), Inside Oven (+$${FRESNO_ADDON_CATALOG.inside_oven.dollars}), and Auto-Sized Interior Windows & Tracks (+$${FRESNO_ADDON_CATALOG.interior_windows_full.dollars}/window) on top of Essentials Turnover.`,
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
    detail: `Auto-sized to your home when bundled on Move-Out, or add +$${FRESNO_ADDON_CATALOG.interior_windows_glass.dollars}/window glass only and +$${FRESNO_ADDON_CATALOG.window_tracks.dollars}/window tracks within normal reach.`,
  },
  {
    name: "Heavy blind cleaning (hand-washed)",
    priceLabel: `+$${FRESNO_ADDON_CATALOG.blinds.dollars}/set`,
    detail: "Optional hand-washing for stained or grease-coated slats. Dry dusting of reachable blinds and window sills is already included on every visit.",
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
  },
];

function CheckMark() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mt-0.5 h-4 w-4 shrink-0"
    >
      <path d="M16.5 5.5 8.25 13.75 4 9.5" />
    </svg>
  );
}

const subscribeLocationSearch = () => () => {};
const readLocationSearch = () => window.location.search;
const serverLocationSearch = () => "";

export default function InteractiveScopeExplorer({
  defaultTier,
  compact = false,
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

  return (
    <div
      id={id}
      data-testid="interactive-scope-explorer"
      className={`rounded-[14px] border border-[#E0E4EA] bg-white ${compact ? "p-4 sm:p-6" : "p-5 sm:p-8"}`}
    >
      {/* Included-Every-Visit Standards Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#E0E4EA] pb-4 text-sm leading-6 text-[#111927]">
        <p className="font-normal">
          <strong className="font-bold text-[#0E2A4D]">Included across every visit: </strong>
          All professional cleaning supplies, color-coded microfiber cloths, HEPA-grade vacuums, and dry dusting of reachable blinds and window sills.
        </p>
      </div>

      {/* 1. Segmented Tier Switcher */}
      <div
        role="group"
        aria-label="Cleaning tier"
        className="grid grid-cols-3 gap-1.5 rounded-[10px] border border-[#E0E4EA] bg-[#F1F3F5] p-1"
      >
        {SCOPE_TIER_OPTIONS.map((tier) => {
          const selected = activeTier === tier.key;
          return (
            <button
              key={tier.key}
              type="button"
              aria-pressed={selected}
              onClick={() => selectTier(tier.key)}
              className={`flex min-h-[48px] cursor-pointer flex-col items-center justify-center rounded-[6px] px-2.5 py-2 text-center transition-colors sm:flex-row sm:gap-2 ${
                selected
                  ? "bg-[#0E2A4D] font-bold text-white"
                  : "bg-transparent font-normal text-[#111927] hover:bg-white"
              }`}
            >
              <span className="text-sm leading-tight font-bold sm:hidden">{tier.shortName}</span>
              <span className="hidden text-[15px] font-bold sm:inline">{tier.name}</span>
              <span
                className={`text-xs leading-tight font-bold tabular-nums sm:text-[13px] ${
                  selected ? "text-[#E5A524]" : "text-[#525D6E]"
                }`}
              >
                {tier.priceTag}
              </span>
            </button>
          );
        })}
      </div>

      {/* Live Tier Summary Line */}
      <p aria-live="polite" className="mt-4 text-[15px] leading-6 text-[#525D6E]">
        <strong className="font-bold text-[#111927]">{currentTierMeta.fullLabel}: </strong>
        <span>{currentTierMeta.summary}</span>
      </p>

      {activeTier === "MOVE_OUT" ? (
        <p className="mt-3 border-l-2 border-[#0E2A4D] pl-3.5 text-sm leading-6 text-[#111927]">
          <strong className="font-bold text-[#0E2A4D]">Complete Out-the-Door option: </strong>
          Add Inside Fridge (+${FRESNO_ADDON_CATALOG.inside_fridge.dollars}), Inside Oven (+${FRESNO_ADDON_CATALOG.inside_oven.dollars}), and Auto-Sized Interior Windows &amp; Tracks (+${FRESNO_ADDON_CATALOG.interior_windows_full.dollars}/window) in 1 click when booking online.
        </p>
      ) : null}

      {/* 2. Architectural Room & Add-Ons Tablist */}
      <div
        role="tablist"
        aria-label="Room-by-room scope breakdown"
        className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
      >
        {SCOPE_ROOM_TABS.map((tab, index) => {
          const selected = activeTab === tab.key;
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
              onClick={() => setActiveTab(tab.key)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={`inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-[10px] border px-3.5 py-2 text-sm whitespace-nowrap transition-colors sm:px-4 ${
                selected
                  ? "border-[#0E2A4D] bg-[#0E2A4D] font-bold text-white"
                  : "border-[#E0E4EA] bg-white font-bold text-[#111927] hover:border-[#0E2A4D] hover:bg-[#F1F3F5]"
              }`}
            >
              <span className="sm:hidden">{tab.mobileLabel}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 3. Active Room or Optional Add-Ons Panel (Hairline-Separated, Zero Nested Cards) */}
      <div
        id={`${uid}-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`${uid}-tab-${activeTab}`}
        className="mt-5 border-t border-[#E0E4EA] pt-2"
      >
        {activeTab === "addons" ? (
          <div>
            <div className="divide-y divide-[#E0E4EA] sm:grid sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0">
              {ADDON_ITEMS.map((addon, idx) => {
                const includedNow = Boolean(addon.moveOutIncluded && activeTier === "MOVE_OUT");
                const isLastRow =
                  ADDON_ITEMS.length % 2 === 0
                    ? idx >= ADDON_ITEMS.length - 2
                    : idx === ADDON_ITEMS.length - 1;
                return (
                  <div
                    key={addon.name}
                    className={`py-4 ${isLastRow ? "" : "sm:border-b sm:border-[#E0E4EA]"}`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-[15px] font-bold text-[#111927]">{addon.name}</h3>
                      <span
                        className={`shrink-0 rounded-[6px] px-2.5 py-0.5 text-xs font-bold tabular-nums ${
                          includedNow
                            ? "bg-[#F1F3F5] text-[#166440]"
                            : "bg-[#F1F3F5] text-[#0E2A4D]"
                        }`}
                      >
                        {includedNow ? "Included in Move-Out ($0)" : addon.priceLabel}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-5 text-[#525D6E]">
                      {includedNow
                        ? "Inside cleared kitchen and bath cabinets, drawers, pantry shelves, and closets are included automatically in Empty Move-Out."
                        : addon.detail}
                    </p>
                  </div>
                );
              })}
            </div>
            <p className="border-t border-[#E0E4EA] pt-3.5 text-sm leading-5 text-[#525D6E]">
              Request any add-ons before your appointment so your flat quote and arrival window include the right crew time.
            </p>
          </div>
        ) : (
          <div>
            <ul className="divide-y divide-[#E0E4EA] sm:grid sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0">
              {includedTasks.map((task, idx) => {
                const isDeepAddition = task.addedIn === "DEEP";
                const isMoveAddition = task.addedIn === "MOVE_OUT";
                const highlighted = isDeepAddition || isMoveAddition;
                const hideDesktopBottomBorder =
                  includedTasks.length % 2 === 0
                    ? idx >= includedTasks.length - 2
                    : idx === includedTasks.length - 1;
                return (
                  <li
                    key={task.text}
                    className={`flex items-start gap-2.5 py-3.5 text-[15px] leading-6 text-[#111927] ${
                      hideDesktopBottomBorder ? "" : "sm:border-b sm:border-[#E0E4EA]"
                    }`}
                  >
                    <span className={highlighted ? "text-[#0E2A4D]" : "text-[#166440]"}>
                      <CheckMark />
                    </span>
                    <div className="min-w-0 flex-1">
                      <span>{task.text}</span>
                      {isDeepAddition ? (
                        <span className="ml-2 inline-block rounded-[6px] bg-[#F1F3F5] px-2 py-0.5 text-xs font-bold text-[#0E2A4D] align-middle">
                          Deep Clean
                        </span>
                      ) : null}
                      {isMoveAddition ? (
                        <span className="ml-2 inline-block rounded-[6px] bg-[#F1F3F5] px-2 py-0.5 text-xs font-bold text-[#0E2A4D] align-middle">
                          Move-Out
                        </span>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>

            {upgradeTasks.length > 0 ? (
              <div className="mt-3 border-t border-[#E0E4EA] bg-[#F1F3F5] rounded-[10px] px-4 py-3.5">
                <p className="text-sm font-bold text-[#111927]">
                  Available in higher tiers for this room
                </p>
                <ul className="mt-2 grid gap-2">
                  {upgradeTasks.map((task) => {
                    const targetLabel =
                      task.addedIn === "DEEP"
                        ? `Deep Clean ($${FRESNO_RATE_CARD.DEEP.floor}+)`
                        : `Empty Move-Out ($${FRESNO_RATE_CARD.MOVE_OUT.floor}+)`;
                    return (
                      <li key={task.text} className="text-sm leading-5 text-[#525D6E]">
                        <span>+ {task.text} </span>
                        <button
                          type="button"
                          onClick={() => selectTier(task.addedIn)}
                          className="inline cursor-pointer font-bold whitespace-nowrap text-[#0E2A4D] underline underline-offset-2 hover:text-[#111927]"
                        >
                          Switch to {targetLabel}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : null}
          </div>
        )}
      </div>

      {/* 4. Clear Scope Boundary Note */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E0E4EA] pt-4 text-sm leading-5 text-[#525D6E]">
        <span>
          <strong className="font-bold text-[#111927]">Not included:</strong> laundry, dishes, bed making, organizing, exterior windows, moving furniture over 25 lbs, or restoration work.
        </span>
        {activeTab !== "addons" ? (
          <button
            type="button"
            onClick={() => setActiveTab("addons")}
            className="min-h-[44px] shrink-0 cursor-pointer font-bold text-[#0E2A4D] underline underline-offset-4 hover:text-[#111927]"
          >
            See oven (+${FRESNO_ADDON_CATALOG.inside_oven.dollars}), fridge (+${FRESNO_ADDON_CATALOG.inside_fridge.dollars}), and heavy blind upgrades
          </button>
        ) : null}
      </div>
    </div>
  );
}
