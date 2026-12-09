import { MarketCallOrText } from "@/components/MarketPhone";

interface HowItWorksProps {
  priceHref?: string;
  showFootnote?: boolean;
  actions?: boolean;
}

const steps = [
  {
    title: "See your price",
    body: "Pick the cleaning tier and your home size. The price comes straight from our booking system before you enter a card.",
  },
  {
    title: "Book online",
    body: "Choose an open day and arrival window. A card on file holds the booking, and $0 is charged when you book.",
  },
  {
    title: "We clean, you inspect",
    body: "Our crew brings all cleaning supplies and equipment. If something in the agreed scope was missed, tell us within 24 hours and we return at no charge.",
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
          <h2 className="ns-h2">Upfront pricing in three steps</h2>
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
            after the cleaning is finished. Free cancellation until 24 hours before your arrival
            window; inside 24 hours, 50% of that visit is charged. Recurring service is month to
            month.
          </p>
        ) : null}
        {actions ? (
          <div className="site-actions">
            <a href={priceHref} className="home-button">
              See your price
            </a>
            <span>
              <MarketCallOrText prefix="or " location="how_it_works" className="home-text-link" />
            </span>
          </div>
        ) : null}
      </div>
    </section>
  );
}
