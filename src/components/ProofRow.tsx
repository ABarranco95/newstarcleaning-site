import GoogleRating from "@/components/GoogleRating";
import Icon from "@/components/Icon";

interface ProofRowProps {
  tone: "dark" | "light";
}

export default function ProofRow({ tone }: ProofRowProps) {
  const isDark = tone === "dark";
  const dividerClass = isDark
    ? "hidden sm:inline-block h-3.5 w-px shrink-0 bg-on-dark-line"
    : "hidden sm:inline-block h-3.5 w-px shrink-0 bg-hairline";
  const itemClass = isDark
    ? "inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-bold leading-snug text-on-dark"
    : "inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-bold leading-snug text-ink";
  const iconClass = isDark
    ? "h-3.5 w-3.5 shrink-0 text-gold"
    : "h-3.5 w-3.5 shrink-0 text-navy";

  return (
    <div
      className={`ns-proof-row${isDark ? " ns-proof-row-dark" : ""} mt-2 sm:mt-3 max-w-full`}
      data-vector-trust-strip
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <GoogleRating onDark={isDark} />
        <span className={dividerClass} aria-hidden="true" />
        <span className={itemClass}>
          <Icon name="shield" className={iconClass} />
          <span>Liability Insured</span>
        </span>
        <span className={dividerClass} aria-hidden="true" />
        <span className={itemClass}>
          <Icon name="check" className={iconClass} />
          <span>24-Hr Re-Clean</span>
        </span>
      </div>
    </div>
  );
}
