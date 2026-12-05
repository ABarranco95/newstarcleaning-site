"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Fragment,
  Suspense,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import BookingPortalLink from "@/components/BookingPortalLink";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import {
  CANONICAL_SERVICE_LABELS,
  CHECKLIST_POINT_TOTAL,
  CLEANING_ROOMS,
  DEFAULT_DIRECT_BOOKING_URL,
  OPTIONAL_ADDONS,
  SCOPE_BOUNDARIES,
  SCOPE_TIERS,
  SCOPE_TIER_META,
  TIER_DELTA_COUNTS,
  TIER_TASK_COUNTS,
  buildScopeBookingHref,
  getRoomGroupsForTier,
  getTaskText,
  isAddOnIncluded,
  tierFromServiceSlug,
  type BookingAddOnSlug,
  type OptionalAddOn,
  type ScopeRoomId,
  type ScopeTier,
  type TierTask,
} from "@/lib/cleaningScope";
import "@/app/fresno-checklist.css";

export type { ScopeTier } from "@/lib/cleaningScope";

export interface UnifiedCleaningChecklistProps {
  variant?: "full" | "service" | "preview";
  initialTier?: ScopeTier;
  /** Paid landing routes may lock the tier switcher to the ad lane; organic pages leave this false. */
  lockTier?: boolean;
  showAddOnBuilder?: boolean;
  showBoundaries?: boolean;
  city?: string;
  directBookingUrl?: string | null;
}

type ChecklistView = "rooms" | "compare";

const DESKTOP_QUERY = "(min-width: 1024px)";

