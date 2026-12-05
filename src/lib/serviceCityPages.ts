import {
  bathroomResultPhotos,
  emptyHomeResultPhotos,
  homeResultPhotos,
  type RealWorkPhoto,
} from "@/lib/realWorkPhotos";
import type { ServiceDefinition } from "@/lib/services";

/**
 * Unique local content for all twenty-one city and Fresno neighborhood service
 * pages: standard, deep, and move-out cleaning across Fresno, Clovis, Madera,
 * North Fresno, Woodward Park, Fig Garden, and Tower District.
 */
export type IndexableCitySlug =
  | "fresno"
  | "clovis"
  | "madera"
  | "north-fresno"
  | "woodward-park"
  | "fig-garden"
  | "tower-district";

export interface CompactScopeTable {
  serviceSlug: ServiceDefinition["slug"];
  floorPrice: string;
  heading: string;
  rows: readonly (readonly [string, string])[];
  availableAddOns: string;
  notIncluded: string;
  checklistHref: string;
  checklistLabel: string;
}

/**
 * Standalone per-tier room summaries. Copy mirrors ROOM_TIER_SUMMARIES and
 * OPTIONAL_ADDONS in lib/cleaningScope.ts word for word (this module stays
 * import-light for the verify harnesses, so the text is kept in sync, not
 * imported). Every cell names the actual work; none points at another tier.
 */
export const compactScopeTables: Record<ServiceDefinition["slug"], CompactScopeTable> = {
  "standard-cleaning": {
    serviceSlug: "standard-cleaning",
    floorPrice: "From $165",
    heading: "What's included in a standard clean",
    rows: [
      [
        "Kitchen & Dining",
        "Counters, sink, stovetop, range hood, microwave, and appliance fronts cleaned; cabinet fronts spot-cleaned.",
      ],
      [
        "Bathrooms & Tile",
        "Toilets, tubs, showers, tile, mirrors, vanities, and fixtures cleaned; vanity fronts spot-cleaned.",
      ],
      [
        "Bedrooms & Living",
        "Furniture, shelves, decor, and mirrors dusted; ceiling fans and fixtures dusted within reach; cobwebs cleared.",
      ],
      [
        "Entryways, Closets & Floors",
        "Entry and hallways wiped; carpets vacuumed, hard floors mopped, and trash emptied.",
      ],
    ],
    availableAddOns:
      "Optional: oven +$45, fridge +$35, interior windows +$6 to +$9, blinds +$5/set, carpet +$60/room.",
    notIncluded: "Excludes dishes, laundry, beds, clutter, heavy moving.",
    checklistHref: "/checklist?service=standard-cleaning",
    checklistLabel: "See all 22 standard tasks on the 40-point checklist",
  },
  "deep-cleaning": {
    serviceSlug: "deep-cleaning",
    floorPrice: "From $235",
    heading: "What's included in a deep clean",
    rows: [
      [
        "Kitchen & Dining",
        "Counters, sink, stovetop, hood, microwave, and appliance fronts cleaned; full cabinet faces, backsplash grout, small appliances, and baseboards hand-detailed.",
      ],
      [
        "Bathrooms & Tile",
        "Toilets, tubs, showers, mirrors, vanities, and fixtures cleaned; mineral spots, grout, behind the toilet, baseboards, and vent cover detailed.",
      ],
      [
        "Bedrooms & Living",
        "Furniture, decor, and mirrors dusted; fans and fixtures hand-wiped; baseboards, doors, switch plates, vents, and window sills wiped.",
      ],
      [
        "Entryways, Closets & Floors",
        "Entry and hallways wiped; floors vacuumed and mopped with edges, corners, and under furniture detailed.",
      ],
    ],
    availableAddOns:
      "Optional: oven +$45, fridge +$35, interior windows +$6 to +$9, blinds +$5/set, carpet +$60/room, empty cabinets quoted.",
    notIncluded: "Excludes clutter, dishes, laundry, bed making, restoration.",
    checklistHref: "/checklist?service=deep-cleaning",
    checklistLabel: "See all 34 deep tasks on the 40-point checklist",
  },
  "move-out-cleaning": {
    serviceSlug: "move-out-cleaning",
    floorPrice: "From $325",
    heading: "What's included in a move-out clean",
    rows: [
      [
        "Kitchen & Dining",
        "Counters, sink, stovetop, hood, and appliance fronts cleaned; cabinet faces, backsplash, and baseboards detailed; inside empty cabinets, dishwasher, and hood filter wiped.",
      ],
      [
        "Bathrooms & Tile",
        "Toilets, tubs, showers, mirrors, and fixtures cleaned; grout, baseboards, and vent cover detailed; inside empty vanities, drawers, and medicine cabinets wiped.",
      ],
      [
        "Bedrooms & Living",
        "Surfaces dusted; fans and fixtures hand-wiped; baseboards, doors, switch plates, vents, and sills wiped; accessible blinds dusted on both sides.",
      ],
      [
        "Entryways, Closets & Floors",
        "Entry and hallways wiped; vacant floors cleaned wall to wall; inside empty closets and the laundry area wiped.",
      ],
    ],
    availableAddOns:
      "Optional: oven +$45, fridge +$35, interior windows +$6 to +$9, carpet +$60/room.",
    notIncluded: "Vacant home with utilities on; excludes hauling or repairs.",
    checklistHref: "/checklist?service=move-out-cleaning",
    checklistLabel: "See all 40 move-out tasks on the checklist",
  },
};

export interface ServiceCityContextualLink {
  href: string;
  label: string;
}

export interface ServiceCityGuideSection {
  heading: string;
  paragraphs: readonly string[];
}

export interface ServiceCityContent {
  citySlug: IndexableCitySlug;
  serviceSlug: ServiceDefinition["slug"];
  title: string;
  renderedTitle: string;
  description: string;
  heroTitle: string;
  heroTrustLine: string;
  heroDescription: string;
  localHeading: string;
  local: readonly string[];
  homeNotes: readonly string[];
  routePlanningNote: string;
  assignedReviewId: string;
  contextualLinks: readonly ServiceCityContextualLink[];
  faqs: readonly { question: string; answer: string }[];
  photo: RealWorkPhoto;
  scopeHeading?: string;
  scopeRows?: readonly (readonly [string, string])[];
  scopeAddOns?: string;
  scopeExclusions?: string;
  localGuideSections?: readonly ServiceCityGuideSection[];
  noindex?: boolean;
}

