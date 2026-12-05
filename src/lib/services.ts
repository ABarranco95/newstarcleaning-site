export interface ServiceDefinition {
  slug: "standard-cleaning" | "deep-cleaning" | "move-out-cleaning";
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  startingPrice?: number;
  whatsIncluded: { title: string; items: string[] }[];
  availableAddOns: { title: string; description: string }[];
  notIncluded: string[];
  scopeNotes: string[];
  bestFor: string[];
  schemaServiceType: string;
  faqs?: { question: string; answer: string }[];
  processSteps?: { title: string; description: string }[];
  localNotes?: string;
}

export const moveOutConditionNote =
  "Pricing assumes normal move-out condition. Heavy grease, heavy dust or long-neglected areas may need a heavy-duty quote. Tell us about those areas before booking so we can review the work and price with you.";

export const serviceLimitations = [
  "Laundry, folding, ironing, or changing linens",
  "Washing dishes, loading dishwashers, or clearing sinks full of dishes",
  "Organizing, decluttering, sorting belongings, packing, or unpacking",
  "Making beds or arranging personal items",
  "Moving heavy furniture, appliances, or items over 25 pounds",
  "Biohazards, pest waste, mold remediation, hoarding cleanup, or bodily fluids",
  "Exterior windows, pressure washing, or restoration work",
  "Wall washing, paint removal, ceiling washing, or ladder work above normal reach",
];

export const clientPrepChecklist = [
  "Pick up clothes, toys, paperwork, and loose items before the appointment.",
  "Clear sinks and counters enough for the cleaner to access the surfaces.",
  "Put away valuables, fragile items, personal documents, and medications.",
  "Let us know about pets, gate codes, alarms, parking, and priority rooms.",
  "Request add-ons before the visit so the quote and time window are accurate.",
];

