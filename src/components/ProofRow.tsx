import GoogleRating from "@/components/GoogleRating";
import Icon from "@/components/Icon";

interface ProofRowProps {
  tone: "dark" | "light";
  commercial?: boolean;
}

export default function ProofRow({ tone, commercial = false }: ProofRowProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={`ns-proof-row${isDark ? " ns-proof-row-dark" : ""}`}
      data-vector-trust-strip
    >
      <div className="ns-trust-strip">
        <GoogleRating onDark={isDark} showClientProof />
        <span className="ns-trust-pill">
          <Icon name="shield" className="ns-trust-icon" />
          <span>Liability insured, COI available on request</span>
        </span>
        <span className="ns-trust-pill">
          <Icon name="check" className="ns-trust-icon" />
          <span>{commercial ? "Month-to-month, no long contracts" : "24-hour make-it-right"}</span>
        </span>
      </div>
    </div>
  );
}
