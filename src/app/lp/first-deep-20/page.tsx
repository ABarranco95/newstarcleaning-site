import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { bathroomResultPhotos } from "@/lib/realWorkPhotos";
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
const heroPhoto =
  bathroomResultPhotos.find((photo) => photo.src.endsWith("/glass-shower-freestanding-tub-new-star.webp")) ??
  bathroomResultPhotos[0];

export default function FirstDeep20LandingPage() {
  return (
    <PaidOfferLandingTemplate
      route="/lp/first-deep-20"
      slug="first-deep-20"
      sourceTag="meta_paid_lp"
      mode="residential"
      eyebrow="Fresno, Clovis & Madera house cleaning"
      h1="20% off your first clean in Fresno, Clovis & Madera"
      subhead="See your exact price online before booking with 20% off your first clean. A 3 bed, 2 bath, 1,500 sq ft deep clean is $304 with 20% off your first clean ($380 regular), with all supplies brought to your door."
      proofRow={[
        "5.0 Rated on Google (hundreds of happy clients)",
        "Liability insured, COI available on request",
        "Open Mon-Sat starting 2 days out",
        "$0 charged today; card billed after cleaning",
      ]}
      lateCancelDisclosure="Card saved on file; $0 charged today and billed after your cleaning is finished. Free cancellation until 24 hours before; 50% fee within 24 hours."
      primaryCtaLabel="See your price & book"
      defaultCalculatorTier="DEEP"
      directBookingUrl={directBookingUrl}
      offerKey="first_deep_20"
      offerBannerTitle="20% off your first clean"
      offerBannerBody="Example: a 3 bed, 2 bath, 1,500 sq ft deep clean is $304 with 20% off your first clean ($380 regular)."
      regularFloorsReference="Regular starting floors: Standard $165, Deep $235, Move-In / Move-Out $325. Inside oven (+$45) and empty fridge (+$35) available."
      heroPhoto={heroPhoto}
      unabridgedReviewIds={["daumdatta", "nicholas-m", "merle-f"]}
      faqs={[
        {
          question: "How do I see my price with 20% off your first clean?",
          answer:
            "Enter your Fresno, Clovis, or Madera ZIP code, bedroom and bathroom count, and square footage in the calculator above to view your exact price before booking. For example, a 3 bed, 2 bath, 1,500 sq ft deep clean is $304 with 20% off your first clean ($380 regular).",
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
