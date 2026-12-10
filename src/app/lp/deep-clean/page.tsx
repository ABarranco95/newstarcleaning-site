import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import { showerPanPair } from "@/lib/realWorkPhotos";
import PaidOfferLandingTemplate from "../PaidOfferLandingTemplate";

const CANONICAL_URL = "https://newstarcleaning.com/lp/deep-clean";
const TITLE = "Deep House Cleaning in Fresno | New Star Cleaning";
const DESCRIPTION =
  "Detailed one-time and first-visit deep house cleaning in Fresno, Clovis, and Madera. Baseboards, showers, vents, and floors. Send your home details for a firm flat-rate quote.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  ...socialMetadata({ title: TITLE, description: DESCRIPTION, url: CANONICAL_URL }),
  alternates: { canonical: CANONICAL_URL },
  robots: { index: false, follow: false },
};

export default function DeepCleanLandingPage() {
  return (
    <>
      <PaidOfferLandingTemplate
        route="/lp/deep-clean"
        slug="deep-clean"
        sourceTag="paid_deep_clean_lp"
        mode="residential"
        h1="Deep house cleaning in Fresno, Clovis & Madera"
        subhead="Mineral-spotted shower glass, baseboards, door frames, vents, kitchens, and floors detailed by hand with all supplies included."
        proofRow={[
          "All cleaning supplies and vacuums included",
          "Open Mon-Sat with flexible scheduling",
          "Nothing due today; pay only after cleaning",
        ]}
        lateCancelDisclosure="Nothing is due today when you request a quote. Free cancellation until 24 hours before your confirmed cleaning."
        primaryCtaLabel="Send Home Details for a Quote"
        defaultCalculatorTier="DEEP"
        lockService
        beforeAfterPair={showerPanPair}
        unabridgedReviewIds={["daumdatta", "daniel", "anmol-r", "kondor-m", "kayla-c", "nicholas-m"]}
        faqs={[
          {
            question: "Why choose deep cleaning over a standard visit?",
            answer:
              "Standard cleaning maintains already caught-up rooms. Deep cleaning adds focused scrubbing for mineral-spotted shower glass and grout plus hand-wiped baseboards, door frames, vents, switch plates, and ceiling fans.",
          },
          {
            question: "Do your cleaners bring vacuums and cleaning products?",
            answer:
              "Yes. Our insured local teams bring commercial HEPA vacuums, microfiber cloths, and cleaning supplies on every appointment, with pH-neutral care available for stone or hardwood.",
          },
          {
            question: "When is payment captured?",
            answer:
              "Nothing is due when you request your quote. Once you approve your firm rate and book a day, a card hold runs within 24 hours of arrival and captures only once the clean is finished. Free cancellation until 24 hours before.",
          },
        ]}
      />
    </>
  );
}
