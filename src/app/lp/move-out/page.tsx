import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { emptyHomeResultPhotos, heroSafeRealWorkPhotos, pickHeroSafePhoto } from "@/lib/realWorkPhotos";
import PaidOfferLandingTemplate from "../PaidOfferLandingTemplate";

const CANONICAL_URL = "https://newstarcleaning.com/lp/move-out";
const TITLE = "Empty-Home Move-Out Cleaning Fresno | New Star Cleaning";
const DESCRIPTION =
  "Empty-home move-in and move-out cleaning in Fresno, Clovis, and Madera from $325. Empty cabinets, drawers, and closets wiped inside. $0 charged today.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  ...socialMetadata({ title: TITLE, description: DESCRIPTION, url: CANONICAL_URL }),
  alternates: { canonical: CANONICAL_URL },
  robots: { index: false, follow: false },
};

const directBookingUrl = resolveDirectBookingUrl();
const heroPhoto = pickHeroSafePhoto([emptyHomeResultPhotos[5], ...heroSafeRealWorkPhotos]);

export default function MoveOutLandingPage() {
  return (
    <PaidOfferLandingTemplate
      route="/lp/move-out"
      slug="move-out"
      sourceTag="paid_move_out_lp"
      mode="residential"
      eyebrow="Fresno, Clovis & Madera"
      h1="Empty-home move-out cleaning in Fresno, Clovis & Madera"
      subhead="Vacant-home cleaning for houses, apartments, and escrow closings starting at $325. We clean kitchens, bathrooms, baseboards, and floors, and wipe inside all cleared cabinets, drawers, and closets."
      proofRow={[
        "Cleared cabinets, drawers, and closets included",
        "Open Mon-Sat starting 2 days out",
        "$0 charged today; card billed after cleaning",
      ]}
      lateCancelDisclosure="Card saved on file; $0 charged today and billed after your cleaning is finished. Free cancellation until 24 hours before; 50% fee within 24 hours."
      primaryCtaLabel="Check your price & book"
      defaultCalculatorTier="MOVE_OUT"
      lockService
      directBookingUrl={directBookingUrl}
      heroPhoto={heroPhoto}
      unabridgedReviewIds={["merle-f", "daumdatta", "joel-s"]}
      faqs={[
        {
          question: "What is included in the $325+ empty-home move-out base price?",
          answer:
            "Full kitchen and bathroom scrubbing, baseboards, door frames, vents, reachable fans, light blind dusting, edge-to-edge floors, plus wiping inside all cleared cabinets, drawers, vanities, and closets.",
        },
        {
          question: "Can I add inside the oven, fridge, or carpet shampooing for a lease inspection?",
          answer:
            "Yes. Select inside oven (+$45, cool and empty), empty refrigerator (+$35), reachable interior windows (+$6 glass or +$9 with tracks), or carpet shampooing (+$60/room) upfront.",
        },
        {
          question: "What if an item on our agreed scope is missed before walkthrough?",
          answer:
            "Report any missed item from the confirmed checklist within 24 hours of completion and our crew returns to fix it at no charge. Landlord deposit decisions remain separate from cleaning.",
        },
      ]}
    />
  );
}
