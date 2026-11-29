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
    priceTag: `from $${FRESNO_RATE_CARD.STANDARD.floor}`,
    fullLabel: `Standard from $${FRESNO_RATE_CARD.STANDARD.floor}`,
    summary:
      "Maintained-home upkeep across kitchens, bathrooms, reachable dusting, and all floors. Every cleaning supply and tool included.",
  },
  {
    key: "DEEP",
    name: "Deep Clean",
    priceTag: `from $${FRESNO_RATE_CARD.DEEP.floor}`,
    fullLabel: `Deep Clean from $${FRESNO_RATE_CARD.DEEP.floor}`,
    summary:
      "Everything in Standard plus hand-wiped baseboards, door frames, switch plates, vents, ceiling fans, and heavy shower-glass mineral descaling.",
  },
  {
    key: "MOVE_OUT",
    name: "Empty Move-Out",
    priceTag: `from $${FRESNO_RATE_CARD.MOVE_OUT.floor}`,
    fullLabel: `Empty Move-Out from $${FRESNO_RATE_CARD.MOVE_OUT.floor}`,
    summary:
      "Full empty-home turnover: everything in Deep Clean plus inside cleared kitchen/bath cabinets, drawers, and closet shelves.",
  },
];

export const SCOPE_ROOM_TABS: ReadonlyArray<{ key: ScopeRoomKey; label: string }> = [
  { key: "kitchen", label: "Kitchen" },
  { key: "bathrooms", label: "Bathrooms" },
  { key: "living", label: "Bedrooms & Living" },
  { key: "addons", label: "Optional Add-Ons" },
];

export const ROOM_SCOPE_TASKS: Record<Exclude<ScopeRoomKey, "addons">, ReadonlyArray<ScopeTask>> = {
  kitchen: [
    { text: "Counters and backsplashes wiped clean where cleared", addedIn: "STANDARD" },
    { text: "Stovetop, burner grates, control knobs, and range hood exterior cleaned", addedIn: "STANDARD" },
    { text: "Microwave interior wiped out (when empty) plus appliance exteriors polished", addedIn: "STANDARD" },
    { text: "Sink basin scrubbed, faucet fixtures shined, and cabinet fronts spot-cleaned", addedIn: "STANDARD" },
    { text: "Kitchen floors swept/vacuumed and mopped; accessible trash bins emptied", addedIn: "STANDARD" },
    {
      text: "Cabinet fronts, pulls, range hood, and backsplash grease buildup detailed by hand",
      addedIn: "DEEP",
    },
    {
      text: "Kitchen baseboards, door frames, switch plates, vents, and floor edges hand-wiped",
      addedIn: "DEEP",
    },
    {
      text: "Inside cleared kitchen cabinets, drawers, and pantry shelves wiped clean",
      addedIn: "MOVE_OUT",
    },
  ],
  bathrooms: [
    { text: "Toilets scrubbed, sanitized, and wiped clean inside and out", addedIn: "STANDARD" },
    { text: "Tub, shower walls, vanity counters, sinks, mirrors, and chrome cleaned", addedIn: "STANDARD" },
    { text: "Cabinet fronts spot-cleaned, accessible trash emptied, and floors mopped", addedIn: "STANDARD" },
    {
      text: "Heavy shower-glass mineral descaling, tile scrub, and reachable grout detailing",
      addedIn: "DEEP",
    },
    {
      text: "Hand-wiped baseboards, door frames, switch plates, vents, and behind toilet base",
      addedIn: "DEEP",
    },
    {
      text: "Inside cleared bathroom vanity cabinets, drawers, and medicine cabinets wiped out",
      addedIn: "MOVE_OUT",
    },
  ],
  living: [
    { text: "Accessible furniture tops, shelves, decor surfaces, and mirrors dusted/cleaned", addedIn: "STANDARD" },
    { text: "Reachable light fixtures, ceiling fans, and cobwebs dusted within normal reach", addedIn: "STANDARD" },
    { text: "Hardwood, tile, LVP, and carpeted floors vacuumed and mopped throughout", addedIn: "STANDARD" },
    {
      text: "Hand-wiped baseboards, door frames, switch plates, vents, ceiling fans, and window sills",
      addedIn: "DEEP",
    },
    {
      text: "Detail vacuuming along carpet edges and under accessible furniture (no heavy lifting)",
      addedIn: "DEEP",
    },
    {
      text: "Inside cleared bedroom and hallway closet shelves, rods, and built-in cubbies wiped clean",
      addedIn: "MOVE_OUT",
    },
  ],
};

