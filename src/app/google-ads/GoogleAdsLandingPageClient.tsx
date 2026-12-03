"use client";

import Image from "next/image";
import { Suspense, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import QuickQuoteForm from "@/components/QuickQuoteForm";
import CommercialQuoteForm from "@/components/CommercialQuoteForm";
import GoogleRating from "@/components/GoogleRating";
import BookingPortalLink from "@/components/BookingPortalLink";
import ReviewCards from "@/components/ReviewCards";
import InteractiveScopeExplorer, { type ScopeTier } from "@/components/InteractiveScopeExplorer";
import PaidQuoteStickyCTA from "@/components/PaidQuoteStickyCTA";
import Icon from "@/components/Icon";
import { captureFirstPaidTouch } from "@/lib/attribution";
import { trackFunnelEvent } from "@/lib/conversionTracking";
import { googleReviews, type GoogleReview } from "@/lib/googleReviews";
import { bathroomResultPhotos, emptyHomeResultPhotos, homeResultPhotos } from "@/lib/realWorkPhotos";
import { usePaidDropOffTracking } from "./usePaidDropOffTracking";
import { business } from "@/lib/business";

const PAID_HERO_PHOTOS = {
  deep: bathroomResultPhotos.find((photo) => photo.src.endsWith("/glass-shower-freestanding-tub-new-star.webp")),
  move: emptyHomeResultPhotos.find((photo) => photo.src.endsWith("/dining-kitchen-turnover-new-star.webp")),
  house: homeResultPhotos.find((photo) => photo.src.endsWith("/kitchen-island-clean-new-star.webp")),
};

type PaidIntent = "house" | "move" | "deep" | "recurring" | "postConstruction" | "commercial" | "brand";

type CityKey =
  | "fresno"
  | "clovis"
  | "madera"
  | "north-fresno"
  | "woodward-park"
  | "fig-garden"
  | "tower-district"
  | "near-me";

type ProofPairKey = "shower" | "tub" | "oven" | "refrigerator" | "refrigeratorDetail" | "vent";

type ProofPair = {
  title: string;
  optionalAddOn?: boolean;
  addOnPrice?: string;
  before: { src: string; alt: string };
  after: { src: string; alt: string };
};

type CityCopy = {
  h1: string;
  subhead: string;
};

type PaidIntentConfig = {
  eyebrow: string;
  byCity: {
    default: CityCopy;
    fresno?: CityCopy;
    clovis?: CityCopy;
    madera?: CityCopy;
  };
  h1Fallback?: (cityLabel: string) => string;
  serviceDefault: string;
  formTitle: string;
  priceLine?: string;
  proofRow: readonly string[];
  lateCancelDisclosure: string;
  reviewIds: readonly string[];
  scope?: {
    included: string;
    addOns: string;
  };
  proofOrder: ProofPairKey[];
  faqs: Array<{ question: string; answer: string }>;
};

const CITY_LABELS: Record<CityKey, string> = {
  fresno: "Fresno",
  clovis: "Clovis",
  madera: "Madera",
  "north-fresno": "North Fresno",
  "woodward-park": "Woodward Park",
  "fig-garden": "Fig Garden",
  "tower-district": "Tower District",
  "near-me": "Fresno-area",
};

const RESIDENTIAL_PROOF_ROW = [
  "Supplies and vacuums brought to every visit",
  "Open Mon-Sat starting 2 days out",
  "24-hour make-it-right promise",
] as const;

const COMMERCIAL_PROOF_ROW = [
  "Quoted from your square footage, scope, or a quick walkthrough",
  "Month-to-month, no long contracts",
] as const;

const POST_CONSTRUCTION_PROOF_ROW = [
  "Walkthrough or photo review with written proposal",
  "Supplies & commercial HEPA vacuums included",
] as const;

const RESIDENTIAL_LATE_CANCEL_DISCLOSURE =
  "Card saved on file; $0 charged today and billed after your cleaning is finished. Free cancellation until 24 hours before; 50% fee within 24 hours.";

const COMMERCIAL_DISCLOSURE =
  "No card needed to request a written commercial quote. Recurring accounts run month-to-month, no long contracts.";

const POST_CONSTRUCTION_DISCLOSURE =
  "Share square footage, dust stage, and target handoff date for a written project quote. Ongoing builder or facility work runs month-to-month, no long contracts.";

const FIRST_DEEP_20_OFFER = {
  title: "First-visit deep clean rate",
  body: "Enter your ZIP code and home size below to check your flat rate before booking.",
  h1: "20% off your first clean in Fresno, Clovis & Madera",
  subhead:
    "Detailed kitchen, bathroom, baseboard, shower, and floor cleaning with all supplies included. $304 first deep clean, normally $380 for a 3 bed, 2 bath, 1,500 sq ft home.",
  faqs: [
    {
      question: "How do I check my exact deep-clean price?",
      answer:
        "Enter your ZIP code, bedrooms, bathrooms, and square footage above to see your flat rate before booking. You pick a day only if the price works for you.",
    },
    {
      question: "When is payment captured?",
      answer:
        "You pay $0 today when reserving an open Monday-Saturday window starting 2 days out. A temporary hold runs roughly 24 hours before arrival and captures after completion. Free cancellation until 24 hours before; 50% fee within 24 hours.",
    },
  ],
} as const;

const PROOF_PAIRS: Record<ProofPairKey, ProofPair> = {
  shower: {
    title: "Shower wall and caddy detail",
    before: {
      src: "/photos/real-work/paid/shower-detail-before.webp",
      alt: "Shower wall and caddies with visible residue before cleaning",
    },
    after: {
      src: "/photos/real-work/paid/shower-detail-after.webp",
      alt: "The same shower wall and caddies after New Star Cleaning detail work",
    },
  },
  tub: {
    title: "Bathtub and tile surround",
    before: {
      src: "/photos/real-work/paid/tub-surround-before.webp",
      alt: "Bathtub and tile surround with visible soil before cleaning",
    },
    after: {
      src: "/photos/real-work/paid/tub-surround-after.webp",
      alt: "The same bathtub and tile surround after New Star Cleaning detail work",
    },
  },
  oven: {
    title: "Oven interior",
    optionalAddOn: true,
    addOnPrice: "+$45",
    before: {
      src: "/photos/real-work/paid/oven-interior-before.webp",
      alt: "Oven interior with visible grease and buildup before cleaning",
    },
    after: {
      src: "/photos/real-work/paid/oven-interior-after.webp",
      alt: "The same oven interior after New Star Cleaning detail work",
    },
  },
  refrigerator: {
    title: "Full refrigerator interior",
    optionalAddOn: true,
    addOnPrice: "+$35",
    before: {
      src: "/photos/real-work/paid/refrigerator-full-before.webp",
      alt: "Empty refrigerator interior with visible residue before cleaning",
    },
    after: {
      src: "/photos/real-work/paid/refrigerator-full-after.webp",
      alt: "The same refrigerator interior after New Star Cleaning detail work",
    },
  },
  refrigeratorDetail: {
    title: "Refrigerator interior detail",
    optionalAddOn: true,
    addOnPrice: "+$35",
    before: {
      src: "/photos/real-work/paid/refrigerator-detail-before.webp",
      alt: "Refrigerator interior surface with visible debris before cleaning",
    },
    after: {
      src: "/photos/real-work/paid/refrigerator-detail-after.webp",
      alt: "The same refrigerator interior surface after New Star Cleaning detail work",
    },
  },
  vent: {
    title: "Reachable return vent detail",
    before: {
      src: "/photos/real-work/paid/vent-detail-before.webp",
      alt: "Reachable return vent with visible dust before cleaning",
    },
    after: {
      src: "/photos/real-work/paid/vent-detail-after.webp",
      alt: "The same reachable return vent after New Star Cleaning detail work",
    },
  },
};

const INTENT_CONFIG: Record<PaidIntent, PaidIntentConfig> = {
  house: {
    eyebrow: "Fresno, Clovis & Madera house cleaning",
    byCity: {
      fresno: {
        h1: "House cleaning in Fresno, priced upfront before booking",
        subhead:
          "Our local crews bring all supplies and clean on a room-by-room checklist. Standard starts at $165, deep cleaning at $235, and empty move-outs at $325.",
      },
      clovis: {
        h1: "House cleaning in Clovis, priced upfront before booking",
        subhead:
          "Local crews serving 93611, 93612, and 93619 with all supplies included. Standard starts at $165, deep cleaning at $235, and empty move-outs at $325.",
      },
      madera: {
        h1: "House cleaning in Madera, Tesoro Viejo & Riverstone",
        subhead:
          "Local crews serving Madera, 93636, and 93637 with no travel fees. Standard starts at $165, deep cleaning at $235, and empty move-outs at $325.",
      },
      default: {
        h1: "House cleaning in Fresno, Clovis & Madera, priced upfront",
        subhead:
          "Our local crews bring all supplies for one-time or recurring visits. Standard starts at $165, deep cleaning at $235, and empty move-outs at $325.",
      },
    },
    h1Fallback: (cityLabel) => `House cleaning in ${cityLabel}, priced upfront before booking`,
    serviceDefault: "Not sure yet",
    formTitle: "See your price & book",
    priceLine: "Enter your ZIP and home size for your flat rate.",
    proofRow: RESIDENTIAL_PROOF_ROW,
    lateCancelDisclosure: RESIDENTIAL_LATE_CANCEL_DISCLOSURE,
    reviewIds: ["nicholas-m", "daumdatta", "merle-f"],
    scope: {
      included:
        "Kitchen counters, stovetop, sinks, bathrooms, reachable dusting, and all floors vacuumed and mopped.",
      addOns:
        "Inside oven +$45, empty refrigerator +$35, reachable interior window glass +$6 (+$9 with tracks), carpet shampooing +$60/room",
    },
    proofOrder: ["tub", "shower", "refrigeratorDetail", "oven", "refrigerator", "vent"],
    faqs: [
      {
        question: "Can I book one-time cleaning or set up recurring visits?",
        answer:
          "Either works. Book one visit with no ongoing commitment, or choose weekly (20% off), bi-weekly (15% off), or monthly (10% off) upkeep starting on your second clean with no contracts.",
      },
      {
        question: "Should I pick standard cleaning or deep cleaning?",
        answer:
          "Pick standard cleaning ($165+) if your kitchens, bathrooms, and floors are already kept up. Choose deep cleaning ($235+) if you want extra time on shower buildup, baseboards, door frames, and vents.",
      },
    ],
  },
  move: {
    eyebrow: "Empty-home move-in & move-out cleaning",
    byCity: {
      fresno: {
        h1: "Empty-home move-out cleaning in Fresno, priced upfront",
        subhead:
          "Vacant-home cleaning in Fresno starting at $325. Includes kitchens, bathrooms, baseboards, floors, and wiping inside cleared cabinets, drawers, and closets.",
      },
      clovis: {
        h1: "Empty-home move-out cleaning in Clovis, priced upfront",
        subhead:
          "Vacant-home cleaning across Clovis, Harlan Ranch, and Loma Vista from $325. Includes kitchens, baths, baseboards, floors, and cleared cabinets and drawers.",
      },
      madera: {
        h1: "Move-in and move-out cleaning in Madera, Tesoro Viejo & Riverstone",
        subhead:
          "Vacant-home cleaning in Madera, Tesoro Viejo, Riverstone, and Madera Ranchos from $325, including cleared cabinets, drawers, baseboards, baths, and floors.",
      },
      default: {
        h1: "Empty-home move-out cleaning in Fresno, Clovis & Madera",
        subhead:
          "Vacant-home cleaning for houses, apartments, and escrow closings starting at $325. We wipe inside cleared cabinets, drawers, and closets as part of the base job.",
      },
    },
    h1Fallback: (cityLabel) => `Empty-home move-out cleaning in ${cityLabel}, priced upfront`,
    serviceDefault: "Move-in / move-out cleaning",
    formTitle: "See your price & book",
    priceLine: "Enter your ZIP and home size for your move-out rate.",
    proofRow: RESIDENTIAL_PROOF_ROW,
    lateCancelDisclosure: RESIDENTIAL_LATE_CANCEL_DISCLOSURE,
    reviewIds: ["merle-f", "daumdatta", "joel-s"],
    scope: {
      included:
        "Empty kitchen, bathrooms, floors, and baseboards, plus wiped interiors of cleared kitchen cabinets, bathroom vanities, drawers, and closets.",
      addOns:
        "Inside oven +$45, empty refrigerator +$35, reachable interior window glass +$6 (+$9 with tracks), carpet shampooing +$60/room",
    },
    proofOrder: ["tub", "shower", "vent", "refrigerator", "refrigeratorDetail", "oven"],
    faqs: [
      {
        question: "Are empty cabinets, drawers, oven, and fridge included?",
        answer:
          "Cleared kitchen cabinets, bathroom vanities, drawers, closet shelves, and rods are included in the $325+ base move-out price. Inside the oven (+$45, cool and empty) and inside an empty refrigerator (+$35) are optional add-ons.",
      },
      {
        question: "When is my card charged and what is the cancellation rule?",
        answer:
          "You pay $0 today to reserve an open Monday-Saturday window starting 2 days out. A temporary hold runs about 24 hours before arrival and captures after completion. Free cancellation until 24 hours before; 50% fee within 24 hours.",
      },
      {
        question: "What needs to be ready before the move-out crew arrives?",
        answer:
          "All furniture, belongings, food, and trash must be out, and electricity, lighting, and running water must stay on through completion. Missed items from your agreed scope reported within 24 hours are fixed at no charge.",
      },
    ],
  },
  deep: {
    eyebrow: "Detailed deep house cleaning",
    byCity: {
      fresno: {
        h1: "Deep house cleaning in Fresno, priced upfront",
        subhead:
          "Detailed house cleaning in Fresno from $235 ($380 for a 3 bed, 2 bath, 1,500 sq ft home). Covers shower glass and tile, baseboards, door frames, vents, fans, kitchens, and floors.",
      },
      clovis: {
        h1: "Deep house cleaning in Clovis, priced upfront",
        subhead:
          "Detailed house cleaning in Clovis from $235 ($380 for a 3 bed, 2 bath, 1,500 sq ft home). Covers hard-water shower glass, tile, baseboards, vents, fans, kitchens, and floors.",
      },
      madera: {
        h1: "Deep house cleaning in Madera, Tesoro Viejo & Riverstone",
        subhead:
          "Detailed house cleaning across 93636 and 93637 from $235 ($380 for a 3 bed, 2 bath, 1,500 sq ft home). Clears settled dust, shower buildup, baseboards, and vents.",
      },
      default: {
        h1: "Deep house cleaning in Fresno, Clovis & Madera",
        subhead:
          "Detailed house cleaning from $235 ($380 for a 3 bed, 2 bath, 1,500 sq ft home). Covers shower glass and tile, baseboards, door frames, vents, fans, kitchens, and floors.",
      },
    },
    h1Fallback: (cityLabel) => `Deep house cleaning in ${cityLabel}, priced upfront`,
    serviceDefault: "Deep cleaning",
    formTitle: "See your price & book",
    priceLine: "Enter your ZIP and home size for your deep-clean rate.",
    proofRow: RESIDENTIAL_PROOF_ROW,
    lateCancelDisclosure: RESIDENTIAL_LATE_CANCEL_DISCLOSURE,
    reviewIds: ["daumdatta", "joel-s", "nicholas-m"],
    scope: {
      included:
        "Kitchen, bathrooms, dusting, and floors, plus shower glass and tile scrubbing, hand-wiped baseboards, door frames, switch plates, return vents, window sills, and ceiling fans.",
      addOns:
        "Inside oven +$45, empty refrigerator +$35, reachable interior window glass +$6 (+$9 with tracks), carpet shampooing +$60/room",
    },
    proofOrder: ["tub", "shower", "refrigeratorDetail", "oven", "refrigerator", "vent"],
    faqs: [
      {
        question: "What does a deep clean cover beyond standard cleaning?",
        answer:
          "Deep cleaning ($235+) adds extended shower glass, tub, and grout scrubbing plus hand-wiped baseboards, door frames, switch plates, return vents, window sills, cabinet fronts, and reachable ceiling fan blades.",
      },
      {
        question: "When is my card billed when I book online?",
        answer:
          "You pay $0 today when picking your Monday-Saturday arrival window. We place a standard card hold within 24 hours of arrival and capture payment only after the cleaning is completed. Free cancellation until 24 hours before; 50% fee within 24 hours.",
      },
      {
        question: "Do your cleaners bring supplies and carry insurance?",
        answer:
          "Yes. Our crews bring commercial vacuums and supplies on every visit, and New Star Cleaning is liability insured with a certificate of insurance (COI) available on request.",
      },
    ],
  },
  commercial: {
    eyebrow: "Commercial & office cleaning",
    byCity: {
      default: {
        h1: "Commercial and office cleaning in Fresno, Clovis & Madera",
        subhead:
          "Reliable cleaning for offices, clinics, and commercial spaces. We quote from your property details or a quick site walk, and recurring service runs month-to-month, no long contracts.",
      },
    },
    h1Fallback: (cityLabel) => `Commercial and office cleaning in ${cityLabel}`,
    serviceDefault: "Office / commercial cleaning",
    formTitle: "Request a commercial quote",
    proofRow: COMMERCIAL_PROOF_ROW,
    lateCancelDisclosure: COMMERCIAL_DISCLOSURE,
    reviewIds: ["merle-f", "nicholas-m", "miranda-g"],
    proofOrder: [],
    faqs: [
      {
        question: "How is commercial or clinic cleaning scoped and priced?",
        answer:
          "We review your square footage, restroom and breakroom count, flooring, visit cadence, and access hours during a quick walkthrough or photo check, then send a written flat-rate proposal.",
      },
      {
        question: "Do you require annual janitorial contracts or carry liability insurance?",
        answer:
          "Every commercial schedule is month-to-month, no long contracts, and you can start with one paid visit first. New Star Cleaning is liability insured, with a certificate of insurance (COI) available on request.",
      },
    ],
  },
  postConstruction: {
    eyebrow: "Post-construction & remodel final cleaning",
    byCity: {
      default: {
        h1: "Post-construction and remodel final cleaning in Fresno, Clovis & Madera",
        subhead:
          "Final interior dust removal for new builds, tenant improvements, and remodels once trades wrap up. Share your square footage, photos, and handoff date for a written quote.",
      },
    },
    h1Fallback: (cityLabel) => `Post-construction and remodel final cleaning in ${cityLabel}`,
    serviceDefault: "Post-construction cleaning",
    formTitle: "Request a written quote",
    proofRow: POST_CONSTRUCTION_PROOF_ROW,
    lateCancelDisclosure: POST_CONSTRUCTION_DISCLOSURE,
    reviewIds: ["merle-f", "nicholas-m", "joel-s"],
    proofOrder: [],
    faqs: [
      {
        question: "Is bulk construction debris hauling included?",
        answer:
          "No. Lumber, drywall scraps, cardboard, and bulk waste must be cleared by trades before we arrive so our crew focuses strictly on fine dust, interior cabinetry, fixtures, and floors.",
      },
      {
        question: "When should builders or owners book the final interior clean?",
        answer:
          "Schedule after dusty trades finish, paint and grout cure, and running water, lighting, and electricity are active. Certificate of insurance (COI) is available on request prior to site entry.",
      },
    ],
  },
  recurring: {
    eyebrow: "Weekly, bi-weekly & monthly cleaning",
    byCity: {
      fresno: {
        h1: "Weekly and bi-weekly house cleaning in Fresno",
        subhead:
          "Regular kitchen, bathroom, dusting, and floor care in Fresno from $165. Save 20% weekly, 15% bi-weekly, or 10% monthly after your first clean, with no contracts.",
      },
      clovis: {
        h1: "Weekly and bi-weekly house cleaning in Clovis",
        subhead:
          "Regular upkeep across Old Town Clovis, Harlan Ranch, and Loma Vista from $165. Save 10% to 20% after your first clean, with no contracts.",
      },
      madera: {
        h1: "Recurring house cleaning in Madera, Tesoro Viejo & Riverstone",
        subhead:
          "Weekly, bi-weekly, and monthly upkeep across Madera, Tesoro Viejo, and Riverstone from $165, saving 10% to 20% after your first clean.",
      },
      default: {
        h1: "Recurring house cleaning in Fresno, Clovis & Madera",
        subhead:
          "Weekly, bi-weekly, and monthly house cleaning from $165. Save 20% weekly, 15% bi-weekly, or 10% monthly after your first clean, with no contracts.",
      },
    },
    h1Fallback: (cityLabel) => `Weekly and bi-weekly house cleaning in ${cityLabel}`,
    serviceDefault: "Standard recurring cleaning",
    formTitle: "See your price & book",
    priceLine: "Enter your ZIP and home size for your recurring rate.",
    proofRow: RESIDENTIAL_PROOF_ROW,
    lateCancelDisclosure: RESIDENTIAL_LATE_CANCEL_DISCLOSURE,
    reviewIds: ["nicholas-m", "daisy-m", "miranda-g"],
    scope: {
      included:
        "Kitchen counters, stovetop, sinks, bathrooms, reachable dusting, and all floors vacuumed and mopped on your schedule.",
      addOns:
        "Inside oven +$45, empty refrigerator +$35, reachable interior window glass +$6 (+$9 with tracks), carpet shampooing +$60/room",
    },
    proofOrder: ["shower", "tub", "refrigeratorDetail", "oven", "refrigerator", "vent"],
    faqs: [
      {
        question: "Are recurring plans locked into a long-term contract?",
        answer:
          "No. Residential recurring service is cleaning to cleaning with zero contracts. Pause, reschedule, or cancel any visit free until 24 hours before arrival (50% fee within 24 hours).",
      },
      {
        question: "How does first-visit vs ongoing pricing work?",
        answer:
          "Your first clean runs at our standard one-time rate so the crew has full time to get every room caught up. Your 10% to 20% recurring savings apply automatically starting on your second visit ($165 floor).",
      },
    ],
  },
  brand: {
    eyebrow: "Locally owned in Fresno since 2020",
    byCity: {
      default: {
        h1: "New Star Cleaning in Fresno, Clovis & Madera",
        subhead:
          "Local crews for Fresno, Clovis, and Madera homes. Standard upkeep starts at $165, deep cleaning at $235, and empty-home move-outs at $325, with open Monday through Saturday spots.",
      },
    },
    serviceDefault: "Standard recurring cleaning",
    formTitle: "See your price & book",
    priceLine: "Enter your ZIP and home size for your flat rate.",
    proofRow: [
      "Locally owned in Fresno since 2020",
      "Open Mon-Sat starting 2 days out",
      "$0 charged today; card billed after cleaning",
    ],
    lateCancelDisclosure: RESIDENTIAL_LATE_CANCEL_DISCLOSURE,
    reviewIds: ["nicholas-m", "daumdatta", "merle-f"],
    scope: {
      included:
        "Kitchen counters, stovetop, sinks, bathrooms, reachable dusting, and all floors vacuumed and mopped.",
      addOns:
        "Inside oven +$45, empty refrigerator +$35, reachable interior window glass +$6 (+$9 with tracks), carpet shampooing +$60/room",
    },
    proofOrder: ["tub", "shower", "refrigeratorDetail", "oven", "refrigerator", "vent"],
    faqs: [
      {
        question: "How fast can I see my price and book online?",
        answer:
          "Enter your ZIP code, bedrooms, bathrooms, and square footage above to see your exact flat price in under 30 seconds, then choose an open Monday-Saturday window starting 2 days out.",
      },
      {
        question: "What if something in my agreed checklist is missed?",
        answer:
          "Tell us within 24 hours of completion at (559) 785-2822 and our local team comes back to make it right at no charge.",
      },
    ],
  },
};

function normalizeCity(value: string | null): { key: CityKey; label: string; formValue: string } {
  const normalized = (value || "near-me").trim().toLowerCase().replace(/[ _]+/g, "-");
  const key = Object.prototype.hasOwnProperty.call(CITY_LABELS, normalized)
    ? (normalized as CityKey)
    : "near-me";
  const label = CITY_LABELS[key];
  return {
    key,
    label,
    formValue: key === "near-me" ? "" : label,
  };
}

function detectIntent(
  service: string | null,
  frequency: string | null,
  lane: string | null = null,
): PaidIntent {
  const normalizedLane = (lane || "").trim().toLowerCase();
  const normalizedService = (service || "").trim().toLowerCase();
  const normalizedFrequency = (frequency || "").trim().toLowerCase();

  if (normalizedLane.includes("post") || normalizedService.includes("post")) return "postConstruction";
  if (
    normalizedLane === "commercial" ||
    normalizedLane === "office" ||
    normalizedLane.includes("commercial") ||
    normalizedLane.includes("office") ||
    normalizedService.includes("commercial") ||
    normalizedService.includes("office")
  ) {
    return "commercial";
  }
  if (
    normalizedLane === "deep" ||
    normalizedLane === "deep-clean" ||
    normalizedLane === "deep-cleaning" ||
    normalizedService.includes("deep")
  ) {
    return "deep";
  }
  if (
    normalizedLane === "move-out" ||
    normalizedLane === "move" ||
    normalizedLane === "move-in" ||
    normalizedLane === "moveinout" ||
    normalizedService.includes("move")
  ) {
    return "move";
  }
  if (
    normalizedLane === "recurring" ||
    normalizedService.includes("recurring") ||
    ["recurring", "weekly", "biweekly", "bi-weekly", "monthly"].includes(normalizedFrequency)
  ) {
    return "recurring";
  }
  if (normalizedLane === "brand" || normalizedService === "brand") {
    return "brand";
  }
  return "house";
}

function resolveIntentCopy(intent: PaidIntentConfig, city: { key: CityKey; label: string; formValue: string }): CityCopy {
  if (city.key === "fresno" && intent.byCity.fresno) return intent.byCity.fresno;
  if (city.key === "clovis" && intent.byCity.clovis) return intent.byCity.clovis;
  if (city.key === "madera" && intent.byCity.madera) return intent.byCity.madera;
  if (city.formValue && intent.h1Fallback) {
    return { h1: intent.h1Fallback(city.label), subhead: intent.byCity.default.subhead };
  }
  return intent.byCity.default;
}

function reviewsByIds(ids: readonly string[]): GoogleReview[] {
  const byId = new Map(googleReviews.map((review) => [review.id, review]));
  const ordered = ids.map((id) => byId.get(id)).filter((review): review is GoogleReview => Boolean(review));
  return ordered.length > 0 ? ordered : googleReviews.slice(0, 3);
}

const subscribeHydrated = () => () => {};
const getClientHydrated = () => true;
const getServerHydrated = () => false;

function appendOfferToBookingUrl(baseUrl: string | null, isOffer: boolean): string | null {
  if (!baseUrl || !isOffer) return baseUrl;
  try {
    const url = new URL(baseUrl);
    url.searchParams.set("offer", "first_deep_20");
    return url.toString();
  } catch {
    return baseUrl;
  }
}

function PaidBrand() {
  return (
    <div aria-label="New Star Cleaning" className="flex items-center gap-3">
      <Image
        src="/brand/nsc-lockup-horizontal-reverse.svg"
        alt="New Star Cleaning"
        width={640}
        height={150}
        className="paid-wordmark"
      />
      <span className="paid-topbar-area">{business.serviceAreaName}</span>
    </div>
  );
}

function TrustLine({ commercial = false }: { commercial?: boolean }) {
  return (
    <div className="paid-trust-inline">
      <GoogleRating />
      <span className="paid-trust-facts">
        {commercial
          ? "Hundreds of happy clients, insured, COI available on request, month-to-month, no long contracts"
          : "Hundreds of happy clients, liability insured, COI available on request"}
      </span>
    </div>
  );
}

function ZeroSurpriseScopeSummary({
  scope,
  defaultTier,
}: {
  scope: NonNullable<PaidIntentConfig["scope"]>;
  defaultTier: ScopeTier;
}) {
  return (
    <section className="border-b border-hairline bg-paper" aria-labelledby="paid-scope-summary-title">
      <div className="home-wrap py-12 md:py-16">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="paid-scope-summary-title" className="type-h2 text-ink">
              What is included and optional add-ons
            </h2>
          </div>
          <p className="text-[14px] text-slate">
            Included every visit: our crew brings every supply and tool.
          </p>
        </div>
        <InteractiveScopeExplorer defaultTier={defaultTier} compact />
        <p className="mt-5 border-t border-hairline pt-4 text-[14px] leading-6 text-slate">
          <strong className="font-bold text-ink">24-hour make-it-right promise:</strong>{" "}
          If something included in your agreed scope was missed, tell us within 24 hours and we come back and fix it at no charge. Optional upfront extras: {scope.addOns}.
        </p>
      </div>
    </section>
  );
}

function PaidSplitRevealCard({ pair }: { pair: ProofPair }) {
  const [pos, setPos] = useState<number>(50);
  const draggingRef = useRef(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const updateFromClientX = (clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const nextPct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(95, Math.max(5, nextPct)));
  };

  return (
    <article className="paid-proof-card min-w-0">
      <div className="mb-1.5 flex items-baseline justify-between gap-2 text-[14px]">
        <span className="font-bold text-ink">{pair.title}</span>
        {pair.addOnPrice ? <span className="font-bold text-navy">{pair.addOnPrice}</span> : null}
      </div>
      <div
        ref={stageRef}
        onPointerDown={(event) => {
          if (event.button !== 0 && event.pointerType === "mouse") return;
          draggingRef.current = true;
          event.currentTarget.setPointerCapture?.(event.pointerId);
          updateFromClientX(event.clientX);
        }}
        onPointerMove={(event) => {
          if (!draggingRef.current) return;
          updateFromClientX(event.clientX);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
        }}
        className="paid-proof-frame relative aspect-[4/5] w-full cursor-ew-resize touch-pan-y bg-band select-none"
      >
        <Image
          src={pair.after.src}
          alt={pair.after.alt}
          fill
          sizes="(max-width: 639px) 92vw, (max-width: 1023px) 45vw, 360px"
          className="pointer-events-none object-cover select-none"
        />
        <div
          className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden select-none"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <Image
            src={pair.before.src}
            alt={pair.before.alt}
            fill
            sizes="(max-width: 639px) 92vw, (max-width: 1023px) 45vw, 360px"
            className="pointer-events-none object-cover select-none"
          />
        </div>
        <div
          className="absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-paper"
          style={{ left: `${pos}%` }}
        >
          <div
            role="slider"
            tabIndex={0}
            aria-label={`Compare ${pair.title} before and after cleaning`}
            aria-valuemin={5}
            aria-valuemax={95}
            aria-valuenow={Math.round(pos)}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") {
                event.preventDefault();
                setPos((current) => Math.max(5, current - 5));
              } else if (event.key === "ArrowRight") {
                event.preventDefault();
                setPos((current) => Math.min(95, current + 5));
              } else if (event.key === "Home") {
                event.preventDefault();
                setPos(5);
              } else if (event.key === "End") {
                event.preventDefault();
                setPos(95);
              }
            }}
            className="absolute top-1/2 left-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 touch-none place-items-center rounded-[10px] border-2 border-navy bg-paper text-navy focus-visible:outline-2 focus-visible:outline-gold"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.25}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-5 w-5"
            >
              <path d="m9 8-4 4 4 4" />
              <path d="m15 8 4 4-4 4" />
            </svg>
          </div>
        </div>
      </div>
    </article>
  );
}

