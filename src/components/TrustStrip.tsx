import Icon, { type IconName } from "@/components/Icon";

const facts: ReadonlyArray<{ icon: IconName; token: string; body: string }> = [
  {
    icon: "pin",
    token: "Locally owned",
    body: "Locally owned and operated in Fresno, CA since 2020.",
  },
  {
    icon: "shield",
    token: "24-hour re-clean",
    body: "Missed something in the agreed scope? Tell us within 24 hours and we come back at no charge.",
  },
  {
    icon: "supplies",
    token: "Supplies included",
    body: "Crews bring all professional supplies, cloths, and HEPA vacuums.",
  },
  {
    icon: "calendar",
    token: "No contract",
    body: "Pay per cleaning. Nothing is charged when you book.",
  },
];

// `links` is accepted for existing callers; the strip no longer links out.
export default function TrustStrip({ className = "" }: { className?: string; links?: boolean }) {
  return (
    <section aria-label="Why homeowners choose New Star" className={`ns-trust ${className}`.trim()}>
      <ul className="ns-trust-list">
        {facts.map((fact) => (
          <li key={fact.token} className="ns-trust-item">
            <span className="ns-trust-badge" aria-hidden="true">
              <Icon name={fact.icon} />
            </span>
            <div className="ns-trust-copy">
              <strong>{fact.token}</strong>
              <p>{fact.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
