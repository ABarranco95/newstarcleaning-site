"use client";

import UnifiedCleaningChecklist from "@/components/UnifiedCleaningChecklist";
import {
  SCOPE_TIER_META,
  TIER_TASK_COUNTS,
  type ScopeTier as CanonicalScopeTier,
} from "@/lib/cleaningScope";

/**
 * Compatibility wrapper around UnifiedCleaningChecklist (variant="service").
 * Existing callers (/book-now, service pages, paid landing) keep their props;
 * the tier switcher is always unlocked so visitors can compare up or down.
 */

export type ScopeTier = CanonicalScopeTier;
export type ScopeRoomKey = "kitchen" | "bathrooms" | "living" | "addons";

export interface InteractiveScopeExplorerProps {
  defaultTier?: ScopeTier;
  /** Kept for API compatibility; the tier switcher is never locked. */
  lockTier?: boolean;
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

export const SCOPE_TIER_OPTIONS: ReadonlyArray<TierOption> = [
  {
    key: "STANDARD",
    name: "Standard",
    shortName: "Standard",
    priceTag: `from $${SCOPE_TIER_META.STANDARD.floor}`,
    fullLabel: `Standard from $${SCOPE_TIER_META.STANDARD.floor}`,
    summary: `${TIER_TASK_COUNTS.STANDARD} tasks across kitchens, bathrooms, reachable dusting, and every floor. Supplies included.`,
  },
  {
    key: "DEEP",
    name: "Deep Clean",
    shortName: "Deep",
    priceTag: `from $${SCOPE_TIER_META.DEEP.floor}`,
    fullLabel: `Deep Clean from $${SCOPE_TIER_META.DEEP.floor}`,
    summary: `${TIER_TASK_COUNTS.DEEP} tasks, including hand-wiped baseboards, door frames, switch plates, vents, ceiling fans, and shower-glass mineral descaling.`,
  },
  {
    key: "MOVE_OUT",
    name: "Empty Move-Out",
    shortName: "Move-Out",
    priceTag: `from $${SCOPE_TIER_META.MOVE_OUT.floor}`,
    fullLabel: `Empty Move-Out from $${SCOPE_TIER_META.MOVE_OUT.floor}`,
    summary: `All ${TIER_TASK_COUNTS.MOVE_OUT} checklist tasks, including inside empty cabinets, drawers, closets, and blinds.`,
  },
];

export const SCOPE_ROOM_TABS: ReadonlyArray<{ key: ScopeRoomKey; label: string; mobileLabel: string }> = [
  { key: "kitchen", label: "Kitchen", mobileLabel: "Kitchen" },
  { key: "bathrooms", label: "Bathrooms", mobileLabel: "Bathrooms" },
  { key: "living", label: "Bedrooms & Living", mobileLabel: "Living" },
  { key: "addons", label: "Optional Add-Ons", mobileLabel: "Add-Ons" },
];

export default function InteractiveScopeExplorer({
  defaultTier,
  lockTier = false,
  compact = false,
  id,
}: InteractiveScopeExplorerProps) {
  return (
    <div id={id} data-testid="interactive-scope-explorer">
      <UnifiedCleaningChecklist
        variant="service"
        initialTier={defaultTier}
        lockTier={lockTier}
        showAddOnBuilder={!compact}
      />
    </div>
  );
}
