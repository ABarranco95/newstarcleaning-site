"use client";

import { useEffect, useState, type RefObject } from "react";
import Icon from "@/components/Icon";
import { business } from "@/lib/business";

type PaidQuoteStickyCTAProps = {
  formRef?: RefObject<HTMLElement | null>;
  isSubmitting?: boolean;
  label: string;
  onClick?: () => void;
  onCallClick?: () => void;
  href?: string;
  activeStep?: number;
  bookingAvailable?: boolean;
};

function sanitizeStickyLabel(value: string): string {
  return value.replace(/\s*(?:\u2192|\u2197|->)\s*$/g, "").trim();
}

export default function PaidQuoteStickyCTA({
  formRef,
  isSubmitting = false,
  label,
  onClick,
  onCallClick,
  href,
  activeStep,
  bookingAvailable = false,
}: PaidQuoteStickyCTAProps) {
  const [actionInView, setActionInView] = useState(false);

  useEffect(() => {
    const form = formRef?.current;
    const scope = activeStep ? form?.querySelector(`[data-quote-step="${activeStep}"]`) : form;
    const actions = scope?.querySelectorAll<HTMLElement>(
      'button[type="submit"], [data-paid-booking] button, [data-quote-next], .fresno-calc-cta',
    );
    if (!actions?.length || typeof IntersectionObserver === "undefined") return;
    const visibility = new Map<Element, boolean>();
    const syncInitial = () => {
      const vh = window.innerHeight || 0;
      let anyVisible = false;
      actions.forEach((action) => {
        const rect = action.getBoundingClientRect();
        const visible = rect.height > 0 && rect.top < vh + 120 && rect.bottom > 0;
        visibility.set(action, visible);
        if (visible) anyVisible = true;
      });
      setActionInView(anyVisible);
    };
    syncInitial();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) visibility.set(entry.target, entry.isIntersecting);
        setActionInView([...visibility.values()].some(Boolean));
      },
      {
        rootMargin: "0px 0px 120px 0px",
      },
    );
    actions.forEach((action) => observer.observe(action));
    return () => observer.disconnect();
  }, [formRef, activeStep, bookingAvailable]);

  // While someone is typing in a field, the mobile keyboard is up and a fixed
  // dock would cover the active input, so step aside until they leave the field.
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const viewport = window.visualViewport;
    const update = () => {
      const active = document.activeElement;
      const inForm = formRef?.current ? formRef.current.contains(active) : true;
      const editingField = Boolean(
        inForm &&
          active?.matches(
            "input:not([type=checkbox]):not([type=radio]), select, textarea, [contenteditable='true']",
          ),
      );
      const keyboardOpen = Boolean(viewport && window.innerHeight - viewport.height > 150);
      setTyping(editingField || keyboardOpen);
    };
    update();
    document.addEventListener("focusin", update);
    document.addEventListener("focusout", update);
    viewport?.addEventListener("resize", update);
    viewport?.addEventListener("scroll", update);
    return () => {
      document.removeEventListener("focusin", update);
      document.removeEventListener("focusout", update);
      viewport?.removeEventListener("resize", update);
      viewport?.removeEventListener("scroll", update);
    };
  }, [formRef]);

  if (isSubmitting || typing) return null;

  const cleanLabel = sanitizeStickyLabel(label) || "See price & book";

  return (
    <div
      data-sticky-paid
      data-action-in-view={actionInView ? "true" : undefined}
      hidden={actionInView}
      role="region"
      aria-label="Quick contact and booking actions"
      className="paid-sticky-cta fixed inset-x-0 bottom-0 z-50 border-t border-hairline bg-paper data-[action-in-view=true]:hidden md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center gap-2">
        <a
          href={business.phoneHref}
          onClick={onCallClick}
          aria-label={`Call ${business.phoneDisplay}`}
          data-phone-location="paid_sticky_contact"
          className="inline-flex h-12 min-w-[44px] shrink-0 items-center justify-center gap-1.5 rounded-[10px] border border-navy bg-paper px-3 text-[14px] font-bold text-navy transition-colors hover:bg-band active:scale-[0.985]"
        >
          <Icon name="phone" className="h-[18px] w-[18px]" />
          <span>Call</span>
        </a>
        <a
          href={business.phoneHref.replace("tel:", "sms:")}
          aria-label={`Text ${business.phoneDisplay}`}
          data-phone-location="paid_sticky_contact"
          className="inline-flex h-12 min-w-[44px] shrink-0 items-center justify-center gap-1.5 rounded-[10px] border border-navy bg-paper px-3 text-[14px] font-bold text-navy transition-colors hover:bg-band active:scale-[0.985]"
        >
          <Icon name="message" className="h-[18px] w-[18px]" />
          <span>Text</span>
        </a>
        {href ? (
          <a
            href={href}
            onClick={onClick}
            data-cta-location="sticky_paid"
            data-sticky-mode={bookingAvailable ? "book" : "quote"}
            className="inline-flex h-12 min-w-[44px] flex-1 cursor-pointer items-center justify-center rounded-[10px] border border-gold bg-gold px-4 text-[16px] font-bold text-ink transition-colors hover:border-gold-hover hover:bg-gold-hover active:scale-[0.985]"
          >
            <span className="truncate">{cleanLabel}</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={onClick}
            data-cta-location="sticky_paid"
            data-sticky-mode={bookingAvailable ? "book" : "quote"}
            className="inline-flex h-12 min-w-[44px] flex-1 cursor-pointer items-center justify-center rounded-[10px] border border-gold bg-gold px-4 text-[16px] font-bold text-ink transition-colors hover:border-gold-hover hover:bg-gold-hover active:scale-[0.985]"
          >
            <span className="truncate">{cleanLabel}</span>
          </button>
        )}
      </div>
    </div>
  );
}
