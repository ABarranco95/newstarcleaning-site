"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { FRESNO_RATE_CARD } from "@/lib/fresnoPricingEngine";

export type ComparisonLens = "all" | "franchises" | "solo";
export type ComparisonPriorityKey = "all" | "pricing" | "payment" | "crew" | "flexibility";

export interface WhyNewStarComparisonProps {
  id?: string;
  headingId?: string;
  compact?: boolean;
}

export interface ComparisonColumnMeta {
  key: "newStar" | "franchises" | "solo";
  title: string;
  subtitle: string;
  featured?: boolean;
}

export interface ComparisonDecisionRow {
  key: Exclude<ComparisonPriorityKey, "all">;
  label: string;
  shortLabel: string;
  localTakeaway: string;
  newStarLead: string;
  newStarDetail: string;
  franchisesLead: string;
  franchisesDetail: string;
  soloLead: string;
  soloDetail: string;
}

export const COMPARISON_COLUMNS: ReadonlyArray<ComparisonColumnMeta> = [
  {
    key: "newStar",
    title: "New Star Cleaning",
    subtitle: "Local Fresno, Clovis & Madera crews · Liability insured",
    featured: true,
  },
  {
    key: "franchises",
    title: "National Franchises",
    subtitle: "Corporate multi-city chains & call centers",
  },
  {
    key: "solo",
    title: "Random Solo Apps / Listings",
    subtitle: "Unvetted gig apps & classified ads",
  },
];

export const COMPARISON_LENS_OPTIONS: ReadonlyArray<{
  key: ComparisonLens;
  label: string;
}> = [
  { key: "all", label: "Compare All 3" },
  { key: "franchises", label: "vs. National Franchises" },
  { key: "solo", label: "vs. Solo Apps / Listings" },
];

export const COMPARISON_PRIORITY_TABS: ReadonlyArray<{
  key: ComparisonPriorityKey;
  label: string;
}> = [
  { key: "all", label: "All 4 Priorities" },
  { key: "pricing", label: "Pricing" },
  { key: "payment", label: "Payment Risk" },
  { key: "crew", label: "Who Shows Up" },
  { key: "flexibility", label: "Flexibility & 24-Hr Re-Clean" },
];

