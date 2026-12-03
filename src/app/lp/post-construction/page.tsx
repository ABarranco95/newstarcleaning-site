import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import PaidOfferLandingTemplate from "../PaidOfferLandingTemplate";

const CANONICAL_URL = "https://newstarcleaning.com/lp/post-construction";
const TITLE = "Post-Construction Final Clean Fresno | New Star Cleaning";
const DESCRIPTION =
  "Walkthrough-scoped post-construction and remodel final cleaning across Fresno, Clovis, and Madera. Fine drywall dust removed. COI available on request.";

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
      eyebrow="Post-construction & remodel final cleaning"
      h1="Post-construction and remodel final cleaning in Fresno, Clovis & Madera"
      subhead="Walkthrough-scoped final interior cleaning for general contractors, custom home builders, tenant improvements, and residential remodels once trades wrap up."
      proofRow={[
        "5.0 Rated on Google (hundreds of happy clients)",
        "Liability insured, certificate of insurance (COI) available on request",
        "Written room-by-room proposal before dispatch",
        "Month-to-month, no long contracts on repeat builder/facility accounts",
      ]}
      lateCancelDisclosure="No card required to request a site walkthrough or photo-scoped written quote. Call or text (559) 785-2822 for tight handoff dates."
      primaryCtaLabel="Request walkthrough & written quote"
      defaultCommercialService="Post-construction cleaning"
      scopeRows={[
        [
          "Final dust capture",
          "Multi-pass HEPA vacuuming and hand-wiping across vents, fan blades, trim, window sills, doors, and baseboards",
        ],
        [
          "Cabinetry & wet rooms",
          "Cleared new cabinets, vanity drawers, closet shelves, plumbing fixtures, mirrors, and tiled showers",
        ],
        [
          "Presentation glass & floors",
          "Reachable interior glass, dusty slider tracks, light label removal, and finished LVP, tile, wood, or carpet",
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
