import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import { bathroomResultPhotos } from "@/lib/realWorkPhotos";
import PaidOfferLandingTemplate from "../PaidOfferLandingTemplate";

const CANONICAL_URL = "https://newstarcleaning.com/lp/deep-clean";
const TITLE = "Book Deep House Cleaning in Fresno | New Star Cleaning";
const DESCRIPTION =
  "Detailed one-time and first-visit deep house cleaning in Fresno, Clovis, and Madera from $235. Baseboards, showers, vents, and floors. $0 due today.";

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

export default function DeepCleanLandingPage() {
  return (
    <PaidOfferLandingTemplate
      route="/lp/deep-clean"
      slug="deep-clean"
      sourceTag="paid_deep_clean_lp"
      mode="residential"
      eyebrow="Detailed deep house cleaning"
      h1="Top-to-bottom deep house cleaning in Fresno, Clovis & Madera"
      subhead="From $235 ($380 for a standard 3 bed, 2 bath, 1,500 sq ft home before extras), scrubbing shower glass and tile, hand-wiping baseboards, vents, doors, and fans, and resetting kitchens and floors."
      proofRow={[
        "5.0 Rated on Google (hundreds of happy clients)",
        "Liability insured, COI available on request",
        "See exact price online before booking",
        "Open Mon-Sat starting 2 days out",
        "$0 charged today; card billed after cleaning",
      ]}
      lateCancelDisclosure="Card saved on file; $0 charged today and billed after your cleaning is finished. Free cancellation until 24 hours before; 50% fee within 24 hours."
      primaryCtaLabel="See deep-clean price & book"
      defaultCalculatorTier="DEEP"
      directBookingUrl={directBookingUrl}
      heroPhoto={heroPhoto}
      unabridgedReviewIds={["daumdatta", "joel-s", "nicholas-m"]}
      faqs={[
        {
          question: "Why choose deep cleaning over a standard visit?",
          answer:
            "Standard cleaning ($165+) maintains already caught-up rooms. Deep cleaning ($235+) adds focused scrubbing for mineral-spotted shower glass and grout plus hand-wiped baseboards, door frames, vents, switch plates, and ceiling fans.",
        },
        {
          question: "Do your cleaners bring vacuums and cleaning products?",
          answer:
            "Yes. Our insured local teams bring commercial HEPA vacuums, microfiber cloths, and cleaning supplies on every appointment, with pH-neutral care available for stone or hardwood.",
        },
        {
          question: "When is payment captured?",
          answer:
            "You pay $0 today to lock in an open Monday-Saturday window starting 2 days out. A card hold runs within 24 hours of arrival and captures only once the clean is finished. Free cancellation until 24 hours before; 50% fee within 24 hours.",
        },
      ]}
    />
  );
}
