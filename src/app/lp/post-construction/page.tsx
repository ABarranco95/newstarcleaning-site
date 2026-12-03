import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import { bathroomResultPhotos, pickHeroSafePhoto } from "@/lib/realWorkPhotos";
import PaidOfferLandingTemplate from "../PaidOfferLandingTemplate";

const CANONICAL_URL = "https://newstarcleaning.com/lp/post-construction";
const TITLE = "Post-Construction Final Clean Fresno | New Star Cleaning";
const DESCRIPTION =
  "Post-construction and remodel final cleaning across Fresno, Clovis, and Madera. Fine drywall dust removed, insured with COI available on request.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  ...socialMetadata({ title: TITLE, description: DESCRIPTION, url: CANONICAL_URL }),
  alternates: { canonical: CANONICAL_URL },
  robots: { index: false, follow: false },
};

export default function PostConstructionLandingPage() {
  return (
    <PaidOfferLandingTemplate
      route="/lp/post-construction"
      slug="post-construction"
      sourceTag="paid_post_construction_lp"
      mode="commercial"
      eyebrow="Fresno, Clovis & Madera builders & remodels"
      h1="Post-construction and remodel final cleaning in Fresno, Clovis & Madera"
      subhead="Final interior dust removal for general contractors, custom builders, tenant improvements, and home remodels once trades finish. We quote from your square footage, scope, and photos, or a quick site walk."
      proofRow={[
        "Written flat-rate quote before work starts",
        "Supplies & commercial HEPA vacuums included",
        "Repeat builder and property accounts run month-to-month, no long contracts",
      ]}
      lateCancelDisclosure="No card needed to request a written commercial quote. Call or text (559) 785-2822 for tight handoff dates."
      primaryCtaLabel="Get a written commercial quote"
      defaultCommercialService="Post-construction cleaning"
      heroPhoto={pickHeroSafePhoto(bathroomResultPhotos)}
      scopeRows={[
        [
          "Fine drywall dust",
          "HEPA vacuuming and hand-wiping across vents, fan blades, trim, window sills, doors, and baseboards",
        ],
        [
          "Cabinets, baths & kitchens",
          "Cleared new cabinets, vanity drawers, closet shelves, sinks, mirrors, fixtures, and tiled showers",
        ],
        [
          "Interior glass & floors",
          "Reachable interior glass, slider tracks, and finished LVP, tile, wood, or carpet (sticker removal quoted after check)",
        ],
        [
          "Site readiness",
          "Requires dusty trades complete, bulk debris removed, cured finishes, and active water, lights, and power",
        ],
      ]}
      unabridgedReviewIds={["merle-f", "nicholas-m", "joel-s"]}
      faqs={[
        {
          question: "Can you provide a certificate of insurance (COI) for our job site or property manager?",
          answer:
            "Yes. New Star Cleaning is liability insured, with a certificate of insurance (COI) available on request before our crew steps onto your site.",
        },
        {
          question: "Can we test your team on a single build or remodel before ongoing work?",
          answer:
            "Yes. General contractors and property managers can book a single paid project clean first, and ongoing commercial or turnover work runs month-to-month, no long contracts.",
        },
        {
          question: "What sits outside post-construction interior scope?",
          answer:
            "Bulk lumber or drywall hauling, hazardous material abatement, exterior high-access windows, lifts, pressure washing, and chemical masonry restoration remain separate specialty trades.",
        },
      ]}
    />
  );
}
