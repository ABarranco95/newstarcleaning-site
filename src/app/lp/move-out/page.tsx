import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import { moveoutKitchenPair } from "@/lib/realWorkPhotos";
import PaidOfferLandingTemplate from "../PaidOfferLandingTemplate";

const CANONICAL_URL = "https://newstarcleaning.com/lp/move-out";
const TITLE = "Empty-Home Move-Out Cleaning Fresno | New Star Cleaning";
const DESCRIPTION =
  "Empty-home move-in and move-out cleaning in Fresno, Clovis, and Madera. Empty cabinets, drawers, and closets wiped inside. Send your home details for a firm flat-rate quote.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  ...socialMetadata({ title: TITLE, description: DESCRIPTION, url: CANONICAL_URL }),
  alternates: { canonical: CANONICAL_URL },
  robots: { index: false, follow: false },
};

export default function MoveOutLandingPage() {
  return (
    <>
      <PaidOfferLandingTemplate
        route="/lp/move-out"
        slug="move-out"
        sourceTag="paid_move_out_lp"
        mode="residential"
        h1="Empty-home move-out cleaning in Fresno, Clovis & Madera"
        subhead="Vacant-home cleaning for houses, apartments, and escrow closings with kitchens, bathrooms, baseboards, floors, and cleared cabinets wiped inside."
        proofRow={[
          "Cleared cabinets, drawers, and closets included",
          "Open Mon-Sat with flexible scheduling",
          "Nothing due today; pay only after cleaning",
        ]}
        lateCancelDisclosure="Nothing is due today when you request a quote. Free cancellation until 24 hours before your confirmed cleaning."
        primaryCtaLabel="Send Home Details for a Quote"
        defaultCalculatorTier="MOVE_OUT"
        lockService
        beforeAfterPair={moveoutKitchenPair}
        unabridgedReviewIds={["daviana-j", "joseph-b", "merle-f", "daumdatta", "daniel", "nicholas-m"]}
        faqs={[
          {
            question: "What is included in the empty-home move-out clean?",
            answer:
              "Full kitchen and bathroom scrubbing, baseboards, door frames, vents, reachable fans, light blind dusting, edge-to-edge floors, plus wiping inside all cleared cabinets, drawers, vanities, and closets.",
          },
          {
            question: "Can I add inside the oven, fridge, or carpet shampooing for a lease inspection?",
            answer:
              "Yes. Note inside oven (cool and empty), empty refrigerator, reachable interior windows and tracks, or carpet shampooing in your form note and we will include it in your firm flat-rate quote.",
          },
          {
            question: "What if an item on our agreed scope is missed before walkthrough?",
            answer:
              "Report any missed item from the confirmed checklist within 24 hours of completion and our crew returns to fix it at no charge. Landlord deposit decisions remain separate from cleaning.",
          },
        ]}
      />
    </>
  );
}
