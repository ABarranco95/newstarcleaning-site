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
    subtitle: "Local Fresno, Clovis & Madera crews, insured",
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
    subtitle: "Independent gig apps & classified ads",
  },
];

export const COMPARISON_PRIORITY_TABS: ReadonlyArray<{
  key: ComparisonPriorityKey;
  label: string;
}> = [
  { key: "all", label: "All priorities" },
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
      "Reserve your arrival window for $0 today. A routine authorization hold places 24 hours ahead and settles only once the clean is done. Free cancel or reschedule up to 24 hours before (50% after).",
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
      "Every New Star crew brings all supplies and equipment, is liability insured (COI available on request), and has local Fresno, Clovis, and Madera backup dispatch behind them.",
    newStarLead: "Vetted 1-2 person local crews (3 on larger deep or move-out jobs)",
    newStarDetail:
      "All supplies & equipment included. Liability insured, COI available on request, with pre-arrival crew names and local Fresno, Clovis, and Madera backup.",
    franchisesLead: "Rotating multi-person crews",
    franchisesDetail:
      "Often a different crew on each visit, with limited notice of who is assigned to your home.",
    soloLead: "Limited backup if a cleaner cancels",
    soloDetail:
      "If a solo cleaner gets sick, has car trouble, or runs behind, rescheduling often has no backup team.",
  },
  {
    key: "flexibility",
    label: "Flexibility & 24-Hr Re-Clean",
    shortLabel: "Flexibility & 24-Hr Re-Clean",
    localTakeaway:
      "Pause, skip, or add extras from your Customer Hub with zero long-term contracts, backed by our 24-hour make-it-right re-clean on agreed scope.",
    newStarLead: "Zero contracts, 1-tap Customer Hub pause/skip + 24-hour make-it-right re-clean",
    newStarDetail:
      "Skip or pause recurring visits anytime without penalty. If anything in your agreed scope is missed, tell us within 24 hours and we return to make it right at no charge.",
    franchisesLead: "6-12 month penalty contracts",
    franchisesDetail:
      "Recurring plans often come with cancellation fees and call-center hold times to move a date.",
    soloLead: "No formal re-clean policy",
    soloDetail:
      "No written scope receipt or formal 24-hour follow-up policy once the visit ends.",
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
      className="mt-0.5 h-4 w-4 shrink-0 text-navy"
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

  const desktopGridCols =
    "lg:grid-cols-[190px_minmax(0,1.18fr)_minmax(0,1fr)_minmax(0,1fr)]";

  return (
    <div id={id} data-testid="why-new-star-comparison">
      <div className="mb-6 max-w-2xl">
        <h2 id={resolvedHeadingId}>
          New Star vs. national franchises vs. solo listings
        </h2>
        <p className="site-intro">
          Compare what Fresno, Clovis, and Madera homeowners actually run into when booking a clean: upfront flat pricing, zero prepayment risk, insured local crews, and zero lock-in contracts.
        </p>
      </div>

      <div
        className={`border-t border-hairline ${
          compact ? "pt-4 sm:pt-5" : "pt-4 sm:pt-6"
        }`}
      >
        {/* Interactive Priority Tablist */}
        <div
          role="tablist"
          aria-label="Filter homeowner decision factors"
          className="flex flex-wrap gap-x-4 gap-y-1 border-b border-hairline"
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
                className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center border-b-2 px-1 py-2 text-sm transition-colors ${
                  selected
                    ? "border-navy font-bold text-navy"
                    : "border-transparent font-normal text-slate hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Focused Takeaway Banner when a single priority is selected */}
        {focusedRow ? (
          <div
            aria-live="polite"
            data-testid="comparison-priority-takeaway"
            className="mt-4 pt-2 text-base leading-relaxed text-ink lg:text-lg"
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
            <div className="border-b-2 border-navy px-3 py-2">
              <p className="text-sm font-bold text-navy">
                {COMPARISON_COLUMNS[0].title}
              </p>
              <p className="mt-1 text-sm font-normal text-slate">
                {COMPARISON_COLUMNS[0].subtitle}
              </p>
            </div>
            <div className="px-3 py-2">
              <p className="text-sm font-bold text-ink">
                {COMPARISON_COLUMNS[1].title}
              </p>
              <p className="mt-1 text-sm font-normal text-slate">
                {COMPARISON_COLUMNS[1].subtitle}
              </p>
            </div>
            <div className="px-3 py-2">
              <p className="text-sm font-bold text-ink">
                {COMPARISON_COLUMNS[2].title}
              </p>
              <p className="mt-1 text-sm font-normal text-slate">
                {COMPARISON_COLUMNS[2].subtitle}
              </p>
            </div>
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
                </div>

                {/* Column 1: New Star Cleaning */}
                <div className="bg-band px-3 py-3">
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
                <div className="px-3 py-3">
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

                {/* Column 3: Random Solo Apps / Listings */}
                <div className="px-3 py-3">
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
              </article>
            ))}
          </div>
        </div>

        {/* Grounded Footer Reassurance Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4 text-sm leading-relaxed text-slate">
          <span>
            Serving <strong className="font-bold text-ink">Fresno, Clovis, and Madera</strong> with local insured crews.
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