function BeforeAfterGallery({ order }: { order: ProofPairKey[] }) {
  const pairs = order.map((key) => ({ key, ...PROOF_PAIRS[key] }));

  return (
    <section className="border-b border-hairline bg-paper" aria-labelledby="paid-proof-title">
      <div className="site-section">
        <div>
          {/* Real New Star work */}
          {/* Six real before-and-after results */}
          <h2 id="paid-proof-title" className="type-h2 text-ink">
            Before and after results from local homes
          </h2>
        </div>

        <div
          id="paid-proof-gallery"
          role="region"
          aria-label="Six New Star before-and-after cleaning results"
          aria-describedby="paid-proof-caption"
          className="paid-proof-gallery mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-8 lg:grid-cols-3"
        >
          {pairs.map((pair) => (
            <PaidSplitRevealCard key={pair.key} pair={pair} />
          ))}
        </div>
        <p id="paid-proof-caption" className="mt-4 max-w-3xl text-[14px] leading-6 text-slate">
          Optional upfront extras: inside oven (+$45) and empty refrigerator (+$35).
        </p>
      </div>
    </section>
  );
}

function ReviewStrip({ reviewIds }: { reviewIds: readonly string[] }) {
  const reviews = reviewsByIds(reviewIds);
  return (
    <section className="border-b border-hairline bg-band" aria-labelledby="paid-reviews-title">
      <div className="site-section">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="paid-reviews-title" className="type-h2 text-ink">
              What customers say on Google
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <GoogleRating prominent />
            <span className="text-[14px] text-slate">Trusted by hundreds of happy clients</span>
          </div>
        </div>
        <div className="mt-6 md:mt-8">
          <ReviewCards showRating reviews={reviews} />
        </div>
      </div>
    </section>
  );
}