export const COMPARISON_ROWS: ReadonlyArray<ComparisonDecisionRow> = [
  {
    key: "pricing",
    label: "Pricing",
    shortLabel: "Pricing",
    localTakeaway: `Fresno, Clovis, and Madera homeowners see an honest flat rate online in 60 seconds (Standard from $${FRESNO_RATE_CARD.STANDARD.floor}, Deep from $${FRESNO_RATE_CARD.DEEP.floor}, Move-Out from $${FRESNO_RATE_CARD.MOVE_OUT.floor}) without letting a salesperson tour the house first.`,
    newStarLead: "Instant online flat rate in 60 seconds",
    newStarDetail: `Transparent flat pricing (Standard from $${FRESNO_RATE_CARD.STANDARD.floor}, Deep from $${FRESNO_RATE_CARD.DEEP.floor}, Move-Out from $${FRESNO_RATE_CARD.MOVE_OUT.floor}) shown before you enter a phone number or card.`,
    franchisesLead: "Mandatory in-home sales walkthrough",
    franchisesDetail:
      "Hidden behind callback gates and an awkward weekday estimator visit before anyone quotes a real price.",
    soloLead: "Vague hourly guesses + surprise add-ons",
    soloDetail:
      "Quoted loosely over text tag, then padded mid-clean when bathrooms, pet hair, or baseboards take longer.",
  },
  {
    key: "payment",
    label: "Payment Risk",
    shortLabel: "Payment Risk",
    localTakeaway:
      "You never prepay a stranger or get locked into corporate auto-drafts: $0 is charged when you book, and your card is captured only after your cleaning is finished.",
    newStarLead: "$0 charged today, card charged only after completion",
    newStarDetail:
      "Reserve your arrival window for $0 today. A routine authorization hold places 24 hours ahead and settles only once the clean is done.",
    franchisesLead: "Upfront prepayment or rigid franchise billing",
    franchisesDetail:
      "Pre-visit charges, corporate billing holds, and inflexible office fee schedules before anyone steps inside.",
    soloLead: "Payment due before the job is finished",
    soloDetail:
      "Asked to pay before the visit is done, with no card dispute path if a cleaner leaves early or cancels.",
  },
  {
    key: "crew",
    label: "Who Shows Up",
    shortLabel: "Who Shows Up",
    localTakeaway:
      "Every New Star crew brings all supplies and equipment, carries general liability insurance, and appears on your pre-arrival crew card with a real backup team behind them.",
    newStarLead: "Vetted 1-2 person local crews + pre-arrival crew card",
    newStarDetail:
      "All supplies & equipment included, backed by general liability insurance, pre-arrival crew names, and local Fresno, Clovis, and Madera dispatch backup.",
    franchisesLead: "Rotating high-turnover teams",
    franchisesDetail:
      "High staff churn means a different unfamiliar 3-4 person crew rushing through your home almost every visit.",
    soloLead: "1-hour-before call-outs with zero backup crew",
    soloDetail:
      "If one solo cleaner has car trouble, gets sick, or double-books, your move-out or weekend reset simply does not happen.",
  },
  {
    key: "flexibility",
    label: "Flexibility & 24-Hr Re-Clean",
    shortLabel: "Flexibility & 24-Hr Re-Clean",
    localTakeaway:
      "Pause, skip, or add extras in 1 tap from your passwordless Customer Hub with zero long-term contracts, backed by our 24-hour make-it-right re-clean on agreed scope.",
    newStarLead: "Zero contracts, 1-tap Customer Hub pause/skip + 24-hour make-it-right re-clean",
    newStarDetail:
      "Skip or pause recurring visits anytime in 1 tap. If anything in your agreed scope is missed, tell us within 24 hours and we return to make it right at no charge.",
    franchisesLead: "6-12 month penalty contracts",
    franchisesDetail:
      "Early-termination fees if you cancel recurring service, plus phone-tree hold times just to move a date.",
    soloLead: "Ghosting if a spot is missed",
    soloDetail:
      "No Customer Hub, no written scope receipt, and texts that go unanswered once payment clears.",
  },
];

function PositiveCheckIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mt-0.5 h-4 w-4 shrink-0 text-success"
    >
      <path d="M16.5 5.5 8.25 13.75 4 9.5" />
    </svg>
  );
}

function TradeoffCrossIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mt-0.5 h-4 w-4 shrink-0 text-mute"
    >
      <circle cx="10" cy="10" r="7" />
      <path d="m7.5 7.5 5 5m0-5-5 5" />
    </svg>
  );
}