export const indexableServiceCityPages: readonly ServiceCityContent[] = [
  {
    citySlug: "fresno",
    serviceSlug: "standard-cleaning",
    title: "Standard House Cleaning in Fresno, CA",
    renderedTitle: "Standard House Cleaning in Fresno, CA | New Star Cleaning",
    description:
      "Standard house cleaning in Fresno, CA from $165. Weekly, bi-weekly, or monthly kitchen, bathroom, dusting, and floor upkeep priced online upfront.",
    heroTitle: "Standard house cleaning in Fresno, CA",
    heroTrustLine:
      "Rated on Google by hundreds of happy clients, insured with COI available on request",
    heroDescription:
      "We keep Fresno homes caught up on a regular schedule, handling your kitchen and bathrooms along with dusting and mopping on every visit. Enter your ZIP and room count below to see your flat rate before booking.",
    localHeading:
      "Maintaining Fresno homes from historic bungalows to two-story north-side layouts",
    local: [
      "Routine upkeep across Fresno changes pace depending on when your block was built. South of Herndon in older central neighborhoods, 1930s cottages and mid-century ranches pair narrow hallways, original oak planks, and vintage ceramic bath tile with fine street dust around front porches. Up through 93720, 93730, and 93711, two-story stucco houses add third and fourth bathrooms, wide island counters, and long runs of porcelain tile or vinyl plank.",
      "Every recurring visit follows our written room-by-room checklist from start to finish. Cleaners scrub sinks, stovetops, toilets, tubs, and showers, wipe cleared counters and an empty microwave interior, dust furniture and reachable fan blades, empty indoor trash bins, and vacuum then damp-mop every accessible room.",
      "Every-two-weeks visits fit most working Fresno families and save 15% starting on your second clean. Homes with indoor dogs, young kids, or daily cooking often book weekly slots at 20% off from the second visit on, while quieter households pick monthly visits at 10% off ($165 minimum per visit).",
    ],
    homeNotes: [
      "Fresno municipal hard water spots bathroom chrome fast; fixtures and mirrors are dried clean on every recurring stop.",
      "Hardwood, laminate, LVP, and glazed tile get vacuumed before damp microfiber mopping so grit never scratches finishes.",
      "Recurring schedules run cleaning to cleaning with zero long-term contracts and free rescheduling up to 24 hours prior.",
      "Supplies and our vacuums ride on our trucks; flag any scent sensitivity or specialty stone counter when booking.",
    ],
    routePlanningNote:
      "Daily Fresno teams cover 93711, 93720, 93727, 93728, and 93730 Monday through Saturday starting two days out, with $0 charged until your cleaning finishes.",
    assignedReviewId: "nicholas-m",
    photo: homeResultPhotos[0],
    scopeHeading: "What's included in a Fresno standard clean",
    scopeRows: [
      [
        "Kitchens",
        "Cleared counters, backsplash, sink basin, stove burners, hood exterior, empty microwave box, cabinet spot checks, mopped tile or wood",
      ],
      [
        "Bathrooms",
        "Sanitized bowls, tubs, glass stalls, vanity sinks, bright mirrors, dry-wiped chrome faucets, spot-wiped drawers, mopped bath floors",
      ],
      [
        "Living areas & suites",
        "Reachable woodwork and furniture dusted, ceiling fans within arm reach, glass frames, cleared cobwebs, vacuumed rugs and hard flooring",
      ],
    ],
    scopeAddOns:
      "Add-on rates in Fresno: Oven interior +$45, empty fridge +$35, interior glass panes +$6 or +$9 with tracks, carpet shampoo +$60 per room.",
    scopeExclusions:
      "Routine maintenance leaves out dishwashing, laundry folding, linen changes, clutter pickup, and heavy lifting.",
    localGuideSections: [
      {
        heading: "How Fresno neighborhoods shape recurring visit timing",
        paragraphs: [
          "Across Fresno, the age of your neighborhood shapes how our crew works through a regular visit. Around Sunnyside and older avenues near Bullard, mid-century ranch homes spread long hallways, formal dining rooms, and ceramic-tile showers across a wide single story. Farther north around Woodward Park and Copper River, two-story houses stack upstairs lofts and extra baths above wide tile or vinyl-plank living rooms. Pricing upfront by bedroom count, bathroom count, and square footage gives 1 to 2 cleaners enough time to clean your layout properly.",
          "Long Fresno summers mean months of triple-digit heat and constant central air running through the house. Even in tidy homes, fine valley dust comes in on shoes and hard tap water leaves mineral rings around bathroom faucets within days. On a weekly or bi-weekly schedule, our cleaners wipe kitchen grease before it bakes onto the range hood, dry bathroom fixtures so spots stay down, and vacuum floor seams before damp microfiber mopping on oak, LVP, or porcelain tile.",
        ],
      },
      {
        heading: "Easy prep and straightforward billing for Fresno regulars",
        paragraphs: [
          "A quick five-minute pickup before we arrive lets our cleaners spend the whole visit scrubbing and mopping. Clearing dishes from the sink, tossing clothes in hampers, and picking up floor toys gives clear access to counters, showers, and floor edges. If you work from a home office near Palm Bluffs or River Park during morning visits, let us know which room to start with. Gate call-ins, keypad codes, parking notes, and friendly dogs stay saved on your profile so you only share them once.",
          "Billing is simple on every Fresno schedule. Your card holds the spot with $0 charged today, places a temporary hold about 24 hours before arrival, and charges only after the cleaning is finished. Your first clean runs at the regular flat rate, and starting on your second visit you save 20% weekly, 15% every two weeks, or 10% monthly while keeping the $165 visit minimum. There are no contracts, rescheduling is free up to 24 hours ahead, and we are insured with COI available on request.",
        ],
      },
    ],
    contextualLinks: [
      { href: "/cleaning-services-fresno", label: "House cleaning in Fresno" },
      { href: "/services/standard-cleaning", label: "Standard cleaning details" },
      { href: "/deep-cleaning-fresno", label: "Deep cleaning in Fresno" },
      { href: "/blog/house-cleaning-cost-fresno", label: "Fresno house cleaning cost guide" },
    ],
    faqs: [
      {
        question: "How much does recurring standard house cleaning cost in Fresno?",
        answer:
          "Standard maintenance visits start at $165 and scale upfront by bedrooms, bathrooms, and square footage. Your first clean runs at the regular rate, and starting on your second visit you save 20% weekly, 15% bi-weekly, or 10% monthly (never below the $165 minimum).",
      },
      {
        question: "Should our Fresno home start with standard cleaning or a deep clean?",
        answer:
          "Pick standard cleaning if your bathrooms, kitchen cabinets, and baseboards were scrubbed within the past month. If you want extra scrubbing on shower glass along with hand-wiped baseboards and vents first, start with a $235+ deep clean.",
      },
      {
        question: "Do we have to sign a recurring service contract in Fresno?",
        answer:
          "No. Residential plans have zero contracts. You pay after each completed appointment and can pause, move, or cancel any visit for free up to 24 hours before your scheduled arrival window (50% fee inside 24 hours).",
      },
      {
        question: "What preparation helps a Fresno standard visit go smoothly?",
        answer:
          "Clear dishes out of the kitchen sink and pick up clothing, toys, or loose paperwork off counters and floors so our crew spends the full visit scrubbing surfaces and mopping edge to edge.",
      },
    ],
  },
  {
    citySlug: "clovis",
    serviceSlug: "standard-cleaning",
    title: "Standard House Cleaning in Clovis, CA",
    renderedTitle: "Standard House Cleaning in Clovis, CA | New Star Cleaning",
    description:
      "Standard house cleaning in Clovis, CA from $165 on weekly, bi-weekly, or monthly routes across Old Town, Harlan Ranch, and Loma Vista (93611-93619).",
    heroTitle: "Standard house cleaning in Clovis, CA",
    heroTrustLine:
      "Rated on Google by hundreds of happy clients, insured with COI available on request",
    heroDescription:
      "Our crews are in Clovis Monday through Saturday keeping busy family kitchens and wide hard floors clean from Loma Vista to Old Town. Enter your ZIP and home size below to check your flat price with no contracts.",
    localHeading:
      "Keeping up with Clovis island kitchens and wide hard floors",
    local: [
      "Modern Clovis subdivisions in Loma Vista, Heritage Grove, Harlan Ranch, and Clovis North pack more wipeable surface area into a three- or four-bedroom floor plan than older houses do. Nine-foot quartz islands, five-burner gas cooktops, stainless hood canopies, double-sink primary vanities, and 1,500+ square feet of uninterrupted downstairs tile or LVP take methodical mopping and degreasing even in a tidy household.",
      "Near Pollasky Avenue, Clovis Avenue, Old Town Clovis, and unincorporated Tarpey Village (93612), established single-story homes trade open great rooms for separate dens, original wood casings, and older ceramic tile baths. Pricing from your exact square footage and bathroom count gives both styles of Clovis home the crew time required.",
      "Most busy Clovis families settle into an every-two-weeks schedule (15% off starting on your second visit) so Saturday mornings stay free. Homes near Clovis trails and school fields with kids and shedding dogs often choose weekly service at 20% off after the first clean.",
    ],
    homeNotes: [
      "Continuous porcelain plank and LVP floors in 93619 and 93611 great rooms are vacuumed first, then damp-mopped without streaking.",
      "Oversized kitchen islands, gas burner grates, backsplashes, and appliance exteriors are wiped clean every visit.",
      "Quail Lake and gated Clovis HOA entry instructions store securely on your booking profile for on-time arrivals.",
      "All cleaning agents and vacuums are brought by our insured local crew; $0 is charged when reserving your slot.",
    ],
    routePlanningNote:
      "Clovis routes run Monday through Saturday across 93611, 93612, and 93619 with zero travel fees and online self-booking starting two days out.",
    assignedReviewId: "daisy-m",
    photo: bathroomResultPhotos[1],
    scopeHeading: "What's included in a Clovis standard clean",
    scopeRows: [
      [
        "Kitchens",
        "Wiped quartz islands, backsplash tile, sink and tap, five-burner cooktops, stainless hoods, empty microwave walls, spot-checked doors, mopped planks",
      ],
      [
        "Bathrooms",
        "Scrubbed toilets, soaking tubs, glass walk-in stalls, double vanities, mirrors, dry-buffed hardware, spot-wiped cabinets, sanitized bath tile",
      ],
      [
        "Great rooms & bedrooms",
        "Dusted tables and low ledges, reachable ceiling fans and fixtures, mirror glass, cobweb sweep, vacuumed carpet and streak-free LVP floors",
      ],
    ],
    scopeAddOns:
      "Optional Clovis extras: Inside oven +$45, emptied refrigerator +$35, reachable glass +$6 or +$9 with tracks, carpet extraction +$60 per room.",
    scopeExclusions:
      "Standard plans exclude laundry loads, sink dishes, bed linens, toy sorting, and moving furniture over 25 pounds.",
    localGuideSections: [
      {
        heading: "Why Clovis floor plans benefit from flat-rate recurring care",
        paragraphs: [
          "Residential growth along the Highway 168 corridor transformed how Clovis households clean. In 93619 communities like Loma Vista, Harlan Ranch, and Heritage Grove, open great rooms combine kitchen prep zones, dining nooks, and family living areas across one continuous expanse of luxury vinyl plank or wood-look porcelain tile. Footprints from sports cleats, stroller wheels, and backyard dogs travel straight from the patio slider to the kitchen island without a hallway wall to catch grit. Meanwhile, 93611 neighborhoods around Quail Lake, Clovis North, and Buchanan High add loft bedrooms and Jack-and-Jill bathrooms that stay busy from dawn through evening homework.",
          "Older Clovis blocks in 93612 around Pollasky Avenue, Old Town Clovis, and Tarpey Village are laid out differently, with single-story ranch floor plans, tiled shower alcoves, painted wood trim, and shaded front porches. We price strictly by bedrooms, bathrooms, and square footage with no neighborhood markup. Whether we send 1 cleaner to a compact Tarpey house or 2 cleaners to a 3,000-square-foot Harlan Ranch two-story, every room follows the same written checklist.",
        ],
      },
      {
        heading: "Gate access and recurring discounts for Clovis households",
        paragraphs: [
          "Between Clovis Unified school schedules, Fresno work commutes, and weekend drives up Highway 168, having a steady weekday cleaning slot keeps house chores off your weekend. If you live behind the gate at Quail Lake or use a garage keypad in Loma Vista, we keep your gate instructions, keypad PIN, and pet notes on file so our crew can clean while you are away. If you need to move or skip a visit around Thanksgiving or spring break, changes are free up to 24 hours before arrival.",
          "Your first visit sets the baseline at our standard flat rate, and starting on your second clean you save 15% on bi-weekly schedules, 20% on weekly schedules, or 10% on monthly visits while keeping the $165 minimum. Our insured local crews bring vacuums, clean microfiber cloths, and neutral floor cleaners safe for LVP and quartz. You pay $0 when booking online and settle only after the job is done, backed by our 24-hour make-it-right promise on agreed tasks.",
        ],
      },
    ],
    contextualLinks: [
      { href: "/cleaning-services-clovis", label: "House cleaning in Clovis" },
      { href: "/cleaning-services-fresno", label: "House cleaning in Fresno" },
      { href: "/services/standard-cleaning", label: "Standard cleaning details" },
      { href: "/blog/house-cleaning-cost-clovis", label: "Clovis house cleaning price guide" },
    ],
    faqs: [
      {
        question: "Which Clovis neighborhoods are on your weekly and bi-weekly routes?",
        answer:
          "Our Clovis crews serve Harlan Ranch, Loma Vista, Heritage Grove, Quail Lake, Clovis North, Clovis East, Old Town Clovis, and Tarpey Village across 93611, 93612, and 93619.",
      },
      {
        question: "Our Clovis house was built this year. Can we jump straight into standard cleaning?",
        answer:
          "If construction left chalky drywall dust in air returns, window tracks, and five-inch baseboards, start with one $235+ deep clean so damp mops do not smear builder dust, then switch to discounted standard upkeep on your second visit.",
      },
      {
        question: "How does Clovis recurring pricing work after the first appointment?",
        answer:
          "Standard cleaning starts at $165. Your first clean runs at our regular flat rate, and starting on your second visit you save 20% weekly, 15% every two weeks, or 10% monthly while keeping the $165 visit minimum.",
      },
      {
        question: "Can I add inside-oven or interior-window cleaning to a single Clovis visit?",
        answer:
          "Yes. Request inside-oven (+$45), empty inside-refrigerator (+$35), or reachable interior window glass (+$6 glass or +$9 with tracks) ahead of any scheduled visit so we allocate the extra minutes.",
      },
    ],
  },
  {
    citySlug: "madera",
    serviceSlug: "standard-cleaning",
    title: "Standard House Cleaning in Madera, CA",
    renderedTitle: "Standard House Cleaning in Madera, CA | New Star Cleaning",
    description:
      "Standard house cleaning in Madera, CA from $165. Scheduled kitchen, bathroom, and floor upkeep for Tesoro Viejo, Riverstone, and Madera Ranchos.",
    heroTitle: "Standard house cleaning in Madera, CA",
    heroTrustLine:
      "Rated on Google by hundreds of happy clients, insured with COI available on request",
    heroDescription:
      "We run scheduled recurring routes through Madera and Madera Ranchos plus Tesoro Viejo and Riverstone at the same flat rates we charge in Fresno. Enter your ZIP and home details below to see your price with zero travel fees.",
    localHeading:
      "Recurring home upkeep in Madera and Highway 41 communities",
    local: [
      "Our recurring Madera routes cover both 93636 and 93637. Off Highway 41 and Avenue 12 in 93636, homeowners in Tesoro Viejo, Riverstone, and Madera Ranchos book weekly or bi-weekly visits connected directly to our North Fresno schedule. Over in 93637 across Central and Downtown Madera, homes book onto scheduled Madera route days so our crew spends its time cleaning your house with zero extra travel charges.",
      "Setting up a regular schedule holds your recurring spot on our calendar. In Riverstone and Tesoro Viejo, steady upkeep keeps textured LVP floors, matte-black bath fixtures, and quartz islands clear of construction dust. Along Avenue 12 in Madera Ranchos, regular vacuuming and damp mopping stay ahead of orchard dust and pet hair.",
      "Every Madera standard visit covers cleared kitchen counters, sinks, stovetops, exterior appliances, empty microwave interiors, full bathroom scrubbing, reachable surface and fan dusting, indoor trash bins, and vacuumed and mopped floors.",
    ],
    homeNotes: [
      "Zero travel fees in 93636 or 93637; Madera uses the exact same $165+ starting rates as Fresno.",
      "Bi-weekly (15% off starting on your second visit) and weekly (20% off) schedules hold a consistent spot on our Madera route.",
      "Share ranch gate codes, long-driveway notes, and pet details when booking so arrival stays easy.",
      "Our insured crews bring vacuums and neutral floor cleaners safe for LVP and sealed stone.",
    ],
    routePlanningNote:
      "Check 93636 or 93637 pricing above to see open route dates, or text (559) 785-2822 if you are looking for a specific weekday.",
    assignedReviewId: "miranda-g",
    photo: homeResultPhotos[2],
    scopeHeading: "What's included in a Madera standard clean",
    scopeRows: [
      [
        "Kitchens",
        "Cleared quartz or granite counters, tile splash, deep sinks, gas cooktops, range hoods, empty microwaves, cabinet spot wipes, damp-mopped floors",
      ],
      [
        "Bathrooms",
        "Sanitized commodes, shower stalls, tub ledges, sinks, clear mirrors, towel-dried faucets, spot-cleaned vanity fronts, mopped bath floors",
      ],
      [
        "Living & sleeping rooms",
        "Horizontal dusting on open surfaces, arm-reach fans and lights, mirrors, cobweb removal, vacuuming and edge-to-edge hard floor care",
      ],
    ],
    scopeAddOns:
      "Madera optional extras: Inside oven +$45, empty fridge +$35, interior glass panes +$6 or +$9 with tracks, carpet shampoo +$60 per room.",
    scopeExclusions:
      "Standard plans leave out dishes, clothing laundry, making beds, decluttering belongings, and lifting heavy furnishings.",
    localGuideSections: [
      {
        heading: "Matching 93636 and 93637 Madera homes to the right schedule",
        paragraphs: [
          "Recurring cleaning in Madera covers both newer Highway 41 communities and established residential streets. Along Highway 41 and Avenue 12 in 93636, homes in Tesoro Viejo and Riverstone have open kitchens with matte cabinets and textured vinyl plank floors exposed to hillside wind and nearby grading. Fine silt settles on window sills and barstools every week, so regular vacuuming and damp microfiber mopping keep floor grooves clean.",
          "Along Avenue 12 in Madera Ranchos, larger ranch lots contend with orchard dust, gravel driveways, indoor-outdoor dogs, and hard well water that rings bathroom drains quickly. Over in 93637 across Central and Downtown Madera, single-story family houses and townhomes book onto our scheduled Madera route days. Both 93636 and 93637 pay our standard $165+ Fresno rates with zero travel fees.",
        ],
      },
      {
        heading: "Gate access and no-contract scheduling in Madera",
        paragraphs: [
          "Booking a recurring schedule holds your spot on our 93636 or 93637 route calendar so you always know which day your crew is coming. Share ranch gate codes, long-driveway instructions, or Tesoro Viejo keypad details once when booking and we keep them on your profile. If you have natural stone counters or prefer unscented cleaners around kids and pets, let us know ahead of time.",
          "Your first clean runs at the regular flat rate, and starting on your second visit you save 20% weekly, 15% every two weeks, or 10% monthly while keeping the $165 minimum. You pay $0 today to reserve, with a temporary card hold about 24 hours before arrival and final charge only after we finish. Rescheduling is free up to 24 hours ahead, our crews are insured with COI available on request, and any missed checklist item reported within 24 hours gets a free return.",
        ],
      },
    ],
    contextualLinks: [
      { href: "/cleaning-services-madera", label: "House cleaning in Madera" },
      { href: "/cleaning-services-fresno", label: "House cleaning in Fresno" },
      { href: "/deep-cleaning-madera", label: "Deep cleaning in Madera" },
      {
        href: "/blog/house-cleaning-tesoro-viejo-riverstone-madera",
        label: "Tesoro Viejo & Riverstone pricing guide",
      },
    ],
    faqs: [
      {
        question: "Is recurring standard cleaning easier to schedule in Madera than a one-off visit?",
        answer:
          "Yes. Recurring schedules hold an ongoing spot on our 93636 or 93637 calendar, while one-time cleanings in 93637 line up with days our crew is already working in Madera.",
      },
      {
        question: "What does bi-weekly house cleaning cost in Madera, Tesoro Viejo, or Riverstone?",
        answer:
          "Standard visits start at $165 and scale by bedrooms, bathrooms, and square footage. After your first clean sets the baseline, bi-weekly visits save 15% and weekly visits save 20% starting on your second visit.",
      },
      {
        question: "Do you clean ranch homes in Madera Ranchos on recurring schedules?",
        answer:
          "Yes. Madera Ranchos homes along Avenue 12 in 93636 sit right on our regular route. If the house has heavy well-water shower scale or months of settled dust, start with a $235+ deep clean before switching to standard upkeep.",
      },
      {
        question: "What is the cancellation window for a scheduled Madera route visit?",
        answer:
          "Rescheduling or canceling is free until 24 hours before your confirmed arrival window. Cancellations inside 24 hours carry a 50% fee because that Madera route slot cannot be refilled on short notice.",
      },
    ],
  },
  {
    citySlug: "fresno",
    serviceSlug: "deep-cleaning",
    title: "Deep House Cleaning in Fresno, CA",
    renderedTitle: "Deep House Cleaning in Fresno, CA | New Star Cleaning",
    description:
      "Deep house cleaning in Fresno, CA from $235. Scrubs shower glass, tile, baseboards, door frames, vents, ceiling fans, kitchens, and hard floors.",
    heroTitle: "Deep house cleaning in Fresno, CA",
    heroTrustLine:
      "Rated on Google by hundreds of happy clients, insured with COI available on request",
    heroDescription:
      "When a Fresno home needs extra time on hard-water shower glass and dusty baseboards, our deep clean tackles the buildup regular upkeep misses. Enter your ZIP and room count below to see a clear flat price upfront.",
    localHeading: "What gets extra attention on a Fresno deep clean",
    local: [
      "Central Valley summers and hard Fresno tap water leave two kinds of buildup inside a house. Months of nonstop air conditioning pull fine valley dust onto return vents, ceiling fan blades, window sills, and door frames, while mineral-heavy water leaves white spots on glass shower doors, faucets, and tile.",
      "In older Fresno neighborhoods like the Tower District, Sunnyside, and Old Fig Garden, that extra detail time goes into tall wood baseboards, paneled doors, bath tile grout, and cabinet fronts around the stove. In larger two-story homes in North Fresno and Woodward Park, sending 1 to 2 cleaners (or 3 on big deep cleans) lets us tackle multiple bathrooms, stair railings, and downstairs floors in a single visit.",
      "A Fresno deep clean covers 34 checklist tasks room by room: counters, sinks, stovetops, toilets, tubs, and floors, along with hand-wiped baseboards, door frames, switch plates, air vents, window sills, reachable ceiling fans, full cabinet faces, floor edges, and extended bathroom scrubbing.",
    ],
    homeNotes: [
      "Glass shower doors, tub surrounds, and reachable tile grout get dedicated hand scrubbing for soap scum and mineral spots.",
      "Baseboards, switch plates, door casings, and HVAC return covers are hand-wiped room by room.",
      "Inside oven (+$45), empty inside fridge (+$35), interior windows (+$6-$9), and carpet shampooing (+$60/rm) add on upfront.",
      "Deep cleaning removes removable grime and buildup; permanent hard-water glass etching or worn caulk is noted honestly.",
    ],
    routePlanningNote:
      "Check your exact Fresno deep-cleaning price online in 30 seconds and pick an open Mon-Sat arrival window starting two days out, with $0 charged today. Free cancel or reschedule up to 24 hours before (50% after).",
    assignedReviewId: "daumdatta",
    photo: bathroomResultPhotos[0],
    scopeHeading: "What's included in a Fresno deep clean",
    scopeRows: [
      [
        "Kitchen detail",
        "Counters, sink, stovetop, and microwave cleaned; cabinet fronts and pulls hand-degreased; small appliance exteriors, hood grease, and corner floor edging detailed",
      ],
      [
        "Bathrooms",
        "Toilets, tubs, vanities, and mirrors sanitized; extended scrub time on glass doors, mineral-spotted tile, reachable grout seams, and behind toilet bases",
      ],
      [
        "Baseboards & trim",
        "Hand-wiped baseboards, door casings, switch covers, HVAC return grilles, deep window sills, reachable ceiling fans, and accessible under-sofa edges",
      ],
    ],
    scopeAddOns:
      "Fresno add-on menu: Oven interior +$45, empty fridge +$35, empty cabinets, interior windows +$6 or +$9 with tracks, carpet +$60 per room.",
    scopeExclusions:
      "Deep visits exclude dishwashing, laundry, clutter organization, wall painting, and permanent etching or grout restoration.",
    localGuideSections: [
      {
        heading: "Why Fresno homes build up dust on trim and mineral spots on glass",
        paragraphs: [
          "From May through October, Fresno air conditioners pull valley air through return vents, ceiling fans, door headers, and window sills all day long. Even when you wipe counters every night and mop on weekends, gray dust builds up along the top edge of baseboards, switch plates, and floor corners. At the same time, Fresno tap water leaves cloudy mineral spots on glass shower doors and bathroom faucets.",
          "A deep clean sets aside real time to hand-wipe and scrub every one of those areas. In older bungalows near the Tower District or Bullard, extra attention goes to thick wood trim, five-panel doors, older bath tile, and cabinets next to the stove. In larger two-story homes around Woodward Park and Copper River, we send 1 to 2 cleaners (or 3 on big deep cleans) so upstairs baths, stair railings, and downstairs floors all finish in one visit.",
        ],
      },
      {
        heading: "Fresno deep-clean pricing and how to prep before we arrive",
        paragraphs: [
          "Deep cleaning starts at $235 for smaller Fresno apartments and 1-to-2-bedroom homes, comes to $380 for a lived-in 3 bedroom, 2 bathroom, 1,500 square foot house before extras, and scales upfront by square footage, bath count, and buildup. You can add inside-oven degreasing (+$45 when cool and empty), empty inside-refrigerator cleaning (+$35), reachable interior windows (+$6 glass or +$9 with tracks), or carpet shampooing (+$60 per room) before booking.",
          "Before we arrive, clear dishes from the sink, pick up clothes or toys off the floor, and move extra bottles off shower ledges so our cleaners can get straight to scrubbing. Deep cleaning removes soap scum, kitchen grease, dust, and surface mineral film; if old shower glass is permanently etched or caulk is worn out, we point that out honestly. You pay $0 today to book, pay only after the job is done, and get our 24-hour make-it-right promise on every agreed task.",
        ],
      },
    ],
    contextualLinks: [
      { href: "/cleaning-services-fresno", label: "House cleaning in Fresno" },
      { href: "/services/deep-cleaning", label: "Deep cleaning details" },
      {
        href: "/standard-cleaning-fresno",
        label: "Recurring standard cleaning in Fresno",
      },
      { href: "/blog/deep-cleaning-cost-fresno", label: "Fresno deep cleaning cost guide" },
    ],
    faqs: [
      {
        question: "How much does a deep house cleaning cost in Fresno, CA?",
        answer:
          "Deep cleaning starts at $235 for compact apartments and 1-to-2-bedroom layouts. A typical lived-in 3 bed, 2 bath, 1,500 sq ft Fresno house is $380 before optional extras, scaling upfront by square footage, bath count, and buildup.",
      },
      {
        question: "Are inside the oven and refrigerator included in a Fresno deep clean?",
        answer:
          "Exterior appliances and an empty microwave interior are included. Inside-oven degreasing (+$45, cool and empty) and inside-refrigerator cleaning (+$35, cleared of food) are optional add-ons selected before booking.",
      },
      {
        question: "Can I book a standalone Fresno deep clean without recurring service?",
        answer:
          "Yes. Plenty of Fresno homeowners book a one-time deep clean before holidays, family visits, or listing photos with no ongoing commitment, while others use their first deep clean to start 10% to 20% recurring discounts from the second visit on.",
      },
      {
        question: "How should we prepare rooms before the deep-cleaning crew arrives?",
        answer:
          "Pick up clothes, toys, dishes, and loose items off floors, counters, and shower ledges so cleaners have clear access to scrub surfaces, baseboards, and floor corners.",
      },
    ],
  },
  {
    citySlug: "clovis",
    serviceSlug: "deep-cleaning",
    title: "Deep House Cleaning in Clovis, CA",
    renderedTitle: "Deep House Cleaning in Clovis, CA | New Star Cleaning",
    description:
      "Deep house cleaning in Clovis, CA from $235. Clears post-builder drywall dust, hard-water shower scale, baseboards, vents, and floors in 93611-93619.",
    heroTitle: "Deep house cleaning in Clovis, CA",
    heroTrustLine:
      "Rated on Google by hundreds of happy clients, insured with COI available on request",
    heroDescription:
      "Whether you have fine builder dust in a newer Loma Vista house or mineral buildup in an older Clovis bathroom, our deep clean resets the details by hand. Enter your ZIP and home size below to see your flat rate.",
    localHeading:
      "Clearing Clovis builder dust and hard-water bathroom buildup",
    local: [
      "Newer Clovis neighborhoods along the Highway 168 corridor sit beside active grading and residential construction. Even after a builder rough clean, chalky drywall and stucco dust hides along five-inch white baseboards, sliding-door tracks, shutter louvers, closet shelves, and ceiling return vents. Hitting that dust with a wet mop smears haze into textured LVP grooves, so our crews dry-capture upper ledges and vents first before damp-mopping floors.",
      "In lived-in Clovis family homes, extra hours target walk-in glass shower doors clouded by mineral spots, double-sink vanities, stair spindles, and cooking film on range hoods and upper island cabinets. Around Old Town Clovis and Tarpey Village, older wood trim, paneled doors, and textured bath tile get patient hand wiping.",
      "Every Clovis quote confirms your flat price before booking ($380 for a lived-in 3 bed, 2 bath, 1,500 sq ft home before extras), backed by our 24-hour make-it-right promise on the agreed checklist.",
    ],
    homeNotes: [
      "Upper vents, fans, shutters, sills, and tall white Clovis baseboards are dry-dusted and hand-wiped top to bottom.",
      "Walk-in glass showers, soaking tubs, tile surrounds, and faucets get focused mineral and soap-scum scrubbing.",
      "Add inside oven (+$45), empty fridge (+$35), reachable interior window glass/tracks (+$6-$9), or carpet shampooing (+$60/rm).",
      "We send 1 to 2 cleaners on standard layouts and up to 3 cleaners on larger Clovis two-story deep cleans so everything finishes in one visit.",
    ],
    routePlanningNote:
      "Daily Clovis crews serve 93611, 93612, and 93619 Monday through Saturday with $0 charged today and payment captured only after completion. Free cancel or reschedule up to 24 hours before (50% after).",
    assignedReviewId: "joel-s",
    photo: homeResultPhotos[0],
    scopeHeading: "What's included in a Clovis deep clean",
    scopeRows: [
      [
        "Kitchen detail",
        "Island counters, sink, and cooktop cleaned; shaker cabinet fronts, pulls, stainless appliance outsides, hood baffles, and island toe-kick edges degreased",
      ],
      [
        "Bathrooms",
        "Toilets, vanities, and mirrors cleaned; focused scrub time on frameless shower panels, tub surrounds, reachable tile grout, and toilet-base hardware",
      ],
      [
        "Baseboards & trim",
        "Dry-captured vents and shutters plus hand-wiped five-inch baseboards, door jambs, switch plates, window sills, and reachable ceiling fans",
      ],
    ],
    scopeAddOns:
      "Optional Clovis add-ons: Inside oven +$45, empty fridge +$35, cleared cabinets, interior glass +$6 or +$9 with tracks, carpet +$60 per room.",
    scopeExclusions:
      "Deep cleans exclude dishes, laundry, decluttering, active construction debris, and physical glass or grout restoration.",
    localGuideSections: [
      {
        heading: "Handling builder haze in newer tracts and buildup in older Clovis homes",
        paragraphs: [
          "Along Temperance, Shepherd, and Highway 168 in Loma Vista, Heritage Grove, and Harlan Ranch, nearby grading and homebuilding blow fine drywall and foothill dust onto shutter slats, tall white baseboards, air returns, and sliding-door tracks. Hitting dry builder dust with a wet rag leaves pale streaks on LVP floors and dark cabinets, so our Clovis crews vacuum vents and ledges dry first before damp-wiping trim or mopping floors.",
          "Closer to Old Town Clovis, Pollasky Avenue, and Tarpey Village, single-story ranch homes build up cooking film around gas ranges, hard-water spots on ceramic bath tile, and dust along paneled wood doors and window sills. Pricing upfront by square footage, bathroom count, and condition lets us send 1 to 2 cleaners (or 3 on larger two-story deep cleans) so every bath, stair rail, and floor edge finishes in one visit.",
        ],
      },
      {
        heading: "Booking a one-time Clovis deep clean or starting recurring upkeep",
        paragraphs: [
          "Plenty of Clovis homeowners book a single $235+ deep clean before holiday family visits, graduation weekends near Buchanan or Clovis East, or listing photos with no recurring commitment. Others start with a deep clean to clear shower scale, range-hood grease, and dusty baseboards before switching to weekly (20% off) or bi-weekly (15% off) standard upkeep starting on their second visit. Homes up to 3,499 square feet calculate an exact flat rate online.",
          "If contractors just finished a remodel and left heavy drywall sanding dust, window stickers, or sawdust across bare rooms, request a post-construction quote instead so we scope that cleanup properly. For lived-in Clovis homes, clearing counters, shower ledges, and floors before we arrive lets our insured crew spend the full visit scrubbing. You pay $0 today to reserve, with COI available on request and free rescheduling up to 24 hours before (50% after).",
        ],
      },
    ],
    contextualLinks: [
      { href: "/cleaning-services-clovis", label: "House cleaning in Clovis" },
      { href: "/cleaning-services-fresno", label: "House cleaning in Fresno" },
      { href: "/services/deep-cleaning", label: "Deep cleaning details" },
      {
        href: "/blog/house-cleaning-harlan-ranch-loma-vista-clovis",
        label: "Harlan Ranch & Loma Vista cleaning guide",
      },
    ],
    faqs: [
      {
        question: "Do you deep clean brand-new homes in Loma Vista and Harlan Ranch after builder handoff?",
        answer:
          "Yes. If furniture is already inside, a $235+ deep clean removes settled drywall dust from vents, sills, baseboards, and floors. If the house is still empty before movers unload, book our $325+ move-in clean so empty cabinet and drawer interiors are wiped too.",
      },
      {
        question: "What is the difference between Clovis standard cleaning and deep cleaning?",
        answer:
          "Standard cleaning ($165+) keeps up an already maintained house. Deep cleaning ($235+) adds hand-wiped baseboards, door frames, switch plates, air vents, ceiling fan detail, cabinet-front degreasing, and extra bathroom scrubbing.",
      },
      {
        question: "How much does a 3-bedroom or 4-bedroom Clovis deep clean cost?",
        answer:
          "A typical lived-in 3 bed, 2 bath, 1,500 sq ft Clovis home is $380 before optional add-ons, while larger 4-bedroom two-story layouts scale upfront by square footage, bath count, and buildup.",
      },
      {
        question: "What if contractors left heavy paint overspray or construction debris in our Clovis remodel?",
        answer:
          "Heavy remodel dust across multiple rooms, window stickers, or leftover trade debris calls for a dedicated post-construction clean priced from your project details or a quick walkthrough.",
      },
    ],
  },
  {
    citySlug: "madera",
    serviceSlug: "deep-cleaning",
    title: "Deep House Cleaning in Madera, CA",
    renderedTitle: "Deep House Cleaning in Madera, CA | New Star Cleaning",
    description:
      "Deep house cleaning in Madera, CA from $235. First-visit resets for builder dust in Riverstone and Tesoro Viejo plus ranch hard-water shower scale.",
    heroTitle: "Deep house cleaning in Madera, CA",
    heroTrustLine:
      "Rated on Google by hundreds of happy clients, insured with COI available on request",
    heroDescription:
      "We handle one-time and first-visit deep cleans in Madera and Madera Ranchos as well as Tesoro Viejo and Riverstone with zero travel fees. Enter your ZIP and room count below to get a clear flat price for shower buildup and trim.",
    localHeading:
      "Deep cleaning for Madera homes and Highway 41 new builds",
    local: [
      "Deep-cleaning jobs in Madera look very different between 93636 and 93637. Off Highway 41 and Avenue 12 in Riverstone and Tesoro Viejo (93636), nearby construction blows fine drywall and grading dust into window tracks, wood shutters, tall baseboards, and textured LVP floors. Vacuuming vents and trim dry before damp mopping keeps pale haze off floors and quartz counters.",
      "Along Avenue 12 in Madera Ranchos (93636), ranch homes deal with hard well or district water on glass shower doors, orchard dust on sills and ceiling fans, and pet hair along baseboards. Over in 93637 across Central and Downtown Madera, deep cleans tackle lived-in kitchens, tiled tubs, and trim before guests arrive or recurring service starts.",
      "Pricing upfront from your bedrooms, bathrooms, square footage, and condition lets us schedule 1 to 2 cleaners (or 3 on larger deep cleans) with enough time on our Madera route to finish the full checklist.",
    ],
    homeNotes: [
      "Hard-water mineral spots on Madera shower glass and faucets get dedicated non-scratch scrubbing.",
      "We dry-vacuum fine 93636 construction and orchard dust along baseboards, vents, and floor edges before mopping.",
      "Optional inside-oven (+$45), empty fridge (+$35), interior glass/tracks (+$6-$9), and carpet shampooing (+$60/rm) price upfront.",
      "Zero travel fees in 93636 or 93637; reserve online with $0 charged today and pay after completion. Free cancel or reschedule up to 24 hours before (50% after).",
    ],
    routePlanningNote:
      "93636 homes off Highway 41 connect to weekday North Fresno routes, and 93637 Madera addresses book onto scheduled Madera route days.",
    assignedReviewId: "nicholas-m",
    photo: bathroomResultPhotos[1],
    scopeHeading: "What's included in a Madera deep clean",
    scopeRows: [
      [
        "Kitchen detail",
        "Counters, sink, and stovetop cleaned; cabinet doors and pulls degreased; exterior appliances, hood film, and mopped perimeter corners detailed",
      ],
      [
        "Bathrooms",
        "Toilets, vanities, and mirrors cleaned; non-scratch scrubbing on well-water shower glass, tub walls, tile grout lines, and toilet bases",
      ],
      [
        "Baseboards & trim",
        "Dry-dusted vents and fans plus hand-wiped baseboards, door trim, switch plates, window sills, and accessible under-furniture floors",
      ],
    ],
    scopeAddOns:
      "Deep add-ons priced upfront: oven degreasing ($45), emptied fridge ($35), empty cupboards, glass panes ($6/$9), and carpet extraction ($60/rm).",
    scopeExclusions:
      "Deep visits do not include dishwashing, laundry, organizing clutter, exterior window washing, or chemical glass-etching restoration.",
    localGuideSections: [
      {
        heading: "Removing 93636 builder dust and Madera Ranchos hard-water scale",
        paragraphs: [
          "In Riverstone and Tesoro Viejo (93636), newer two-story homes sit right beside active framing, road grading, and hillside wind off Highway 41. Even months after moving in, chalky dust settles inside ceiling air returns, across shutter slats, along tall baseboards, and inside window tracks. Our crews vacuum and dry-dust those upper ledges first so damp mopping leaves textured LVP and quartz counters clean.",
          "Along Avenue 12 in Madera Ranchos, ranch homes pick up orchard dust, gravel grit at the entry, dog hair along baseboards, and well-water scale on glass showers and bath fixtures. Across Central and Downtown Madera in 93637, families book seasonal deep cleans to scrub kitchen cabinets, tub surrounds, and hard floors with zero travel fees.",
        ],
      },
      {
        heading: "Scheduling and optional add-ons for a Madera deep clean",
        paragraphs: [
          "Sharing your exact bedroom count, bathrooms, square footage, and buildup upfront sets a clear flat rate ($235 minimum, $380 for a lived-in 3 bed, 2 bath, 1,500 square foot home before extras) and lets us send 1 to 2 cleaners (or 3 on larger deep cleans) so the house finishes in one visit. Highway 41 neighborhoods in 93636 connect to our North Fresno schedule, while 93637 Madera homes book onto scheduled route days four to seven days ahead.",
          "If you want inside-oven degreasing ($45 when cool and empty), empty refrigerator washing ($35), reachable interior windows ($6 glass or $9 with tracks), or carpet shampooing ($60 per room), select those extras before booking so we bring the right equipment and allow enough time. You pay $0 when reserving, your card settles only after completion, and every visit is backed by insurance (COI on request) and our 24-hour make-it-right promise.",
        ],
      },
    ],
    contextualLinks: [
      { href: "/cleaning-services-madera", label: "House cleaning in Madera" },
      { href: "/cleaning-services-fresno", label: "House cleaning in Fresno" },
      {
        href: "/blog/house-cleaning-madera-ranchos-bonadelle-ranchos",
        label: "Madera Ranchos 93636 cleaning guide",
      },
      {
        href: "/blog/house-cleaning-tesoro-viejo-riverstone-madera",
        label: "Tesoro Viejo & Riverstone 93636 pricing",
      },
    ],
    faqs: [
      {
        question: "How much does deep house cleaning cost in Madera, Riverstone, or Tesoro Viejo?",
        answer:
          "Deep cleaning starts at $235 for smaller homes ($380 for a lived-in 3 bed, 2 bath, 1,500 sq ft layout before extras) and scales upfront with square footage, bathroom count, pets, and buildup across both 93636 and 93637.",
      },
      {
        question: "Can a deep clean fix well-water staining on Madera Ranchos shower glass?",
        answer:
          "We scrub removable soap scum and mineral deposits off shower glass, chrome, and tile grout. If years of untreated well water have etched into the glass itself, we let you know upfront what is permanent wear.",
      },
      {
        question: "How early should we book a one-time deep clean in 93637 vs 93636?",
        answer:
          "93636 communities along Highway 41 often have weekday or Saturday openings starting two to three days out. For 93637 Central and Downtown Madera homes, booking four to seven days ahead lines up best with our scheduled Madera route days.",
      },
      {
        question: "If our Madera rental is empty between tenants, should we book deep or move-out cleaning?",
        answer:
          "Book move-out cleaning ($325+) whenever the house is vacant, because move-out scope automatically includes wiping inside cleared kitchen cabinets, bathroom vanities, drawers, and closets.",
      },
    ],
  },
  {
    citySlug: "fresno",
    serviceSlug: "move-out-cleaning",
    title: "Move-Out Cleaning in Fresno, CA",
    renderedTitle: "Move-Out Cleaning in Fresno, CA | New Star Cleaning",
    description:
      "Empty-home move-out and move-in cleaning in Fresno, CA from $325. Includes cleared kitchen cabinets, drawers, closets, baseboards, baths, and floors.",
    heroTitle: "Move-out cleaning in Fresno, CA",
    heroTrustLine:
      "Rated on Google by hundreds of happy clients, insured with COI available on request",
    heroDescription:
      "Once furniture and boxes are out, our Fresno move-out crew cleans the empty house wall to wall and wipes inside cleared cabinets and closets. Enter your ZIP and home size below to see your flat price before key handoff.",
    localHeading:
      "Empty-home cleaning for Fresno escrow closings and rental handoffs",
    local: [
      "Once the last boxes leave a Fresno house or apartment, daylight shows every dust line along closet baseboards, crumbs in kitchen drawers, and soap film on shower doors. Property managers around Herndon, River Park, and the Tower District check inside those exact cabinets before key return, and buyers walking an empty Woodward Park or Sunnyside house open every pantry and vanity.",
      "Our $325+ Fresno move-out clean includes wiping inside cleared cabinets, drawers, bathroom vanities, and closet shelves right in the base price, along with empty microwave interiors, range-hood filters, accessible dishwasher edges, baseboards, door frames, switch plates, air vents, light blind dusting, and bare floors.",
      "We send 1 to 2 cleaners on apartments and up to 3 cleaners on larger empty houses so your Fresno turnover finishes in one scheduled day ahead of your walkthrough.",
    ],
    homeNotes: [
      "Cleared kitchen cabinets, pantry shelves, vanity drawers, and closet rods are wiped inside as base $325+ work.",
      "Add lease-sheet extras upfront: inside oven (+$45, cool/empty), empty fridge (+$35), interior windows (+$6-$9), carpet (+$60/rm).",
      "Property must be empty of furniture and trash with water, lights, and power kept active through completion.",
      "We clean to a written checklist with a 24-hour make-it-right return; landlord deposit outcomes remain separate from cleaning.",
    ],
    routePlanningNote:
      "Open Monday through Saturday Fresno turnover windows start two days out; inside 48-72 hours, call or text (559) 785-2822 to check live crew capacity.",
    assignedReviewId: "merle-f",
    photo: bathroomResultPhotos[1],
    scopeHeading: "What's included in a Fresno move-out clean",
    scopeRows: [
      [
        "Empty kitchens",
        "Counters, stovetop, cabinet faces, and baseboards detailed; inside cleared cabinets, pantry shelves, drawer boxes, range-hood filters, and dishwasher interiors wiped",
      ],
      [
        "Empty bathrooms",
        "Toilets, tubs, and grout scrubbed; shower glass descaled; inside empty vanity cabinets, medicine boxes, and drawers wiped; floors washed edge to edge",
      ],
      [
        "Rooms & closets",
        "Baseboards, door casings, vents, fans, window sills, light blind dusting, wiped empty closet rods and shelving, and full perimeter floors",
      ],
    ],
    scopeAddOns:
      "Fresno turnover extras: Cool oven degrease (+$45), empty fridge wash (+$35), interior glass ($6/$9), carpet extraction ($60/rm, $45/stairs).",
    scopeExclusions:
      "Property must be vacant with water and power on; excludes trash hauling, furniture moving, painting, or deposit outcomes.",
    localGuideSections: [
      {
        heading: "What Fresno property managers and home buyers check first",
        paragraphs: [
          "Once furniture leaves a Fresno house or apartment, empty rooms show every detail that furniture used to hide. Property managers around River Park, Herndon Avenue, Fresno State, and the Tower District check inside silverware drawers, under-sink cabinets, shower tracks, and range-hood filters. Buyers walking an empty Woodward Park, Old Fig Garden, or Sunnyside house open walk-in pantries, bedroom closets, and laundry cupboards before closing.",
          "That is why our $325+ Fresno move-out clean includes wiping inside cleared kitchen cabinets, drawers, pantry shelves, bathroom vanities, medicine cabinets, and closets as base work. Our insured crews (1 to 2 cleaners on apartments, or up to 3 on larger houses) also scrub stovetops, sinks, toilets, tubs, shower glass, baseboards, door frames, switch plates, air vents, reachable ceiling fans, light blinds, and bare floors wall to wall.",
        ],
      },
      {
        heading: "Timing movers and utilities for a Fresno turnover",
        paragraphs: [
          "Schedule our arrival only after movers, boxes, trash, touch-up painters, and repair crews are completely out of the home. Leave electricity, lights, hot water, and AC or heat on until we lock up so vacuums and hot-water scrubbing work properly. If your lease checklist calls for inside-oven cleaning (+$45 when cool and empty), empty inside-refrigerator cleaning (+$35), reachable interior windows (+$6 glass or +$9 with tracks), or carpet shampooing (+$60 per room, +$45 per stairway, +$30 per hallway), add them upfront so your flat rate covers the whole list.",
          "Empty studios, 1-bedroom apartments, and compact 2-bedroom Fresno rentals in normal condition start at $325, while larger 3-to-5-bedroom houses scale upfront by square footage, bath count, and buildup. Book Monday through Saturday online starting two days out with $0 charged today (free cancel or reschedule up to 24 hours before, 50% after), or call (559) 785-2822 if you have a tight 48-hour closing window. Payment settles only after completion and includes our 24-hour make-it-right promise on agreed tasks, while paint wear and deposit decisions stay with the landlord.",
        ],
      },
    ],
    contextualLinks: [
      { href: "/cleaning-services-fresno", label: "House cleaning in Fresno" },
      { href: "/services/move-out-cleaning", label: "Move-out cleaning details" },
      { href: "/blog/move-out-cleaning-cost-fresno", label: "Fresno move-out cleaning cost guide" },
      {
        href: "/blog/apartment-move-out-cleaning-fresno",
        label: "Fresno apartment move-out pricing",
      },
    ],
    faqs: [
      {
        question: "What does Fresno move-out cleaning include that deep cleaning leaves optional?",
        answer:
          "Move-out cleaning ($325+) is for empty homes and includes wiping inside all cleared kitchen cabinets, drawers, bathroom vanities, closet shelves, hanging rods, accessible dishwasher edges, range-hood filters, and light blind dusting.",
      },
      {
        question: "How much does an apartment or house move-out clean cost in Fresno?",
        answer:
          "Empty studios, 1-bedroom, and compact 2-bedroom Fresno units in normal lived-in condition start at the $325 floor. Larger 3-to-5-bedroom houses or units with heavy grease and buildup scale upfront by square footage, bath count, and selected add-ons.",
      },
      {
        question: "Can your crew clean on the same day the moving truck pulls out?",
        answer:
          "Yes, provided movers, boxes, trash, and repair trades are 100% out before our confirmed arrival window starts and electricity and hot water remain on through the end of the visit.",
      },
      {
        question: "What if our property manager or buyer flags a missed cleaning spot at walkthrough?",
        answer:
          "Let us know within 24 hours of completion and our Fresno team returns at no charge to address any missed item on your agreed scope. Paint wear, carpet damage, and security-deposit decisions stay with the landlord.",
      },
    ],
  },
  {
    citySlug: "clovis",
    serviceSlug: "move-out-cleaning",
    title: "Move-Out Cleaning in Clovis, CA",
    renderedTitle: "Move-Out Cleaning in Clovis, CA | New Star Cleaning",
    description:
      "Empty-home move-out and move-in cleaning in Clovis, CA from $325. Cleared cabinets, drawers, closets, baseboards, and floors for escrow and leases.",
    heroTitle: "Move-out cleaning in Clovis, CA",
    heroTrustLine:
      "Rated on Google by hundreds of happy clients, insured with COI available on request",
    heroDescription:
      "We clean vacant Clovis homes for escrow closings and lease handoffs, wiping inside cleared pantry shelves and cabinets along with every bathroom and floor. Enter your ZIP and room count below to lock in your flat price.",
    localHeading: "Empty-home cleaning for Clovis escrow closings and rental turnovers",
    local: [
      "Clovis move-out and move-in cleans often run on tight escrow schedules in Harlan Ranch, Loma Vista, Heritage Grove, and Quail Lake, or lease handoffs near Clovis North, Clovis East, and Old Town Clovis. When a 2,600-square-foot two-story house is empty, wide island drawers, walk-in pantries, laundry cabinets, and three bathrooms take hours of interior wiping.",
      "Buyers getting keys to a brand-new 93619 or 93611 build also book this empty-home clean before movers unload so we can vacuum sawdust and drywall grit out of every cabinet box, closet shelf, air vent, and floor corner while the rooms are wide open.",
      "Your flat price is set upfront from square footage, bathroom count, buildup, and any appliance or window add-ons you select, with $0 charged today and free rescheduling up to 24 hours ahead (50% inside 24 hours).",
      "Whether you are closing escrow near Pollasky or Herndon or turning a rental near Clovis Unified schools, we send 1 to 2 cleaners (or 3 on larger two-story turnovers) with all vacuums and supplies so the house is walkthrough-ready in one visit.",
    ],
    homeNotes: [
      "Walk-in pantries, kitchen island drawers, bathroom vanities, and closets are wiped inside when completely emptied.",
      "Optional lease/escrow add-ons: inside oven (+$45), empty refrigerator (+$35), interior glass/tracks (+$6-$9), carpet (+$60/rm).",
      "Share realtor lockbox codes, Quail Lake or HOA gate passes, and buyer walkthrough times when booking.",
      "Keep utilities (water, lights, AC/heat) active until cleaning finishes; trash hauling and wall patching are excluded.",
    ],
    routePlanningNote:
      "Daily Clovis turnover teams cover 93611, 93612, and 93619 Monday through Saturday starting two days out.",
    assignedReviewId: "miranda-g",
    photo: bathroomResultPhotos[0],
    scopeHeading: "What's included in a Clovis move-out clean",
    scopeRows: [
      [
        "Empty kitchens",
        "Counters, cooktop, cabinet faces, and baseboards detailed; inside cleared island drawers, walk-in pantries, and upper cabinets wiped; hood screens and dishwasher degreased",
      ],
      [
        "Empty bathrooms",
        "Toilets, glass shower doors, and grout scrubbed; inside empty double vanities, linen cabinets, and drawers wiped; tile floors washed corner to corner",
      ],
      [
        "Rooms & closets",
        "Tall baseboards, door trim, air vents, ceiling fans, window sills, light blind dusting, empty closet shelving, and full bare flooring",
      ],
    ],
    scopeAddOns:
      "Clovis escrow & lease extras: Inside oven +$45, empty fridge +$35, interior glass +$6 or +$9 with tracks, carpet shampoo +$60/rm or +$45/stairs.",
    scopeExclusions:
      "Requires empty home with active water and electricity; excludes junk hauling, wall repair, exterior pressure washing, or deposit promises.",
    localGuideSections: [
      {
        heading: "What Clovis buyers and landlords look for in an empty house",
        paragraphs: [
          "Sellers closing escrow in Harlan Ranch, Loma Vista, Heritage Grove, Quail Lake, or Clovis North often hand over 2,400-to-3,400-square-foot two-story homes with walk-in pantries, deep island pot drawers, upstairs laundry cabinets, and three or four baths. Buyers doing a final walkthrough notice right away if pantry shelves still have crumbs, shower doors have mineral spots, or tall white baseboards are dusty.",
          "Buyers moving into brand-new 93619 and 93611 builds also book this $325+ empty-home clean between getting keys and unloading the moving truck. Cleaning while every closet, drawer, and cabinet box is bare lets our crew vacuum out cabinet sawdust and drywall dust before dishes and clothes go away. Renters and landlords near Old Town Clovis and Clovis East use the same checklist for lease turnovers.",
        ],
      },
      {
        heading: "Lockbox access and optional extras for Clovis closings",
        paragraphs: [
          "Many Clovis closings leave a tight gap between movers pulling out and the buyer walkthrough starting. Share your lockbox code, keypad PIN, Quail Lake or HOA gate call-in name, and walkthrough time when booking so our insured crew (1 to 2 cleaners on smaller units, or up to 3 on large two-story homes) gets right to work while you handle closing paperwork. Make sure movers, trash, and painters are completely done first and keep water, lights, and AC or heat on until we finish.",
          "Wiping inside cleared kitchen cabinets, pantry shelves, bathroom vanities, drawers, and closets is included in the $325+ base rate. Optional add-ons are priced upfront: inside oven (+$45 when cool and empty), empty refrigerator (+$35), reachable interior windows (+$6 glass or +$9 with tracks), and carpet shampooing (+$60 per room, +$45 per stairway, +$30 per hallway). You pay $0 today to book, pay only after completion, and get our 24-hour make-it-right return on agreed tasks.",
        ],
      },
    ],
    contextualLinks: [
      { href: "/cleaning-services-clovis", label: "House cleaning in Clovis" },
      { href: "/cleaning-services-fresno", label: "House cleaning in Fresno" },
      { href: "/services/move-out-cleaning", label: "Move-out cleaning details" },
      {
        href: "/blog/same-week-move-out-deep-cleaning-fresno-clovis",
        label: "Same-week Clovis move-out scheduling guide",
      },
    ],
    faqs: [
      {
        question: "Can you clean a Clovis house between seller move-out and the buyer's final walkthrough?",
        answer:
          "Yes, that is one of our most common Clovis jobs. Book the visit after movers and painters are completely out, share the lockbox or keypad code, and note your walkthrough time so we send the right crew size.",
      },
      {
        question: "Is move-in cleaning recommended before unpacking in a brand-new Loma Vista build?",
        answer:
          "Yes. Booking our $325+ empty move-in clean while cabinets, pantry shelves, and closets are bare lets us wipe out cabinet sawdust and drywall dust before your dishes and clothes go in.",
      },
      {
        question: "How much does Clovis move-out cleaning cost with oven and fridge interiors added?",
        answer:
          "Base empty-home cleaning starts at $325 and scales upfront by square footage and bathrooms. Adding inside-oven degreasing is +$45 and cleaning inside an empty refrigerator is +$35.",
      },
      {
        question: "Do we need to empty every drawer and closet hanger before your crew arrives?",
        answer:
          "Yes. Remove all personal items, food, trash, and loose hangers beforehand so our cleaners can wipe cabinet, drawer, and closet interiors without handling or packing belongings.",
      },
    ],
  },
  {
    citySlug: "madera",
    serviceSlug: "move-out-cleaning",
    title: "Move-Out Cleaning in Madera, CA",
    renderedTitle: "Move-Out Cleaning in Madera, CA | New Star Cleaning",
    description:
      "Move-out and move-in cleaning in Madera, CA from $325 for empty homes in Tesoro Viejo, Riverstone, 93636, and 93637, including cleared cabinets.",
    heroTitle: "Move-out cleaning in Madera, CA",
    heroTrustLine:
      "Rated on Google by hundreds of happy clients, insured with COI available on request",
    heroDescription:
      "From brand-new homes in Riverstone and Tesoro Viejo to rental turnovers in Madera and Madera Ranchos, we clean empty houses across every interior room, cleared cabinet, and baseboard. Enter your ZIP and home details below to check your flat rate.",
    localHeading:
      "Empty-home cleaning in Madera and off Highway 41",
    local: [
      "Empty-home cleans in Madera fall into two common jobs. Off Highway 41 and Avenue 12 in 93636, buyers getting keys in Riverstone, Tesoro Viejo, or Madera Ranchos want every cabinet shelf, vanity drawer, closet rod, baseboard, air vent, and LVP floor cleared of construction or ranch dust before the moving truck pulls up.",
      "Across 93637 in Central and Downtown Madera, landlords and outgoing renters book vacant turnovers where stove hoods, tub surrounds, toilet bases, and empty kitchen cupboards have to be clean for walkthrough inspection. Both 93636 and 93637 get our full empty-home checklist with zero travel fees.",
      "Booking a few days ahead once you know the day the house will be empty lines up cleanly with our Madera route calendar and keeps your closing or key return right on schedule.",
      "Whether the address is behind a keypad gate in Tesoro Viejo, along Avenue 12 in Madera Ranchos, or in Downtown Madera (93637), we send 1 to 2 cleaners (or 3 on larger empty houses) with vacuums and supplies included.",
    ],
    homeNotes: [
      "Cleared kitchen cabinets, bathroom vanities, drawers, and closet interiors are wiped inside in the $325+ base rate.",
      "Optional add-ons: inside oven (+$45), empty fridge (+$35), reachable interior windows (+$6-$9), carpet shampoo (+$60/rm).",
      "Confirm water, lighting, and electrical outlets remain active in the vacant Madera home until completion.",
      "Reserve your Madera window online with $0 charged today. Free cancel or reschedule up to 24 hours before (50% after).",
    ],
    routePlanningNote:
      "Check 93636 or 93637 pricing online now; for fixed closing dates inside 72 hours, call or text (559) 785-2822 to verify route alignment.",
    assignedReviewId: "daisy-m",
    photo: homeResultPhotos[0],
    scopeHeading: "What's included in a Madera move-out clean",
    scopeRows: [
      [
        "Empty kitchens",
        "Cleared cupboards, pantry shelving, utensil drawers, exhaust screens, reachable dishwasher tub, counters, sinks, and mopped hard flooring",
      ],
      [
        "Empty bathrooms",
        "Cleared linen cupboards, vanity drawers, medicine shelves, mineral-scrubbed shower enclosures, sanitized bowls, and full bath floor mopping",
      ],
      [
        "Rooms & closets",
        "Trim boards, door frames, air vents, ceiling fans, window ledges, dusted blinds, wiped closet shelves and rods, plus bare-floor care",
      ],
    ],
    scopeAddOns:
      "Vacant-home add-ons: oven cavity ($45), empty refrigerator ($35), reachable panes/tracks ($6/$9), carpet extraction ($60/rm, $45/stairs).",
    scopeExclusions:
      "Home must stand vacant with utilities active; excludes hauling ranch or garage debris, painting, repairs, or deposit outcomes.",
    localGuideSections: [
      {
        heading: "New-build move-ins in 93636 and rental turnovers in 93637",
        paragraphs: [
          "Off Highway 41 in Riverstone and Tesoro Viejo (93636), families closing on brand-new homes want cabinet sawdust, counter haze, window-track grit, and construction dust cleared while every room is still bare before boxes arrive. Along Avenue 12 in Madera Ranchos, empty ranch homes need thorough dry-dusting on wide sills and baseboards along with hard-water scrubbing on shower glass and empty pantry shelves.",
          "Across Central and Downtown Madera in 93637, renters and property managers book empty turnovers between leases where stove drip pans, range hoods, empty kitchen cabinets, toilet bases, and closets get checked closely at walkthrough. Every Madera move-out clean uses our standard $325+ Fresno rate card with zero travel fees and includes wiping inside cleared cabinets, vanities, drawers, and closets.",
        ],
      },
      {
        heading: "Scheduling Madera move-outs around escrow and key return dates",
        paragraphs: [
          "Booking five to seven days ahead gives 93637 Madera addresses the easiest fit on our route calendar, while 93636 Highway 41 homes tie into our regular North Fresno routes. Make sure movers, trash bags, garage items, and repair crews are completely out before we arrive, and leave water, lights, and electricity on through the end of the visit. Share gate codes, driveway notes, or lockbox instructions when booking so our crew starts on time.",
          "You can add lease or closing extras upfront when booking, including inside-oven cleaning ($45 when cool and empty), empty refrigerator washing ($35), reachable interior windows ($6 glass or $9 with tracks), empty garage or patio sweeping, and carpet shampooing ($60 per room, $45 per staircase). You pay $0 today to reserve (free cancel or reschedule up to 24 hours before, 50% after), our crews are insured with COI on request, and any missed agreed task gets a free 24-hour return.",
        ],
      },
    ],
    contextualLinks: [
      { href: "/cleaning-services-madera", label: "House cleaning in Madera" },
      { href: "/cleaning-services-fresno", label: "House cleaning in Fresno" },
      {
        href: "/blog/house-cleaning-tesoro-viejo-riverstone-madera",
        label: "Tesoro Viejo & Riverstone move-in pricing",
      },
      {
        href: "/blog/move-out-cleaning-checklist-before-inspection",
        label: "Empty-home turnover inspection checklist",
      },
    ],
    faqs: [
      {
        question: "How much does vacant move-in or move-out cleaning cost in Madera and 93636?",
        answer:
          "Vacant-home cleaning starts at $325 for smaller rentals and 1-to-2-bedroom layouts, scaling upfront with square footage, bathroom count, condition, and optional appliance or window extras across 93636 and 93637, with zero travel surcharges.",
      },
      {
        question: "How far ahead should I schedule a Madera move-out clean before key handoff?",
        answer:
          "Book five to seven days ahead whenever possible, especially for 93637 addresses that group onto planned Madera route days. 93636 Highway 41 communities have wider mid-week flexibility tied to our North Fresno loops.",
      },
      {
        question: "Are empty pantry shelves and walk-in closets included in Riverstone and Tesoro Viejo move-ins?",
        answer:
          "Yes. All cleared kitchen cabinets, pantry shelving, bathroom vanities, drawers, closet shelves, and rods are wiped inside as part of the base $325+ move-in/move-out scope.",
      },
      {
        question: "Do you haul leftover garage items or yard debris on Madera ranch turnovers?",
        answer:
          "No. Furniture, trash bags, lumber, and yard waste must be removed before arrival. Basic sweeping of an already empty garage or patio can be added to your quote beforehand.",
      },
    ],
  },
  {
    citySlug: "north-fresno",
    serviceSlug: "standard-cleaning",
    noindex: true,
    title: "Standard Cleaning in North Fresno",
    renderedTitle: "Standard Cleaning in North Fresno | New Star Cleaning",
    description:
      "Standard house cleaning in North Fresno (93720, 93711, 93730) from $165. Weekly, bi-weekly, or monthly kitchen, bath, and floor upkeep priced online.",
    heroTitle: "Standard house cleaning in North Fresno",
    heroTrustLine:
      "Rated on Google by hundreds of happy clients, insured with COI available on request",
    heroDescription:
      "We run recurring routes across North Fresno six days a week, caring for stone baths and open kitchens from Copper River to Palm Bluffs. Enter your ZIP and home size below to see your flat rate with no contracts.",
    localHeading:
      "Routine upkeep for 93730 golf-course houses and 93711 bluff estates",
    local: [
      "Residences across North Fresno split into two main floor-plan families. East toward Champlain, Perrin, Fort Washington, and Copper River (93720 and 93730), two-story stucco homes pair wide porcelain or LVP downstairs rooms with three to five bathrooms and stone-topped islands. West across Bullard, Palm Bluffs, and Van Ness Extension (93711), custom bluff properties mix engineered or solid oak floors, travertine showers, and formal dining wings.",
      "Sending 1 to 2 cleaners on standard visits (or 3 on larger deep and move-out jobs) lets routine kitchen, bathroom, dusting, and floor care finish cleanly in one scheduled block. Smaller condos and patio homes near Alluvial Avenue and Friant Road price right near our $165 starting floor.",
      "Starting on your second recurring visit, weekly schedules save 20%, bi-weekly saves 15%, and monthly saves 10%, with no contracts and your gate-code notes saved on your profile.",
      "From morning commuter departures along Friant Road and Herndon Avenue to quiet cul-de-sacs above the San Joaquin River bluffs, you pick the arrival window that fits your household routine, and the same 40-point room checklist guides every visit.",
    ],
    homeNotes: [
      "Honed travertine, marble vanities, and sealed hardwood in 93730 and 93711 are cleaned with pH-appropriate neutral sprays.",
      "Full and half bath counts price accurately upfront so multi-shower North Fresno homes are never rushed.",
      "Guardhouse check-in names and keypad codes for Alicante, Copper River, and bluff gates stay on file.",
      "Crews bring vacuums and clean microfiber sets; your card on file is billed only after completion.",
    ],
    routePlanningNote:
      "Our Fresno crews clean across 93711, 93720, and 93730 Monday through Saturday with open windows starting two days out.",
    assignedReviewId: "nicholas-m",
    photo: homeResultPhotos[2],
    contextualLinks: [
      { href: "/cleaning-services-north-fresno", label: "House cleaning in North Fresno" },
      { href: "/cleaning-services-fresno", label: "House cleaning in Fresno" },
      { href: "/deep-cleaning-north-fresno", label: "North Fresno deep cleaning" },
      {
        href: "/blog/house-cleaning-copper-river-fort-washington-fresno",
        label: "Copper River & Fort Washington 93730 guide",
      },
    ],
    faqs: [
      {
        question: "Which North Fresno ZIP codes qualify for daily recurring routes?",
        answer:
          "All of 93720, 93730, and 93711 sit on our primary daily North Fresno loops, covering Copper River, Alicante, Fort Washington, Champlain, Perrin, River Park, Bullard, Palm Bluffs, and Van Ness Extension.",
      },
      {
        question: "How many cleaners arrive for a 3,200-square-foot North Fresno house?",
        answer:
          "We send 1 to 2 cleaners on standard visits and up to 3 cleaners on larger deep or move-out jobs across 93730, 93720, and 93711 so bathrooms, stairs, kitchens, and floors finish in one morning or afternoon block.",
      },
      {
        question: "Are acidic bathroom sprays avoided on natural stone in Palm Bluffs and Copper River?",
        answer:
          "Yes. Note marble, travertine, limestone, or oiled wood when booking so our cleaners use neutral stone-safe sprays and damp microfiber pads.",
      },
      {
        question: "When should a 93720 or 93711 household book a deep clean before standard service?",
        answer:
          "If walk-in shower glass, tall baseboards, and air return grilles have not been scrubbed by hand in the past month or two, start with a $235+ deep clean on your first visit to set a clean baseline.",
      },
    ],
  },
  {
    citySlug: "north-fresno",
    serviceSlug: "deep-cleaning",
    noindex: true,
    title: "Deep Cleaning in North Fresno",
    renderedTitle: "Deep Cleaning in North Fresno | New Star Cleaning",
    description:
      "Deep house cleaning in North Fresno (93720, 93711, 93730) from $235. Scrubs frameless shower glass, baseboards, return vents, fans, and hard floors.",
    heroTitle: "Deep cleaning in North Fresno",
    heroTrustLine:
      "Rated on Google by hundreds of happy clients, insured with COI available on request",
    heroDescription:
      "Large North Fresno homes collect hard-water spots on walk-in shower glass and valley dust along tall baseboards and return vents. Our crew takes the time to scrub and hand-wipe both stories at one clear flat price.",
    localHeading:
      "Scrubbing walk-in shower glass and hand-wiping North Fresno woodwork",
    local: [
      "Square footage and wet-room count drive the workload in 93730 and 93720. Houses around Copper River, Alicante, Fort Washington, and Champlain often hold three or four tiled showers where mineral-heavy North Fresno water leaves white spotting on frameless glass panels and brushed-nickel or matte-black valves. Meanwhile, dual-zone air conditioning pulls fine summer bluff dust onto ceiling return vents, fan blades, and stair railings.",
      "Across 93711 near Bullard, Palm Bluffs, and Van Ness Extension, established custom homes shift time toward stained millwork, plantation shutters, built-in cabinetry exteriors, and multi-surface hardwood or stone transitions that demand hand wiping.",
      "Layouts under 3,500 square feet calculate an instant flat total online ($380 for a lived-in 3 bed, 2 bath, 1,500 sq ft home before extras), while estates at 3,500+ square feet get a quick photo check so crew size and flat-rate pricing lock in upfront.",
      "Once that initial North Fresno reset clears mineral film, dusty vents, and kitchen hood grease, many 93730 and 93711 homeowners step onto discounted bi-weekly or weekly maintenance so bathrooms and floors never slide behind again.",
    ],
    homeNotes: [
      "Frameless shower enclosures, soaking tubs, double vanities, and reachable grout get extended non-etching scrub time.",
      "Tall baseboards, door casings, switch plates, return grilles, sills, and reachable ceiling fans are wiped across both levels.",
      "Optional extras: inside oven (+$45), empty fridge (+$35), interior windows (+$6-$9), carpet shampooing (+$60/rm).",
      "Natural stone showers in 93730 and 93711 are detailed without vinegar or harsh acid descalers.",
    ],
    routePlanningNote:
      "Check 93720, 93730, or 93711 pricing above and choose a Monday through Saturday arrival window with $0 due today. Free cancel or reschedule up to 24 hours before (50% after).",
    assignedReviewId: "nicholas-m",
    photo: bathroomResultPhotos[0],
    contextualLinks: [
      { href: "/cleaning-services-north-fresno", label: "House cleaning in North Fresno" },
      { href: "/cleaning-services-fresno", label: "House cleaning in Fresno" },
      { href: "/standard-cleaning-north-fresno", label: "Recurring North Fresno upkeep" },
      { href: "/blog/deep-cleaning-cost-fresno", label: "Fresno deep cleaning cost guide" },
    ],
    faqs: [
      {
        question: "How much does a deep clean cost for a 3-to-5-bedroom North Fresno home?",
        answer:
          "Deep cleaning starts at $235 for condos and smaller homes, prices at $380 for a standard 3 bed, 2 bath, 1,500 sq ft layout, and scales by square footage, bath count, and buildup up to 3,499 sq ft online (custom photo quote at 3,500+ sq ft).",
      },
      {
        question: "Will deep cleaning clear mineral haze off North Fresno glass shower doors?",
        answer:
          "We scrub soap film and removable mineral scale off glass and chrome during every deep clean. If years of hard water have permanently etched the glass pane, we point out permanent surface wear honestly.",
      },
      {
        question: "Are dual ovens or built-in Sub-Zero style refrigerators included in base deep cleaning?",
        answer:
          "Appliance exteriors and an empty microwave interior are included. Inside-oven cleaning (+$45 per oven) and empty inside-refrigerator cleaning (+$35 per unit) are optional itemized add-ons.",
      },
      {
        question: "Can we book a one-time North Fresno deep clean ahead of holiday guests or listing photos?",
        answer:
          "Yes. Standalone one-time deep cleans carry zero contract or recurring requirement, and every booking includes our 24-hour make-it-right promise on the agreed checklist.",
      },
    ],
  },
  {
    citySlug: "north-fresno",
    serviceSlug: "move-out-cleaning",
    noindex: true,
    title: "Move-Out Cleaning in North Fresno",
    renderedTitle: "Move-Out Cleaning in North Fresno | New Star Cleaning",
    description:
      "Empty-home move-out and move-in cleaning in North Fresno (93720, 93711, 93730) from $325, including cleared cabinets, drawers, and walk-in closets.",
    heroTitle: "Move-out cleaning in North Fresno",
    heroTrustLine:
      "Rated on Google by hundreds of happy clients, insured with COI available on request",
    heroDescription:
      "Whether you are closing escrow near Copper River or turning over a River Park condo, we clean empty North Fresno homes with cleared cabinets and closets included. Enter your ZIP and home size below to see your flat rate.",
    localHeading:
      "Empty-home escrow closings and condo turnovers across North Fresno",
    local: [
      "North Fresno turnovers range from two-bedroom condos off Alluvial, Friant, and Champlain up to four- and five-bedroom golf-course and bluff homes with butler pantries, upstairs laundry cabinets, and double walk-in closets. Once boxes are out, buyers and property managers check inside every drawer, vanity, and pantry shelf.",
      "Our $325+ empty-home clean wipes inside all cleared kitchen cabinets, bathroom vanities, drawers, closet shelves, and hanging rods, along with range-hood filters, accessible dishwasher edges, baseboards, door frames, air vents, light blind dusting, and bare floors.",
      "We send 1 to 2 cleaners on condos and up to 3 cleaners on larger North Fresno houses with vacuums and supplies included so the job finishes in one scheduled day.",
      "For key handoffs at a guarded Copper River entrance, a Palm Bluffs bluff lot, or an upstairs condo near River Park shopping center, storing lockbox and gate instructions on your order lets our team start promptly at 8:00 AM or midday without tying up your schedule.",
    ],
    homeNotes: [
      "Cleared butler pantries, island drawers, laundry cabinets, and walk-in closets are wiped inside in base pricing.",
      "Add inside oven (+$45), empty fridge (+$35), reachable interior window panes/tracks (+$6-$9), or carpet shampooing (+$60/rm).",
      "Provide guardhouse guest passes, HOA gate codes, and realtor lockbox instructions ahead of your arrival window.",
      "Home must be vacant with water, lights, and power active; estates 3,500+ sq ft get a quick photo check upfront.",
    ],
    routePlanningNote:
      "Reserve your North Fresno turnover window Monday through Saturday starting two days out with $0 charged until work finishes.",
    assignedReviewId: "joel-s",
    photo: homeResultPhotos[0],
    contextualLinks: [
      { href: "/cleaning-services-north-fresno", label: "House cleaning in North Fresno" },
      { href: "/cleaning-services-fresno", label: "House cleaning in Fresno" },
      {
        href: "/blog/house-cleaning-copper-river-fort-washington-fresno",
        label: "93730 & 93720 estate turnover guide",
      },
      { href: "/blog/move-out-cleaning-cost-fresno", label: "Fresno move-out cleaning cost guide" },
    ],
    faqs: [
      {
        question: "How much does vacant move-out cleaning cost in 93720, 93730, and 93711?",
        answer:
          "Empty condos and smaller 1-to-2-bedroom layouts start at $325, scaling upfront with square footage, bathroom count, condition, and optional extras on larger North Fresno houses.",
      },
      {
        question: "Are cleared butler's pantry shelves and walk-in closet drawers included?",
        answer:
          "Yes. Provided all personal belongings and shelf liners are removed beforehand, wiping inside kitchen cabinets, pantries, vanities, drawers, and closets is included in the base move-out rate.",
      },
      {
        question: "Can your crew clean a gated Copper River or Alicante home using a lockbox?",
        answer:
          "Yes. Share the guardhouse vendor call-in or gate code plus the front-door lockbox or keypad code when booking so our crew starts right on schedule while you handle closing paperwork.",
      },
      {
        question: "What if an agreed checklist item is missed before our buyer walkthrough?",
        answer:
          "Notify us at (559) 785-2822 within 24 hours of completion and our local team returns at no charge to fix any missed item from the confirmed scope.",
      },
    ],
  },
  {
    citySlug: "woodward-park",
    serviceSlug: "standard-cleaning",
    noindex: true,
    title: "Standard Cleaning in Woodward Park, Fresno",
    renderedTitle: "Standard Cleaning Woodward Park, Fresno | New Star Cleaning",
    description:
      "Standard house cleaning in Woodward Park, Fresno (93720) from $165. Recurring upkeep for Woodward Lake, Friant Road, and Fort Washington homes.",
    heroTitle: "Standard cleaning in Woodward Park, Fresno",
    heroTrustLine:
      "Rated on Google by hundreds of happy clients, insured with COI available on request",
    heroDescription:
      "Our teams clean two-story family homes and Friant Road townhomes around Woodward Park Monday through Saturday with all supplies included. Enter your ZIP and room count below to see your flat price before you book.",
    localHeading:
      "Steady weekly and bi-weekly care for 93720 two-story homes and patio communities",
    local: [
      "Around Woodward Park, floor plans split between 2,400-to-3,600-square-foot two-story family houses with vaulted foyers, three or four baths, and travertine or porcelain downstairs tile, and low-maintenance patio homes or condos off Friant Road, Audubon Drive, and River Park. Both get consistent scheduled crew time matched to actual square footage and bath count.",
      "Park trails, bluff breezes, and active kids or dogs bring fine dust onto entry tile and pet hair onto carpeted stairs between visits. Every standard clean covers cleared kitchen islands and counters, gas cooktops, sinks, empty microwaves, full bathroom sanitizing, reachable surface and fan dusting, and vacuuming plus damp mopping across both stories.",
      "Bi-weekly service (15% off starting on your second visit) is the most popular schedule in 93720, while busy family kitchens often pick weekly visits (20% off) and smaller patio homes use monthly care (10% off).",
      "Because our North Fresno loop passes Shepherd, Teague, Alluvial, and Friant Road every weekday and Saturday, rescheduling around school breaks or family travel takes one quick update in your client hub at least 24 hours ahead.",
    ],
    homeNotes: [
      "Travertine, sealed stone, porcelain tile, and wide LVP in 93720 living areas get neutral low-moisture mopping.",
      "Glass shower doors and chrome bath hardware are wiped dry each visit to slow down Fresno water spotting.",
      "Woodward Lake gate codes and Friant townhome parking notes save directly to your recurring profile.",
      "Zero recurring contracts; pause for summer lake trips or reschedule free with 24 hours notice.",
    ],
    routePlanningNote:
      "Crews work 93720 streets Monday through Saturday starting two days out, with $0 due at booking.",
    assignedReviewId: "daisy-m",
    photo: homeResultPhotos[0],
    contextualLinks: [
      { href: "/cleaning-services-woodward-park", label: "House cleaning in Woodward Park" },
      { href: "/cleaning-services-fresno", label: "House cleaning in Fresno" },
      { href: "/deep-cleaning-woodward-park", label: "Woodward Park deep cleaning" },
      { href: "/blog/house-cleaning-cost-fresno", label: "Fresno recurring price guide" },
    ],
    faqs: [
      {
        question: "Which 93720 pockets around Woodward Park are on your recurring route?",
        answer:
          "We clean Woodward Lake, Shepherd Avenue, Audubon Drive, Champlain and Perrin streets, Friant Road townhomes, River Park condos, and nearby Fort Washington blocks six days a week.",
      },
      {
        question: "How much does recurring standard cleaning cost in Woodward Park?",
        answer:
          "Visits start at $165 for condos and smaller patio layouts and scale upfront by bedrooms, bathrooms, and square footage on two-story 93720 houses, with 10% to 20% recurring savings starting on your second visit.",
      },
      {
        question: "Are your floor cleaners safe on honed travertine common in Woodward Lake homes?",
        answer:
          "Yes. Mention travertine or natural stone when booking so our crew uses neutral stone-safe floor and counter cleaners.",
      },
      {
        question: "Do we need to start with a deep clean on a two-story 93720 house?",
        answer:
          "If shower glass, stair baseboards, and return vents have accumulated buildup over the past couple of months, starting with a one-time $235+ deep clean resets both stories so standard upkeep stays consistent.",
      },
    ],
  },
  {
    citySlug: "woodward-park",
    serviceSlug: "deep-cleaning",
    noindex: true,
    title: "Deep Cleaning in Woodward Park, Fresno",
    renderedTitle: "Deep Cleaning in Woodward Park, Fresno | New Star Cleaning",
    description:
      "Deep house cleaning in Woodward Park, Fresno (93720) from $235. Detail scrubbing for glass showers, travertine edges, shutters, vents, and baseboards.",
    heroTitle: "Deep cleaning in Woodward Park, Fresno",
    heroTrustLine:
      "Rated on Google by hundreds of happy clients, insured with COI available on request",
    heroDescription:
      "Two-story homes around Woodward Park pick up trail dust on shutters and mineral haze on glass shower doors over a long Fresno summer. Our deep clean scrubs the baths and hand-wipes the trim in one visit.",
    localHeading:
      "Scrubbing 93720 walk-in showers and hand-wiping shutters and stairs",
    local: [
      "Inside 93720 family homes off Shepherd, Audubon, and Champlain, heavy summer air-conditioning cycles draw fine river-bluff and park trail dust onto high return grilles, ceiling fan blades, window sills, and louvered wood shutters. Upstairs and primary bathrooms add frameless glass enclosures, soaking tubs, and double vanities where Fresno hard water leaves chalky rings.",
      "Downstairs in open-plan kitchens, daily cooking leaves a thin film along range-hood baffles, backsplash tile, and island cabinet pulls. Our deep clean budgets focused scrubbing and hand-wiping time for all of those surfaces alongside full bedroom, bathroom, and floor cleaning.",
      "Check your 93720 flat rate online ($380 for a lived-in 3 bed, 2 bath, 1,500 sq ft home before extras), with 1 to 2 cleaners (or 3 on larger two-story deep cleans) assigned so both floors finish in one visit.",
      "Dry-dusting upper air returns and shutter slats before stone-safe bathroom scrubbing gets both stories of a Woodward Park home ready for holiday company, listing photos, or regular bi-weekly upkeep.",
    ],
    homeNotes: [
      "Walk-in glass showers, soaking tubs, tile surrounds, and reachable grout get extended scrubbing and dry polishing.",
      "Accessible shutter louvers, stair balusters, handrails, baseboards, door casings, and switch plates are hand-wiped.",
      "Add inside oven (+$45), empty fridge (+$35), patio slider and window glass/tracks (+$6-$9), or carpet (+$60/rm).",
      "Travertine and granite surfaces in 93720 baths and kitchens are cleaned strictly with stone-safe neutral formulas.",
    ],
    routePlanningNote:
      "Daily 93720 deep-clean slots open Monday through Saturday starting two days out; pay $0 today and settle after completion. Free cancel or reschedule up to 24 hours before (50% after).",
    assignedReviewId: "daisy-m",
    photo: bathroomResultPhotos[1],
    contextualLinks: [
      { href: "/cleaning-services-woodward-park", label: "House cleaning in Woodward Park" },
      { href: "/cleaning-services-fresno", label: "House cleaning in Fresno" },
      { href: "/standard-cleaning-woodward-park", label: "Bi-weekly Woodward Park upkeep" },
      {
        href: "/blog/house-cleaning-copper-river-fort-washington-fresno",
        label: "93720 & 93730 multi-bath cleaning guide",
      },
    ],
    faqs: [
      {
        question: "What does a deep clean cost for a two-story house near Woodward Park?",
        answer:
          "Deep cleaning starts at $235 for Friant condos and smaller patio homes, prices at $380 for a lived-in 3 bed, 2 bath, 1,500 sq ft layout, and scales upfront with square footage and full/half bath counts on larger 93720 homes.",
      },
      {
        question: "Do your cleaners wipe plantation shutters and stair banisters by hand?",
        answer:
          "Yes. Accessible window sills, shutter slats, stair spindles, handrails, door frames, air vents, and baseboards are all wiped by hand during a 93720 deep clean.",
      },
      {
        question: "Can we add dusty patio slider tracks facing the backyard or park?",
        answer:
          "Yes. Reachable interior window and sliding-door glass (+$6 per pane) or glass plus scrubbed sills and tracks (+$9 per window) can be added upfront when booking.",
      },
      {
        question: "Is a recurring plan required to book a Woodward Park deep clean?",
        answer:
          "No. You can book a one-time deep clean anytime before hosting or open houses, or switch onto weekly or bi-weekly upkeep afterward to save 15% to 20% starting on your second visit.",
      },
    ],
  },
  {
    citySlug: "woodward-park",
    serviceSlug: "move-out-cleaning",
    noindex: true,
    title: "Move-Out Cleaning in Woodward Park, Fresno",
    renderedTitle: "Move-Out Cleaning Woodward Park, Fresno | New Star Cleaning",
    description:
      "Move-out and move-in cleaning in Woodward Park, Fresno (93720) from $325. Empty-home turnover with cleared cabinets, drawers, and closets included.",
    heroTitle: "Move-out cleaning in Woodward Park, Fresno",
    heroTrustLine:
      "Rated on Google by hundreds of happy clients, insured with COI available on request",
    heroDescription:
      "When a house near Woodward Lake or a townhome off Friant Road is empty, our crew cleans every room and wipes inside cleared cabinets and walk-in closets. Enter your ZIP and home size below to check your flat price.",
    localHeading:
      "Empty-home cleaning for Woodward Park houses and Friant townhomes",
    local: [
      "Empty-home turnovers in 93720 range from two-bedroom condos near River Park and Audubon Drive up to 3,400-square-foot two-story houses with butler pantries, deep island drawers, laundry cabinets, and double walk-in closets. Afternoon sun coming through bare patio doors shows every dusty baseboard and pantry shelf during a buyer or landlord walkthrough.",
      "Our $325+ move-out clean covers full kitchen and bathroom scrubbing, range-hood filters, accessible dishwasher edges, baseboards, door frames, switch plates, air vents, light blind dusting, vacuumed and mopped bare floors, plus wiping inside every cleared cabinet, drawer, vanity, and closet.",
      "We send 1 to 2 cleaners on condos and up to 3 cleaners on larger two-story 93720 houses with vacuums and supplies included so escrow and lease deadlines finish in one scheduled window.",
      "From Woodward Lake cul-de-sacs to gated townhomes off Friant Road and Shepherd Avenue, we confirm optional oven or carpet extras and lockbox access upfront so your walkthrough stays on track. You pay $0 today to reserve and settle only after our crew finishes, backed by our 24-hour make-it-right promise on agreed tasks.",
    ],
    homeNotes: [
      "Cleared walk-in closets, pantry shelves, laundry cabinets, and vanity drawers are wiped inside at base $325+ pricing.",
      "Optional extras: inside oven (+$45), empty fridge (+$35), interior glass/tracks (+$6-$9), carpet shampoo (+$60/rm, +$45/stairs).",
      "Share Woodward Lake gate codes, lockbox instructions, and walkthrough cutoff times when reserving.",
      "Keep water, lights, and power active through completion; furniture moving and trash hauling sit outside scope.",
    ],
    routePlanningNote:
      "93720 turnover windows open Monday through Saturday starting two days out, with $0 charged until your clean is complete.",
    assignedReviewId: "daisy-m",
    photo: bathroomResultPhotos[0],
    contextualLinks: [
      { href: "/cleaning-services-woodward-park", label: "House cleaning in Woodward Park" },
      { href: "/cleaning-services-fresno", label: "House cleaning in Fresno" },
      {
        href: "/blog/same-week-move-out-deep-cleaning-fresno-clovis",
        label: "Same-week escrow & lease cleaning guide",
      },
      { href: "/blog/move-out-cleaning-cost-fresno", label: "Fresno move-out pricing guide" },
    ],
    faqs: [
      {
        question: "How much does vacant move-out or move-in cleaning cost in Woodward Park (93720)?",
        answer:
          "Vacant condos and smaller townhomes start at $325, while larger 3-to-5-bedroom two-story 93720 houses scale upfront by square footage, full and half bath count, condition, and selected add-ons.",
      },
      {
        question: "Can we bundle upstairs carpet shampooing with a 93720 move-out clean?",
        answer:
          "Yes. Hot-water carpet shampooing (+$60 per room, +$45 per stairway, +$30 per hallway) plus inside oven (+$45) and empty refrigerator (+$35) can all be added upfront when booking.",
      },
      {
        question: "Can your team clean between closing and moving trucks at Woodward Lake?",
        answer:
          "Yes. Schedule the visit once the previous owners are completely out and before movers arrive, and include gate and lockbox access notes so our crew starts promptly.",
      },
      {
        question: "Does move-out cleaning promise a landlord's deposit return on a Friant townhome?",
        answer:
          "Landlords control deposit decisions based on paint, wear, and lease terms outside cleaning. We back our written scope with a 24-hour make-it-right return at no charge if any included task was missed.",
      },
    ],
  },
  {
    citySlug: "fig-garden",
    serviceSlug: "standard-cleaning",
    noindex: true,
    title: "Standard Cleaning in Fig Garden, Fresno",
    renderedTitle: "Standard Cleaning in Fig Garden, Fresno | New Star Cleaning",
    description:
      "Standard house cleaning in Old Fig Garden, Fresno from $165. Weekly, bi-weekly, or monthly care for custom ranch layouts, oak hardwood, and stone.",
    heroTitle: "Standard cleaning in Fig Garden, Fresno",
    heroTrustLine:
      "Rated on Google by hundreds of happy clients, insured with COI available on request",
    heroDescription:
      "We clean Old Fig Garden ranch homes on a steady recurring schedule using low-moisture mopping on oak floors and gentle care on stone and older tile. Enter your ZIP and room count below to see your flat rate.",
    localHeading:
      "Recurring care for Old Fig Garden hardwood floors and custom ranch homes",
    local: [
      "Old Fig Garden houses rarely follow a tract blueprint. Single-story ranch layouts stretch across formal living rooms, dens, sunrooms, and long bedroom hallways floored in white oak, parquet, brick pavers, slate entries, and glazed bath tile. Outside, mature cedars and sycamores drop seasonal pollen and fine dust around porches and window sills.",
      "On every recurring visit, we vacuum wood seams dry before damp-mopping with lightly wrung microfiber pads so hardwood planks stay flat, and we clean stone counters and older porcelain tubs without harsh acid or gritty powders.",
      "We price directly from the bedrooms, bathrooms, and square footage you want cleaned with zero neighborhood markup. Starting on your second visit, weekly schedules save 20%, bi-weekly saves 15%, and monthly saves 10% ($165 minimum).",
      "Circular driveways along Van Ness Boulevard, side courtyard gates off Fig Garden Loop, and indoor dogs stay saved on your profile so our crew knows how to get in and get started.",
    ],
    homeNotes: [
      "Site-finished oak, parquet, brick pavers, and glazed tile receive dry vacuuming followed by controlled damp mopping.",
      "Canopy dust around front entries, hearths, and reachable window sills is cleared on every recurring stop.",
      "Unused guest wings or detached pool houses can be included or excluded upfront so your flat quote matches actual rooms cleaned.",
      "Crews arrive liability insured with supplies included; $0 is charged until your cleaning finishes.",
    ],
    routePlanningNote:
      "Fig Garden sits on our core weekday and Saturday Fresno route loop with online windows opening two days out.",
    assignedReviewId: "miranda-g",
    photo: homeResultPhotos[2],
    contextualLinks: [
      { href: "/cleaning-services-fig-garden", label: "House cleaning in Fig Garden" },
      { href: "/cleaning-services-fresno", label: "House cleaning in Fresno" },
      { href: "/deep-cleaning-fig-garden", label: "Deep cleaning in Fig Garden" },
      {
        href: "/blog/house-cleaning-old-fig-garden-van-ness-extension",
        label: "Old Fig Garden & Van Ness Extension surface guide",
      },
    ],
    faqs: [
      {
        question: "Do your recurring routes cover Christmas Tree Lane, Van Ness Boulevard, and Fig Garden Loop?",
        answer:
          "Yes. Old Fig Garden, Van Ness Boulevard, Fig Garden Loop, Maroa, Fruit, Palm, and neighboring Bullard and Van Ness Extension streets are regular weekly and bi-weekly stops.",
      },
      {
        question: "How do your cleaners protect oiled hardwood and natural stone counters?",
        answer:
          "Tell us about specialty oiled wood, marble, travertine, or slate on your booking notes. We avoid vinegar, bleach, or sopping-wet mops, using pH-neutral cleaners and damp microfiber pads.",
      },
      {
        question: "What does standard house cleaning cost for a Fig Garden ranch home?",
        answer:
          "Smaller cottages and townhomes start at $165, while larger custom ranch houses scale upfront by bedrooms, bathrooms, and square footage. Recurring schedules save 10% to 20% starting on your second visit.",
      },
      {
        question: "Can we exclude a closed guest suite or detached casita from bi-weekly visits?",
        answer:
          "Yes. Enter the exact bedroom, bathroom, and square-footage scope you want cleaned each visit so your confirmed flat rate covers only the active house.",
      },
    ],
  },
  {
    citySlug: "fig-garden",
    serviceSlug: "deep-cleaning",
    noindex: true,
    title: "Deep Cleaning in Fig Garden, Fresno, CA",
    renderedTitle: "Deep Cleaning in Fig Garden, Fresno, CA | New Star Cleaning",
    description:
      "Deep house cleaning in Old Fig Garden, Fresno from $235. Hand-wiped millwork, built-ins, shutters, vintage tile baths, vents, and wide ranch floors.",
    heroTitle: "Deep cleaning in Fig Garden, Fresno",
    heroTrustLine:
      "Rated on Google by hundreds of happy clients, insured with COI available on request",
    heroDescription:
      "Old Fig Garden homes have custom woodwork and vintage bath tile that take real hand wiping and gentle non-abrasive scrubbing. Enter your ZIP and home details below to see a clear flat price for your deep clean.",
    localHeading:
      "Detailed woodwork wiping and bath care for Old Fig Garden homes",
    local: [
      "Old Fig Garden homes along Van Ness Boulevard, Fig Garden Loop, and Bullard have thick baseboards, louvered wood shutters, fireplace mantels, dining-room built-ins, and paneled doors that collect fine tree-canopy dust.",
      "Bathrooms in Fig Garden often mix original colored ceramic tile and cast-iron tubs with remodeled marble or travertine walk-in showers. Our crews scrub soap film, reachable grout, and kitchen range hoods using non-scratch cleaners safe for vintage glaze and natural stone.",
      "Many homeowners book a $235+ deep clean in late spring after cedar pollen drops or in November before Christmas Tree Lane holiday guests arrive, and plenty move onto bi-weekly upkeep afterward.",
      "For houses near Fig Garden Village, along Maroa and Fruit, or up toward Bullard, we send 1 to 2 cleaners (or 3 on larger ranch deep cleans) with vacuums, clean microfiber cloths, and neutral surface cleaners.",
    ],
    homeNotes: [
      "Paneled doors, wainscoting, accessible bookcase ledges, shutters, sills, and baseboards are hand-wiped room by room.",
      "Vintage glazed ceramic tile, porcelain tubs, and stone showers are scrubbed without acid or gritty scouring powders.",
      "Optional extras: inside oven (+$45), empty fridge (+$35), cleared china/cabinet interiors, interior glass (+$6-$9).",
      "Estates under 3,500 sq ft price live online; larger footprints receive a fast photo review before locking your flat rate.",
    ],
    routePlanningNote:
      "Book your Fig Garden deep clean online for Monday through Saturday windows starting two days out, with $0 charged today. Free cancel or reschedule up to 24 hours before (50% after).",
    assignedReviewId: "joel-s",
    photo: bathroomResultPhotos[0],
    contextualLinks: [
      { href: "/cleaning-services-fig-garden", label: "House cleaning in Fig Garden" },
      { href: "/cleaning-services-fresno", label: "House cleaning in Fresno" },
      { href: "/standard-cleaning-fig-garden", label: "Recurring Fig Garden hardwood care" },
      {
        href: "/blog/house-cleaning-old-fig-garden-van-ness-extension",
        label: "Old Fig Garden surface & pricing guide",
      },
    ],
    faqs: [
      {
        question: "How much does a deep clean cost in Old Fig Garden?",
        answer:
          "Deep cleaning starts at $235 for smaller cottages ($380 for a lived-in 3 bed, 2 bath, 1,500 sq ft home before extras) and scales upfront with square footage, bath count, and buildup on larger ranch properties.",
      },
      {
        question: "Are mid-century colored bathroom tiles and cast-iron tubs safe during a deep scrub?",
        answer:
          "Yes. We skip harsh pumice, steel wool, and acid descalers that dull vintage ceramic glaze or fixture plating, while noting any permanent age-related crazing or grout wear honestly.",
      },
      {
        question: "Do you wipe inside closed built-in cabinets or china hutches on a deep clean?",
        answer:
          "Exterior cabinet faces, pulls, and open reachable shelves are wiped in base deep cleaning. Wiping inside closed cupboards or drawers can be added upfront when shelves are emptied before arrival.",
      },
      {
        question: "When should a remodeled Fig Garden home book post-construction cleaning instead?",
        answer:
          "If contractors sanded drywall across rooms or installed new bare cabinetry, request a post-construction cleaning quote so fine drywall dust gets a dedicated multi-pass cleanup.",
      },
    ],
  },
  {
    citySlug: "fig-garden",
    serviceSlug: "move-out-cleaning",
    noindex: true,
    title: "Move-Out Cleaning in Fig Garden, Fresno",
    renderedTitle: "Move-Out Cleaning in Fig Garden, Fresno | New Star Cleaning",
    description:
      "Empty-home move-out and move-in cleaning in Old Fig Garden, Fresno from $325. Includes cleared custom cabinetry, linen built-ins, drawers, and floors.",
    heroTitle: "Move-out cleaning in Fig Garden, Fresno",
    heroTrustLine:
      "Rated on Google by hundreds of happy clients, insured with COI available on request",
    heroDescription:
      "Before listing photos or an escrow closing in Old Fig Garden, we clean the empty house and wipe inside cleared built-in drawers and closets. Enter your ZIP and home size below to see your flat price upfront.",
    localHeading:
      "Empty-home cleaning for Old Fig Garden ranch houses and built-ins",
    local: [
      "Once rugs and furniture move out of an Old Fig Garden house, dust lines show along oak floor edges, brick hearths, hallway linen drawers, butler pantries, and cedar closets. Sellers and trustees getting ready for listing photos need every cabinet box, vanity drawer, window sill, baseboard, and bath fixture clean in daylight.",
      "Every $325+ Fig Garden move-out clean includes full kitchen and bathroom scrubbing, range-hood filters, accessible dishwasher edges, baseboards, door frames, switch plates, air vents, light blind dusting, damp-mopped oak and tile floors, plus wiping inside all cleared cabinets, drawers, and closets.",
      "We send 1 to 2 cleaners on smaller cottages and up to 3 cleaners on wide single-story ranch houses, with $0 charged until the job is finished.",
      "Homeowners, agents, and incoming buyers along Van Ness Boulevard, Maroa Avenue, and Fig Garden Loop book this empty-home clean before stagers or movers pull into the driveway. Payment settles only after completion and carries our 24-hour make-it-right promise on every item on the checklist.",
    ],
    homeNotes: [
      "Cleared hallway linen built-ins, butler pantries, kitchen cupboards, and cedar or walk-in closets are wiped inside.",
      "Bare oak, parquet, brick, and custom tile floors get edge-vacuumed along baseboards and damp-mopped cleanly.",
      "Optional listing/closing extras: reachable interior window glass/tracks (+$6-$9), oven (+$45), empty fridge (+$35).",
      "Property must be vacant with water and electricity on; estates 3,500+ sq ft confirm via quick photo check upfront.",
    ],
    routePlanningNote:
      "Schedule your Fig Garden vacant clean online starting two days out or call (559) 785-2822 to coordinate around photographer or escrow dates.",
    assignedReviewId: "miranda-g",
    photo: homeResultPhotos[0],
    contextualLinks: [
      { href: "/cleaning-services-fig-garden", label: "House cleaning in Fig Garden" },
      { href: "/cleaning-services-fresno", label: "House cleaning in Fresno" },
      {
        href: "/services/post-construction-cleaning",
        label: "Post-remodel & renovation final cleaning",
      },
      { href: "/blog/move-out-cleaning-cost-fresno", label: "Fresno empty-home move-out cost guide" },
    ],
    faqs: [
      {
        question: "What does estate-prep or move-out cleaning cost in Fig Garden?",
        answer:
          "Vacant cottages and smaller rentals start at $325, scaling upfront with square footage, bathroom count, condition, and optional window or appliance add-ons on larger Fig Garden ranch homes.",
      },
      {
        question: "Are hallway linen drawers and pantry built-ins wiped inside when empty?",
        answer:
          "Yes. Every cleared built-in drawer, pantry shelf, kitchen cabinet, bathroom vanity, and closet shelf is wiped inside as part of our base $325+ move-out scope.",
      },
      {
        question: "Should we add interior window glass before Fig Garden real-estate photos?",
        answer:
          "Adding reachable interior window panes (+$6/window) or panes plus dusty sills and tracks (+$9/window) makes a noticeable difference in bright ranch living rooms and sunrooms ahead of listing photography.",
      },
      {
        question: "Do you pack leftover estate items or haul garage clutter?",
        answer:
          "No. Estate cleanouts, packing, furniture moving, and trash hauling must be finished before our crew arrives so every hour goes into interior surface detailing.",
      },
    ],
  },
  {
    citySlug: "tower-district",
    serviceSlug: "standard-cleaning",
    noindex: true,
    title: "Standard Cleaning in Tower District, Fresno",
    renderedTitle: "Standard Cleaning Tower District, Fresno | New Star Cleaning",
    description:
      "Standard house cleaning in Fresno Tower District (93728) from $165. Weekly, bi-weekly, or monthly care for Craftsman bungalows, duplexes, and rentals.",
    heroTitle: "Standard cleaning in Tower District, Fresno",
    heroTrustLine:
      "Rated on Google by hundreds of happy clients, insured with COI available on request",
    heroDescription:
      "We handle regular home upkeep for Craftsman bungalows and apartments across the Tower District without harsh cleaners on older wood or porcelain. Enter your ZIP and unit size below to see your flat rate with no contracts.",
    localHeading:
      "Regular upkeep for 93728 oak floors and vintage tile bathrooms",
    local: [
      "Homes around Olive, Wishon, Echo, Fulton, Palm, Wilson Island, and Fresno High pack historic woodwork and older finishes into cozy layouts: narrow oak floors, hex and subway bath tile, porcelain sinks, built-in dining hutches, and front porches exposed to city dust.",
      "Standard visits cover cleared kitchen counters, sinks, gas stovetops, range hoods, empty microwave interiors, full bathroom scrubbing, reachable furniture and fan dusting, indoor trash bins, and vacuuming followed by lightly dampened mopping safe for older wood seams.",
      "Compact 93728 apartments, duplexes, and two-bedroom bungalows sit right near our $165 starting rate, and recurring schedules save 20% weekly, 15% every two weeks, or 10% monthly starting on your second visit with no contracts.",
      "Whether your front door opens onto a Craftsman porch near Fresno High, an upstairs landing off Olive Avenue, or a quiet street in Wilson Island, our crew arrives within your scheduled arrival window with vacuums and supplies included. Cats, backyard dogs, alley parking notes, and keypad instructions stay saved on your profile.",
    ],
    homeNotes: [
      "1920s-1940s oak planks and vintage ceramic bath tile receive gentle non-scratch cleaners and controlled damp mopping.",
      "Studios, upstairs walk-up apartments, duplexes, and single-family bungalows price fairly from actual rooms and baths.",
      "Include narrow-driveway, alley, or street-permit parking notes plus courtyard gate codes when booking.",
      "All supplies and vacuums arrive with our insured local crew; $0 is billed until completion.",
    ],
    routePlanningNote:
      "Our Fresno crews clean across 93728 Monday through Saturday with open arrival windows starting two days out.",
    assignedReviewId: "miranda-g",
    photo: bathroomResultPhotos[1],
    contextualLinks: [
      { href: "/cleaning-services-tower-district", label: "House cleaning in Tower District" },
      { href: "/cleaning-services-fresno", label: "House cleaning in Fresno" },
      { href: "/deep-cleaning-tower-district", label: "Deep cleaning in Tower District" },
      { href: "/blog/house-cleaning-cost-fresno", label: "Fresno recurring cleaning rates" },
    ],
    faqs: [
      {
        question: "Which 93728 streets and pockets are on your Tower District route?",
        answer:
          "We clean throughout 93728 and nearby central blocks, including Olive, Wishon, Echo, Fulton, Van Ness, Palm, Wilson Island, and the Fresno High neighborhood.",
      },
      {
        question: "How much does standard cleaning cost for a 93728 bungalow or apartment?",
        answer:
          "Maintained 1-to-2-bedroom apartments, duplex units, and compact bungalows start at $165, with 10% monthly, 15% bi-weekly, or 20% weekly recurring discounts starting on your second visit ($165 visit minimum).",
      },
      {
        question: "Will your cleaners avoid harsh scouring powders on old porcelain tubs?",
        answer:
          "Yes. Older cast-iron porcelain tubs and glazed hex tile in 93728 homes are cleaned without gritty abrasives that scratch historic enamel.",
      },
      {
        question: "How do crews handle upstairs duplex stairs or tight street parking in the Tower?",
        answer:
          "Add a quick note during Step 2 of booking indicating whether a driveway spot is open, if curbside permits apply, and whether entry uses an exterior staircase or shared gate.",
      },
    ],
  },
  {
    citySlug: "tower-district",
    serviceSlug: "deep-cleaning",
    noindex: true,
    title: "Deep Cleaning in Tower District, Fresno",
    renderedTitle: "Deep Cleaning in Tower District, Fresno | New Star Cleaning",
    description:
      "Deep house cleaning in Fresno Tower District (93728) from $235. Hand detail for Craftsman trim, built-ins, vintage tile baths, vents, and baseboards.",
    heroTitle: "Deep cleaning in Tower District, Fresno",
    heroTrustLine:
      "Rated on Google by hundreds of happy clients, insured with COI available on request",
    heroDescription:
      "Older bungalows in the Tower District hold dust along tall woodwork and built-in hutches while vintage tiled bathrooms take steady daily wear. Our crew hand-wipes the trim and scrubs the bath at one upfront flat rate.",
    localHeading:
      "Hand-wiped trim and gentle bath scrubbing for historic 93728 homes",
    local: [
      "A 1930s bungalow near Wishon, Echo, or Fresno High has far more woodwork than a modern drywall house. Deep window sills, dining-room hutches, thick door casings, floor registers, and ceiling fans catch city dust, while compact kitchens and older single bathrooms get heavy daily use.",
      "Starting at $235, our Tower District deep clean sets aside the extra hand-wiping and scrubbing time that routine upkeep leaves out: baseboards, door frames, switch plates, vents, sills, cabinet fronts and pulls, range hoods, reachable grout, and accessible floor edges.",
      "We are also upfront about older finishes on 80-to-100-year-old homes: removable soap scum, kitchen grease, and surface grime come clean, while chipped porcelain enamel, rust under crazed glaze, or worn-out caulk is permanent age wear.",
      "Renters settling into a bungalow, homeowners getting ready for company near Wishon and Echo, and duplex owners refreshing a lived-in unit all see their flat price upfront before booking.",
    ],
    homeNotes: [
      "Tall Craftsman baseboards, five-panel door casings, sills, and accessible hutch shelves are wiped by hand.",
      "Vintage subway and hex tile, pedestal sinks, cast-iron tubs, and gas stoves get dedicated non-scratch scrubbing.",
      "Optional add-ons: inside oven (+$45), empty fridge (+$35), reachable interior window glass/tracks (+$6-$9), carpet (+$60/rm).",
      "Older porcelain wear, cracked caulk, or permanently stained grout is cleaned gently and noted honestly.",
    ],
    routePlanningNote:
      "Check your 93728 flat price above and pick a Monday through Saturday window with $0 charged today. Free cancel or reschedule up to 24 hours before (50% after).",
    assignedReviewId: "miranda-g",
    photo: homeResultPhotos[0],
    contextualLinks: [
      { href: "/cleaning-services-tower-district", label: "House cleaning in Tower District" },
      { href: "/cleaning-services-fresno", label: "House cleaning in Fresno" },
      {
        href: "/move-out-cleaning-tower-district",
        label: "Vacant 93728 apartment & bungalow move-outs",
      },
      { href: "/blog/deep-cleaning-cost-fresno", label: "Fresno deep cleaning price guide" },
    ],
    faqs: [
      {
        question: "How much does a deep clean cost in Fresno's Tower District (93728)?",
        answer:
          "Deep cleaning starts at $235 for apartments, duplex units, and compact 1-to-2-bedroom bungalows ($380 for a standard 3 bed, 2 bath, 1,500 sq ft house before extras), scaling upfront with size and condition.",
      },
      {
        question: "What is the line between deep cleaning and restoration on a 1920s bathroom?",
        answer:
          "Deep cleaning lifts surface mildew, soap residue, cooking grease, and loose grime off tile and tubs. Permanent rust bleeds, chipped glaze, or crumbling caulk are physical wear outside cleaning scope.",
      },
      {
        question: "Can we add inside-oven, fridge, or interior window track cleaning on an older 93728 home?",
        answer:
          "Yes, provided windows open safely without painted-shut or broken sashes. Inside oven (+$45), empty fridge (+$35), and reachable interior glass/tracks (+$6-$9) price upfront.",
      },
      {
        question: "We just bought or leased a Tower bungalow. Should we book deep or move-out cleaning?",
        answer:
          "Book move-in/move-out cleaning ($325+) if the house is completely empty so cleared cupboards, built-in drawers, and closets get wiped inside; book deep cleaning ($235+) if furniture is already in place.",
      },
    ],
  },
  {
    citySlug: "tower-district",
    serviceSlug: "move-out-cleaning",
    noindex: true,
    title: "Move-Out Cleaning in Tower District, Fresno",
    renderedTitle: "Move-Out Cleaning Tower District, Fresno | New Star Cleaning",
    description:
      "Empty-unit move-out and move-in cleaning in Fresno Tower District (93728) from $325. Bungalow, duplex, and apartment turns with cabinets included.",
    heroTitle: "Move-out cleaning in Tower District, Fresno",
    heroTrustLine:
      "Rated on Google by hundreds of happy clients, insured with COI available on request",
    heroDescription:
      "When a Tower District bungalow or rental unit is empty between tenants, we clean the full space and wipe inside cleared cupboards and closets. Enter your ZIP and unit size below to see your flat price.",
    localHeading:
      "Empty-unit turnovers for 93728 apartments and historic bungalows",
    local: [
      "Rental handoffs in 93728 move on tight weekend and end-of-month timelines across studio walk-ups, carriage units, duplexes, and single-family bungalows. Landlords and incoming renters check inside built-in linen drawers, deep kitchen cupboards, medicine cabinets, stove drip pans, tiled tub surrounds, and narrow oak floors.",
      "Starting at $325 for empty units in normal lived-in condition, our move-out clean includes wiping inside all cleared kitchen cupboards, drawers, bathroom vanities, medicine cabinets, and closets along with full kitchen and bath scrubbing, baseboards, door frames, air vents, light blind dusting, and bare floors.",
      "Renters and property owners can add inside-oven (+$45) and empty-refrigerator (+$35) cleaning upfront when booking so the total matches the lease checklist with no surprise charges.",
      "From studio courtyard apartments near Fulton and Palm to two-story historic rentals near Wilson Island, sharing alley or street parking notes and keeping power and hot water on lets our crew finish in one visit. You pay $0 today to book and settle only after the job is done, backed by our 24-hour make-it-right promise on agreed tasks.",
    ],
    homeNotes: [
      "Cleared vintage cupboards, hallway built-in drawers, medicine cabinets, and closets are wiped inside at no extra charge.",
      "Oven (+$45) and empty refrigerator (+$35) interiors match apartment lease checklists; leave utilities on through completion.",
      "Include apartment letter, exterior stair notes, alley or curbside parking details, and courtyard gate codes when booking.",
      "Backed by our 24-hour make-it-right return on agreed tasks; landlord security-deposit decisions remain separate.",
    ],
    routePlanningNote:
      "Check your 93728 move-out price online and lock a Monday-Saturday window starting two days out with $0 charged today. Free cancel or reschedule up to 24 hours before (50% after).",
    assignedReviewId: "nicholas-m",
    photo: emptyHomeResultPhotos[5],
    contextualLinks: [
      { href: "/cleaning-services-tower-district", label: "House cleaning in Tower District" },
      { href: "/cleaning-services-fresno", label: "House cleaning in Fresno" },
      {
        href: "/blog/apartment-move-out-cleaning-fresno",
        label: "Fresno apartment & duplex move-out pricing",
      },
      {
        href: "/blog/move-out-cleaning-checklist-before-inspection",
        label: "93728 landlord & tenant turnover checklist",
      },
    ],
    faqs: [
      {
        question: "How much does apartment or duplex move-out cleaning cost in 93728?",
        answer:
          "Vacant studios, 1-bedroom apartments, and compact 2-bedroom duplexes or bungalows in normal condition start at $325, including cleared cabinet, drawer, and closet interiors.",
      },
      {
        question: "Are built-in dining hutches and hallway drawers wiped inside on a 93728 move-out?",
        answer:
          "Yes. Every cleared built-in hutch, hallway drawer, kitchen cupboard, vanity, and closet shelf is wiped inside when the unit is empty prior to arrival.",
      },
      {
        question: "Do you coordinate directly with Tower District duplex and fourplex landlords?",
        answer:
          "Yes. Independent landlords and property managers across 93728 book us between tenants. Make sure maintenance, painting, and trash removal are finished first and water and electricity stay active.",
      },
      {
        question: "What if the property manager spots a missed item from the checklist at key turn-in?",
        answer:
          "Call or text (559) 785-2822 within 24 hours of service completion and we send our crew back at no charge to address any missed item on your confirmed move-out checklist.",
      },
    ],
  },
];

export function getServiceCityContent(
  serviceSlug: string,
  citySlug: string,
): ServiceCityContent | undefined {
  return indexableServiceCityPages.find(
    (page) => page.serviceSlug === serviceSlug && page.citySlug === citySlug,
  );
}

export function isIndexableCity(citySlug: string): citySlug is IndexableCitySlug {
  return (
    citySlug === "fresno" ||
    citySlug === "clovis" ||
    citySlug === "madera" ||
    citySlug === "north-fresno" ||
    citySlug === "woodward-park" ||
    citySlug === "fig-garden" ||
    citySlug === "tower-district"
  );
}

/** Sitemap entries for all indexable content-backed city and Fresno neighborhood service pages. */
export const indexableServiceCityPaths: readonly string[] = indexableServiceCityPages
  .filter((page) => page.noindex !== true)
  .map((page) => `/${page.serviceSlug}-${page.citySlug}`);
