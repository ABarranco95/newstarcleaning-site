"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { isPaidFormField, trackFunnelEvent } from "@/lib/conversionTracking";

type ExitSnapshot = {
  secondsOnPage: number;
  maxScrollPct: number;
  lastField: string;
};

export default function JourneyPageView() {
  const pathname = usePathname();
  useEffect(() => {
    // The paid landing already emits its richer variant-aware view and drop-off events.
    if (!pathname || pathname === "/google-ads") return;

    trackFunnelEvent("landing_view", { page: pathname });

    const startedAt = performance.now();
    let maxScrollPct = 0;
    let lastField = "none";
    let lastExit: ExitSnapshot | null = null;

    const updateScroll = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const percent = range > 0 ? Math.min(100, Math.max(0, (window.scrollY / range) * 100)) : 100;
      maxScrollPct = Math.max(maxScrollPct, percent);
    };

    const onFocus = (event: FocusEvent) => {
      const target = event.target;
      if (
        !(
          target instanceof HTMLInputElement ||
          target instanceof HTMLSelectElement ||
          target instanceof HTMLTextAreaElement
        )
      ) {
        return;
      }
      if (target.disabled || target.closest("[hidden], .hidden")) return;
      if (target instanceof HTMLInputElement && target.type === "hidden") return;
      if (isPaidFormField(target.name)) {
        lastField = target.name;
      }
    };

    const emitExit = () => {
      updateScroll();
      const elapsed = Math.max(0, performance.now() - startedAt);
      const secondsOnPage = Math.min(600, Math.max(0, Math.round(elapsed / 1000)));
      const roundedScrollPct = Math.round(maxScrollPct / 10) * 10;
      if (
        lastExit &&
        secondsOnPage - lastExit.secondsOnPage < 4 &&
        roundedScrollPct <= lastExit.maxScrollPct &&
        lastField === lastExit.lastField
      ) {
        return;
      }
      lastExit = { secondsOnPage, maxScrollPct: roundedScrollPct, lastField };
      try {
        trackFunnelEvent("page_exit", {
          page: pathname,
          lastField,
          maxScrollPct: roundedScrollPct,
          secondsOnPage,
        });
      } catch {
        // Telemetry must never interrupt navigation or unloading.
      }
    };

    const onVisibility = () => {
      if (document.visibilityState === "hidden") emitExit();
    };

    updateScroll();
    document.addEventListener("focus", onFocus, true);
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    window.addEventListener("pagehide", emitExit);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      emitExit();
      document.removeEventListener("focus", onFocus, true);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      window.removeEventListener("pagehide", emitExit);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [pathname]);
  return null;
}