function ProcessStrip({ commercial = false }: { commercial?: boolean }) {
  const steps = commercial
    ? [
        ["1", "Share property or project details"],
        ["2", "Quick site walk or photo review"],
        ["3", "Get your written flat-rate quote"],
      ]
    : [
        ["1", "See your exact price online"],
        ["2", "Pick an open Mon-Sat day (2+ days out)"],
        ["3", "$0 charged today; card billed after cleaning"],
      ];

  return (
    <section
      className="border-b border-hairline bg-band"
      aria-label={commercial ? "How the proposal works" : "How online booking works"}
    >
      <div className="home-wrap py-8 sm:py-10">
        <div className="paid-process-grid">
          {steps.map(([number, label]) => (
            <div key={number} className="paid-process-step">
              <span className="paid-process-num">{number}</span>
              <span className="text-base font-bold text-ink lg:text-lg">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQAccordion({ faqs }: { faqs: PaidIntentConfig["faqs"] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="paid-faq-stack">
      {faqs.map((faq, index) => (
        <div key={faq.question} className="paid-faq-item">
          <button
            id={`paid-faq-trigger-${index}`}
            type="button"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left text-base font-bold text-ink transition-colors hover:text-navy lg:text-lg"
            aria-expanded={openIndex === index}
            aria-controls={`paid-faq-panel-${index}`}
          >
            <span>{faq.question}</span>
            <span className="paid-faq-toggle" aria-hidden="true">
              {openIndex === index ? "−" : "+"}
            </span>
          </button>
          <div
            id={`paid-faq-panel-${index}`}
            role="region"
            aria-labelledby={`paid-faq-trigger-${index}`}
            className={openIndex === index ? "pb-4 text-base leading-6 text-slate md:pb-5 lg:text-lg" : "hidden"}
          >
            {faq.answer}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function GoogleAdsLandingPageClient({
  directBookingUrl: rawDirectBookingUrl = null,
  lane = null,
  service = null,
  city: cityParam = null,
  frequency = null,
  offer = null,
}: {
  directBookingUrl?: string | null;
  lane?: string | null;
  service?: string | null;
  city?: string | null;
  frequency?: string | null;
  offer?: string | null;
}) {
  const hasTrackedLandingView = useRef(false);
  const bookingFormRef = useRef<HTMLDivElement | null>(null);
  const hydrated = useSyncExternalStore(subscribeHydrated, getClientHydrated, getServerHydrated);
  const city = useMemo(() => normalizeCity(cityParam), [cityParam]);
  const isFirstDeep20Offer = (offer || "").trim().toLowerCase() === "first_deep_20";
  const intentKey = useMemo(() => {
    if (!service && !lane && !frequency && isFirstDeep20Offer) return "deep" as const;
    return detectIntent(service, frequency, lane);
  }, [service, frequency, lane, isFirstDeep20Offer]);

  const intent = INTENT_CONFIG[intentKey];
  const isProjectRequest = intentKey === "postConstruction";
  const isCommercialRequest = intentKey === "commercial";
  const isBusinessRequest = isProjectRequest || isCommercialRequest;
  const showFirstDeep20 = isFirstDeep20Offer && !isBusinessRequest;
  const isPureOfferLanding = showFirstDeep20 && !service && !lane && !frequency;

  const resolvedCopy = resolveIntentCopy(intent, city);
  const headline = isPureOfferLanding ? FIRST_DEEP_20_OFFER.h1 : resolvedCopy.h1;
  const subhead = isPureOfferLanding ? FIRST_DEEP_20_OFFER.subhead : resolvedCopy.subhead;
  const activeFaqs = isPureOfferLanding ? [...FIRST_DEEP_20_OFFER.faqs] : intent.faqs;

  const compactResidentialHero = !isBusinessRequest;
  const directBookingUrl = appendOfferToBookingUrl(rawDirectBookingUrl, showFirstDeep20);
  const residentialBookingUrl = isBusinessRequest ? null : directBookingUrl;
  const requestedFrequency = frequency?.trim().toLowerCase().replace(/^bi-weekly$/, "biweekly");
  const bookingFrequency =
    intentKey === "recurring" &&
    (requestedFrequency === "weekly" || requestedFrequency === "biweekly" || requestedFrequency === "monthly")
      ? requestedFrequency
      : undefined;
  const heroPhoto = isBusinessRequest
    ? null
    : intentKey === "deep"
      ? PAID_HERO_PHOTOS.deep
      : intentKey === "move"
        ? PAID_HERO_PHOTOS.move
        : PAID_HERO_PHOTOS.house;

  useEffect(() => {
    captureFirstPaidTouch({
      landingService: service || lane || intentKey,
      landingCity: cityParam || city.label,
    });

    if (!hasTrackedLandingView.current) {
      hasTrackedLandingView.current = true;
      trackFunnelEvent("paid_landing_view", {
        source: "google-ads",
        service: intent.serviceDefault,
        city: city.formValue || city.label,
        page: "/google-ads",
        intent: intentKey,
      });
    }
  }, [city.formValue, city.label, intent.serviceDefault, intentKey, lane, service, cityParam]);

  usePaidDropOffTracking({
    service: intent.serviceDefault,
    city: city.formValue || city.label,
    intent: intentKey,
  });

  const trackQuoteCta = (ctaLocation: string) => {
    trackFunnelEvent("quote_cta_click", {
      source: "google-ads",
      service: intent.serviceDefault,
      city: city.formValue || city.label,
      page: "/google-ads",
      intent: intentKey,
      ctaLocation,
    });
  };

  const trackStickyCta = (ctaLocation: string, quote = true) => {
    trackFunnelEvent("sticky_cta_click", {
      source: "google-ads",
      service: intent.serviceDefault,
      city: city.formValue || city.label,
      page: "/google-ads",
      intent: intentKey,
      ctaLocation,
    });
    if (quote) trackQuoteCta(ctaLocation);
  };

  const closingBookingService =
    intentKey === "house" ? "Standard recurring cleaning" : intent.serviceDefault;

  const ssrClosingBookingAnchor = residentialBookingUrl ? (
    <a href={residentialBookingUrl} className="paid-closing-chip">
      Book online
    </a>
  ) : null;

  return (
    <div
      className={
        compactResidentialHero
          ? "site-reference paid-reference paid-flow bg-paper text-ink"
          : "site-reference paid-reference bg-paper text-ink"
      }
    >
      <header className="paid-topbar">
        <div className="home-wrap flex min-h-[64px] items-center justify-between gap-3 py-2">
          <PaidBrand />
          <div className="flex items-center gap-2">
            <a
              href={business.phoneHref.replace("tel:", "sms:")}
              aria-label={`Text ${business.phoneDisplay}`}
              title={`Text ${business.phoneDisplay}`}
              data-phone-location="paid_header_text"
              className="paid-header-icon-btn"
            >
              <Icon name="message" />
              <span className="hidden sm:inline">Text</span>
              <span className="ns-sr sm:hidden">Text {business.phoneDisplay}</span>
            </a>
            <a href={business.phoneHref} className="home-header-quote shrink-0 whitespace-nowrap">
              <Icon name="phone" />
              <span>{business.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </header>

      <section className="paid-hero-band" data-compact-hero={compactResidentialHero || undefined} aria-labelledby="paid-title">
        <div className="home-wrap py-4 sm:py-6 lg:py-8">
          <div className="paid-hero-grid">
            <div className="paid-hero-story">
              <div className="paid-hero-copy min-w-0">
                <p className="paid-eyebrow">{intent.eyebrow}</p>
                <h1 id="paid-title" className="paid-h1">
                  {headline}
                </h1>
                <p className="paid-subhead">{subhead}</p>
                <TrustLine commercial={isBusinessRequest} />
                <ul className="paid-hero-proof-list hidden lg:grid">
                  {intent.proofRow.map((point) => (
                    <li key={point}>
                      <Icon name="check" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {!isBusinessRequest && heroPhoto ? (
                <div className="paid-hero-media">
                  <div className="paid-job-photo">
                    <div className="paid-job-photo-frame">
                      <Image
                        src={heroPhoto.src}
                        alt={heroPhoto.alt}
                        fill
                        priority
                        fetchPriority="high"
                        sizes="(min-width: 1024px) 480px, 348px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            <div id="booking-form" ref={bookingFormRef} className="paid-hero-form site-form-panel min-w-0 scroll-mt-4">
              {isBusinessRequest ? (
                <div data-quote-next="">
                  <CommercialQuoteForm
                    source="google-ads"
                    defaultService={intent.serviceDefault}
                    defaultCity={city.formValue || undefined}
                    title={intent.formTitle}
                    subtitle={
                      isProjectRequest
                        ? "Share your square footage, photos or scope, and handoff date for a written quote."
                        : "Share your square footage and cleaning needs for a written commercial quote. Month-to-month, no long contracts."
                    }
                  />
                </div>
              ) : (
                <QuickQuoteForm
                  source="google-ads"
                  title={intent.formTitle}
                  subtitle={intent.priceLine || "See your exact price online before booking."}
                  landingCity={city.formValue || city.label}
                  defaultService={intent.serviceDefault}
                  directBookingUrl={residentialBookingUrl}
                  {...(showFirstDeep20 ? { offer: "first_deep_20" } : {})}
                  extended
                  paidSearch
                  compact={Boolean(intent.priceLine)}
                  paidFlow={compactResidentialHero}
                  stickyPaidCta={compactResidentialHero}
                  onStickyPaidClick={() => trackStickyCta("sticky_paid")}
                  submitLabel={compactResidentialHero ? "Text me this quote" : undefined}
                  submitAlternative={
                    intent.priceLine ? (
                      <a
                        href={business.phoneHref}
                        data-phone-location="paid_quote_submit"
                        className="mt-1 flex min-h-11 items-center justify-center text-center text-[14px] font-bold text-navy underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                      >
                        Call {business.phoneDisplay}
                      </a>
                    ) : null
                  }
                />
              )}
              <div className="paid-under-form">
                <div className="paid-under-row">
                  <a
                    href={business.phoneHref.replace("tel:", "sms:")}
                    data-phone-location="paid_under_form"
                    className="paid-under-chip"
                  >
                    <Icon name="message" className="h-4 w-4" />
                    <span>{`Text ${business.phoneDisplay}`}</span>
                  </a>
                  <span className="paid-under-meta">
                    {isBusinessRequest
                      ? `${business.hoursDisplay}, month-to-month, no long contracts`
                      : business.hoursDisplay}
                  </span>
                </div>
                <p className="text-[14px] leading-5 text-slate">{intent.lateCancelDisclosure}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {!isBusinessRequest && intent.scope ? (
        <ZeroSurpriseScopeSummary
          scope={intent.scope}
          defaultTier={intentKey === "deep" ? "DEEP" : intentKey === "move" ? "MOVE_OUT" : "STANDARD"}
        />
      ) : null}
      <ReviewStrip reviewIds={intent.reviewIds} />
      {!isBusinessRequest ? <BeforeAfterGallery order={intent.proofOrder} /> : null}
      <ProcessStrip commercial={isBusinessRequest} />

      <section className="bg-paper">
        <div className="site-section grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-start lg:gap-14">
          <div>
            <h2 className="type-h2 text-ink">
              {isBusinessRequest ? "Before we propose the work" : "Before you book"}
            </h2>
            <div className="mt-5">
              <FAQAccordion faqs={activeFaqs} />
            </div>
          </div>

          <div id="paid-footer">
            <h2>
              {isCommercialRequest
                ? "Request a commercial quote"
                : isProjectRequest
                  ? "Request a post-construction quote"
                  : "Check your price and book online"}
            </h2>
            <p className="mt-3 max-w-md text-base leading-6 text-slate lg:text-lg">
              {isCommercialRequest
                ? "Send your square footage, schedule, and priority areas for a written quote. Month-to-month, no long contracts."
                : isProjectRequest
                  ? "Send your square footage and target handoff date for a written final-clean quote. Insured, COI available on request."
                  : "Enter your ZIP above to see your flat rate, pick an open Mon-Sat spot starting 2 days out, or have us text your quote. $0 charged today. Free cancellation until 24 hours before; 50% fee within 24 hours."}
            </p>
            <div className="paid-closing-actions">
              <a
                href="#booking-form"
                onClick={() => trackQuoteCta("closing_section")}
                className="paid-closing-primary"
              >
                {isBusinessRequest ? "Request walkthrough" : "See your price & book"}
              </a>
              <div className="paid-closing-links">
                <a
                  href={business.phoneHref}
                  className="paid-closing-chip"
                  aria-label={`Call ${business.phoneDisplay}`}
                >
                  <Icon name="phone" className="h-4 w-4" />
                  <span>Call</span>
                </a>
                <a
                  href={business.phoneHref.replace("tel:", "sms:")}
                  data-phone-location="paid_closing_text"
                  className="paid-closing-chip"
                  aria-label={`Text ${business.phoneDisplay}`}
                >
                  <Icon name="message" className="h-4 w-4" />
                  <span>Text</span>
                </a>
                {residentialBookingUrl ? (
                  hydrated ? (
                    <Suspense fallback={ssrClosingBookingAnchor}>
                      <BookingPortalLink
                        baseUrl={residentialBookingUrl}
                        sourcePage="/google-ads"
                        ctaLocation="paid_closing"
                        service={closingBookingService}
                        city={city.formValue || undefined}
                        frequency={bookingFrequency}
                        {...(showFirstDeep20 ? { offer: "first_deep_20" } : {})}
                        label="Book online"
                        showIcon={false}
                        className="paid-closing-chip"
                      />
                    </Suspense>
                  ) : (
                    ssrClosingBookingAnchor
                  )
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="paid-legal-footer">
        <div className="home-wrap flex flex-col gap-2 text-[14px] text-white/85 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>
              <strong className="font-bold text-white">New Star Cleaning LLC</strong>, Fresno, Clovis &amp; Madera, CA
            </span>
            <a
              href={business.phoneHref}
              className="inline-flex min-h-[44px] min-w-[44px] items-center whitespace-nowrap underline underline-offset-4 hover:text-white"
            >
              {business.phoneDisplay}
            </a>
          </p>
          <div className="flex items-center gap-2">
            <a
              href="/privacy"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 underline underline-offset-4 hover:text-white"
            >
              Privacy
            </a>
            <a
              href="/terms"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 underline underline-offset-4 hover:text-white"
            >
              Terms
            </a>
          </div>
        </div>
      </footer>

      {isBusinessRequest ? (
        <PaidQuoteStickyCTA
          formRef={bookingFormRef}
          href="#booking-form"
          label="Request walkthrough"
          onClick={() => trackStickyCta("sticky_mobile")}
          onCallClick={() => trackStickyCta("sticky_mobile_call", false)}
        />
      ) : null}
    </div>
  );
}
