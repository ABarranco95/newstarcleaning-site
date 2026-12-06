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

export const includedEveryVisitStandards = [
  "All professional cleaning supplies and solutions brought by our crew",
  "Color-coded microfiber cloths to prevent kitchen and bath cross-contamination",
  "HEPA-grade vacuum equipment for carpets, rugs, hardwood, tile, and LVP",
  "Dry dusting of reachable blinds and window sills on every visit",
] as const;

export const moveOutConditionNote =
  "Pricing assumes normal move-out condition. Heavy grease, heavy dust, or long-neglected areas may need a heavy-duty quote. Tell us about those areas before booking so we can review the work and price with you.";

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
      "Standard cleaning keeps an already maintained home comfortable week to week. Every visit includes all professional cleaning supplies, color-coded microfiber cloths, HEPA-grade vacuum equipment, and dry dusting of reachable blinds and window sills across kitchens, bathrooms, bedrooms, living areas, and floors.",
    whatsIncluded: [
      {
        title: "Kitchen",
        items: [
          "Counters and backsplashes wiped where cleared",
          "Stovetop, burner grates, knobs, and range hood exterior cleaned",
          "Microwave interior wiped if empty and accessible",
          "Dishwasher, refrigerator, and major appliance exteriors wiped",
          "Sink basin scrubbed and faucet fixtures polished",
          "Cabinet fronts spot-cleaned around pulls and high-touch edges",
          "Floors vacuumed with HEPA-grade equipment or swept and mopped",
          "Trash emptied from accessible bins",
        ],
      },
      {
        title: "Bathrooms",
        items: [
          "Toilets scrubbed and disinfected inside, behind, and around the base",
          "Tub and shower surfaces scrubbed and rinsed",
          "Vanity counters, sinks, mirrors, and chrome fixtures cleaned",
          "Cabinet fronts spot-cleaned",
          "Floors vacuumed or swept and mopped",
          "Trash emptied from accessible bins",
        ],
      },
      {
        title: "Bedrooms, living areas and whole-home standards",
        items: [
          "All professional cleaning supplies, color-coded microfiber cloths, and HEPA-grade vacuums included",
          "Reachable blinds and window sills dry-dusted",
          "Accessible dressers, tables, shelves, and surfaces dusted",
          "Light fixtures and ceiling fans dusted within normal reach",
          "Mirrors and reachable interior glass cleaned",
          "Visible cobwebs removed within normal reach",
          "Carpets, rugs, hardwood, tile, and LVP floors vacuumed or swept and mopped",
          "Trash emptied from accessible bins",
        ],
      },
    ],
    availableAddOns: [
      {
        title: "Inside oven ($45)",
        description:
          "Interior oven racks, walls, and door glass cleaned when the oven is cool, empty, and safe to service.",
      },
      {
        title: "Inside refrigerator ($35)",
        description:
          "Interior shelves, crisper drawers, and walls washed clean when food is removed or consolidated before arrival.",
      },
      {
        title: "Inside cabinets or drawers",
        description:
          "Interior cabinet or drawer wipe-outs can be added when they are emptied before the visit.",
      },
      {
        title: "Interior window glass and tracks ($6-$9/window)",
        description:
          "Reachable interior window glass ($6/window), tracks and sills ($3/window), or both ($9/window) can be added. Screens, exterior windows, and ladder work are not included.",
      },
      {
        title: "Heavy blind cleaning ($15/set)",
        description:
          "Optional hand-washing for stained or grease-coated blind slats. Dry dusting of reachable blinds and window sills is already included on every visit.",
      },
      {
        title: "Extra pet hair detail",
        description:
          "Additional vacuuming and lint detail can be added for heavy pet hair homes when quoted ahead of time.",
      },
      {
        title: "Carpet shampooing ($60/room)",
        description:
          "Carpet shampooing can be added by room ($60), stairway ($45), or hallway ($30) when requested before the appointment.",
      },
    ],
    notIncluded: serviceLimitations,
    scopeNotes: [
      "Every visit includes all professional cleaning supplies, color-coded microfiber cloths, HEPA-grade vacuums, and dry dusting of reachable blinds and window sills.",
      "Standard cleaning is priced for visible, accessible surfaces.",
      "Add-ons must be requested before the appointment so time and pricing are accurate.",
      "Heavy buildup, neglected areas, or a first-time reset may require deep cleaning instead of standard cleaning.",
    ],
    bestFor: [
      "Busy households that want consistent weekly, bi-weekly, or monthly cleaning",
      "Families with kids or pets who need floors, kitchens, and bathrooms maintained",
      "Clients whose home is picked up enough for surfaces to be accessible",
    ],
    schemaServiceType: "HouseCleaning",
    processSteps: [
      {
        title: "Quote and confirm",
        description:
          "Request a quote online or call us. We confirm your service type, frequency, add-ons, access details, and priority rooms before the visit.",
      },
      {
        title: "Crew arrives ready",
        description:
          "Your crew brings all professional supplies, color-coded microfiber cloths, and HEPA-grade vacuum equipment, confirms priorities, and starts the agreed scope.",
      },
      {
        title: "Room-by-room clean",
        description:
          "We work through the kitchen, bathrooms, bedrooms, living areas, reachable blinds and sills, and floors based on the standard checklist.",
      },
      {
        title: "Final check",
        description:
          "Your crew does a final pass before leaving. If something in the agreed scope was missed, let us know within 24 hours and we return at no charge.",
      },
    ],
    faqs: [
      {
        question: "Is recurring house cleaning the same as maid service?",
        answer:
          "Yes. If you are searching for recurring maid service or regular house cleaning in Fresno, Clovis, or Madera, this is the service you want. We focus strictly on room-by-room cleaning across kitchens, bathrooms, reachable blinds and sills, dusting, and floors on a weekly, bi-weekly, or monthly schedule. We do not do laundry, wash dishes, make beds, or organize belongings so every visit goes toward cleaning your home.",
      },
      {
        question: "Do you bring cleaning supplies and dust blinds?",
        answer:
          "Yes. Every visit includes all professional cleaning supplies, color-coded microfiber cloths, HEPA-grade vacuum equipment, and dry dusting of reachable blinds and window sills. Hand-washing stained or grease-coated blind slats is a separate $15/set upgrade.",
      },
      {
        question: "Do you wash dishes, do laundry, or make beds?",
        answer:
          "No. Dishes, laundry, folding, ironing, bed making, changing linens, and organizing belongings are not included in our services.",
      },
      {
        question: "Can I add inside oven, fridge, cabinets, or windows?",
        answer:
          "Yes. Detail items such as inside oven ($45), inside refrigerator ($35), interior windows and tracks, heavy blind washing ($15/set), or carpet shampooing can be added when requested before the appointment.",
      },
      {
        question: "How should I prepare for a standard cleaning?",
        answer:
          "Please pick up clutter, clothing, toys, paperwork, and personal items before we arrive. We clean around items left out, but we do not organize or move belongings to create access.",
      },
      {
        question: "How is recurring cleaning priced?",
        answer:
          "Your quote reflects the home's size, condition, visit frequency, and any optional add-ons. Choose weekly, bi-weekly, or monthly visits with no long-term contracts; if the home needs an initial deep clean, we explain that before you commit.",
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
      "Deep cleaning is a thorough reset for first-time visits, seasonal refreshes, and homes with visible buildup. It includes everything in Standard cleaning (all supplies, color-coded microfiber cloths, HEPA-grade vacuums, and dry dusting of reachable blinds and window sills) plus hand-wiped baseboards, door frames, switch plates, vent covers, ceiling fan blades, cabinet fronts, and heavy shower and grout detail.",
    whatsIncluded: [
      {
        title: "Kitchen",
        items: [
          "Counters, sink, backsplash, and stovetop scrubbed for cooking grease and residue",
          "Range hood exterior, appliance exteriors, and dishwasher exterior detailed",
          "Microwave interior wiped clean when empty and accessible",
          "Cabinet fronts, pulls, and reachable small-appliance exteriors hand-wiped",
          "Kitchen baseboards, door frames, switch plates, and floor edges detailed",
          "Floors vacuumed with HEPA-grade equipment or swept and mopped; accessible trash emptied",
        ],
      },
      {
        title: "Bathrooms",
        items: [
          "Toilets scrubbed and sanitized inside, behind, and around the base",
          "Heavy shower-glass mineral descaling, tub scrub, tile, and chrome polished",
          "Sink, vanity counters, mirrors, and faucet bases detailed",
          "Light bathroom buildup and reachable grout lines scrubbed",
          "Cabinet fronts, baseboards, vents, and switch plates wiped",
          "Floor edges and corners detailed; floors vacuumed or swept and mopped; trash emptied",
        ],
      },
      {
        title: "Bedrooms, living areas and whole-home detail",
        items: [
          "All professional cleaning supplies, color-coded microfiber cloths, and HEPA-grade vacuums included",
          "Reachable blinds dry-dusted and accessible window sills damp-wiped",
          "Accessible surfaces, reachable high ledges, and shelf tops dusted",
          "Baseboards, vent covers, switch plates, door frames, door fronts, and trim hand-wiped",
          "Ceiling fan blades and light fixtures detailed within normal reach",
          "Mirrors and reachable interior glass cleaned; visible cobwebs removed",
          "Under accessible furniture vacuumed without heavy moving; floors vacuumed edge to edge and mopped",
        ],
      },
    ],
    availableAddOns: [
      {
        title: "Inside oven ($45)",
        description:
          "Interior oven cleaning is available as an add-on when the oven is cool and empty, requested before the visit.",
      },
      {
        title: "Inside refrigerator ($35)",
        description:
          "Interior refrigerator cleaning is available as an add-on when food is removed or consolidated.",
      },
      {
        title: "Inside cabinets or pantry shelves",
        description:
          "Interior cabinet or pantry shelf wipe-outs are available when emptied before the appointment.",
      },
      {
        title: "Interior window glass and tracks ($6-$9/window)",
        description:
          "Reachable interior window glass and window tracks can be added. Exterior windows, screens, and ladder work are not included.",
      },
      {
        title: "Heavy blind cleaning ($15/set)",
        description:
          "Optional hand-washing for stained or grease-coated blind slats. Dry dusting of reachable blinds is already included.",
      },
      {
        title: "Heavy pet hair detail",
        description:
          "Heavy pet hair removal requires extra time and must be quoted before the visit.",
      },
      {
        title: "Carpet shampooing ($60/room)",
        description:
          "Carpet shampooing can be added by room ($60), stairway ($45), or hallway ($30) when requested before the visit.",
      },
    ],
    notIncluded: serviceLimitations,
    scopeNotes: [
      "Every deep clean includes all professional supplies, color-coded microfiber cloths, HEPA-grade vacuums, and dry dusting of reachable blinds and window sills.",
      "Deep cleaning is not restoration cleaning. Heavy grease, hard-water damage, mold, paint, or permanent staining may not fully come off.",
      "Inside the oven, refrigerator, cabinets, heavy hand-washed blind slats, and interior window glass are add-ons unless the quote specifically includes them.",
      "The home still needs to be picked up enough for surfaces to be accessible.",
    ],
    bestFor: [
      "First-time clients starting recurring service",
      "Seasonal resets and homes that need more detail than standard cleaning",
      "Homes with buildup on reachable surfaces, shower glass, baseboards, and floor edges",
    ],
    schemaServiceType: "HouseCleaning",
    processSteps: [
      {
        title: "Scope review",
        description:
          "We confirm the rooms, buildup level, add-ons, and priority areas before the visit so expectations match the scheduled time.",
      },
      {
        title: "Kitchen and bathrooms",
        description:
          "We focus first on high-use rooms, scrubbing accessible counters, backsplash buildup, fixtures, sinks, tubs, showers, toilets, and floor edges.",
      },
      {
        title: "Whole-home detail pass",
        description:
          "Baseboards, reachable fan blades, vent covers, door frames, switch plates, reachable blinds, window sills, and trim are detailed where accessible.",
      },
      {
        title: "Floors and final check",
        description:
          "Floors are vacuumed with HEPA-grade equipment or swept and mopped, then the crew does a final check against the agreed scope.",
      },
    ],
    faqs: [
      {
        question: "Does deep cleaning include inside the oven, fridge, and cabinets?",
        answer:
          "Not automatically. Deep cleaning includes more detail than standard cleaning, such as baseboards, vents, switch plates, door frames, shower glass descaling, and dry blind dusting, while inside oven ($45), inside refrigerator ($35), inside cabinets, heavy hand-washed blind slats ($15/set), and interior windows are optional add-ons unless your quote specifically includes them.",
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
          "Deep cleaning includes hand-wiped baseboards, door frames, vents, switch plates, shower buildup, and floor edges. That takes longer than a standard visit. Your quote accounts for the home's size, condition, and requested work.",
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
      "Move-out cleaning is a detailed empty-home service for tenants, owners, buyers, sellers, and property turnovers. Essentials Turnover covers the full empty home, including empty kitchen and bath cabinets, drawers, pantry shelves, and closets cleaned inside and out, plus all supplies, HEPA-grade vacuums, and dry dusting of reachable blinds and window sills. Need appliances and windows too? Select the 1-click Complete Out-the-Door option to bundle Inside Fridge, Inside Oven, and Auto-Sized Interior Windows and Tracks.",
    whatsIncluded: [
      {
        title: "Kitchen (Essentials Turnover)",
        items: [
          "Empty kitchen cabinets, drawers, and pantry shelves wiped clean inside and out",
          "Cabinet fronts, pulls, counters, sink, backsplash, stovetop, and range hood detailed",
          "Range hood filter degreased and dishwasher interior and filter checked where accessible",
          "Empty microwave interior cleaned and all major appliance exteriors wiped",
          "Kitchen baseboards, door frames, switch plates, and vents hand-wiped",
          "Floors vacuumed edge to edge with HEPA-grade equipment and mopped; accessible trash emptied",
        ],
      },
      {
        title: "Bathrooms (Essentials Turnover)",
        items: [
          "Empty bathroom vanity cabinets, drawers, and medicine cabinets wiped inside and out",
          "Toilets scrubbed and sanitized inside, behind, and around the base",
          "Tub, shower walls, glass, tile, and chrome fixtures descaled and cleaned",
          "Vanity counters, sinks, mirrors, and hardware polished",
          "Baseboards, vents, switch plates, door frames, and floor edges detailed",
          "Floors vacuumed or swept and mopped; accessible trash emptied",
        ],
      },
      {
        title: "Bedrooms, closets and empty-home detail",
        items: [
          "All professional cleaning supplies, color-coded microfiber cloths, and HEPA-grade vacuums included",
          "Empty bedroom, linen, and hallway closet shelves, hanging rods, and built-in drawers wiped",
          "Reachable blinds dry-dusted and interior window sills wiped clean",
          "Baseboards, door frames, door fronts, switch plates, vent covers, and trim hand-wiped",
          "Ceiling fans and light fixtures detailed within normal reach; visible cobwebs removed",
          "Mirrors and reachable interior glass cleaned",
          "Empty-room floors vacuumed edge to edge and mopped where appropriate",
        ],
      },
    ],
    availableAddOns: [
      {
        title: "Complete Out-the-Door bundle (1-click upgrade)",
        description:
          "Bundles Inside Refrigerator ($35), Inside Oven ($45), and Auto-Sized Interior Window Glass and Tracks ($9/window) onto Essentials Turnover for an all-in empty-home handoff.",
      },
      {
        title: "Inside oven ($45)",
        description:
          "Interior oven racks, walls, and door glass cleaned when the oven is empty, cool, and safe to service.",
      },
      {
        title: "Inside refrigerator ($35)",
        description:
          "Interior shelves, drawers, and walls washed clean when the refrigerator is emptied before arrival.",
      },
      {
        title: "Interior window glass and tracks ($9/window)",
        description:
          "Auto-sized to your home's typical window count when selected in Complete Out-the-Door, or added per window. Exterior windows, screens, and ladder work are not included.",
      },
      {
        title: "Heavy blind cleaning ($15/set)",
        description:
          "Optional hand-washing for stained or grease-coated blind slats. Dry dusting of reachable blinds and window sills is already included.",
      },
      {
        title: "Garage sweeping",
        description:
          "Basic garage sweeping can be added when the garage is empty or mostly empty.",
      },
      {
        title: "Patio or balcony sweeping",
        description:
          "Basic sweeping can be added for accessible patios or balconies. Pressure washing is not included.",
      },
      {
        title: "Carpet shampooing ($60/room)",
        description:
          "Carpet shampooing can be added by room ($60), stairway ($45), or hallway ($30) when requested before the visit.",
      },
      {
        title: "Heavy buildup time",
        description:
          "Extra time may be quoted for heavy grease, heavy dust, or long-neglected empty homes.",
      },
    ],
    notIncluded: serviceLimitations,
    scopeNotes: [
      "Move-out cleaning assumes the home is empty or mostly empty before we arrive.",
      "Every visit brings all professional supplies, color-coded microfiber cloths, HEPA-grade vacuums, and dry dusting of reachable blinds and window sills.",
      "We do not haul trash, move furniture, pack belongings, repair damage, or guarantee a landlord deposit decision.",
      "Empty cabinet, drawer, pantry shelf, and closet interiors are included in Essentials Turnover. Oven and refrigerator interiors and interior window glass and tracks are optional add-ons or bundled in 1 click with Complete Out-the-Door; all interiors must be emptied before cleaning.",
    ],
    bestFor: [
      "Tenants moving out before key handoff",
      "Landlords and property managers turning units",
      "Buyers and sellers between closing dates",
      "Empty homes that need cabinets, closets, fixtures, and floors reset before move-in",
    ],
    schemaServiceType: "HouseCleaning",
    processSteps: [
      {
        title: "Choose Essentials or Complete",
        description:
          "Start with Essentials Turnover (empty cabinets, drawers, pantry shelves, and closets included) or pick Complete Out-the-Door in 1 click to bundle Inside Fridge, Inside Oven, and Auto-Sized Interior Windows and Tracks.",
      },
      {
        title: "Access and priorities",
        description:
          "Your crew arrives with all supplies and HEPA equipment, confirms entry access, walkthrough timing, and any bundled or individual add-ons.",
      },
      {
        title: "Full empty-home clean",
        description:
          "We clean kitchens, bathrooms, empty cabinet and drawer interiors, pantry shelves, closets, baseboards, doors, reachable blinds, fixtures, and edge-to-edge floors.",
      },
      {
        title: "Final scope check",
        description:
          "The crew checks the completed work against the agreed move-out scope. Tell us within 24 hours if anything in the agreed scope was missed.",
      },
    ],
    faqs: [
      {
        question: "What is the difference between Essentials Turnover and Complete Out-the-Door?",
        answer:
          "Essentials Turnover covers the entire empty home: kitchens, bathrooms, edge-to-edge floors, baseboards, doors, reachable blinds and sills, and empty kitchen/bath cabinets, drawers, pantry shelves, and closets inside and out. Complete Out-the-Door is a 1-click option that bundles Inside Refrigerator ($35), Inside Oven ($45), and Auto-Sized Interior Windows and Tracks ($9/window).",
      },
      {
        question: "How much does move-out cleaning cost?",
        answer:
          "Pricing starts at $325 for Essentials Turnover and depends on home size, condition, and optional extras such as the Complete Out-the-Door bundle (oven, fridge, and interior windows). Empty cabinet, drawer, pantry, and closet interiors are included in the base scope.",
      },
      {
        question: "Does move-out cleaning include inside the oven, fridge, and cabinets?",
        answer:
          "Empty kitchen and bath cabinets, drawers, pantry shelves, and closets are included inside and out. Inside the oven ($45) and inside the refrigerator ($35) can be added individually or bundled in 1 click with Complete Out-the-Door. Please empty all interiors before arrival.",
      },
      {
        question: "Do you remove trash, furniture, or leftover belongings?",
        answer:
          "No. We clean surfaces; we do not haul trash, move furniture, pack, unpack, or remove personal belongings. The home should be empty or mostly empty before we arrive.",
      },
      {
        question: "Can you guarantee I get my deposit back?",
        answer:
          "No cleaning company can guarantee a landlord or property manager's deposit decision. We clean against a clear move-out scope, but damage, wear, repairs, paint, carpet condition, and lease rules are outside our control.",
      },
      {
        question: "Do you shampoo carpets or repair walls?",
        answer:
          "Carpet shampooing is available as an optional priced add-on by room, hallway, or stairway when requested ahead of time. Repairs, paint touch-ups, wall washing, and restoration work are not part of our cleaning service.",
      },
      {
        question: "What should be done before a move-out cleaning?",
        answer:
          "Remove belongings, trash, dishes, food, and loose items. Empty appliances, cabinets, drawers, closets, and rooms so the crew can access every surface.",
      },
      {
        question: "Why do move-out quotes include the whole home?",
        answer:
          "Move-out cleaning covers the entire empty home rather than a few selected rooms: kitchens, bathrooms, cabinets, drawers, pantry shelves, closets, baseboards, reachable blinds, and floors. Oven, refrigerator, and window work can be added individually or in the Complete Out-the-Door bundle.",
      },
    ],
    localNotes:
      "New Star Cleaning provides move-out cleaning in Fresno, Clovis, Madera, and close-in Fresno neighborhoods. Timing depends on your deadline, the home's size and condition, and whether you pick Essentials Turnover or Complete Out-the-Door.",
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
