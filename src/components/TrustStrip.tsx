const facts = [
  {
    token: "5-star rated",
    body: "Hundreds of happy clients across Fresno, Clovis, and Madera since 2020.",
  },
  {
    token: "Insured",
    body: "Liability insured, certificate of insurance (COI) available on request.",
  },
  {
    token: "24 hours",
    body: "Missed something in the agreed scope? Tell us within 24 hours and we come back at no charge.",
  },
  {
    token: "Locally owned",
    body: "Locally owned and operated in Fresno, CA.",
  },
];

// `links` is accepted for existing callers; the strip stays unboxed and link-free.
export default function TrustStrip({ className = "" }: { className?: string; links?: boolean }) {
  return (
    <section
      aria-label="Why homeowners choose New Star"
      className={`ns-trust ${className}`.trim()}
    >
      <ul className="ns-trust-list">
        {facts.map((fact) => (
          <li key={fact.token} className="ns-trust-item">
            <strong>{fact.token}</strong>
            <p>{fact.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
