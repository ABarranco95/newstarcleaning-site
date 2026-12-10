import {
  acVentPair,
  bathroomResultPhotos,
  cleanBathroomPhoto,
  doubleVanityPair,
  emptyHomeResultPhotos,
  fridgeInteriorPair,
  homeResultPhotos,
  jettedTubPair,
  kitchenIslandPair,
  kitchenSurfacesPhoto,
  luxuryBathPair,
  miniBlindsPair,
  moveoutKitchenPair,
  showerPanPair,
  tealTileTubPair,
  vanityDetailPhoto,
  verifiedOvenPair,
  verifiedShowerCaddiesPair,
  type RealWorkPair,
  type RealWorkPhoto,
} from "@/lib/realWorkPhotos";
import type { ServiceDefinition } from "@/lib/services";

export type ProofLayout = "cadence" | "reveal" | "handoff";

type ServicePresentation = {
  photo: RealWorkPhoto;
  summary: string;
  boundary: string;
  /** Owner-voice first paragraph: fit and outcome, not a safety audit. */
  lead: string;
  proofLayout: ProofLayout;
  /** Filename-stable real New Star photos: first is the feature frame. */
  proofPhotos: RealWorkPhoto[];
  /** Optional tag per proof photo (index 1+): "Included" / "Add-on" honesty markers. */
  proofPhotoTags?: Record<number, string>;
  /** Verified same-surface before/after pair; only set where one exists. */
  proofPair?: RealWorkPair;
  proofPairs?: RealWorkPair[];
  pairNote?: string;
};

export const servicePresentation: Record<ServiceDefinition["slug"], ServicePresentation> = {
  "standard-cleaning": {
    photo: homeResultPhotos[2],
    summary:
      "For an already maintained home. Kitchens, bathrooms, reachable blinds and window sills, dusting, and floors on a weekly, bi-weekly, or monthly schedule, with all cleaning supplies and equipment included.",
    boundary:
      "Heavy buildup may need a deep clean first. Oven, fridge, cabinet interiors, interior windows, heavy hand-washed blind slats ($15/set), and carpet shampooing are optional add-ons.",
    lead: "For a home that needs steady upkeep. We scrub the sinks, sanitize the bathrooms, wipe the kitchen surfaces, dust reachable blinds and window sills, and vacuum and mop the floors with our own supplies and equipment.",
    proofLayout: "cadence",
    proofPhotos: [
      homeResultPhotos[0],
      bathroomResultPhotos[1],
      kitchenSurfacesPhoto,
      vanityDetailPhoto,
    ],
    proofPair: kitchenIslandPair,
    proofPairs: [
      kitchenIslandPair,
      doubleVanityPair,
      showerPanPair,
      tealTileTubPair,
      acVentPair,
      miniBlindsPair,
    ],
    pairNote:
      "Real Fresno, Clovis, and Madera rooms reset during our residential cleaning visits. Surface wear and permanent etching can remain.",
  },
  "deep-cleaning": {
    photo: cleanBathroomPhoto,
    summary:
      "Everything in Standard plus dedicated time for heavy shower-glass mineral descaling, hand-wiped baseboards, door frames, switch plates, vent covers, ceiling fans, and reachable fixtures.",
    boundary:
      "Oven, fridge, cabinet interiors, interior windows, heavy hand-washed blind slats ($15/set), and carpet shampooing are optional add-ons.",
    lead: "For the buildup you notice every time you walk past it. We bring all cleaning supplies and equipment, clean the kitchen, bathrooms, reachable blinds, and floors, then spend extra time on shower glass, baseboards, door frames, and fixtures.",
    proofLayout: "reveal",
    proofPhotos: [
      bathroomResultPhotos[1],
      bathroomResultPhotos[2],
      emptyHomeResultPhotos[3],
    ],
    proofPair: showerPanPair,
    proofPairs: [
      showerPanPair,
      luxuryBathPair,
      jettedTubPair,
      verifiedShowerCaddiesPair,
      acVentPair,
      miniBlindsPair,
    ],
    pairNote:
      "Walk-in shower pan and tile scrubbed during a deep clean. Surface condition affects the result; wear and staining can remain.",
  },
  "move-out-cleaning": {
    photo: emptyHomeResultPhotos[5],
    summary:
      "Essentials Turnover covers the full empty home: kitchens, bathrooms, edge-to-edge floors, baseboards, dusted blinds, and empty kitchen/bath cabinets, drawers, pantry shelves, and closets inside and out.",
    boundary:
      "Oven and refrigerator interiors, interior window glass and tracks, heavy hand-washed blind slats ($15/set), and carpet shampooing are optional add-ons (or bundle fridge, oven, and auto-sized windows in 1 click with Complete Out-the-Door). Deposit returns are not guaranteed.",
    lead: "Moving out or getting the keys? Essentials Turnover cleans the empty home's kitchen, bathrooms, baseboards, reachable blinds, and floors, with empty cabinets, drawers, pantry shelves, and closets included inside and out.",
    proofLayout: "handoff",
    proofPhotos: [
      emptyHomeResultPhotos[0],
      emptyHomeResultPhotos[5],
      emptyHomeResultPhotos[2],
    ],
    proofPhotoTags: { 2: "Add-on" },
    proofPair: moveoutKitchenPair,
    proofPairs: [
      moveoutKitchenPair,
      fridgeInteriorPair,
      verifiedOvenPair,
      showerPanPair,
      doubleVanityPair,
      tealTileTubPair,
    ],
    pairNote:
      "Empty move-out kitchen and appliance detail from our work. Empty cabinets are included in Essentials Turnover; inside oven, inside refrigerator, and interior windows are optional add-ons.",
  },
};
