"use client";

import { useEffect, useRef } from "react";
import { isPaidFormField, trackFunnelEvent, type FunnelEventName } from "@/lib/conversionTracking";

// sessionStorage keeps focus/completion/view counts unique across reloads and
// intent changes in the same tab. Memory is the fallback for blocked storage.
const seenEvents = new Set<string>();

function firstInSession(key: string): boolean {
  if (seenEvents.has(key)) return false;
  try {
    if (window.sessionStorage.getItem(`nsc_paid_dropoff:${key}`) === "1") return false;
    window.sessionStorage.setItem(`nsc_paid_dropoff:${key}`, "1");
  } catch {
    // Telemetry still works for this document without browser storage.
  }
  seenEvents.add(key);
  return true;
}

type FormControl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
type TrackedControlMatch = { control: FormControl; field: string };
type ExitSnapshot = { secondsOnPage: number; maxScrollPct: number; lastField: string };
type Visit = { startedAt: number; lastField: string; maxScrollPct: number; lastExit: ExitSnapshot | null };
type PaidPageContext = { service: string; city: string; intent: string; source?: string; page?: string };

function resolveControlFieldName(control: FormControl): string | undefined {
  if (control.name) {
    if (isPaidFormField(control.name)) return control.name;
    if (control.name === "homeSize") return "sqft";
    if (control.name === "zip") return "city";
  }
  const id = control.id || "";
  if (id.endsWith("-beds")) return "bedrooms";
  if (id.endsWith("-baths")) return "bathrooms";
  if (id.endsWith("-sqft")) return "sqft";
  if (id.endsWith("-zip")) return "city";
  return undefined;
}

function trackedControl(target: EventTarget | null): TrackedControlMatch | undefined {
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
  if (!target.closest("#booking-form form") && !target.closest("#lp-conversion-card")) return;
  if (target instanceof HTMLInputElement && target.type === "hidden") return;
  const field = resolveControlFieldName(target);
  if (!field) return;
  return { control: target, field };
}

function hasValidValue(control: FormControl): boolean {
  if (!control.validity.valid) return false;
  if (control instanceof HTMLInputElement && (control.type === "radio" || control.type === "checkbox")) {
    return control.checked;
  }
  if (control.name === "zip" || control.id.endsWith("-zip")) {
    return /^\d{5}$/.test(control.value.trim());
  }
  return Boolean(control.value.trim());
}

export function usePaidDropOffTracking({
  service,
  city,
  intent,
  source = "google-ads",
  page = "/google-ads",
}: PaidPageContext) {
  const visitRef = useRef<Visit | null>(null);

  useEffect(() => {
    const visit = (visitRef.current ||= {
      startedAt: performance.now(),
      lastField: "none",
      maxScrollPct: 0,
      lastExit: null,
    });
    const context = { source, page, service, city, intent };
    const scopedKey = (key: string) => `${intent}:${key}`;
    const emit = (
      name: FunnelEventName,
      details: {
        field?: string;
        section?: string;
        lastField?: string;
        maxScrollPct?: number;
        secondsOnPage?: number;
      },
    ) => {
      try {
        trackFunnelEvent(name, { ...context, ...details });
      } catch {
        // A broken tag must never affect focus, validation or submission.
      }
    };

    const recordFocus = (match: TrackedControlMatch) => {
      visit.lastField = match.field;
      if (firstInSession(scopedKey(`field_focus:${match.field}`))) {
        emit("field_focus", { field: match.field });
      }
    };

    const recordCompleteIfValid = (match: TrackedControlMatch) => {
      if (hasValidValue(match.control) && firstInSession(scopedKey(`field_complete:${match.field}`))) {
        emit("field_complete", { field: match.field });
      }
    };

    const onFocusIn = (event: FocusEvent) => {
      const match = trackedControl(event.target);
      if (!match) return;
      recordFocus(match);
    };

    const onChange = (event: Event) => {
      const match = trackedControl(event.target);
      if (!match) return;
      recordFocus(match);
      recordCompleteIfValid(match);
    };

    const onInput = (event: Event) => {
      const match = trackedControl(event.target);
      if (!match) return;
      recordFocus(match);
      const isDiscreteOrCalculatorControl =
        match.control instanceof HTMLSelectElement ||
        (match.control instanceof HTMLInputElement &&
          (match.control.type === "radio" ||
            match.control.type === "checkbox" ||
            match.control.name === "zip")) ||
        !match.control.closest("form");
      if (isDiscreteOrCalculatorControl) {
        recordCompleteIfValid(match);
      }
    };

    const onBlur = (event: FocusEvent) => {
      const match = trackedControl(event.target);
      if (!match) return;
      recordCompleteIfValid(match);
    };

    const updateScroll = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const percent = range > 0 ? Math.min(100, Math.max(0, (window.scrollY / range) * 100)) : 100;
      visit.maxScrollPct = Math.max(visit.maxScrollPct, percent);
    };

    const onExit = () => {
      updateScroll();
      const elapsed = Math.max(0, performance.now() - visit.startedAt);
      const secondsOnPage = Math.min(600, Math.max(0, Math.round(elapsed / 1000)));
      const maxScrollPct = Math.round(visit.maxScrollPct / 10) * 10;
      const lastField = visit.lastField;
      const prev = visit.lastExit;
      if (
        prev &&
        secondsOnPage - prev.secondsOnPage < 4 &&
        maxScrollPct <= prev.maxScrollPct &&
        lastField === prev.lastField
      ) {
        return;
      }
      visit.lastExit = { secondsOnPage, maxScrollPct, lastField };
      emit("page_exit", {
        lastField,
        maxScrollPct,
        secondsOnPage,
      });
    };

    const onVisibility = () => {
      if (document.visibilityState === "hidden") onExit();
    };

    // Reuse the current landing-page anchors across /google-ads and /lp/*.
    const sections: Array<readonly [string, Element | null]> = [
      ["hero", document.getElementById("paid-title")],
      ["form", document.getElementById("booking-form") || document.getElementById("lp-conversion-card")],
      ["scope", document.getElementById("paid-scope-summary-title")],
      ["comparison", document.getElementById("paid-comparison-title")],
      ["proof", document.getElementById("paid-proof-title")],
      ["reviews", document.getElementById("paid-reviews-title")],
      ["faq", document.getElementById("paid-faq-trigger-0")?.closest("section")?.querySelector("h2") || null],
      ["footer", document.getElementById("paid-footer")],
    ];
    const sectionNames = new Map(
      sections.flatMap(([name, element]) => (element ? [[element, name] as const] : [])),
    );
    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver((entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              const section = sectionNames.get(entry.target);
              if (section && firstInSession(scopedKey(`section_view:${section}`))) {
                emit("section_view", { section });
              }
              observer?.unobserve(entry.target);
            }
          });
    for (const element of sectionNames.keys()) observer?.observe(element);

    updateScroll();
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("change", onChange);
    document.addEventListener("input", onInput);
    document.addEventListener("blur", onBlur, true);
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    window.addEventListener("pagehide", onExit);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer?.disconnect();
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("change", onChange);
      document.removeEventListener("input", onInput);
      document.removeEventListener("blur", onBlur, true);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      window.removeEventListener("pagehide", onExit);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [service, city, intent, source, page]);
}