export default function WhyNewStarComparison({
  id,
  headingId,
  compact = false,
}: WhyNewStarComparisonProps) {
  const uid = useId();
  const resolvedHeadingId = headingId ?? `${uid}-heading`;
  const [lens, setLens] = useState<ComparisonLens>("all");
  const [activePriority, setActivePriority] = useState<ComparisonPriorityKey>("all");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = COMPARISON_PRIORITY_TABS.length;
    let nextIndex = -1;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % count;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + count) % count;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = count - 1;

    if (nextIndex >= 0) {
      event.preventDefault();
      const nextTab = COMPARISON_PRIORITY_TABS[nextIndex];
      setActivePriority(nextTab.key);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const visibleRows =
    activePriority === "all"
      ? COMPARISON_ROWS
      : COMPARISON_ROWS.filter((row) => row.key === activePriority);

  const focusedRow =
    activePriority === "all"
      ? null
      : COMPARISON_ROWS.find((row) => row.key === activePriority) ?? null;

  const showFranchises = lens === "all" || lens === "franchises";
  const showSolo = lens === "all" || lens === "solo";

  const desktopGridCols =
    lens === "all"
      ? "lg:grid-cols-[190px_minmax(0,1.18fr)_minmax(0,1fr)_minmax(0,1fr)]"
      : "lg:grid-cols-[200px_minmax(0,1.15fr)_minmax(0,1fr)]";

  return (
    <div id={id} data-testid="why-new-star-comparison">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="ns-kicker">Homeowner decision guide</p>
          <h2 id={resolvedHeadingId} className="mt-2">
            New Star vs. national franchises vs. solo listings
          </h2>
          <p className="site-intro">
            Compare what Fresno, Clovis, and Madera homeowners actually run into when booking a clean: upfront flat pricing, zero prepayment risk, insured local crews, and zero lock-in contracts.
          </p>
        </div>

        {/* Competitor Lens Switcher */}
        <div
          role="group"
          aria-label="Comparison view"
          className="grid grid-cols-1 gap-2 rounded-[10px] border border-hairline bg-band p-1.5 sm:grid-cols-3 lg:shrink-0"
        >
          {COMPARISON_LENS_OPTIONS.map((option) => {
            const selected = lens === option.key;
            return (
              <button
                key={option.key}
                type="button"
                aria-pressed={selected}
                onClick={() => setLens(option.key)}
                className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[6px] px-3 py-2 text-sm whitespace-nowrap transition-colors ${
                  selected
                    ? "bg-navy font-bold text-paper"
                    : "bg-transparent font-normal text-slate hover:text-ink"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        className={`rounded-[14px] border border-hairline bg-paper ${
          compact ? "p-4 sm:p-5" : "p-4 sm:p-6"
        }`}
      >
        {/* Interactive Priority Filter Tablist */}
        <div className="flex flex-col gap-3 border-b border-hairline pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter homeowner decision factors"
            className="flex flex-wrap gap-2"
          >
            {COMPARISON_PRIORITY_TABS.map((tab, index) => {
              const selected = activePriority === tab.key;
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
                  aria-controls={`${uid}-panel-${activePriority}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActivePriority(tab.key)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[10px] border px-3.5 py-2 text-sm font-bold transition-colors ${
                    selected
                      ? "border-navy bg-navy text-paper"
                      : "border-hairline bg-band text-ink hover:border-navy"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <p className="text-sm font-normal text-slate">
            Select any priority to focus
          </p>
        </div>

        {/* Focused Takeaway Banner when a single priority is selected */}
        {focusedRow ? (
          <div
            aria-live="polite"
            data-testid="comparison-priority-takeaway"
            className="mt-4 rounded-[10px] border border-hairline bg-band px-4 py-3 text-base leading-relaxed text-ink lg:text-lg"
          >
            <span className="font-bold text-navy">
              Why {focusedRow.label.toLowerCase()} matters locally:{" "}
            </span>
            <span>{focusedRow.localTakeaway}</span>
          </div>
        ) : null}

        {/* Editorial Comparison Matrix */}
        <div
          id={`${uid}-panel-${activePriority}`}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-${activePriority}`}
          className="mt-4"
        >
          {/* Desktop Column Headers */}
          <div
            className={`hidden border-b border-hairline pb-3 lg:grid lg:gap-4 ${desktopGridCols}`}
          >
            <div className="self-end text-sm font-bold text-slate">
              What matters
            </div>
            <div className="rounded-[10px] border border-navy bg-band px-4 py-3">
              <p className="text-sm font-bold text-navy">
                {COMPARISON_COLUMNS[0].title}
              </p>
              <p className="mt-1 text-sm font-normal text-slate">
                {COMPARISON_COLUMNS[0].subtitle}
              </p>
            </div>
            {showFranchises ? (
              <div className="rounded-[10px] border border-hairline bg-band px-4 py-3">
                <p className="text-sm font-bold text-ink">
                  {COMPARISON_COLUMNS[1].title}
                </p>
                <p className="mt-1 text-sm font-normal text-slate">
                  {COMPARISON_COLUMNS[1].subtitle}
                </p>
              </div>
            ) : null}
            {showSolo ? (
              <div className="rounded-[10px] border border-hairline bg-band px-4 py-3">
                <p className="text-sm font-bold text-ink">
                  {COMPARISON_COLUMNS[2].title}
                </p>
                <p className="mt-1 text-sm font-normal text-slate">
                  {COMPARISON_COLUMNS[2].subtitle}
                </p>
              </div>
            ) : null}
          </div>

          {/* Comparison Rows */}
          <div className="divide-y divide-hairline">
            {visibleRows.map((row) => (
              <article
                key={row.key}
                data-comparison-row={row.key}
                className={`grid grid-cols-1 gap-3 py-4 first:pt-2 last:pb-1 lg:items-stretch lg:gap-4 ${desktopGridCols}`}
              >
                {/* Row Heading */}
                <div className="flex items-center justify-between lg:items-start lg:pt-2">
                  <h3 className="text-base font-bold text-ink lg:text-lg">
                    {row.label}
                  </h3>
                  {activePriority === "all" ? (
                    <button
                      type="button"
                      onClick={() => setActivePriority(row.key)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center px-3 text-sm font-bold text-navy underline underline-offset-4 lg:hidden"
                    >
                      Details
                    </button>
                  ) : null}
                </div>

                {/* Column 1: New Star Cleaning */}
                <div className="rounded-[10px] border border-navy bg-paper p-4">
                  <p className="mb-1 text-sm font-bold text-navy lg:hidden">
                    New Star Cleaning
                  </p>
                  <div className="flex items-start gap-2.5">
                    <PositiveCheckIcon />
                    <div className="min-w-0">
                      <p className="text-base font-bold leading-snug text-ink lg:text-lg">
                        {row.newStarLead}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate">
                        {row.newStarDetail}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Column 2: National Franchises */}
                {showFranchises ? (
                  <div className="rounded-[10px] border border-hairline bg-band p-4">
                    <p className="mb-1 text-sm font-bold text-slate lg:hidden">
                      National Franchises
                    </p>
                    <div className="flex items-start gap-2.5">
                      <TradeoffCrossIcon />
                      <div className="min-w-0">
                        <p className="text-base font-bold leading-snug text-ink lg:text-lg">
                          {row.franchisesLead}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate">
                          {row.franchisesDetail}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : null}

                {/* Column 3: Random Solo Apps / Listings */}
                {showSolo ? (
                  <div className="rounded-[10px] border border-hairline bg-band p-4">
                    <p className="mb-1 text-sm font-bold text-slate lg:hidden">
                      Random Solo Apps / Listings
                    </p>
                    <div className="flex items-start gap-2.5">
                      <TradeoffCrossIcon />
                      <div className="min-w-0">
                        <p className="text-base font-bold leading-snug text-ink lg:text-lg">
                          {row.soloLead}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate">
                          {row.soloDetail}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </div>

        {/* Grounded Footer Reassurance Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4 text-sm leading-relaxed text-slate">
          <span className="tabular-nums">
            Serving <strong className="font-bold text-ink">Fresno, Clovis, and Madera</strong> only | Standard from ${FRESNO_RATE_CARD.STANDARD.floor} | Deep from ${FRESNO_RATE_CARD.DEEP.floor} | Move-Out from ${FRESNO_RATE_CARD.MOVE_OUT.floor}.
          </span>
          {activePriority !== "all" ? (
            <button
              type="button"
              onClick={() => setActivePriority("all")}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center font-bold text-navy underline underline-offset-4"
            >
              Show all 4 comparison rows
            </button>
          ) : (
            <a
              href="#price"
              className="inline-flex min-h-[44px] shrink-0 items-center font-bold text-navy underline underline-offset-4"
            >
              Check your exact flat rate
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
