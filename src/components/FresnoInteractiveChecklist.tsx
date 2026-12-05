"use client";

import UnifiedCleaningChecklist from "@/components/UnifiedCleaningChecklist";

/**
 * Compatibility wrapper. The /checklist experience now lives in
 * UnifiedCleaningChecklist; any stray import of this component renders the
 * same canonical 40-point checklist.
 */
export default function FresnoInteractiveChecklist() {
  return <UnifiedCleaningChecklist variant="full" />;
}