const FLAT_ADDON_CARDS: ReadonlyArray<AddOnCard> = [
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
    detail: `Or +$${FRESNO_ADDON_CATALOG.interior_windows_glass.dollars}/window glass only and +$${FRESNO_ADDON_CATALOG.window_tracks.dollars}/window tracks & sills within normal reach.`,
  },
  {
    name: "Inside cleared cabinets & drawers",
    priceLabel: "Quoted by kitchen/bath",
    detail: "Optional for lived-in Standard or Deep visits when emptied ahead of time.",
    moveOutIncluded: true,
  },
  {
    name: "Blind dusting or hand-washing",
    priceLabel: `+$${FRESNO_ADDON_CATALOG.blind_dusting.dollars}-$${FRESNO_ADDON_CATALOG.blinds.dollars}/set`,
    detail: `Both sides dusted (+$${FRESNO_ADDON_CATALOG.blind_dusting.dollars}/set) or greasy slats hand-washed (+$${FRESNO_ADDON_CATALOG.blinds.dollars}/set).`,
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
      className={`rounded-[8px] border border-line-strong bg-white ${compact ? "p-4 sm:p-5" : "p-4 sm:p-6"}`}
    >
      {/* 1. Tier Toggle Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs font-bold uppercase tracking-wider text-primary-light">
          1. Compare cleaning tier
        </p>
        <p className="text-xs font-medium text-mute">
          Tap any tier or room to see exact included work
        </p>
      </div>

      <div
        role="group"
        aria-label="Cleaning tier"
        className="mt-2 grid grid-cols-1 gap-1 rounded-[6px] border border-line-strong bg-cream-2 p-1 sm:grid-cols-3"
      >
        {SCOPE_TIER_OPTIONS.map((tier) => {
          const selected = activeTier === tier.key;
          return (
            <button
              key={tier.key}
              type="button"
              aria-pressed={selected}
              onClick={() => selectTier(tier.key)}
              className={`flex min-h-[44px] cursor-pointer items-center justify-between gap-2 rounded-[4px] px-3 py-2 text-left text-sm transition-colors sm:justify-center sm:text-center ${
                selected
                  ? "bg-primary font-bold text-white"
                  : "bg-transparent font-semibold text-ink hover:bg-white"
              }`}
            >
              <span>{tier.name}</span>
              <span
                className={`text-xs tabular-nums ${
                  selected ? "font-semibold text-white/90" : "font-bold text-primary"
                }`}
              >
                {tier.priceTag}
              </span>
            </button>
          );
        })}
      </div>

      {/* Live Tier Summary Banner */}
      <div
        aria-live="polite"
        className="mt-3 rounded-[6px] border border-line bg-cream-2 px-3.5 py-2.5 text-sm leading-6 text-ink"
      >
        <span className="font-bold text-primary">{currentTierMeta.fullLabel}: </span>
        <span>{currentTierMeta.summary}</span>
      </div>

      {/* 2. Room & Add-Ons Tablist */}
      <div
        role="tablist"
        aria-label="Room-by-room scope breakdown"
        className="mt-4 grid grid-cols-2 gap-1.5 border-b border-line pb-3 sm:flex sm:flex-wrap sm:gap-2"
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
              className={`inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-[6px] border px-3 py-1.5 text-[13.5px] font-semibold transition-colors ${
                selected
                  ? "border-primary bg-selected font-bold text-primary"
                  : "border-line bg-white text-ink-soft hover:border-primary-light hover:text-ink"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 3. Active Room or Optional Add-Ons Panel */}
      <div
        id={`${uid}-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`${uid}-tab-${activeTab}`}
        className="mt-4"
      >
        {activeTab === "addons" ? (
          <div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {FLAT_ADDON_CARDS.map((addon) => {
                const includedNow = Boolean(addon.moveOutIncluded && activeTier === "MOVE_OUT");
                return (
                  <div
                    key={addon.name}
                    className={`rounded-[6px] border p-3 ${
                      includedNow
                        ? "border-primary/35 bg-selected"
                        : "border-line bg-cream-2/60"
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-bold text-ink">{addon.name}</h3>
                      <span
                        className={`rounded-[4px] px-2 py-0.5 text-xs font-bold tabular-nums ${
                          includedNow
                            ? "bg-primary text-white"
                            : "border border-line-strong bg-white text-primary"
                        }`}
                      >
                        {includedNow ? "Included in Move-Out ($0)" : addon.priceLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-5 text-ink-soft">
                      {includedNow
                        ? "Inside cleared kitchen/bath cabinets, drawers, and closet shelves are included automatically in Empty Move-Out."
                        : addon.detail}
                    </p>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-xs leading-5 text-mute">
              Request any add-ons before your appointment so your flat quote and arrival window include the right crew time.
            </p>
          </div>
        ) : (
          <div>
            <ul className="grid gap-2 sm:grid-cols-2">
              {includedTasks.map((task) => {
                const isDeepAddition = task.addedIn === "DEEP";
                const isMoveAddition = task.addedIn === "MOVE_OUT";
                const highlighted = isDeepAddition || isMoveAddition;
                return (
                  <li
                    key={task.text}
                    className={`flex items-start gap-2.5 rounded-[6px] border p-3 text-sm leading-5 ${
                      highlighted
                        ? "border-primary/30 bg-selected text-ink"
                        : "border-line bg-white text-ink"
                    }`}
                  >
                    <span className={highlighted ? "text-primary" : "text-success"}>
                      <CheckMark />
                    </span>
                    <div className="min-w-0 flex-1">
                      <span>{task.text}</span>
                      {isDeepAddition ? (
                        <span className="ml-2 inline-block rounded-[4px] bg-primary px-1.5 py-0.5 text-[11px] font-bold text-white align-middle">
                          + Deep Clean
                        </span>
                      ) : null}
                      {isMoveAddition ? (
                        <span className="ml-2 inline-block rounded-[4px] bg-primary px-1.5 py-0.5 text-[11px] font-bold text-white align-middle">
                          + Empty Move-Out
                        </span>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>

            {upgradeTasks.length > 0 ? (
              <div className="mt-3.5 rounded-[6px] border border-dashed border-line-strong bg-cream-2 p-3">
                <p className="text-xs font-bold text-ink-soft">
                  Need deeper detail in this room? Switch tier above to include:
                </p>
                <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                  {upgradeTasks.map((task) => {
                    const targetLabel =
                      task.addedIn === "DEEP"
                        ? `Deep Clean ($${FRESNO_RATE_CARD.DEEP.floor}+)`
                        : `Empty Move-Out ($${FRESNO_RATE_CARD.MOVE_OUT.floor}+)`;
                    return (
                      <li key={task.text} className="flex items-start justify-between gap-2 text-xs leading-5 text-mute">
                        <span>+ {task.text}</span>
                        <button
                          type="button"
                          onClick={() => selectTier(task.addedIn)}
                          className="shrink-0 cursor-pointer font-bold text-primary underline underline-offset-2 hover:text-primary-light"
                        >
                          {targetLabel}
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
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-xs leading-5 text-mute">
        <span>
          <strong className="font-semibold text-ink-soft">Not included:</strong> laundry, dishes, bed making, organizing, exterior windows, moving furniture over 25 lbs, or restoration work.
        </span>
        {activeTab !== "addons" ? (
          <button
            type="button"
            onClick={() => setActiveTab("addons")}
            className="shrink-0 cursor-pointer font-bold text-primary underline underline-offset-4 hover:text-primary-light"
          >
            See oven (+$45) &amp; fridge (+$35) add-ons →
          </button>
        ) : null}
      </div>
    </div>
  );
}
