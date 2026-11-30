"use client";

import { useEffect, useState, type RefObject } from "react";
import Icon from "@/components/Icon";
import { business } from "@/lib/business";

type PaidQuoteStickyCTAProps = {
  formRef: RefObject<HTMLElement | null>;
  isSubmitting: boolean;
  label: string;
  onClick: () => void;
  activeStep?: number;
  bookingAvailable?: boolean;
};

export default function PaidQuoteStickyCTA({
  formRef,
  isSubmitting,
  label,
  onClick,
  activeStep,
  bookingAvailable = false,
}: PaidQuoteStickyCTAProps) {
  const [actionInView, setActionInView] = useState(false);

  useEffect(() => {
    const form = formRef.current;
    const scope = activeStep ? form?.querySelector(`[data-quote-step="${activeStep}"]`) : form;
    const actions = scope?.querySelectorAll<HTMLButtonElement>(
      'button[type="submit"], [data-paid-booking] button, [data-quote-next]',
    );
    if (!actions?.length) return;
    const visibility = new Map<Element, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) visibility.set(entry.target, entry.isIntersecting);
        setActionInView([...visibility.values()].some(Boolean));
      },
      {
        // Step aside before either in-form action reaches the fixed bar.
        rootMargin: "0px 0px 120px 0px",
      },
    );
    actions.forEach((action) => observer.observe(action));
    return () => observer.disconnect();
  }, [formRef, activeStep, bookingAvailable]);

  // While someone is typing, the phone keyboard is up and a fixed bar would
  // sit on top of the field they're filling, so step aside until they leave.
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const viewport = window.visualViewport;
    const update = () =>
      setTyping(
        Boolean(
          form.contains(document.activeElement) &&
            document.activeElement?.matches("input:not([type=checkbox]):not([type=radio]), select, textarea"),
        ) || Boolean(viewport && window.innerHeight - viewport.height > 150),
      );
    update();
    document.addEventListener("focusin", update);
    document.addEventListener("focusout", update);
    viewport?.addEventListener("resize", update);
    return () => {
      document.removeEventListener("focusin", update);
      document.removeEventListener("focusout", update);
      viewport?.removeEventListener("resize", update);
    };
  }, [formRef]);

  if (actionInView || isSubmitting || typing) return null;

  return (
    <div
      data-sticky-paid
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#e2e8f0]/90 bg-white/92 px-4 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom,0px))] shadow-[0_-10px_28px_-14px_rgb(15_28_46/16%)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <a
          href={business.phoneHref}
          aria-label={`Call ${business.phoneDisplay}`}
          title={`Call ${business.phoneDisplay}`}
          data-phone-location="paid_sticky_contact"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border border-[#d6e0ec] bg-[#f4f7fb] text-primary transition-all hover:border-primary/40 hover:bg-[#eaf0f8] active:scale-[0.97]"
        >
          <Icon name="phone" className="h-[19px] w-[19px]" />
          <span className="ns-sr">Call {business.phoneDisplay}</span>
        </a>
        <a
          href={business.phoneHref.replace("tel:", "sms:")}
          aria-label={`Text ${business.phoneDisplay}`}
          title={`Text ${business.phoneDisplay}`}
          data-phone-location="paid_sticky_contact"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border border-[#d6e0ec] bg-[#f4f7fb] text-primary transition-all hover:border-primary/40 hover:bg-[#eaf0f8] active:scale-[0.97]"
        >
          <Icon name="message" className="h-[19px] w-[19px]" />
          <span className="ns-sr">Text {business.phoneDisplay}</span>
        </a>
        <button
          type="button"
          onClick={onClick}
          data-cta-location="sticky_paid"
          data-sticky-mode={bookingAvailable ? "book" : "quote"}
          className="flex h-12 min-w-0 flex-1 cursor-pointer items-center justify-center rounded-[14px] bg-primary px-4 text-[15px] font-bold tracking-[-0.01em] text-white shadow-[0_4px_14px_-4px_rgb(18_50_91/45%)] transition-all hover:bg-primary-light active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span className="truncate">{label}</span>
        </button>
      </div>
    </div>
  );
}
