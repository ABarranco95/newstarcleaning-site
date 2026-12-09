import GoogleRating from "@/components/GoogleRating";
import Icon from "@/components/Icon";

interface ProofRowProps {
  tone: "dark" | "light";
}

export default function ProofRow({ tone }: ProofRowProps) {
  const isDark = tone === "dark";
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
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <GoogleRating onDark={isDark} />
        <span className={itemClass}>
          <Icon name="shield" className={iconClass} />
          <span>Liability Insured</span>
        </span>
        <span className={itemClass}>
          <Icon name="check" className={iconClass} />
          <span>24-Hr Re-Clean</span>
        </span>
      </div>
    </div>
  );
}
