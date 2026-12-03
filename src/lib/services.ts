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
    whatsIncluded: [
      {
        title: "Kitchen",
        items: [
          "Counters and backsplashes wiped where cleared",
          "Stovetop, knobs, and range hood cleaned",
          "Microwave interior wiped if empty and accessible",
          "Dishwasher exterior wiped",
          "Sink scrubbed and fixtures shined",
          "Cabinet fronts spot-cleaned",
          "Floors vacuumed or swept and mopped",
          "Trash emptied from accessible bins",
        ],
      },
      {
        title: "Bathrooms",
        items: [
          "Toilet scrubbed and disinfected",
          "Tub and shower surfaces cleaned",
          "Sink, counters, mirrors, and fixtures cleaned",
          "Cabinet fronts spot-cleaned",
          "Floors vacuumed or swept and mopped",
          "Trash emptied from accessible bins",
        ],
      },
      {
        title: "Bedrooms and living areas",
        items: [
          "Accessible surfaces dusted",
          "Light fixtures and ceiling fans dusted within normal reach",
          "Mirrors and reachable glass cleaned",
          "Visible cobwebs removed within normal reach",
          "Floors vacuumed or swept and mopped",
          "Trash emptied from accessible bins",
        ],
      },
    ],
    availableAddOns: [
      {
        title: "Inside oven",
        description:
          "Interior oven cleaning can be added when the oven is cool, empty, and safe to clean.",
      },
      {
        title: "Inside refrigerator",
        description:
          "Interior refrigerator cleaning can be added when food is removed or clearly consolidated before arrival.",
      },
      {
        title: "Inside cabinets or drawers",
        description:
          "Interior cabinet or drawer wipe-outs can be added when they are empty before the visit.",
      },
      {
        title: "Interior window glass",
        description:
          "Reachable interior window glass and window tracks can be added. Screens, exterior windows, and ladder work are not included.",
      },
      {
        title: "Extra pet hair detail",
        description:
          "Additional vacuuming and lint detail can be added for heavy pet hair homes when quoted ahead of time.",
      },
      {
        title: "Carpet shampooing",
        description:
          "Carpet shampooing can be added by room, hallway, or stairway when requested before the appointment.",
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
    whatsIncluded: [
      {
        title: "Kitchen",
        items: [
          "Counters, sink, backsplash, and stovetop scrubbed",
          "Range hood, exterior appliances, and dishwasher exterior cleaned",
          "Microwave interior wiped if empty and accessible",
          "Cabinet fronts, handles, and reachable small-appliance exteriors detailed",
          "Floor edges and corners detailed; floors vacuumed or swept and mopped",
          "Trash emptied from accessible bins",
        ],
      },
      {
        title: "Bathrooms",
        items: [
          "Toilet cleaned inside, behind, and around the base",
          "Tub, shower, tile, glass, and fixtures cleaned",
          "Sink, vanity, counters, mirrors, and chrome polished",
          "Light bathroom buildup and reachable grout detailed",
          "Cabinet fronts spot-cleaned",
          "Floor edges and corners detailed; floors vacuumed or swept and mopped",
          "Trash emptied from accessible bins",
        ],
      },
      {
        title: "Bedrooms, living areas & whole-home detail",
        items: [
          "Accessible surfaces, reachable high ledges, and shelf tops dusted",
          "Baseboards, vent covers, switch plates, door frames, and trim wiped",
          "Ceiling fan blades and light fixtures detailed within normal reach",
          "Mirrors, reachable glass, and window sills cleaned",
          "Visible cobwebs removed and door fronts spot-cleaned",
          "Under furniture vacuumed where accessible without heavy moving",
          "Floors vacuumed or swept and mopped; accessible trash emptied",
        ],
      },
    ],
    availableAddOns: [
      {
        title: "Inside oven",
        description:
          "Interior oven cleaning is available as an add-on and must be requested before the visit.",
      },
      {
        title: "Inside refrigerator",
        description:
          "Interior refrigerator cleaning is available as an add-on when food is removed or consolidated.",
      },
      {
        title: "Inside cabinets or pantry shelves",
        description:
          "Interior cabinet or pantry shelf wipe-outs are available only when emptied before the appointment.",
      },
      {
        title: "Interior window glass",
        description:
          "Reachable interior window glass and window tracks can be added. Exterior windows, screens, and ladder work are not included.",
      },
      {
        title: "Heavy pet hair detail",
        description:
          "Heavy pet hair removal requires extra time and must be quoted before the visit.",
      },
      {
        title: "Carpet shampooing",
        description:
          "Carpet shampooing can be added by room, hallway, or stairway when requested before the visit.",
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
    whatsIncluded: [
      {
        title: "Kitchen",
        items: [
          "Counters, sink, backsplash, stovetop, range hood, and filter detailed",
          "Oven and refrigerator interiors available as add-ons; empty microwave interior cleaned when accessible",
          "Exterior appliances and dishwasher interior and filter cleaned where accessible",
          "Empty cabinet and drawer interiors wiped; fronts and handles detailed",
          "Floors vacuumed edge to edge and mopped; accessible trash emptied",
        ],
      },
      {
        title: "Bathrooms",
        items: [
          "Toilet cleaned inside, behind, and around the base",
          "Tub, shower, tile, glass, and fixtures cleaned",
          "Sink, vanity, counters, mirrors, and chrome polished",
          "Vanity and cabinet exteriors detailed; empty cabinet and drawer interiors wiped",
          "Floor edges and corners detailed; floors vacuumed or swept and mopped",
          "Trash emptied from accessible bins",
        ],
      },
      {
        title: "Bedrooms, living areas & empty-home detail",
        items: [
          "Accessible surfaces, reachable high ledges, shelf tops, and window sills cleaned",
          "Baseboards, door frames, switch plates, vent covers, trim, and door fronts wiped",
          "Mirrors and reachable glass cleaned",
          "Blinds dusted where accessible and safe to handle",
          "Empty closet shelves and rods wiped",
          "Ceiling fans and light fixtures detailed within normal reach; cobwebs removed",
          "Floors vacuumed edge to edge and mopped where appropriate; accessible trash emptied",
        ],
      },
    ],
    availableAddOns: [
      {
        title: "Inside oven",
        description:
          "Interior oven cleaning can be added when the oven is empty, cool, and safe to clean.",
      },
      {
        title: "Inside refrigerator",
        description:
          "Interior refrigerator cleaning can be added when the refrigerator is emptied before arrival.",
      },
      {
        title: "Interior window glass",
        description:
          "Reachable interior window glass and window tracks can be added. Exterior windows, screens, and ladder work are not included.",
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
        title: "Extra blind detail",
        description:
          "Hand-wiping or heavier slat-by-slat blind cleaning can be added (light dusting of accessible blinds is included). Heavily soiled, fragile, or damaged blinds may not be serviceable.",
      },
      {
        title: "Carpet shampooing",
        description:
          "Carpet shampooing can be added by room, hallway, or stairway when requested before the visit.",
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
      "We do not haul trash, move furniture, pack belongings, repair damage, or guarantee a landlord deposit decision.",
      "Empty cabinet, drawer, and closet interiors are included. Oven and refrigerator interiors are optional add-ons; all interiors must be emptied before cleaning.",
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
