import GoogleRating from "@/components/GoogleRating";
import Icon from "@/components/Icon";

interface ProofRowProps {
  tone: "dark" | "light";
}

export default function ProofRow({ tone }: ProofRowProps) {
  const isDark = tone === "dark";

  return (
    <div className={`ns-proof-row${isDark ? " ns-proof-row-dark" : ""}`} data-vector-trust-strip>
      <div className="ns-trust-strip">
        <GoogleRating onDark={isDark} />
        <span className="ns-trust-divider" aria-hidden="true" />
        <span className="ns-trust-item-inline">
          <Icon name="shield" className="ns-trust-icon" />
          <span>Liability Insured</span>
        </span>
        <span className="ns-trust-divider" aria-hidden="true" />
        <span className="ns-trust-item-inline">
          <Icon name="check" className="ns-trust-icon" />
          <span>24-Hr Re-Clean</span>
        </span>
      </div>
    </div>
  );
}
