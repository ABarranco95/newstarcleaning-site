import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import { luxuryBathPair } from "@/lib/realWorkPhotos";
import PaidOfferLandingTemplate from "../PaidOfferLandingTemplate";

const CANONICAL_URL = "https://newstarcleaning.com/lp/first-deep-20";
const TITLE = "20% Off Your First Clean in Fresno | New Star Cleaning";
const DESCRIPTION =
  "Get 20% off your first deep clean in Fresno, Clovis, and Madera. Send your home details for a firm flat-rate quote and pay only after cleaning.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  ...socialMetadata({ title: TITLE, description: DESCRIPTION, url: CANONICAL_URL }),
  alternates: { canonical: CANONICAL_URL },
  robots: { index: false, follow: false },
};

export default function FirstDeep20LandingPage() {
  return (
    <>
      <PaidOfferLandingTemplate
        route="/lp/first-deep-20"
        slug="first-deep-20"
        sourceTag="meta_paid_lp"
        mode="residential"
        h1="20% off your first clean in Fresno, Clovis & Madera"
        subhead="Showers, baseboards, vents, kitchens, and floors scrubbed by our insured local crews with all supplies and HEPA vacuums included."
        proofRow={[
          "Open Mon-Sat with flexible scheduling",
          "Nothing due today; pay only after cleaning",
        ]}
        lateCancelDisclosure="Nothing is due today when you request a quote. Free cancellation until 24 hours before your confirmed cleaning."
        primaryCtaLabel="Send Home Details for a Quote"
        defaultCalculatorTier="DEEP"
        lockService
        offerKey="first_deep_20"
        beforeAfterPair={luxuryBathPair}
        unabridgedReviewIds={["daumdatta", "daniel", "anmol-r", "kondor-m", "kayla-c", "nicholas-m"]}
        faqs={[
          {
            question: "How do I get my discounted quote?",
            answer:
              "Send your bedrooms, bathrooms, square footage, and current buildup above. I will call or text you from (559) 785-2822 shortly with a couple quick questions and include your first-clean discount in your firm rate.",
          },
          {
            question: "When is payment charged?",
            answer:
              "Nothing is charged today. Once you approve your quote and schedule a visit, a temporary card hold runs roughly 24 hours before arrival and captures only after your cleaning is completed. Free cancellation until 24 hours before.",
          },
          {
            question: "Do I have to sign up for a recurring contract?",
            answer:
              "No. Book a single clean with zero ongoing obligation, or set up weekly, bi-weekly, or monthly upkeep afterward if you want us back regularly.",
          },
        ]}
      />
    </>
  );
}