function subscribeDesktop(onChange: () => void) {
  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
const readDesktop = () => window.matchMedia(DESKTOP_QUERY).matches;
const readDesktopServer = () => false;

const subscribeNoop = () => () => {};
const readHydrated = () => true;
const readHydratedServer = () => false;
const readLocationSearch = () => window.location.search;
const readLocationSearchServer = () => "";

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* ------------------------------------------------------------------------ */
/* Icons: 20px grid, 1.75 stroke                                            */
/* ------------------------------------------------------------------------ */

function IconCheck({ className = "ucc-icon" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4.5 10.5 8 14l7.5-8" />
    </svg>
  );
}

function IconMinus({ className = "ucc-icon" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M6 10h8" />
    </svg>
  );
}

function IconPlus({ className = "ucc-icon" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M10 4.5v11M4.5 10h11" />
    </svg>
  );
}

function IconChevron({ className = "ucc-icon ucc-chevron" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m5.5 8 4.5 4.5L14.5 8" />
    </svg>
  );
}

/* ------------------------------------------------------------------------ */
/* Helpers                                                                  */
/* ------------------------------------------------------------------------ */

function changeBadge(task: TierTask): { label: string; tone: "deep" | "move" } | null {
  if (task.change === "base") return null;
  return task.changeTier === "MOVE_OUT"
    ? { label: "Empty-home turnover", tone: "move" }
    : { label: "Deep upgrade", tone: "deep" };
}

function addOnLabel(count: number): string {
  if (count === 0) return "";
  return ` + ${count} add-on${count === 1 ? "" : "s"}`;
}

function tierOrderIndex(tier: ScopeTier): number {
  return SCOPE_TIERS.indexOf(tier);
}

/* ------------------------------------------------------------------------ */
/* Component                                                                */
/* ------------------------------------------------------------------------ */

export function UnifiedCleaningChecklist({
  variant = "full",
  initialTier,
  lockTier = false,
  showAddOnBuilder,
  showBoundaries,
  city,
  directBookingUrl,
}: UnifiedCleaningChecklistProps) {
  const isFull = variant === "full";
  const isPreview = variant === "preview";
  const withAddOns = showAddOnBuilder ?? !isPreview;
  const withBoundaries = showBoundaries ?? !isPreview;

  const rawId = useId();
  const uid = isFull ? "scope" : `scope-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const pathname = usePathname();

  const isDesktop = useSyncExternalStore(subscribeDesktop, readDesktop, readDesktopServer);
  const hydrated = useSyncExternalStore(subscribeNoop, readHydrated, readHydratedServer);
  const locationSearch = useSyncExternalStore(
    subscribeNoop,
    readLocationSearch,
    readLocationSearchServer,
  );

  const [tierOverride, setTierOverride] = useState<{
    base: ScopeTier | undefined;
    value: ScopeTier;
  } | null>(null);
  const [deltaOnly, setDeltaOnly] = useState(false);
  const [view, setView] = useState<ChecklistView>("rooms");
  const [openRooms, setOpenRooms] = useState<ReadonlySet<ScopeRoomId>>(
    () => new Set<ScopeRoomId>(["kitchen"]),
  );
  const [selectedAddOns, setSelectedAddOns] = useState<
    Readonly<Partial<Record<OptionalAddOn["slug"], BookingAddOnSlug>>>
  >({});
  const tierRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const urlTier: ScopeTier | null = (() => {
    if (initialTier || !locationSearch) return null;
    const params = new URLSearchParams(locationSearch);
    return tierFromServiceSlug(
      params.get("service") || params.get("nsc_service") || params.get("tier"),
    );
  })();

  const tier: ScopeTier =
    !lockTier && tierOverride && tierOverride.base === initialTier
      ? tierOverride.value
      : initialTier ?? urlTier ?? "STANDARD";
  const meta = SCOPE_TIER_META[tier];
  const showDelta = deltaOnly && tier !== "STANDARD";
  const compareActive = isFull && isDesktop && view === "compare";

  const selectTier = (next: ScopeTier) => {
    if (lockTier) return;
    setTierOverride({ base: initialTier, value: next });
    if (next === "STANDARD") setDeltaOnly(false);
  };

  const handleTierKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = SCOPE_TIERS.length;
    let nextIndex = -1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % count;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = count - 1;
    if (nextIndex < 0) return;
    event.preventDefault();
    selectTier(SCOPE_TIERS[nextIndex]);
    tierRefs.current[nextIndex]?.focus();
  };

  const toggleRoom = (roomId: ScopeRoomId) => {
    setOpenRooms((current) => {
      const next = new Set(current);
      if (next.has(roomId)) next.delete(roomId);
      else next.add(roomId);
      return next;
    });
  };

  const allOpen = openRooms.size === CLEANING_ROOMS.length;
  const toggleAllRooms = () => {
    setOpenRooms(allOpen ? new Set<ScopeRoomId>(["kitchen"]) : new Set(CLEANING_ROOMS.map((r) => r.id)));
  };

  const jumpToRoom = (event: MouseEvent<HTMLAnchorElement>, roomId: ScopeRoomId) => {
    event.preventDefault();
    setOpenRooms((current) => (current.has(roomId) ? current : new Set([...current, roomId])));
    const targetId = `${uid}-${roomId}`;
    window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });
    });
  };

  const toggleAddOn = (item: OptionalAddOn) => {
    if (!item.bookable || isAddOnIncluded(item, tier)) return;
    setSelectedAddOns((current) => {
      const next = { ...current };
      if (next[item.slug]) delete next[item.slug];
      else next[item.slug] = (item.variants?.[0]?.slug ?? item.slug) as BookingAddOnSlug;
      return next;
    });
  };

  const chooseVariant = (item: OptionalAddOn, slug: BookingAddOnSlug) => {
    setSelectedAddOns((current) => ({ ...current, [item.slug]: slug }));
  };

  const activeAddOnSlugs: BookingAddOnSlug[] = OPTIONAL_ADDONS.flatMap((item) => {
    const chosen = selectedAddOns[item.slug];
    if (!chosen || !item.bookable || isAddOnIncluded(item, tier)) return [];
    return [chosen];
  });

  const bookingBase = directBookingUrl || resolveDirectBookingUrl() || DEFAULT_DIRECT_BOOKING_URL;
  const ctaLabel = `Book ${meta.name} (${meta.priceLabel})${addOnLabel(activeAddOnSlugs.length)}`;
  const fallbackHref = buildScopeBookingHref({
    baseUrl: bookingBase,
    tier,
    addons: activeAddOnSlugs,
    city,
    sourcePage: pathname || "/",
  });

  const groups = getRoomGroupsForTier(tier);
  const roomHeadingLevel = isFull ? "h2" : "h3";
  const RoomHeading = roomHeadingLevel;
  const SectionHeading = roomHeadingLevel;

  const tierCount = TIER_TASK_COUNTS[tier];
  const deltaCount = TIER_DELTA_COUNTS[tier];

  const ctaClass = "ucc-cta-primary";
  const ctaInner = <span>{ctaLabel}</span>;
  const fallbackAnchor = (
    <a href={fallbackHref} className={ctaClass} data-cta-location={`checklist_${variant}`}>
      {ctaInner}
    </a>
  );
  const bookingCta = hydrated ? (
    <Suspense fallback={fallbackAnchor}>
      <BookingPortalLink
        baseUrl={bookingBase}
        service={CANONICAL_SERVICE_LABELS[tier]}
        city={city}
        addons={activeAddOnSlugs}
        sourcePage={pathname || "/"}
        ctaLocation={`checklist_${variant}`}
        label={ctaInner}
        showIcon={false}
        className={ctaClass}
      />
    </Suspense>
  ) : (
    fallbackAnchor
  );

  /* ----------------------------- Tier switcher ---------------------------- */
  const tierSwitcher = lockTier ? null : (
    <div className={`ucc-bar${isFull ? " is-sticky" : ""}`}>
      <div className="ucc-seg" role="radiogroup" aria-label="Cleaning service">
        {SCOPE_TIERS.map((key, index) => {
          const item = SCOPE_TIER_META[key];
          const selected = key === tier;
          return (
            <button
              key={key}
              ref={(el) => {
                tierRefs.current[index] = el;
              }}
              type="button"
              role="radio"
              aria-checked={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => selectTier(key)}
              onKeyDown={(event) => handleTierKeyDown(event, index)}
              className={`ucc-seg-option${selected ? " is-active" : ""}`}
            >
              <span className="ucc-seg-name">{item.name}</span>
              <span className="ucc-seg-price">{item.priceLabel}</span>
            </button>
          );
        })}
      </div>
    </div>
  );

  /* ------------------------------- Preview ------------------------------- */
  if (isPreview) {
    return (
      <div className="ucc" data-variant="preview" data-testid="unified-cleaning-checklist">
        {tierSwitcher}
        <p className="ucc-summary-line" aria-live="polite">
          <strong>
            {tierCount} of {CHECKLIST_POINT_TOTAL} tasks
          </strong>{" "}
          on every {meta.name} visit. {meta.fit}
        </p>
        <div className="ucc-preview-grid">
          {groups.map((group) => {
            const shown = group.tasks.slice(0, 3);
            const remaining = group.tasks.length - shown.length;
            return (
              <div key={group.room.id} className="ucc-preview-room">
                <div className="ucc-preview-head">
                  <h3>{group.room.name}</h3>
                  <span className="ucc-count">{group.tasks.length} tasks</span>
                </div>
                <ul className="ucc-preview-list">
                  {shown.map((task) => (
                    <li key={task.id}>
                      <IconCheck className="ucc-icon ucc-icon-check" />
                      <span>{task.text}</span>
                    </li>
                  ))}
                </ul>
                {remaining > 0 ? <p className="ucc-preview-more">{remaining} more in this room</p> : null}
              </div>
            );
          })}
        </div>
        {withAddOns ? renderAddOnBuilder() : null}
        {withBoundaries ? renderBoundaries() : null}
        <div className="ucc-cta-row">
          {bookingCta}
          <Link href={`/checklist?service=${meta.slug}`} className="ucc-cta-secondary">
            See all {CHECKLIST_POINT_TOTAL} points room by room
          </Link>
        </div>
      </div>
    );
  }

  /* ------------------------------ Add-on builder ------------------------- */
  function renderAddOnBuilder() {
    return (
      <section className="ucc-addons" aria-labelledby={`${uid}-addons-title`}>
        <div className="ucc-section-head">
          <SectionHeading id={`${uid}-addons-title`} className="ucc-section-title">
            Optional add-ons
          </SectionHeading>
          <p className="ucc-section-note">Not counted in the {CHECKLIST_POINT_TOTAL} points. Tap to add.</p>
        </div>
        <ul className="ucc-addon-grid">
          {OPTIONAL_ADDONS.map((item) => {
            const included = isAddOnIncluded(item, tier);
            const chosen = selectedAddOns[item.slug];
            const selected = Boolean(chosen) && !included && item.bookable;
            const chosenVariant = item.variants?.find((v) => v.slug === chosen);
            const price = included
              ? "Included $0"
              : chosenVariant
                ? chosenVariant.priceLabel
                : item.priceLabel;
            const inputId = `${uid}-addon-${item.slug}`;
            const interactive = item.bookable && !included;
            return (
              <li
                key={item.slug}
                className={`ucc-addon${selected ? " is-selected" : ""}${included ? " is-included" : ""}${
                  interactive ? "" : " is-static"
                }`}
              >
                {interactive ? (
                  <input
                    id={inputId}
                    type="checkbox"
                    className="ucc-addon-input"
                    checked={selected}
                    onChange={() => toggleAddOn(item)}
                  />
                ) : null}
                <label htmlFor={interactive ? inputId : undefined} className="ucc-addon-main">
                  <span className="ucc-addon-mark" aria-hidden="true">
                    {included || selected ? <IconCheck /> : interactive ? <IconPlus /> : <IconMinus />}
                  </span>
                  <span className="ucc-addon-text">
                    <span className="ucc-addon-row">
                      <span className="ucc-addon-name">{item.name}</span>
                      <span className="ucc-addon-price">{price}</span>
                    </span>
                    <span className="ucc-addon-detail">
                      {included && item.includedDetail ? item.includedDetail : item.detail}
                    </span>
                  </span>
                </label>
                {selected && item.variants ? (
                  <div className="ucc-addon-variants" role="radiogroup" aria-label={`${item.name} option`}>
                    {item.variants.map((option) => (
                      <label
                        key={option.slug}
                        className={`ucc-variant${chosen === option.slug ? " is-active" : ""}`}
                      >
                        <input
                          type="radio"
                          name={`${uid}-${item.slug}-variant`}
                          value={option.slug}
                          checked={chosen === option.slug}
                          onChange={() => chooseVariant(item, option.slug)}
                        />
                        <span>{option.label}</span>
                        <span className="ucc-variant-price">{option.priceLabel}</span>
                      </label>
                    ))}
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      </section>
    );
  }

  /* ------------------------------ Boundaries ----------------------------- */
  function renderBoundaries() {
    return (
      <div className="ucc-boundaries">
        <p className="ucc-boundaries-title">Not part of any visit</p>
        <ul>
          {SCOPE_BOUNDARIES.map((item) => (
            <li key={item}>
              <IconMinus className="ucc-icon ucc-icon-muted" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  /* ---------------------------- Compare matrix --------------------------- */
  const compareMatrix = (
    <div className="ucc-compare" role="region" aria-label="Compare all 3 services" tabIndex={0}>
      <table className="ucc-compare-table">
        <caption className="ucc-sr">
          Every checklist task across Standard, Deep, and Move-Out cleaning
        </caption>
        <thead>
          <tr>
            <th scope="col">Task</th>
            {SCOPE_TIERS.map((key) => (
              <th key={key} scope="col" className={key === tier ? "is-current" : undefined}>
                <span className="ucc-compare-tier">{SCOPE_TIER_META[key].name}</span>
                <span className="ucc-compare-price">
                  {SCOPE_TIER_META[key].priceLabel} · {TIER_TASK_COUNTS[key]} tasks
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {CLEANING_ROOMS.map((room) => (
            <Fragment key={room.id}>
              <tr className="ucc-compare-room">
                <th scope="colgroup" colSpan={4}>
                  {room.name}
                </th>
              </tr>
              {room.tasks.map((task) => (
                <tr key={task.id}>
                  <th scope="row">{task.compareLabel ?? task.text}</th>
                  {SCOPE_TIERS.map((key) => {
                    const included = getTaskText(task, key) !== null;
                    const note = task.notes?.[key];
                    return (
                      <td key={key} className={key === tier ? "is-current" : undefined}>
                        {included ? (
                          <span className="ucc-compare-cell is-in">
                            <IconCheck />
                            {note ? <span>{note}</span> : <span className="ucc-sr">Included</span>}
                          </span>
                        ) : (
                          <span className="ucc-compare-cell is-out">
                            <IconMinus />
                            <span className="ucc-sr">Not included</span>
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );

  /* ------------------------------ Full / service ------------------------- */
  return (
    <div
      className="ucc"
      data-variant={variant}
      data-tier={tier}
      data-testid="unified-cleaning-checklist"
    >
      {tierSwitcher}

      <div className="ucc-summary">
        <div className="ucc-summary-copy" aria-live="polite">
          <p className="ucc-summary-count">
            <span className="ucc-summary-number">{showDelta ? deltaCount : tierCount}</span>
            <span>
              {showDelta
                ? `tasks ${meta.name} adds or upgrades`
                : `of ${CHECKLIST_POINT_TOTAL} tasks on every ${meta.name} visit`}
            </span>
          </p>
          <p className="ucc-summary-fit">{meta.fit}</p>
        </div>

        <div className="ucc-summary-controls">
          {tier !== "STANDARD" && !compareActive ? (
            <div className="ucc-filter" role="group" aria-label="Task filter">
              <button
                type="button"
                aria-pressed={!deltaOnly}
                className={`ucc-filter-option${!deltaOnly ? " is-active" : ""}`}
                onClick={() => setDeltaOnly(false)}
              >
                All {tierCount} {meta.name} tasks
              </button>
              <button
                type="button"
                aria-pressed={deltaOnly}
                className={`ucc-filter-option${deltaOnly ? " is-active" : ""}`}
                onClick={() => setDeltaOnly(true)}
              >
                Only what {meta.name} adds ({deltaCount})
              </button>
            </div>
          ) : null}

          {isFull ? (
            <div className="ucc-view" role="group" aria-label="Checklist layout">
              <button
                type="button"
                aria-pressed={view === "rooms"}
                className={`ucc-view-option${view === "rooms" ? " is-active" : ""}`}
                onClick={() => setView("rooms")}
              >
                Room view
              </button>
              <button
                type="button"
                aria-pressed={view === "compare"}
                className={`ucc-view-option${view === "compare" ? " is-active" : ""}`}
                onClick={() => setView("compare")}
              >
                Compare all 3
              </button>
            </div>
          ) : null}
        </div>
      </div>

      {compareActive ? (
        compareMatrix
      ) : (
        <>
          <nav className="ucc-chips" aria-label="Jump to a room">
            {groups.map((group) => (
              <a
                key={group.room.id}
                href={`#${uid}-${group.room.id}`}
                className="ucc-chip"
                onClick={(event) => jumpToRoom(event, group.room.id)}
              >
                {group.room.chipLabel}
              </a>
            ))}
          </nav>

          <div className="ucc-rooms">
            {groups.map((group) => {
              const tasks = showDelta ? group.tasks.filter((t) => t.change !== "base") : group.tasks;
              const open = isDesktop || openRooms.has(group.room.id);
              const panelId = `${uid}-${group.room.id}-panel`;
              const countLabel = showDelta
                ? `${tasks.length} ${tasks.length === 1 ? "change" : "changes"}`
                : `${tasks.length} tasks`;
              return (
                <section
                  key={group.room.id}
                  id={`${uid}-${group.room.id}`}
                  className={`ucc-room${open ? " is-open" : ""}`}
                  aria-label={group.room.name}
                >
                  <RoomHeading className="ucc-room-heading">
                    {isDesktop ? (
                      <span className="ucc-room-toggle is-static">
                        <span className="ucc-room-name">{group.room.name}</span>
                        <span className="ucc-count">{countLabel}</span>
                      </span>
                    ) : (
                      <button
                        type="button"
                        className="ucc-room-toggle"
                        aria-expanded={open}
                        aria-controls={panelId}
                        onClick={() => toggleRoom(group.room.id)}
                      >
                        <span className="ucc-room-name">{group.room.name}</span>
                        <span className="ucc-count">{countLabel}</span>
                        <IconChevron />
                      </button>
                    )}
                  </RoomHeading>
                  <div id={panelId} className="ucc-panel">
                    <div className="ucc-panel-inner">
                      {tasks.length === 0 ? (
                        <p className="ucc-empty">
                          {meta.name} keeps this room the same as{" "}
                          {SCOPE_TIER_META[SCOPE_TIERS[tierOrderIndex(tier) - 1] ?? "STANDARD"].name}.
                        </p>
                      ) : (
                        <ul className="ucc-tasks">
                          {tasks.map((task) => {
                            const badge = changeBadge(task);
                            return (
                              <li
                                key={task.id}
                                className={`ucc-task${badge ? ` is-${badge.tone}` : ""}`}
                              >
                                <IconCheck className="ucc-icon ucc-icon-check" />
                                <span className="ucc-task-body">
                                  <span className="ucc-task-text">{task.text}</span>
                                  {badge ? (
                                    <span className={`ucc-badge is-${badge.tone}`}>{badge.label}</span>
                                  ) : null}
                                  {showDelta && task.previousText ? (
                                    <span className="ucc-task-prev">
                                      {SCOPE_TIER_META[SCOPE_TIERS[tierOrderIndex(tier) - 1] ?? "STANDARD"].name}:{" "}
                                      {task.previousText}
                                    </span>
                                  ) : null}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  </div>
                </section>
              );
            })}
          </div>

          <button type="button" className="ucc-expand-all" onClick={toggleAllRooms}>
            {allOpen ? "Collapse rooms" : `Expand all ${CLEANING_ROOMS.length} rooms`}
          </button>
        </>
      )}

      {withAddOns ? renderAddOnBuilder() : null}
      {withBoundaries ? renderBoundaries() : null}

      <div className="ucc-cta-row">
        {bookingCta}
        {isFull ? (
          <p className="ucc-cta-note">$0 due today. Free cancel or reschedule up to 24 hours before.</p>
        ) : (
          <Link href={`/checklist?service=${meta.slug}`} className="ucc-cta-secondary">
            Compare all {CHECKLIST_POINT_TOTAL} points side by side
          </Link>
        )}
      </div>
    </div>
  );
}

export default UnifiedCleaningChecklist;
