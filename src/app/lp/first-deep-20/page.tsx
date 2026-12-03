import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { bathroomResultPhotos, pickHeroSafePhoto } from "@/lib/realWorkPhotos";
import PaidOfferLandingTemplate from "../PaidOfferLandingTemplate";

const CANONICAL_URL = "https://newstarcleaning.com/lp/first-deep-20";
const TITLE = "20% Off Your First Clean in Fresno | New Star Cleaning";
const DESCRIPTION =
  "Get 20% off your first clean in Fresno, Clovis, and Madera. See your exact price online before booking, pick a Mon-Sat slot, and pay $0 today to hold.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  ...socialMetadata({ title: TITLE, description: DESCRIPTION, url: CANONICAL_URL }),
  alternates: { canonical: CANONICAL_URL },
  robots: { index: false, follow: false },
};

const directBookingUrl = resolveDirectBookingUrl();
const heroPhoto = pickHeroSafePhoto(bathroomResultPhotos);

export default function FirstDeep20LandingPage() {
  return (
    <PaidOfferLandingTemplate
      route="/lp/first-deep-20"
      slug="first-deep-20"
      sourceTag="meta_paid_lp"
      mode="residential"
      eyebrow="Fresno, Clovis & Madera house cleaning"
      h1="20% off your first clean in Fresno, Clovis & Madera"
      subhead="Our local crews scrub showers, baseboards, vents, kitchens, and floors, and we bring all supplies. $304 first deep clean, normally $380 for a 3 bed, 2 bath, 1,500 sq ft home."
      proofRow={[
        "Open Mon-Sat starting 2 days out",
        "$0 charged today; card billed after cleaning",
      ]}
      lateCancelDisclosure="Card saved on file; $0 charged today and billed after your cleaning is finished. Free cancellation until 24 hours before; 50% fee within 24 hours."
      primaryCtaLabel="See your price & book"
      defaultCalculatorTier="DEEP"
      lockService
      directBookingUrl={directBookingUrl}
      offerKey="first_deep_20"
      regularFloorsReference="Regular starting rates: Standard $165, Deep $235, Move-Out $325. Optional inside oven (+$45) and empty fridge (+$35)."
      heroPhoto={heroPhoto}
      unabridgedReviewIds={["daumdatta", "nicholas-m", "merle-f"]}
      faqs={[
        {
          question: "How do I check the price for my home?",
          answer:
            "Pick your bedrooms, bathrooms, and home size above to see your flat rate before you book. Your first-clean discount carries straight into booking.",
        },
        {
          question: "When is my card charged when reserving online?",
          answer:
            "Nothing is charged today. A temporary card hold runs roughly 24 hours before your arrival window and captures only after your cleaning is completed. Free cancellation until 24 hours before; 50% fee within 24 hours.",
        },
        {
          question: "Do I have to sign up for a recurring contract?",
          answer:
            "No. Book a single clean with zero ongoing obligation, or set up weekly, bi-weekly, or monthly upkeep afterward if you want us back regularly.",
        },
      ]}
    />
  );
}