export const services: ServiceDefinition[] = [
  {
    slug: "standard-cleaning",
    name: "Standard house cleaning",
    shortName: "Standard cleaning",
    startingPrice: 165,
    tagline:
      "Recurring weekly, bi-weekly, or monthly cleaning to keep your home consistently fresh.",
    description:
      "Standard cleaning keeps an already maintained home comfortable week to week. The visit covers accessible surfaces, kitchens, bathrooms, bedrooms, living areas, and floors on a weekly, bi-weekly, or monthly schedule.",
    // Mirrors getRoomGroupsForTier("STANDARD") in lib/cleaningScope.ts (22 tasks).
    whatsIncluded: [
      {
        title: "Kitchen & Dining",
        items: [
          "Cleared counters and backsplash wiped and sanitized",
          "Sink basin scrubbed and faucet polished",
          "Stovetop, burner grates, and control knobs degreased",
          "Range hood exterior wiped",
          "Microwave wiped inside and out when empty",
          "Fridge, oven, and dishwasher exteriors wiped",
          "Cabinet and drawer fronts spot-cleaned around pulls",
        ],
      },
      {
        title: "Bathrooms & Tile",
        items: [
          "Toilets scrubbed and disinfected: bowl, seat, lid, and exterior",
          "Tubs, showers, and tile walls scrubbed and rinsed",
          "Mirrors and shower glass polished streak-free",
          "Vanity counters, sinks, and faucets scrubbed and dried",
          "Vanity cabinet fronts spot-cleaned",
          "Towel bars, paper holders, and reachable fixtures wiped",
        ],
      },
      {
        title: "Bedrooms & Living",
        items: [
          "Furniture tops, dressers, shelves, and tables dusted",
          "Ceiling fans and light fixtures dusted within reach",
          "Mirrors and reachable glass tabletops cleaned",
          "Lamps, picture frames, and decor surfaces lightly dusted",
          "Visible cobwebs cleared from corners and ceilings within reach",
        ],
      },
      {
        title: "Entryways, Closets & Floors",
        items: [
          "Front entry, foyer, and hallway surfaces wiped",
          "Carpets and rugs vacuumed throughout",
          "Hard floors vacuumed and damp-mopped throughout",
          "Trash emptied and liners replaced",
        ],
      },
    ],
    // Mirrors OPTIONAL_ADDONS in lib/cleaningScope.ts.
    availableAddOns: [
      {
        title: "Inside oven (+$45)",
        description: "Racks, walls, and door glass degreased. Oven must be cool and empty.",
      },
      {
        title: "Inside fridge (+$35)",
        description: "Shelves, bins, and drawers washed once food is cleared.",
      },
      {
        title: "Interior windows (+$9 or +$6 per window)",
        description:
          "Reachable interior panes with tracks and sills (+$9) or glass only (+$6). Screens, exterior windows, and ladder work are not included.",
      },
      {
        title: "Blind dusting (+$5 per set)",
        description: "Both sides of every slat dusted on accessible blinds.",
      },
      {
        title: "Carpet shampoo (+$60 per room)",
        description: "Hot-water extraction per room. Stairs +$45, hallways +$30.",
      },
      {
        title: "Inside empty cabinets (quoted)",
        description: "Cleared kitchen and bath cabinets wiped inside. Mention it in your booking notes.",
      },
    ],
    notIncluded: serviceLimitations,
    scopeNotes: [
      "Standard cleaning is priced for visible, accessible surfaces.",
      "Add-ons must be requested before the appointment so time and pricing are accurate.",
      "Heavy buildup, neglected areas, or a first-time reset may require deep cleaning instead of standard cleaning.",
    ],
    bestFor: [
      "Busy households that want consistent cleaning",
      "Families with kids or pets who need floors, kitchens, and bathrooms maintained",
      "Clients whose home is picked up enough for surfaces to be accessible",
    ],
    schemaServiceType: "Standard and recurring house cleaning",
    processSteps: [
      {
        title: "Quote and confirm",
        description:
          "Request a quote online or call us. We confirm your service type, frequency, add-ons, access details, and priority rooms before the visit.",
      },
      {
        title: "Cleaner arrives",
        description:
          "Your cleaner brings their own cleaning supplies, confirms any priority areas, and starts the agreed cleaning scope.",
      },
      {
        title: "Room-by-room clean",
        description:
          "We work through the kitchen, bathrooms, bedrooms, living areas, and floors based on the standard cleaning checklist.",
      },
      {
        title: "Final check",
        description:
          "Your cleaner does a final pass before leaving. If something in the agreed scope was missed, let us know within 24 hours.",
      },
    ],
    faqs: [
      {
        question: "Is recurring house cleaning the same as maid service?",
        answer:
          "Yes: if you are searching for recurring maid service or regular house cleaning in Fresno, Clovis, or Madera, this is the service you want. We focus strictly on room-by-room cleaning across kitchens, bathrooms, dusting, and floors on a weekly, bi-weekly, or monthly schedule. We do not do laundry, wash dishes, make beds, or organize belongings so every visit goes toward cleaning your home.",
      },
      {
        question: "Do you wash dishes, do laundry, or make beds?",
        answer:
          "No. Dishes, laundry, folding, ironing, bed making, changing linens, and organizing belongings are not included in our services.",
      },
      {
        question: "Can I add inside oven, fridge, cabinets, or windows?",
        answer:
          "Yes, some detail items can be added when requested before the appointment. Add-ons are priced separately and need enough time on the schedule.",
      },
      {
        question: "How should I prepare for a standard cleaning?",
        answer:
          "Please pick up clutter, clothing, toys, paperwork, and personal items before we arrive. We clean around items left out, but we do not organize or move belongings to create access.",
      },
      {
        question: "What if my home needs more than standard cleaning?",
        answer:
          "If there is heavy buildup, neglected areas, or first-time detail work, we may recommend a deep cleaning so the cleaner has enough time to reset the home properly.",
      },
      {
        question: "How is recurring cleaning priced?",
        answer:
          "Your quote reflects the home’s size, condition, visit frequency, and any optional work. Choose weekly, bi-weekly, or monthly visits; if the home needs an initial deep clean, we explain that before you commit.",
      },
    ],
    localNotes:
      "New Star Cleaning provides recurring house cleaning in Fresno, Clovis, Madera, and close-in Fresno neighborhoods. We confirm the day and time before booking.",
  },
  {
    slug: "deep-cleaning",
    name: "Deep house cleaning",
    shortName: "Deep cleaning",
    startingPrice: 235,
    tagline:
      "A detailed reset for accessible surfaces, buildup, baseboards, fixtures, and first-time cleans.",
    description:
      "Deep cleaning is a detailed reset for first-time visits, seasonal cleaning, and homes with visible buildup. It covers accessible kitchen and bathroom surfaces, floors, baseboards, door frames, vent covers, ceiling fan blades, light fixtures, reachable grout, trim, and floor edges.",
    // Mirrors getRoomGroupsForTier("DEEP") in lib/cleaningScope.ts (34 tasks).
    whatsIncluded: [
      {
        title: "Kitchen & Dining",
        items: [
          "Cleared counters and backsplash wiped and sanitized",
          "Sink basin scrubbed and faucet polished",
          "Stovetop, burner grates, and control knobs degreased",
          "Range hood exterior wiped",
          "Microwave wiped inside and out when empty",
          "Fridge, oven, and dishwasher exteriors wiped",
          "Full cabinet faces, handles, and pulls hand-wiped",
          "Backsplash grease and grout lines hand-scrubbed",
          "Small-appliance exteriors wiped and detailed",
          "Kitchen baseboards, toe kicks, and door casings hand-wiped",
        ],
      },
      {
        title: "Bathrooms & Tile",
        items: [
          "Toilets scrubbed and disinfected: bowl, seat, lid, and exterior",
          "Tubs, showers, and tile walls scrubbed and rinsed",
          "Mirrors and shower glass polished streak-free",
          "Vanity counters, sinks, and faucets scrubbed and dried",
          "Vanity cabinet faces and handles fully hand-wiped",
          "Towel bars, paper holders, and reachable fixtures wiped",
          "Shower-glass mineral spots, soap scum, and reachable grout scrubbed",
          "Behind the toilet base, hinges, and tight floor corners detailed",
          "Bathroom baseboards, door frames, and exhaust vent cover wiped",
        ],
      },
      {
        title: "Bedrooms & Living",
        items: [
          "Furniture tops, dressers, shelves, and tables dusted",
          "Ceiling fan blades and light fixtures hand-wiped within reach",
          "Mirrors and reachable glass tabletops cleaned",
          "Lamps, picture frames, and decor surfaces lightly dusted",
          "Visible cobwebs cleared from corners and ceilings within reach",
          "Baseboards hand-wiped room by room",
          "Doors, door frames, and light switch plates wiped",
          "Return vents and register covers wiped",
          "Window sills and lock ledges wiped",
        ],
      },
      {
        title: "Entryways, Closets & Floors",
        items: [
          "Front entry, foyer, and hallway surfaces wiped",
          "Carpets and rugs vacuumed throughout",
          "Hard floors vacuumed and damp-mopped throughout",
          "Trash emptied and liners replaced",
          "Floor edges and tight corners detailed with a crevice tool",
          "Under accessible furniture vacuumed without moving heavy pieces",
        ],
      },
    ],
    // Mirrors OPTIONAL_ADDONS in lib/cleaningScope.ts.
    availableAddOns: [
      {
        title: "Inside oven (+$45)",
        description: "Racks, walls, and door glass degreased. Oven must be cool and empty.",
      },
      {
        title: "Inside fridge (+$35)",
        description: "Shelves, bins, and drawers washed once food is cleared.",
      },
      {
        title: "Interior windows (+$9 or +$6 per window)",
        description:
          "Reachable interior panes with tracks and sills (+$9) or glass only (+$6). Exterior windows, screens, and ladder work are not included.",
      },
      {
        title: "Blind dusting (+$5 per set)",
        description: "Both sides of every slat dusted on accessible blinds.",
      },
      {
        title: "Carpet shampoo (+$60 per room)",
        description: "Hot-water extraction per room. Stairs +$45, hallways +$30.",
      },
      {
        title: "Inside empty cabinets (quoted)",
        description: "Cleared kitchen and bath cabinets or pantry shelves wiped inside. Mention it in your booking notes.",
      },
    ],
    notIncluded: serviceLimitations,
    scopeNotes: [
      "Deep cleaning is not restoration cleaning. Heavy grease, hard-water damage, mold, paint, or permanent staining may not fully come off.",
      "Inside the oven, refrigerator, cabinets, and interior window glass are add-ons unless the quote specifically includes them.",
      "The home still needs to be picked up enough for surfaces to be accessible.",
    ],
    bestFor: [
      "First-time clients starting recurring service",
      "Seasonal resets and homes that need more detail than standard cleaning",
      "Homes with buildup on reachable surfaces, fixtures, baseboards, and floors",
    ],
    schemaServiceType: "Deep house cleaning",
    processSteps: [
      {
        title: "Scope review",
        description:
          "We confirm the rooms, buildup level, add-ons, and priority areas before the visit so expectations match the scheduled time.",
      },
      {
        title: "Kitchen and bathrooms",
        description:
          "We focus first on high-use rooms, cleaning accessible surfaces, fixtures, sinks, tubs, showers, toilets, and floor edges.",
      },
      {
        title: "Detail pass",
        description:
          "Baseboards, reachable fan blades, vent covers, door frames, switch plates, sills, and trim are cleaned where accessible.",
      },
      {
        title: "Floors and final check",
        description:
          "Floors are vacuumed or swept and mopped, then the cleaner does a final check against the agreed scope.",
      },
    ],
    faqs: [
      {
        question: "Does deep cleaning include inside the oven, fridge, and cabinets?",
        answer:
          "Not automatically. Deep cleaning includes more detail than standard cleaning, but inside oven, inside refrigerator, inside cabinets, and interior windows are add-ons unless your quote specifically includes them.",
      },
      {
        question: "Is deep cleaning good for cluttered homes?",
        answer:
          "Deep cleaning is for cleaning accessible surfaces, not organizing. Clothes, toys, paperwork, dishes, and personal items need to be picked up before we arrive so the cleaner can reach the areas being cleaned.",
      },
      {
        question: "Will deep cleaning remove permanent stains or damage?",
        answer:
          "We remove normal buildup where possible, but deep cleaning is not restoration. Permanent stains, damaged grout, mold, heavy grease damage, hard-water etching, paint, and worn surfaces may not fully come clean.",
      },
      {
        question: "How long does deep cleaning take?",
        answer:
          "Most 3-bedroom homes take several hours depending on buildup, bathrooms, pets, and add-ons. We confirm the expected time window when we quote the job.",
      },
      {
        question: "What is not included in deep cleaning?",
        answer:
          "Laundry, dishes, bed making, organizing, heavy furniture moving, biohazards, exterior windows, and restoration work are not included. Carpet shampooing can be added separately by room, hallway, or stairway.",
      },
      {
        question: "Why does deep cleaning cost more than standard cleaning?",
        answer:
          "Deep cleaning includes more work on buildup, baseboards, fixtures, and floor edges. That takes longer than a standard visit. Your quote accounts for the home’s size, condition, and requested work.",
      },
    ],
    localNotes:
      "New Star Cleaning provides deep cleaning in Fresno, Clovis, Madera, and close-in Fresno neighborhoods. We confirm the day and time before booking.",
  },
  {
    slug: "move-out-cleaning",
    name: "Move-out cleaning",
    shortName: "Move-out cleaning",
    startingPrice: 325,
    tagline:
      "Empty-home cleaning for move-outs, move-ins, sellers, landlords, and property turnovers.",
    description:
      "Move-out cleaning is a detailed empty-home service for tenants, owners, buyers, sellers, and property turnovers. It covers accessible room surfaces, kitchens, bathrooms, floors, baseboards, fixtures, and empty cabinet, drawer, and closet interiors. Inside the oven and refrigerator can be added separately.",
    // Mirrors getRoomGroupsForTier("MOVE_OUT") in lib/cleaningScope.ts (all 40 tasks).
    whatsIncluded: [
      {
        title: "Kitchen & Dining",
        items: [
          "Cleared counters and backsplash wiped and sanitized",
          "Sink basin scrubbed and faucet polished",
          "Stovetop, burner grates, and control knobs degreased",
          "Range hood exterior wiped",
          "Microwave wiped inside and out when empty",
          "Fridge, oven, and dishwasher exteriors wiped",
          "Full cabinet faces, handles, and pulls hand-wiped",
          "Backsplash grease and grout lines hand-scrubbed",
          "Small-appliance exteriors wiped and detailed",
          "Kitchen baseboards, toe kicks, and door casings hand-wiped",
          "Inside empty cabinets, drawers, and pantry shelves wiped",
          "Empty dishwasher interior, filter, and range hood filter degreased",
        ],
      },
      {
        title: "Bathrooms & Tile",
        items: [
          "Toilets scrubbed and disinfected: bowl, seat, lid, and exterior",
          "Tubs, showers, and tile walls scrubbed and rinsed",
          "Mirrors and shower glass polished streak-free",
          "Vanity counters, sinks, and faucets scrubbed and dried",
          "Vanity cabinet faces and handles fully hand-wiped",
          "Towel bars, paper holders, and reachable fixtures wiped",
          "Shower-glass mineral spots, soap scum, and reachable grout scrubbed",
          "Behind the toilet base, hinges, and tight floor corners detailed",
          "Bathroom baseboards, door frames, and exhaust vent cover wiped",
          "Inside empty vanities, drawers, and medicine cabinets wiped",
        ],
      },
      {
        title: "Bedrooms & Living",
        items: [
          "Furniture tops, dressers, shelves, and tables dusted",
          "Ceiling fan blades and light fixtures hand-wiped within reach",
          "Mirrors and reachable glass tabletops cleaned",
          "Lamps, picture frames, and decor surfaces lightly dusted",
          "Visible cobwebs cleared from corners and ceilings within reach",
          "Baseboards hand-wiped room by room",
          "Doors, door frames, and light switch plates wiped",
          "Return vents and register covers wiped",
          "Window sills and lock ledges wiped",
          "Accessible blinds dusted on both sides",
        ],
      },
      {
        title: "Entryways, Closets & Floors",
        items: [
          "Front entry, foyer, and hallway surfaces wiped",
          "Carpets and rugs vacuumed throughout",
          "Hard floors vacuumed and damp-mopped throughout",
          "Trash emptied and liners replaced",
          "Floor edges and tight corners detailed with a crevice tool",
          "Vacant floors vacuumed and mopped wall to wall",
          "Inside empty closets: shelves, rods, and floors wiped",
          "Empty laundry area shelves, cabinets, and floor wiped",
        ],
      },
    ],
    // Mirrors OPTIONAL_ADDONS in lib/cleaningScope.ts (blind dusting and empty
    // cabinets are already included on Move-Out, so they are not listed here).
    availableAddOns: [
      {
        title: "Inside oven (+$45)",
        description: "Racks, walls, and door glass degreased. Oven must be cool and empty.",
      },
      {
        title: "Inside fridge (+$35)",
        description: "Shelves, bins, and drawers washed once the fridge is emptied.",
      },
      {
        title: "Interior windows (+$9 or +$6 per window)",
        description:
          "Reachable interior panes with tracks and sills (+$9) or glass only (+$6). Exterior windows, screens, and ladder work are not included.",
      },
      {
        title: "Carpet shampoo (+$60 per room)",
        description: "Hot-water extraction per room. Stairs +$45, hallways +$30.",
      },
      {
        title: "Custom requests (quoted)",
        description:
          "Heavy slat-by-slat blind washing (+$15 per set), empty garage or patio sweeping, and extra time for heavy buildup are quoted before the visit.",
      },
    ],
    notIncluded: serviceLimitations,
    scopeNotes: [
      "Move-out cleaning assumes the home is empty or mostly empty before we arrive.",
      "We do not haul trash, move furniture, pack belongings, repair damage, or control a landlord deposit decision.",
      "Empty cabinet, drawer, and closet interiors are included. Oven and refrigerator interiors available as add-ons; all interiors must be emptied before cleaning.",
    ],
    bestFor: [
      "Tenants moving out",
      "Landlords and property managers turning units",
      "Buyers and sellers between closing dates",
      "Empty homes that need surfaces reset before move-in",
    ],
    schemaServiceType: "Move-in and move-out cleaning",
    processSteps: [
      {
        title: "Schedule and confirm",
        description:
          "We confirm the date, home size, empty-home status, appliance/cabinet access, add-ons, and deadline before the visit.",
      },
      {
        title: "Access and priorities",
        description:
          "Your cleaner confirms access, priority rooms, and any quoted add-ons before starting the move-out checklist.",
      },
      {
        title: "Full empty-home clean",
        description:
          "We clean kitchens, bathrooms, empty cabinet and drawer interiors, closets, accessible trim, fixtures, and floors, plus any requested appliance add-ons.",
      },
      {
        title: "Final scope check",
        description:
          "The cleaner checks the completed work against the agreed move-out scope. Anything outside the quote can be reviewed separately.",
      },
    ],
    faqs: [
      {
        question: "Is everything included in a move-out clean?",
        answer:
          "The service covers the empty home: kitchens, bathrooms, floors, baseboards, fixtures, accessible blinds, and empty cabinet, drawer, and closet interiors. Inside the oven and refrigerator, interior window glass, and reachable window tracks are optional add-ons. The quote lists the work before you book.",
      },
      {
        question: "How much does move-out cleaning cost?",
        answer:
          "It depends on home size, condition, and optional work such as oven, refrigerator, or window cleaning. Empty cabinet, drawer, and closet interiors are included. We confirm the total before booking.",
      },
      {
        question: "Does move-out cleaning include inside the oven, fridge, and cabinets?",
        answer:
          "Empty cabinet and drawer interiors are included in move-out cleaning. Inside the oven and refrigerator are priced separately when requested. Empty these areas before the visit so the cleaner can reach the surfaces.",
      },
      {
        question: "Do you remove trash, furniture, or leftover belongings?",
        answer:
          "No. We clean surfaces; we do not haul trash, move furniture, pack, unpack, or remove personal belongings. The home should be empty or mostly empty before we arrive.",
      },
      {
        question: "Will a move-out clean get my deposit back?",
        answer:
          "No cleaning company controls a landlord or property manager's deposit decision. We clean against a clear move-out scope, but damage, wear, repairs, paint, carpet condition, and lease rules are outside our control.",
      },
      {
        question: "Do you shampoo carpets or repair walls?",
        answer:
          "Carpet shampooing is available as an optional priced add-on by room, hallway, or stairway when requested ahead of time. Repairs, paint touch-ups, wall washing, and restoration work are not part of our cleaning service.",
      },
      {
        question: "What should be done before a move-out cleaning?",
        answer:
          "Remove belongings, trash, dishes, food, and loose items. Empty appliances, cabinets, drawers, closets, and rooms so the cleaner can access the surfaces.",
      },
      {
        question: "Why do move-out quotes include the whole home?",
        answer:
          "Move-out cleaning covers the empty home rather than a few selected rooms: kitchens, bathrooms, cabinets, drawers, closets, baseboards, and floors. Oven, refrigerator, and window work can be added. The quote accounts for the home’s size and condition before the appointment.",
      },
    ],
    localNotes:
      "New Star Cleaning provides move-out cleaning in Fresno, Clovis, Madera, and close-in Fresno neighborhoods. Timing depends on your deadline, the home's size and condition, and the extras you add. We confirm the day before booking.",
  },
];

export function getService(slug: string): ServiceDefinition | undefined {
  return services.find((s) => s.slug === slug);
}

/**
 * Returns the standalone room-by-room list for a service. Each tier is written
 * as a complete customer-facing scope so readers do not have to combine plans.
 */
export function getFullIncludedList(slug: string) {
  return services.find((service) => service.slug === slug)?.whatsIncluded || [];
}
