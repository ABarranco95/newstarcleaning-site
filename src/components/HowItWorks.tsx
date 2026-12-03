import { MarketCallOrText } from "@/components/MarketPhone";

interface HowItWorksProps {
  priceHref?: string;
  showFootnote?: boolean;
  actions?: boolean;
}

const steps = [
  {
    title: "See your price",
    body: "Pick the cleaning and your home size. The price comes from our booking system, not a guess.",
  },
  {
    title: "Book online",
    body: "Choose a day and time. A card on file holds the booking with $0 charged today. Free cancel or reschedule up to 24 hours before (50% after).",
  },
  {
    title: "We clean and you check",
    body: "If something in the agreed scope was missed, tell us within 24 hours and we come back at no charge.",
  },
];

export default function HowItWorks({
  priceHref = "#price",
  showFootnote = false,
  actions = true,
}: HowItWorksProps) {
  return (
    <section className="site-muted">
      <div className="ns-section">
        <div className="ns-section-head">
          <h2 className="ns-h2">How booking works</h2>
        </div>
        <ol className="home-steps">
          {steps.map((step, index) => (
            <li key={step.title}>
              <span className="home-step-number" aria-hidden="true">
                0{index + 1}
              </span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
        {showFootnote ? (
          <p className="ns-process-note">
            We place a hold for the visit total within 24 hours before the cleaning and charge it
            after the cleaning is finished. Free cancel or reschedule up to 24 hours before (50%
            after). Recurring residential service runs cleaning to cleaning with no contracts.
          </p>
        ) : null}
        {actions ? (
          <div className="site-actions">
            <a href={priceHref} className="home-button">
              See your price
            </a>
            <span>
              <MarketCallOrText
                prefix="or "
                location="how_it_works"
                className="home-text-link"
              />
            </span>
          </div>
        ) : null}
      </div>
    </section>
  );
}
