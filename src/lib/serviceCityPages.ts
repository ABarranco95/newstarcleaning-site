import {
  bathroomResultPhotos,
  cleanBathroomPhoto,
  emptyHomeResultPhotos,
  homeResultPhotos,
  kitchenSurfacesPhoto,
  vanityDetailPhoto,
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

export const compactScopeTables: Record<ServiceDefinition["slug"], CompactScopeTable> = {
  "standard-cleaning": {
    serviceSlug: "standard-cleaning",
    floorPrice: "From $165",
    heading: "Standard cleaning cumulative scope",
    rows: [
      [
        "Kitchen",
        "Cleared counters, backsplash, sink, stovetop, range hood, empty microwave interior, cabinet faces spot-wiped, floors mopped",
      ],
      [
        "Bathrooms",
        "Toilets, tubs, showers, sinks, mirrors, chrome fixtures, cabinet fronts spot-cleaned, floors sanitized",
      ],
      [
        "Living & bedrooms",
        "Reachable horizontal dusting, fans and fixtures within reach, mirrors, cobwebs cleared, carpets and hard floors",
      ],
    ],
    availableAddOns:
      "Optional: Oven +$45, Fridge +$35, Interior glass +$6-$9, Carpet +$60/rm.",
    notIncluded: "Excludes dishes, laundry, beds, clutter, heavy moving.",
    checklistHref: "/checklist",
    checklistLabel: "Compare all 45 tasks on the full checklist",
  },
  "deep-cleaning": {
    serviceSlug: "deep-cleaning",
    floorPrice: "From $235",
    heading: "Deep cleaning cumulative scope",
    rows: [
      [
        "Kitchen",
        "All Standard tasks plus cabinet-front and handle degreasing, appliance exteriors, floor edges",
      ],
      [
        "Bathrooms",
        "All Standard tasks plus extended shower glass, tile buildup, grout, and toilet-base scrubbing",
      ],
      [
        "Whole-home detail",
        "Hand-wiped baseboards, door frames, switch plates, vents, sills, and reachable fan blades",
      ],
    ],
    availableAddOns:
      "Optional: Oven +$45, Fridge +$35, Cabinets, Windows +$6-$9, Carpet +$60/rm.",
    notIncluded: "Excludes clutter, dishes, laundry, bed making, restoration.",
    checklistHref: "/checklist",
    checklistLabel: "Compare all 45 tasks on the full checklist",
  },
  "move-out-cleaning": {
    serviceSlug: "move-out-cleaning",
    floorPrice: "From $325",
    heading: "Move-in and move-out cumulative scope",
    rows: [
      [
        "Vacant kitchen",
        "All Deep tasks plus wiped empty cabinets and drawers, hood filter, accessible dishwasher",
      ],
      [
        "Vacant bathrooms",
        "All Deep tasks plus wiped empty vanity and medicine cabinets, drawers, full floor scrub",
      ],
      [
        "Empty rooms & closets",
        "All Deep trim, baseboards, vents, fans, and sills plus blind dusting and empty closet shelves",
      ],
    ],
    availableAddOns:
      "Optional: Oven +$45, Fridge +$35, Windows +$6-$9, Carpet +$60/rm.",
    notIncluded: "Vacant home with utilities on; excludes hauling or repairs.",
    checklistHref: "/checklist",
    checklistLabel: "Compare all 45 tasks on the full checklist",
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
      "From $165 | 5.0 Rated on Google | Liability insured, COI available on request",
    heroDescription:
      "Fresno is our home dispatch base, giving weekly, bi-weekly, and monthly households open Monday through Saturday arrival windows across town. Standard service keeps maintained kitchens, bathrooms, reachable surfaces, and floors on a steady rhythm with exact flat rates shown upfront.",
    localHeading:
      "Maintaining Fresno homes from historic bungalows to two-story north-side layouts",
    local: [
      "Routine upkeep across Fresno changes pace depending on when your block was built. South of Herndon in older central neighborhoods, 1930s cottages and mid-century ranches pair narrow hallways, original oak planks, and vintage ceramic bath tile with fine street dust around front porches. Up through 93720, 93730, and 93711, two-story stucco houses add third and fourth bathrooms, wide island counters, and long runs of porcelain tile or vinyl plank.",
      "Every recurring appointment follows our written maintenance scope rather than a countdown clock. Cleaners scrub sinks, stovetops, toilets, tubs, and showers, wipe cleared counters and an empty microwave interior, dust furniture and reachable fan blades, empty indoor trash bins, and vacuum then damp-mop every accessible room.",
      "Bi-weekly visits fit most working Fresno families, taking 15% off your rate starting on Visit #2. Households with indoor dogs, toddlers, or daily skillet cooking often pick weekly slots at 20% off Visit #2+, while quieter one- or two-person homes book monthly care at 10% off ($165 minimum per visit).",
    ],
    homeNotes: [
      "Fresno municipal hard water spots bathroom chrome fast; fixtures and mirrors are dried clean on every recurring stop.",
      "Hardwood, laminate, LVP, and glazed tile get vacuumed before damp microfiber mopping so grit never scratches finishes.",
      "Recurring schedules run cleaning to cleaning with zero long-term contracts and free rescheduling up to 24 hours prior.",
      "Supplies and commercial HEPA vacuums ride on our trucks; flag any scent sensitivity or specialty stone counter when booking.",
    ],
    routePlanningNote:
      "Daily Fresno teams cover 93711, 93720, 93727, 93728, and 93730 Monday through Saturday starting two days out, with $0 charged until your cleaning finishes.",
    assignedReviewId: "nicholas-m",
    photo: homeResultPhotos[1],
    scopeHeading: "Fresno standard cleaning task summary",
    scopeRows: [
      [
        "Fresno kitchens",
        "Cleared counters, backsplash, sink basin, stove burners, hood exterior, empty microwave box, cabinet spot checks, mopped tile or wood",
      ],
      [
        "Fresno bathrooms",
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
          "Across Fresno ZIP codes 93711, 93720, 93727, 93728, and 93730, house age dictates where maintenance minutes go during a routine appointment. Around Sunnyside in 93727 and central tree-lined avenues near Bullard, mid-century ranch homes spread long hallways, formal dining rooms, and ceramic-tile shower stalls across a wide single-story footprint. Farther north around Woodward Park, Fort Washington, and Copper River, two-story floor plans stack bonus lofts, guest baths, and laundry passages above wide tile or vinyl-plank living rooms. Pricing upfront by bedroom count, bathroom count, and square footage allocates realistic crew time for whichever layout you live in instead of cutting corners to beat an arbitrary hourly cap.",
          "Fresno summers bring months of triple-digit heat, active backyard pool traffic, and nonstop central air circulation. Even in tidy homes, fine valley soil rides in on shoes, pool towels dampen tile entries, and hard tap water leaves faint mineral halos around brushed-nickel spouts within days. On a weekly or bi-weekly cadence, our cleaners intercept kitchen oil film before it hardens onto range hoods, wipe bathroom chrome dry so spots stay away, and dry-vacuum floor seams with HEPA filtration prior to damp microfiber mopping. That sequence protects site-finished oak in older central blocks just as well as wide matte porcelain in north-side tracts.",
        ],
      },
      {
        heading: "Simple prep, access notes, and steady billing for Fresno regulars",
        paragraphs: [
          "Getting the highest value from each recurring Fresno stop takes five minutes of evening prep. Clearing dishes from the sink, tossing stray laundry into hampers, and lifting pet bowls or floor toys lets our crew move straight into scrubbing counters, sanitizing showers, and edging floors around sofa legs. If you work from a home office near Palm Bluffs or River Park during morning arrival windows, note which bedroom or study needs to go first or wait until a call ends. Guardhouse check-ins, keypad entry codes, driveway spots, and friendly dogs stay logged on your client profile so nothing has to be repeated week to week.",
          "Billing stays plain and predictable on every Fresno plan. Your card on file holds the appointment with $0 charged when you reserve, authorizes within 24 hours before arrival, and settles only after our team finishes the checklist. Visit #1 establishes baseline cleanliness at the initial standard rate, then Visit #2 onward locks in 20% weekly savings, 15% bi-weekly savings, or 10% monthly savings while observing the $165 visit floor. There are zero contracts, rescheduling is free up to 24 hours prior, and liability insurance with COI on request backs every home visit.",
        ],
      },
    ],
    contextualLinks: [
      { href: "/cleaning-services-fresno", label: "Fresno house cleaning hub" },
      { href: "/services/standard-cleaning", label: "Full standard cleaning specification" },
      { href: "/deep-cleaning-fresno", label: "First-visit Fresno deep cleaning" },
      { href: "/blog/house-cleaning-cost-fresno", label: "2026 Fresno house cleaning cost guide" },
    ],
    faqs: [
      {
        question: "How much does recurring standard house cleaning cost in Fresno?",
        answer:
          "Standard maintenance visits start at $165 and scale upfront by bedroom count, bathroom count, and square footage. Visit #1 runs at the initial baseline rate, and Visit #2 onward saves 20% weekly, 15% bi-weekly, or 10% monthly (never dropping below the $165 floor).",
      },
      {
        question: "Should our Fresno home start with standard cleaning or a deep clean?",
        answer:
          "Choose standard cleaning if bathrooms, kitchen cabinets, and baseboards were scrubbed within the past month. If you want a full top-to-bottom deep clean first to clear mineral spots on shower glass and dust along baseboards and vents, book a $235+ deep clean for Visit #1.",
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
      "From $165 | 5.0 Rated on Google | Liability insured, COI available on request",
    heroDescription:
      "Clovis sits on our primary daily dispatch loop across 93611, 93612, and 93619. Weekly, bi-weekly, and monthly standard visits keep open-concept kitchens, multi-bath layouts, and continuous hard floors caught up from Old Town Clovis to Harlan Ranch and Loma Vista.",
    localHeading:
      "Keeping up with Clovis great-room floors, island kitchens, and multi-bath homes",
    local: [
      "Modern Clovis subdivisions in Loma Vista, Heritage Grove, Harlan Ranch, and Clovis North pack more wipeable surface area into a three- or four-bedroom floor plan than older houses do. Nine-foot quartz islands, five-burner gas cooktops, stainless hood canopies, double-sink primary vanities, and 1,500+ square feet of uninterrupted downstairs tile or LVP take methodical mopping and degreasing even in a tidy household.",
      "Near Pollasky Avenue, Clovis Avenue, Old Town Clovis, and unincorporated Tarpey Village (93612), established single-story homes trade open great rooms for separate dens, original wood casings, and older ceramic tile baths. Pricing from your exact square footage and bathroom count gives both styles of Clovis home the crew time required.",
      "Most dual-income Clovis households settle onto an every-two-weeks schedule (15% off starting Visit #2) so weekend mornings stop disappearing into bathroom scrubbing and floor mopping. Active homes near Clovis trails or sports complexes with kids and shedding dogs often step up to weekly care at 20% off Visit #2+.",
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
    photo: bathroomResultPhotos[0],
    scopeHeading: "Clovis standard cleaning task summary",
    scopeRows: [
      [
        "Clovis kitchens",
        "Wiped quartz islands, backsplash tile, sink and tap, five-burner cooktops, stainless hoods, empty microwave walls, spot-checked doors, mopped planks",
      ],
      [
        "Clovis bathrooms",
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
          "Older Clovis streets in 93612 near Pollasky Avenue, Old Town Clovis, and Tarpey Village tell a different story. Compact 1950s and 1970s ranches hold tiled shower alcoves, narrow galley counters, painted trim casings, and shaded entry porches that pull in foothill breeze dust. Our flat-rate pricing table measures bedrooms, bathrooms, and square footage rather than charging extra by neighborhood. Whether a crew spends two hours in a single-story Tarpey home or dispatches two cleaners into a 3,000-square-foot Harlan Ranch house, the kitchen, bathroom, dusting, and floor routine runs off the exact same written sheet.",
        ],
      },
      {
        heading: "Coordinating Clovis HOA access, school calendars, and Visit #2 savings",
        paragraphs: [
          "Clovis families juggle Clovis Unified practice schedules, work commutes into Fresno, and weekend trips up Highway 168 toward the foothills. Keeping your recurring slot on a consistent weekday morning or afternoon removes house chores from Saturday mornings. If you live behind a gated entrance at Quail Lake or use a side-garage smart keypad in Loma Vista, our dispatch record stores entry codes, alarm notes, and backyard pet reminders securely so cleaners enter cleanly even while nobody is home. Need to shift a day during Thanksgiving week or spring break? Moving or pausing any visit costs nothing up to 24 hours before arrival.",
          "Most Clovis homeowners start with a catch-up baseline visit and then lock into bi-weekly upkeep for 15% off Visit #2 onward, or weekly service at 20% off for busy kitchens and shedding pets, with monthly plans saving 10% while keeping the $165 visit floor. Every crew arrives liability insured with commercial HEPA vacuums, clean microfiber cloths, and neutral floor solutions safe for sealed LVP and quartz. Nothing is billed when booking online; payment settles only after the clean finishes, backed by our 24-hour make-it-right return if an agreed item was missed.",
        ],
      },
    ],
    contextualLinks: [
      { href: "/cleaning-services-clovis", label: "Clovis house cleaning hub" },
      { href: "/cleaning-services-fresno", label: "Fresno dispatch & service hub" },
      { href: "/services/standard-cleaning", label: "Standard cleaning task list" },
      { href: "/blog/house-cleaning-cost-clovis", label: "2026 Clovis house cleaning price guide" },
    ],
    faqs: [
      {
        question: "Which Clovis neighborhoods are on your weekly and bi-weekly routes?",
        answer:
          "Our Clovis crews serve Harlan Ranch, Loma Vista, Heritage Grove, Quail Lake, Clovis North, Clovis East, Old Town Clovis, and Tarpey Village across ZIP codes 93611, 93612, and 93619.",
      },
      {
        question: "Our Clovis house was built this year. Can we jump straight into standard cleaning?",
        answer:
          "If builder handoff left fine white gypsum dust inside return vents, window tracks, and five-inch baseboards, start with one $235+ deep clean first so damp mops never smear construction dust, then switch to discounted standard upkeep on Visit #2.",
      },
      {
        question: "How does Clovis recurring pricing work after the first appointment?",
        answer:
          "Standard cleaning starts at $165. Visit #1 is billed at the initial rate to establish baseline cleanliness, and Visit #2+ applies 20% off weekly, 15% off bi-weekly, or 10% off monthly visits while honoring the $165 minimum.",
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
      "Standard house cleaning in Madera, CA from $165. Planned-route kitchen, bathroom, and floor upkeep for Tesoro Viejo, Riverstone, and 93637 homes.",
    heroTitle: "Standard house cleaning in Madera, CA",
    heroTrustLine:
      "From $165 | 5.0 Rated on Google | Liability insured, COI available on request",
    heroDescription:
      "Recurring house cleaning in Madera (93636 and 93637) pairs our published Fresno-rate pricing table ($165+ floor, zero trip fees) with coordinated Highway 41, Avenue 12, and 93637 route windows.",
    localHeading:
      "Planned-route recurring upkeep across 93636 communities and 93637 Madera",
    local: [
      "Madera County recurring service operates across two connected corridors. Off Highway 41 and Avenue 12 in 93636, commuters in Tesoro Viejo, Riverstone, Madera Ranchos, and Rolling Hills book weekly and bi-weekly slots tied directly to our North Fresno dispatch loop. Farther northwest in 93637 around Parkwood, Central Madera, and Downtown Madera, homes group onto scheduled Madera route days so crews spend their hours cleaning inside your house rather than crisscrossing county roads.",
      "Locking in a weekly, every-two-weeks, or monthly cadence holds a standing route position on our calendar. In Riverstone and Tesoro Viejo, regular visits keep textured LVP planks, matte-black bath hardware, and waterfall quartz counters free of drifting construction dust. Along Avenue 12 ranch parcels, steady vacuuming and damp mopping stay ahead of orchard dust and indoor-outdoor pet hair.",
      "Every Madera standard visit covers cleared kitchen counters, sinks, stovetops, exterior appliances, empty microwave interiors, full bathroom scrubbing, reachable surface and fan dusting, trash removal, and edge-to-edge floor care.",
    ],
    homeNotes: [
      "Zero mileage or bridge surcharges apply in 93636 or 93637; Madera uses the exact same $165+ rate card as Fresno.",
      "Standing bi-weekly (15% off Visit #2+) and weekly (20% off Visit #2+) slots secure consistent Madera route placement.",
      "Share long-driveway instructions, ranch gate codes, and pet notes ahead of arrival so entry stays smooth.",
      "Crews arrive liability insured with commercial HEPA vacuums and neutral floor cleaners safe for LVP and sealed stone.",
    ],
    routePlanningNote:
      "Enter 93636 or 93637 with the price estimator on this page to see instant pricing and open route dates, or text (559) 785-2822 if you need a specific weekday window.",
    assignedReviewId: "miranda-g",
    photo: homeResultPhotos[2],
    scopeHeading: "Madera standard cleaning task summary",
    scopeRows: [
      [
        "Madera kitchens",
        "Cleared quartz or granite counters, tile splash, deep sinks, gas cooktops, range hoods, empty microwaves, cabinet spot wipes, damp-mopped floors",
      ],
      [
        "Madera bathrooms",
        "Sanitized commodes, shower stalls, tub ledges, sinks, clear mirrors, towel-dried faucets, spot-cleaned vanity fronts, mopped bath floors",
      ],
      [
        "Living & sleeping rooms",
        "Horizontal dusting on open surfaces, arm-reach fans and lights, mirrors, cobweb removal, HEPA vacuuming and edge-to-edge hard floor care",
      ],
    ],
    scopeAddOns:
      "Madera optional extras: Inside oven +$45, empty fridge +$35, interior glass panes +$6 or +$9 with tracks, carpet shampoo +$60 per room.",
    scopeExclusions:
      "Standard plans leave out dishes, clothing laundry, making beds, decluttering belongings, and lifting heavy furnishings.",
    localGuideSections: [
      {
        heading: "Matching Highway 41 and 93637 Madera homes to the right cadence",
        paragraphs: [
          "Running recurring house cleaning across Madera County requires understanding two distinct living environments separated by only a short drive. Along Highway 41 and Avenue 12 in 93636, master-planned neighborhoods in Tesoro Viejo and Riverstone feature newly poured patios, open-plan kitchens with matte cabinetry, and textured vinyl plank flooring surrounded by active grading and hillside breezes. Fine pale silt drifts onto window ledges and dark island stools every week, making bi-weekly or weekly dry HEPA vacuuming and low-moisture microfiber mopping essential so floor grooves stay clear instead of turning chalky.",
          "Farther along Avenue 12 into Madera Ranchos, Bonadelle Ranchos, and Rolling Hills, half-acre and full-acre ranch parcels contend with almond and vineyard dust, gravel driveway grit, indoor-outdoor dogs, and mineral-rich private well water that leaves crisp rings around bathroom drains within days. Across Highway 99 in 93637 neighborhoods such as Parkwood, Central Madera, and Downtown Madera, established single-story family residences and commuter townhomes rely on scheduled Madera route days so crews spend their workday inside your kitchen and baths rather than burning hours on the freeway. Both ZIP codes use the exact same $165+ pricing table with zero bridge or mileage fees.",
        ],
      },
      {
        heading: "Standing route blocks, gate access, and zero-contract flexibility",
        paragraphs: [
          "Reserving a standing weekly, bi-weekly, or monthly spot in Madera holds your place on our repeating 93636 or 93637 route calendar. Rather than hunting for a one-off opening whenever guests announce a visit, your home stays locked into a steady arrival window Monday through Saturday. Share ranch gate codes, long-driveway parking instructions, or Tesoro Viejo keypad details once during booking and our local team saves them to your profile. If you have sensitive stone counters or prefer unscented neutral formulas for kids and pets, note that ahead of time so the crew stocks the right bottles.",
          "Visit #1 sets your baseline clean at the initial rate, and Visit #2 onward applies 20% off for weekly upkeep, 15% off for bi-weekly upkeep, or 10% off for monthly visits while honoring the $165 floor. Nothing charges to your card when you reserve online; a temporary hold runs within 24 hours of your slot and captures only after work finishes. Moving or canceling a Madera visit is free until 24 hours before arrival, every cleaner arrives liability insured with COI available on request, and any missed checklist task reported within 24 hours receives a no-charge return.",
        ],
      },
    ],
    contextualLinks: [
      { href: "/cleaning-services-madera", label: "Madera & 93636 cleaning hub" },
      { href: "/cleaning-services-fresno", label: "Fresno dispatch base" },
      { href: "/deep-cleaning-madera", label: "First-visit deep cleaning in Madera" },
      {
        href: "/blog/house-cleaning-tesoro-viejo-riverstone-madera",
        label: "Tesoro Viejo & Riverstone recurring rate guide",
      },
    ],
    faqs: [
      {
        question: "Is recurring standard cleaning easier to schedule in Madera than a one-off visit?",
        answer:
          "Yes. Recurring weekly, bi-weekly, and monthly plans hold a reserved position on our 93636 or 93637 route calendar, whereas single one-time requests in 93637 must align with a day our crew is already scheduled nearby.",
      },
      {
        question: "What does bi-weekly house cleaning cost in Tesoro Viejo, Riverstone, or Parkwood?",
        answer:
          "Standard visits start at $165 and scale by bedrooms, bathrooms, and square footage. After Visit #1 brings the home to baseline, bi-weekly visits save 15% and weekly visits save 20% starting on Visit #2.",
      },
      {
        question: "Do you clean unincorporated Madera Ranchos and Bonadelle Ranchos on standard plans?",
        answer:
          "Yes. Avenue 12 ranch neighborhoods in 93636 sit right between our Highway 41 corridor stops. If the house has heavy well-water shower scale or months of valley dust, start with a $235+ deep clean before moving onto standard upkeep.",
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
      "From $235 | 5.0 Rated on Google | Liability insured, COI available on request",
    heroDescription:
      "Most Fresno households book a deep clean for Visit #1, seasonal resets, or pre-guest preparation. Starting at $235 ($380 for a standard 3 bed, 2 bath, 1,500 sq ft home before extras), extra crew hours go directly into shower buildup, baseboards, vents, door frames, and kitchen grease.",
    localHeading: "Where extra labor hours go during a Fresno deep clean",
    local: [
      "Central Valley summers and hard municipal water leave two distinct layers inside Fresno houses. Months of continuous air conditioning pull fine agricultural and neighborhood dust onto return grilles, ceiling fan blades, window sills, and upper door casings, while mineral-heavy tap water spots frameless shower enclosures, chrome faucets, and tile surrounds.",
      "Across older Fresno blocks in 93728, 93727, and 93711, detail hours concentrate on profiled wood baseboards, five-panel doors, vintage bath grout, and cabinet handles around busy stoves. In newer two-story 93720 and 93730 floor plans, two-person teams divide three or four full bathrooms, stair banisters, and wide downstairs hard flooring so the reset finishes in one structured appointment.",
      "Deep cleaning covers every task in our standard visit plus hand-wiped baseboards, door frames, switch plates, vent covers, window sills, reachable ceiling fans, cabinet-front detailing, under-furniture floor edges, and heavy bathroom scrubbing.",
    ],
    homeNotes: [
      "Glass shower doors, tub surrounds, and reachable tile grout receive focused scrubbing rather than a quick spray.",
      "Baseboards, switch plates, door casings, and HVAC return covers are hand-wiped room by room.",
      "Inside oven (+$45), empty inside fridge (+$35), interior windows (+$6-$9), and carpet shampooing (+$60/rm) add on upfront.",
      "Deep cleaning removes removable grime and buildup; permanent hard-water glass etching or worn caulk is noted honestly.",
    ],
    routePlanningNote:
      "Check your exact Fresno deep-cleaning price online in 30 seconds and pick an open Mon-Sat arrival window starting two days out, with $0 charged today. Free cancel or reschedule up to 24 hours before (50% after).",
    assignedReviewId: "daumdatta",
    photo: kitchenSurfacesPhoto,
    scopeHeading: "Fresno deep cleaning task summary",
    scopeRows: [
      [
        "Fresno deep kitchen",
        "Standard kitchen work plus hand-degreased cabinet fronts, pulls, small appliance exteriors, hood grease removal, and corner floor edging",
      ],
      [
        "Fresno deep bathrooms",
        "Standard bath sanitizing plus extended scrub time on glass doors, mineral-spotted tile, reachable grout seams, and behind toilet bases",
      ],
      [
        "Fresno detail woodwork",
        "Hand-wiped baseboards, door casings, switch covers, HVAC return grilles, deep window sills, reachable ceiling fans, and accessible under-sofa edges",
      ],
    ],
    scopeAddOns:
      "Fresno add-on menu: Oven interior +$45, empty fridge +$35, empty cabinets, interior windows +$6 or +$9 with tracks, carpet +$60 per room.",
    scopeExclusions:
      "Deep visits exclude dishwashing, laundry, clutter organization, wall painting, and permanent etching or grout restoration.",
    localGuideSections: [
      {
        heading: "Why Fresno homes need seasonal and first-visit detail work",
        paragraphs: [
          "Living in Fresno puts unique wear on interior trim and wet rooms over the course of a year. From May through October, central cooling systems pull thousands of cubic feet of valley air across return grilles, door headers, ceiling fan blades, and window sills every single week. Even if you wipe counters nightly and mop every Sunday, gray dust still settles onto upper baseboard lips, light-switch plates, and the hidden strip of flooring behind dining chairs. Meanwhile, municipal water across 93711, 93720, 93727, 93728, and 93730 carries dissolved minerals that bake cloudy water spots onto glass shower panels and chrome valves after every hot shower.",
          "Our Fresno deep clean builds focused scrubbing and hand-wiping hours into the job so crews never rush past buildup. In historic central cottages and Craftsman homes near 93728 or older Bullard streets, extra minutes go toward multi-profile wood casings, paneled doors, narrow bath tile, and stove-side cabinetry where cooking oil lingers. In larger two-story houses across 93720 and 93730, two- or three-cleaner teams split primary bath glass, upstairs hall baths, stair handrails, and wide downstairs porcelain or hardwood floors so the entire house resets in one morning or afternoon appointment.",
        ],
      },
      {
        heading: "Transparent Fresno deep-clean pricing, prep, and realistic boundaries",
        paragraphs: [
          "Flat-rate pricing starts at $235 for compact apartments and 1-to-2-bedroom Fresno layouts, lands at $380 for a lived-in 3 bedroom, 2 bathroom, 1,500 square foot home before optional extras, and adjusts openly by square footage, bath count, and interior buildup with the price estimator on this page. Add inside-oven degreasing (+$45 when cool and empty), empty inside-refrigerator washing (+$35), reachable interior window panes (+$6 glass or +$9 with tracks), or carpet shampooing (+$60 per room) upfront so crew hours match the full list.",
          "Before your Fresno crew arrives, clear sink dishes, floor clothing, bath bottles on tub ledges, and countertop clutter so cleaners can scrub directly down to the surfaces without spending paid time organizing belongings. We state surface boundaries plainly: deep cleaning lifts soap scum, cooking grease, dust, and removable mineral film, whereas permanently etched shower glass, peeling paint, or cracked caulk is material wear rather than dirt. You pay $0 when booking online, settle only after completion, carry zero ongoing contract obligation, and get our 24-hour make-it-right promise on every listed task.",
        ],
      },
    ],
    contextualLinks: [
      { href: "/cleaning-services-fresno", label: "Fresno house cleaning hub" },
      { href: "/services/deep-cleaning", label: "Full deep cleaning specification" },
      {
        href: "/standard-cleaning-fresno",
        label: "Switch to Fresno recurring upkeep after Visit #1",
      },
      { href: "/blog/deep-cleaning-cost-fresno", label: "Fresno deep cleaning cost breakdown" },
    ],
    faqs: [
      {
        question: "How much does a deep house cleaning cost in Fresno, CA?",
        answer:
          "Deep cleaning starts at $235 for compact apartments and 1-to-2-bedroom layouts. A typical lived-in 3 bed, 2 bath, 1,500 sq ft Fresno house prices at $380 before optional extras, scaling transparently by square footage, bath count, and condition.",
      },
      {
        question: "Are inside the oven and refrigerator included in a Fresno deep clean?",
        answer:
          "Exterior appliances and an empty accessible microwave interior are included. Inside-oven degreasing (+$45, cool and empty) and inside-refrigerator shelf washing (+$35, cleared of food) are optional add-ons selected before booking.",
      },
      {
        question: "Can I book a standalone Fresno deep clean without recurring service?",
        answer:
          "Yes. Plenty of Fresno homeowners book a single one-time deep clean before holidays, family visits, or listing photos with zero ongoing obligation, while others use Visit #1 to start 10% to 20% recurring discounts on Visit #2+.",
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
      "From $235 | 5.0 Rated on Google | Liability insured, COI available on request",
    heroDescription:
      "A Clovis deep clean solves two local headaches: fine post-builder and foothill dust across Loma Vista, Harlan Ranch, and Heritage Grove (93619 and 93611), or accumulated bath and trim buildup in established Old Town Clovis homes (93612). Pricing starts at $235 upfront.",
    localHeading:
      "Clearing Clovis builder dust, hard-water shower glass, and kitchen film",
    local: [
      "Newer Clovis neighborhoods along the Highway 168 corridor sit beside active grading and residential construction. Even after a builder rough clean, chalky drywall and stucco dust hides along five-inch white baseboards, sliding-door tracks, shutter louvers, closet shelves, and ceiling return vents. Hitting that dust with a wet mop smears haze into textured LVP grooves, so our crews dry-capture upper ledges and vents first before damp-mopping floors.",
      "In lived-in Clovis family homes, extra hours target walk-in glass shower doors clouded by mineral spots, double-sink vanities, stair spindles, and cooking film on range hoods and upper island cabinets. Around Old Town Clovis and Tarpey Village, older wood trim, paneled doors, and textured bath tile get patient hand wiping.",
      "Every Clovis quote confirms your flat price before booking ($380 for a lived-in 3 bed, 2 bath, 1,500 sq ft home before extras), backed by our 24-hour make-it-right promise on the agreed checklist.",
    ],
    homeNotes: [
      "Upper vents, fans, shutters, sills, and tall white Clovis baseboards are dry-dusted and hand-wiped top to bottom.",
      "Walk-in glass showers, soaking tubs, tile surrounds, and faucets get focused mineral and soap-scum scrubbing.",
      "Add inside oven (+$45), empty fridge (+$35), reachable interior window glass/tracks (+$6-$9), or carpet shampooing (+$60/rm).",
      "Multi-cleaner teams handle 2,500-to-3,500+ sq ft Clovis two-story houses inside a single morning or afternoon window.",
    ],
    routePlanningNote:
      "Daily Clovis crews serve 93611, 93612, and 93619 Monday through Saturday with $0 charged today and payment captured only after completion. Free cancel or reschedule up to 24 hours before (50% after).",
    assignedReviewId: "joel-s",
    photo: vanityDetailPhoto,
    scopeHeading: "Clovis deep cleaning task summary",
    scopeRows: [
      [
        "Clovis deep kitchen",
        "Standard kitchen care plus degreased shaker cabinet fronts, pulls, stainless appliance outsides, hood baffles, and island toe-kick edges",
      ],
      [
        "Clovis deep bathrooms",
        "Standard bath care plus focused scrub time on frameless shower panels, tub surrounds, reachable tile grout, and toilet-base hardware",
      ],
      [
        "Clovis trim & dust detail",
        "Dry-captured vents and shutters plus hand-wiped five-inch baseboards, door jambs, switch plates, window sills, and reachable ceiling fans",
      ],
    ],
    scopeAddOns:
      "Optional Clovis add-ons: Inside oven +$45, empty fridge +$35, cleared cabinets, interior glass +$6 or +$9 with tracks, carpet +$60 per room.",
    scopeExclusions:
      "Deep cleans exclude dishes, laundry, decluttering, active construction debris, and physical glass or grout restoration.",
    localGuideSections: [
      {
        heading: "Stopping builder haze and foothill dust across 93619, 93611, and 93612",
        paragraphs: [
          "Homeowners across Clovis call for deep cleaning for two distinct reasons depending on which side of town they live on. East and north along Temperance, Foothill, Herndon, Shepherd, and Highway 168 in Loma Vista, Heritage Grove, and Harlan Ranch (93619 and 93611), nearby grading and active housing phases push ultra-fine gypsum and dry earth dust into shutter slats, tall white baseboards, ceiling air returns, and sliding-door floor tracks. Wiping drywall dust with wet rags creates stubborn pale streaks across modern LVP and dark cabinets, so our Clovis teams dry-vacuum ledges and vents with HEPA filtration before a damp cloth touches trim or flooring.",
          "Closer to Old Town Clovis, Pollasky Avenue, and Tarpey Village in 93612, lived-in single-story homes and remodeled ranches accumulate seasonal kitchen film around gas ranges, mineral haze across older ceramic bath tile, and layered dust on paneled wood doors and window casings. By pricing transparently from square footage, bathroom count, and honest home condition, we assign two- or three-person crews to larger Clovis two-story footprints so every bath, stair spindle, and floor edge finishes within a single confirmed visit window.",
        ],
      },
      {
        heading: "One-time Clovis resets vs. building your recurring baseline",
        paragraphs: [
          "Plenty of Clovis residents book a single $235+ deep clean before Thanksgiving hosting, graduation weekends near Buchanan or Clovis East, or real-estate listing photos without ever signing up for recurring visits. Others use a deep clean as Visit #1 to clear accumulated shower scale, greasy range hoods, and dusty baseboards before dropping down to discounted weekly (20% off) or bi-weekly (15% off) standard upkeep starting on Visit #2. A lived-in 3 bed, 2 bath, 1,500 square foot Clovis house prices at $380 before optional add-ons, with larger 4- and 5-bedroom layouts scaling clearly online up to 3,499 square feet.",
          "If your kitchen remodel just wrapped and contractors left heavy drywall dust, manufacturer glass stickers, or sawdust across bare rooms, choose our walkthrough-scoped post-construction final clean instead of residential deep cleaning. For normal lived-in Clovis homes, clear countertops, shower caddies, and bedroom floors before arrival so cleaners can dedicate every minute to scrubbing surfaces. Reserving online costs $0 today, liability insurance with COI on request covers every crew, and free cancel or reschedule holds up to 24 hours before (50% after).",
        ],
      },
    ],
    contextualLinks: [
      { href: "/cleaning-services-clovis", label: "Clovis house cleaning hub" },
      { href: "/cleaning-services-fresno", label: "Fresno dispatch & service hub" },
      { href: "/services/deep-cleaning", label: "Complete deep cleaning checklist" },
      {
        href: "/blog/house-cleaning-harlan-ranch-loma-vista-clovis",
        label: "93619 Harlan Ranch & Loma Vista cleaning guide",
      },
    ],
    faqs: [
      {
        question: "Do you deep clean brand-new homes in Loma Vista and Harlan Ranch after builder handoff?",
        answer:
          "Yes. If furniture is already inside, a $235+ deep clean removes settled drywall dust from vents, sills, baseboards, and floors. If the house is still completely vacant before movers unload, book our $325+ move-in clean so empty cabinet and drawer interiors are wiped too.",
      },
      {
        question: "What is the difference between Clovis standard cleaning and deep cleaning?",
        answer:
          "Standard cleaning ($165+) maintains surfaces in an already caught-up house. Deep cleaning ($235+) adds hand-wiped baseboards, door frames, switch plates, vent grilles, ceiling fan detail, cabinet-front degreasing, and extended bathroom buildup scrubbing.",
      },
      {
        question: "How much does a 3-bedroom or 4-bedroom Clovis deep clean cost?",
        answer:
          "A standard lived-in 3 bed, 2 bath, 1,500 sq ft Clovis home is $380 before optional add-ons, while larger 4-bed, 3-bath two-story floor plans scale upfront by square footage, bath count, and buildup level with the price estimator on this page.",
      },
      {
        question: "What if contractors left heavy paint overspray or construction debris in our Clovis remodel?",
        answer:
          "Active remodel dust across multiple rooms, manufacturer stickers, or uncured trade work requires a walkthrough-scoped post-construction final clean rather than a residential deep clean.",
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
      "From $235 | 5.0 Rated on Google | Liability insured, COI available on request",
    heroDescription:
      "One-time and first-visit deep cleaning across Madera County (93636 and 93637) starts at $235 with zero travel fees, tackling post-builder dust in Tesoro Viejo and Riverstone alongside hard-water mineral scale and acreage dust in Madera Ranchos and 93637.",
    localHeading:
      "Resetting 93636 new builds, Avenue 12 ranch homes, and 93637 residences",
    local: [
      "Deep-cleaning requests in Madera split cleanly by ZIP code. Along Highway 41 and Avenue 12 in Riverstone and Tesoro Viejo (93636), ongoing subdivision construction blows fine gypsum and grading grit into window tracks, plantation shutters, tall modern baseboards, and textured LVP planks. Dry-vacuuming high vents and trim before damp mopping keeps chalky residue off dark floors and quartz islands.",
      "Across Madera Ranchos, Bonadelle Ranchos, and Rolling Hills (93636), half-acre and acre ranch houses battle hard well or district water on glass shower doors, orchard dust on deep sills and ceiling fans, and multi-pet hair along baseboards. Further west in Parkwood and Downtown Madera (93637), deep cleans reset lived-in family kitchens, tiled tubs, and rental interiors.",
      "Because Madera runs on planned dispatch blocks from Fresno, quoting from exact bedrooms, bathrooms, square footage, and honest condition upfront confirms our two-to-three-person crew holds enough time on the route to finish every detail.",
    ],
    homeNotes: [
      "Well-water and municipal mineral spots on Madera shower glass and faucets get focused non-scratch scrubbing.",
      "HEPA filtration vacuums capture fine 93636 construction and orchard dust along baseboards, vents, and floor edges.",
      "Optional inside-oven (+$45), empty fridge (+$35), interior glass/tracks (+$6-$9), and carpet shampooing (+$60/rm) price upfront.",
      "No trip surcharges in 93636 or 93637; reserve online with $0 charged today and pay after completion. Free cancel or reschedule up to 24 hours before (50% after).",
    ],
    routePlanningNote:
      "93636 Highway 41 homes connect to multiple weekly North Fresno loops; 93637 Madera addresses schedule onto confirmed Madera route days.",
    assignedReviewId: "nicholas-m",
    photo: bathroomResultPhotos[2],
    scopeHeading: "Madera deep cleaning task summary",
    scopeRows: [
      [
        "Madera deep kitchen",
        "Standard kitchen cleaning plus degreased cabinet doors and pulls, exterior appliances, hood film removal, and mopped perimeter corners",
      ],
      [
        "Madera deep bathrooms",
        "Standard bathroom cleaning plus non-scratch scrubbing on well-water shower glass, tub walls, tile grout lines, and toilet bases",
      ],
      [
        "Madera detail & dust",
        "HEPA dry-dusted vents and fans plus hand-wiped baseboards, door trim, switch plates, window sills, and accessible under-furniture floors",
      ],
    ],
    scopeAddOns:
      "Deep add-ons priced upfront: oven degreasing ($45), emptied fridge ($35), empty cupboards, glass panes ($6/$9), and carpet extraction ($60/rm).",
    scopeExclusions:
      "Deep visits do not include dishwashing, laundry, organizing clutter, exterior window washing, or chemical glass-etching restoration.",
    localGuideSections: [
      {
        heading: "Tackling 93636 construction dust and Avenue 12 well-water scale",
        paragraphs: [
          "Deep-cleaning conditions in Madera County shift sharply between new master-planned tracts and rural acreage. In Riverstone and Tesoro Viejo (93636), newly built two-story homes sit downwind of ongoing residential framing, road grading, and hillside wind off Highway 41. Even months after move-in, chalky builder residue lingers inside ceiling return grilles, across plantation shutter louvers, along tall baseboards, and inside window channels. Our Madera crews tackle those surfaces dry first with commercial HEPA vacuums and microfiber dusters so damp mops never spread pale haze across textured LVP or quartz islands.",
          "Just east and south along Road 36 and the ranchos corridor, established acreage layouts deal with heavier orchard pollen, gravel dust tracked through mudrooms, multi-dog hair along bedroom baseboards, and hard private-well water that coats glass shower doors and brushed fixtures with white scale. Meanwhile, older single-family residences across west-side 93637 streets book seasonal resets to refresh kitchen cabinetry, tub surrounds, and tiled living rooms without paying travel surcharges.",
        ],
      },
      {
        heading: "Planning crew size and route timing for a Madera deep reset",
        paragraphs: [
          "Because Madera dispatches on structured route blocks out of Fresno, accurate upfront home sizing makes the visit run smoothly from start to finish. Entering exact bedrooms, bathrooms, square footage, and honest buildup with the price estimator on this page sets your flat price immediately ($235 starting floor, $380 for a standard 3 bed, 2 bath, 1,500 square foot home before add-ons) and assigns the right two- or three-cleaner team so the house completes in one window. Highway 41 communities in 93636 tie into weekday Fresno loops, while west 93637 homes align best four to seven days ahead on scheduled route days.",
          "Need oven degreasing ($45 when cool and empty), shelf-by-shelf fridge washing ($35 emptied), interior glass panes ($6 glass or $9 including tracks), or hot-water carpet extraction ($60 per room)? Pick those add-ons online beforehand so dispatch sends the proper extractor and crew hours. Nothing charges when reserving; your card authorizes within 24 hours before arrival and settles only after completion, backed by liability insurance (COI on request) and a no-charge 24-hour return if any listed task was missed.",
        ],
      },
    ],
    contextualLinks: [
      { href: "/cleaning-services-madera", label: "Madera & 93636 cleaning hub" },
      { href: "/cleaning-services-fresno", label: "Fresno dispatch hub" },
      {
        href: "/blog/house-cleaning-madera-ranchos-bonadelle-ranchos",
        label: "Madera Ranchos & Rolling Hills 93636 guide",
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
          "We scrub removable soap scum and mineral deposits off shower glass, chrome, and tile grout. If long-term well water has chemically etched pits into the glass pane itself, we let you know upfront what is permanent wear.",
      },
      {
        question: "How early should we book a one-time deep clean in 93637 vs 93636?",
        answer:
          "93636 communities along Highway 41 often have weekday or Saturday openings starting two to three days out. For 93637 Parkwood and Downtown Madera homes, booking four to seven days ahead lines up best with planned route days.",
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
      "From $325 | 5.0 Rated on Google | Liability insured, COI available on request",
    heroDescription:
      "Vacant-home move-out and move-in cleaning across Fresno starts at $325, automatically including wiped interiors of cleared kitchen cabinets, bathroom vanities, drawers, and closets alongside baseboards, baths, and edge-to-edge floors.",
    localHeading:
      "Scoping Fresno lease handoffs, escrow closings, and pre-move-in resets",
    local: [
      "Once movers carry the last sofa out of a Fresno house or apartment, daylight exposes dust lines behind fridge alcoves, crumbs in silverware drawers, hair along closet baseboards, and soap film on tub surrounds. Property managers along Herndon, River Park, and the Tower District inspect those exact interior boxes before signing off on a key return, and home buyers walking a vacant Woodward Park or Sunnyside escrow check every cabinet shelf.",
      "Unlike cleaners who upcharge per cabinet door, our $325+ Fresno move-out tier builds empty cabinet, drawer, vanity, and closet shelf wiping directly into the base price, plus empty microwave interiors, range-hood filters, accessible dishwasher interiors, baseboards, door casings, switch plates, vents, light blind dusting, and full floor scrubbing.",
      "Two-to-three-cleaner Fresno crews compress full-house turnovers into a single confirmed window so you hit your leasing office or title closing deadline without babysitting a multi-day job.",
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
    photo: emptyHomeResultPhotos[0],
    scopeHeading: "Fresno move-out cleaning task summary",
    scopeRows: [
      [
        "Vacant Fresno kitchens",
        "Full deep kitchen detail plus wiped cleared cabinets, pantry shelves, drawer boxes, range-hood filters, and accessible dishwasher interiors",
      ],
      [
        "Vacant Fresno bathrooms",
        "Full deep bath scrubbing plus wiped empty vanity cabinets, medicine boxes, drawers, shower glass descaling, and edge-to-edge floor washes",
      ],
      [
        "Empty Fresno rooms",
        "Baseboards, door casings, vents, fans, window sills, light blind dusting, wiped empty closet rods and shelving, and full perimeter floors",
      ],
    ],
    scopeAddOns:
      "Fresno turnover extras: Cool oven degrease (+$45), empty fridge wash (+$35), interior glass ($6/$9), carpet extraction ($60/rm, $45/stairs).",
    scopeExclusions:
      "Property must be vacant with water and power on; excludes trash hauling, furniture moving, painting, or deposit outcomes.",
    localGuideSections: [
      {
        heading: "What Fresno landlords, leasing offices, and home buyers inspect first",
        paragraphs: [
          "When furniture rolls out of a Fresno house, townhome, or apartment, empty rooms reveal every hidden line that lived-in cleaning never sees. Property managers near River Park, Herndon Avenue, Fresno State corridors, and the Tower District run flashlights inside lower silverware drawers, under sink cabinets, along bathroom tub tracks, and across range-hood grease screens. Home buyers doing a pre-closing walkthrough in Woodward Park, Old Fig Garden, or Sunnyside pull open walk-in pantry doors, bedroom closet shelves, and laundry cupboards before signing final title papers.",
          "That is why our $325+ Fresno move-in and move-out scope automatically includes wiping inside every cleared kitchen cabinet, drawer, pantry shelf, bathroom vanity, medicine cabinet, and closet rod without tacking on surprise per-door cabinet fees. Alongside those empty boxes, our two-to-three-cleaner insured crews scrub stovetops, sinks, toilets, tubs, shower glass, baseboards, door frames, switch plates, return grilles, reachable ceiling fans, light blinds, and bare floors from wall to wall inside one scheduled appointment.",
        ],
      },
      {
        heading: "Timing movers, utilities, and lease-sheet extras in Fresno",
        paragraphs: [
          "Smooth Fresno turnovers come down to trade order. Book our arrival window only after moving trucks, boxes, leftover garage clutter, touch-up painters, and carpet repair crews have completely cleared the address. Keep electricity, overhead lighting, hot water, and heating or air conditioning turned on until our team locks up so vacuums run safely and bathroom scrubbing reaches full temperature. If your lease checklist requires a cool, empty inside-oven degrease (+$45), emptied inside-refrigerator wash (+$35), reachable interior windows (+$6 glass or +$9 with tracks), or hot-water carpet shampooing (+$60 per room, +$45 per stairway, +$30 per hallway), select them upfront so your flat total stays exact.",
          "Empty studios, 1-bedroom apartments, and compact 2-bedroom Fresno units in normal condition start at the $325 floor, while larger 3-to-5-bedroom houses scale openly by square footage, bath count, and condition. Reserve Monday through Saturday windows online starting two days out with $0 charged today (free cancel or reschedule up to 24 hours before, 50% after), or call (559) 785-2822 for tight 48-hour closing checks. Every finished job carries an electronic receipt plus our 24-hour make-it-right return on missed scope items, while wear, paint, and deposit decisions remain separate with the landlord.",
        ],
      },
    ],
    contextualLinks: [
      { href: "/cleaning-services-fresno", label: "Fresno house cleaning hub" },
      { href: "/services/move-out-cleaning", label: "Full move-out cleaning specification" },
      { href: "/blog/move-out-cleaning-cost-fresno", label: "2026 Fresno move-out cleaning cost guide" },
      {
        href: "/blog/apartment-move-out-cleaning-fresno",
        label: "Fresno apartment & rental turnover pricing",
      },
    ],
    faqs: [
      {
        question: "What does Fresno move-out cleaning include that deep cleaning leaves optional?",
        answer:
          "Move-out cleaning ($325+) is built for vacant properties and automatically includes wiping inside all cleared kitchen cabinets, drawers, bathroom vanities, closet shelves, hanging rods, accessible dishwasher interiors, range-hood filters, and light blind dusting.",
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
      "From $325 | 5.0 Rated on Google | Liability insured, COI available on request",
    heroDescription:
      "Built for Clovis escrow handoffs, new-build move-ins, and HOA lease turnovers across 93611, 93612, and 93619, our $325+ vacant-home clean wipes cleared cabinets, pantries, drawers, closets, baseboards, baths, and floors on deadline.",
    localHeading: "Pre-closing escrow cleans and lease turnovers across Clovis",
    local: [
      "Clovis move-in and move-out bookings typically cluster around tight escrow timelines in Harlan Ranch, Loma Vista, Heritage Grove, and Quail Lake, or single-family and townhome lease endings near Clovis North, Clovis East, and Old Town Clovis. When a 2,600-square-foot two-story house empties out, oversized island drawers, walk-in pantries, upstairs laundry cabinets, and three tiled bathrooms represent hours of interior wiping.",
      "Buyers taking keys on a newly constructed 93619 or 93611 home also book this exact empty-home tier before their moving van unloads, letting our team pull fine sawdust and drywall grit out of every cabinet box, closet shelf, vent cover, and LVP corner while rooms are clear.",
      "Your flat price calculates upfront from square footage, bathroom count, condition, and any lease-required appliance or window add-ons, with $0 charged today (free cancel or reschedule up to 24 hours before, 50% after) and multi-cleaner dispatch matched to your closing calendar.",
      "For sellers coordinating around title signing on Pollasky or Herndon, or property managers turning rentals near Clovis Unified schools during summer peak, two-to-three-person crews bring all vacuums, ladders for normal reach, and supplies so the house passes daylight walkthrough inspection in one visit.",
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
    photo: emptyHomeResultPhotos[1],
    scopeHeading: "Clovis move-out cleaning task summary",
    scopeRows: [
      [
        "Vacant Clovis kitchens",
        "Deep kitchen reset plus wiped cleared island drawers, walk-in pantries, upper cabinets, hood grease screens, and accessible dishwasher edges",
      ],
      [
        "Vacant Clovis bathrooms",
        "Deep bath reset plus wiped empty double-vanity boxes, linen cabinets, drawers, glass shower doors, and corner-to-corner tile floors",
      ],
      [
        "Empty Clovis rooms",
        "Tall baseboards, door trim, air vents, ceiling fans, window sills, light blind dusting, empty closet shelving, and full bare flooring",
      ],
    ],
    scopeAddOns:
      "Clovis escrow & lease extras: Inside oven +$45, empty fridge +$35, interior glass +$6 or +$9 with tracks, carpet shampoo +$60/rm or +$45/stairs.",
    scopeExclusions:
      "Requires empty home with active water and electricity; excludes junk hauling, wall repair, exterior pressure washing, or deposit promises.",
    localGuideSections: [
      {
        heading: "Escrow closings, new-build move-ins, and Clovis rental handoffs",
        paragraphs: [
          "Empty-home turnovers in Clovis carry high expectations across both real-estate closings and single-family rentals. Sellers closing escrow in Harlan Ranch, Loma Vista, Heritage Grove, Quail Lake, or Clovis North often vacate 2,400-to-3,400-square-foot two-story homes featuring walk-in pantries, oversized kitchen islands with deep pot drawers, upstairs laundry cabinets, and three or four tiled bathrooms. Incoming buyers walking an empty house before final sign-off notice immediately when cabinet shelves hold crumbs, shower glass shows hard-water film, or tall white baseboards still carry gray dust edges.",
          "New-construction buyers across 93619 and 93611 also book this exact $325+ empty-home tier between builder key handoff and moving day. Cleaning while every closet, drawer, and pantry shelf stands bare lets our HEPA vacuums and microfiber towels clear fine installation sawdust and chalky drywall dust before dishes, towels, and clothing ever enter the house. Meanwhile, outgoing tenants and landlords near Old Town Clovis, Pollasky Avenue, and Clovis East rely on the same written scope to pass daylight key inspections cleanly in one visit.",
        ],
      },
      {
        heading: "Lockbox coordination, add-ons, and Clovis closing-day logistics",
        paragraphs: [
          "Most Clovis closing schedules leave a narrow window between moving vans pulling away and buyer walkthroughs starting. Include your realtor lockbox code, front-door keypad PIN, Quail Lake or HOA gate check-in name, and walkthrough deadline when booking online so our two-to-three-cleaner insured crew enters right on time without pulling you away from title paperwork. Confirm that furniture, trash bags, and touch-up painters are completely finished beforehand and that water, lights, and HVAC remain active through completion.",
          "Cleared kitchen cabinets, pantry shelves, bathroom vanities, drawers, and closets are built directly into the $325+ base rate. Optional lease and closing extras price transparently upfront: inside oven (+$45 when cool and empty), emptied refrigerator (+$35), reachable interior window panes (+$6 glass or +$9 with tracks), and hot-water carpet shampooing (+$60 per room, +$45 per stairway, +$30 per hallway). You pay $0 when reserving online, settle only after completion with an itemized receipt, and get a no-charge 24-hour return if any agreed checklist task was missed.",
        ],
      },
    ],
    contextualLinks: [
      { href: "/cleaning-services-clovis", label: "Clovis house cleaning hub" },
      { href: "/cleaning-services-fresno", label: "Fresno dispatch & service hub" },
      { href: "/services/move-out-cleaning", label: "Full move-out scope & exclusions" },
      {
        href: "/blog/same-week-move-out-deep-cleaning-fresno-clovis",
        label: "Short-notice Clovis turnover scheduling guide",
      },
    ],
    faqs: [
      {
        question: "Can you clean a Clovis house between seller move-out and the buyer's final walkthrough?",
        answer:
          "Yes, that is one of our most common Clovis bookings. Schedule the appointment after movers and touch-up painters are completely out, share the lockbox or keypad code, and tell us your walkthrough hour so we assign a multi-person crew.",
      },
      {
        question: "Is move-in cleaning recommended before unpacking in a brand-new Loma Vista build?",
        answer:
          "Yes. Booking our $325+ empty move-in clean while cabinets, pantry shelves, and closets are bare lets us wipe out installation sawdust and drywall film before dishes and clothes go in.",
      },
      {
        question: "How much does Clovis move-out cleaning cost with oven and fridge interiors added?",
        answer:
          "Base empty-home cleaning starts at $325 and scales by square footage and bathrooms. Adding inside-oven degreasing is +$45 and inside an empty refrigerator is +$35, both shown upfront in the online calculator.",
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
      "From $325 | 5.0 Rated on Google | Liability insured, COI available on request",
    heroDescription:
      "Empty-home move-in and move-out cleaning across Madera, Tesoro Viejo, Riverstone, Madera Ranchos (93636), and Parkwood or Downtown Madera (93637) starts at $325 with cleared cabinets, drawers, and closets included.",
    localHeading:
      "Coordinating vacant 93636 new-build move-ins and 93637 Madera turnovers",
    local: [
      "Madera empty-home jobs fall into two distinct tracks. Off Highway 41 and Avenue 12 in 93636, buyers closing on newly finished houses in Riverstone and Tesoro Viejo or acreage properties in Madera Ranchos want every cabinet shelf, vanity drawer, closet rod, baseboard, return vent, and LVP plank cleared of construction or ranch dust before the moving truck arrives.",
      "Across 93637 in Parkwood, Central Madera, and Downtown Madera, landlords and outgoing tenants book vacant rental turnovers where stove hoods, tub surrounds, toilet bases, and empty kitchen cupboards determine inspection readiness. Both tracks follow our complete empty-home checklist with zero out-of-town mileage fees.",
      "Because Madera dispatches on planned route blocks from Fresno, lining up the exact day the property becomes vacant with an open route window early keeps your escrow or lease handoff stress-free.",
      "For closings behind a keypad gate in Tesoro Viejo, along a gravel ranch drive off Road 36 in Madera Ranchos, or near Schnoor Avenue and Howard Road in 93637, our crew brings HEPA-filtered vacuums and supplies directly to the door with zero mileage add-ons.",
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
    photo: emptyHomeResultPhotos[3],
    scopeHeading: "Madera vacant-home scope overview",
    scopeRows: [
      [
        "Empty Madera kitchens",
        "Cleared cupboards, pantry shelving, utensil drawers, exhaust screens, reachable dishwasher tub, counters, sinks, and mopped hard flooring",
      ],
      [
        "Empty Madera baths",
        "Cleared linen cupboards, vanity drawers, medicine shelves, mineral-scrubbed shower enclosures, sanitized bowls, and full bath floor mopping",
      ],
      [
        "Vacant Madera living spaces",
        "Trim boards, door frames, air vents, ceiling fans, window ledges, dusted blinds, wiped closet shelves and rods, plus bare-floor care",
      ],
    ],
    scopeAddOns:
      "Vacant-home add-ons: oven cavity ($45), empty refrigerator ($35), reachable panes/tracks ($6/$9), carpet extraction ($60/rm, $45/stairs).",
    scopeExclusions:
      "Home must stand vacant with utilities active; excludes hauling ranch or garage debris, painting, repairs, or deposit outcomes.",
    localGuideSections: [
      {
        heading: "Empty-home prep across 93636 new builds and 93637 Madera rentals",
        paragraphs: [
          "Vacant properties across Madera County arrive in two completely different states depending on ZIP code. Off Highway 41 near the foothills in 93636, families closing on brand-new residences want fine cabinet sawdust, countertop haze, window-track grit, and floor-level construction dust cleared out while every room is bare before movers unload boxes. Out along rural Road 36 acreage parcels, empty-house turnovers require patient dry-dusting of high sills, wide baseboards, well-water bath glass, and empty pantry built-ins so incoming buyers step into a fresh house.",
          "West of Highway 99 across 93637 residential blocks, outgoing renters and local landlords schedule vacant turnovers between leases where stove drip pans, range hoods, empty kitchen cupboards, toilet bases, and hallway closets decide walkthrough sign-off. Every Madera empty-home appointment follows our $325+ Fresno rate card with zero county surcharges, wiping inside all cleared cupboards, vanities, drawers, and closets as base work.",
        ],
      },
      {
        heading: "Booking Madera route windows around escrow and key return dates",
        paragraphs: [
          "Because Madera crews dispatch on organized blocks from Fresno, reserving five to seven days ahead gives west-side 93637 addresses the best route fit, while Highway 41 tracts join regular North Fresno schedules. Confirm that movers, trash bags, leftover garage lumber, and repair contractors have left completely before arrival and that water, lights, and power stay turned on until finish. Include ranch gate PINs, gravel-driveway parking instructions, or realtor lockbox access in your booking notes so arrival starts on time.",
          "Bundle closing or lease extras right inside the online calculator: oven cavity cleaning ($45 cool/empty), refrigerator shelf wash ($35 cleared), reachable interior windows ($6 pane or $9 tracks), empty garage or patio sweeping, or carpet extraction ($60 per room, $45 per staircase). Flat pricing displays upfront with $0 due today (free cancel or reschedule up to 24 hours before, 50% after), liability insurance with COI on request backs every crew, and any missed scope task gets a no-charge 24-hour revisit.",
        ],
      },
    ],
    contextualLinks: [
      { href: "/cleaning-services-madera", label: "Madera & 93636 cleaning hub" },
      { href: "/cleaning-services-fresno", label: "Fresno dispatch base" },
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
    title: "Standard Cleaning in North Fresno, CA",
    renderedTitle: "Standard Cleaning in North Fresno, CA | New Star Cleaning",
    description:
      "Standard house cleaning in North Fresno (93720, 93711, 93730) from $165. Weekly, bi-weekly, or monthly kitchen, bath, and floor upkeep priced online.",
    heroTitle: "Standard house cleaning in North Fresno, CA",
    heroTrustLine:
      "From $165 | 5.0 Rated on Google | Liability insured, COI available on request",
    heroDescription:
      "North Fresno carries our highest density of weekly and bi-weekly routes across 93720, 93730, and 93711. From River Park townhomes to multi-bath estates in Copper River, Alicante, and Palm Bluffs, recurring upkeep keeps kitchens, stone baths, and floors on schedule.",
    localHeading:
      "Routine upkeep for 93730 golf-course houses and 93711 bluff estates",
    local: [
      "Residences across North Fresno split into two main floor-plan families. East toward Champlain, Perrin, Fort Washington, and Copper River (93720 and 93730), two-story stucco homes pair wide porcelain or LVP downstairs rooms with three to five bathrooms and stone-topped islands. West across Bullard, Palm Bluffs, and Van Ness Extension (93711), custom bluff properties mix engineered or solid oak floors, travertine showers, and formal dining wings.",
      "Assigning two-to-three-person crews on larger North Fresno stops lets routine kitchen, bathroom, dusting, and floor care wrap up inside a tight arrival window instead of lingering all afternoon. Smaller condos and patio homes near Alluvial Avenue and Friant Road price near our $165 starting floor.",
      "Starting on Visit #2, weekly schedules save 20%, bi-weekly schedules save 15%, and monthly schedules save 10%, with zero contracts and automatic gate-code notes saved for your neighborhood.",
      "From morning commuter departures along Friant Road and Herndon Avenue to quiet cul-de-sacs above the San Joaquin River bluffs, you pick the arrival window that fits your household routine, and the same 45-point room checklist guides every visit.",
    ],
    homeNotes: [
      "Honed travertine, marble vanities, and sealed hardwood in 93730 and 93711 are cleaned with pH-appropriate neutral sprays.",
      "Full and half bath counts price accurately upfront so multi-shower North Fresno homes are never rushed.",
      "Guardhouse check-in names and keypad codes for Alicante, Copper River, and bluff gates stay on file.",
      "Crews bring HEPA vacuums and clean microfiber sets; your card on file is billed only after completion.",
    ],
    routePlanningNote:
      "North Fresno crews dispatch daily Monday through Saturday across 93711, 93720, and 93730 starting two days out.",
    assignedReviewId: "nicholas-m",
    photo: homeResultPhotos[0],
    contextualLinks: [
      { href: "/cleaning-services-north-fresno", label: "North Fresno cleaning hub" },
      { href: "/cleaning-services-fresno", label: "Main Fresno cleaning hub" },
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
          "Larger multi-bath houses in 93730, 93720, and 93711 typically get a two-to-three-person crew so three or four bathrooms, stairs, kitchens, and floors finish cleanly in one morning or afternoon block.",
      },
      {
        question: "Are acidic bathroom sprays avoided on natural stone in Palm Bluffs and Copper River?",
        answer:
          "Yes. Note marble, travertine, limestone, or oiled wood on your booking form so our cleaners stick strictly to neutral stone-safe cleaners and damp microfiber pads.",
      },
      {
        question: "When should a 93720 or 93711 household book a deep clean before standard service?",
        answer:
          "If walk-in shower glass, tall baseboards, and AC return grilles have not been scrubbed by hand in the past one to two months, start with a $235+ deep clean on Visit #1 to set your recurring baseline.",
      },
    ],
  },
  {
    citySlug: "north-fresno",
    serviceSlug: "deep-cleaning",
    noindex: true,
    title: "Deep Cleaning in North Fresno, CA",
    renderedTitle: "Deep Cleaning in North Fresno, CA | New Star Cleaning",
    description:
      "Deep house cleaning in North Fresno (93720, 93711, 93730) from $235. Scrubs frameless shower glass, baseboards, return vents, fans, and hard floors.",
    heroTitle: "Deep cleaning in North Fresno, CA",
    heroTrustLine:
      "From $235 | 5.0 Rated on Google | Liability insured, COI available on request",
    heroDescription:
      "First-visit and seasonal deep cleaning across North Fresno (93720, 93730, and 93711) starts at $235, budgeting scheduled crew hours for walk-in frameless shower glass, stone-safe bath detail, tall baseboards, return vents, shutters, and multi-story floors.",
    localHeading:
      "Tackling hard-water glass, high-volume AC vents, and bluff woodwork in North Fresno",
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
      "Enter 93720, 93730, or 93711 with the price estimator on this page to lock your flat rate and choose a Monday-Saturday window with $0 due today. Free cancel or reschedule up to 24 hours before (50% after).",
    assignedReviewId: "nicholas-m",
    photo: bathroomResultPhotos[1],
    contextualLinks: [
      { href: "/cleaning-services-north-fresno", label: "North Fresno cleaning hub" },
      { href: "/cleaning-services-fresno", label: "Main Fresno cleaning hub" },
      { href: "/standard-cleaning-north-fresno", label: "Recurring North Fresno upkeep" },
      { href: "/blog/deep-cleaning-cost-fresno", label: "2026 Fresno deep cleaning cost guide" },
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
    title: "Move-Out Cleaning in North Fresno, CA",
    renderedTitle: "Move-Out Cleaning in North Fresno, CA | New Star Cleaning",
    description:
      "Empty-home move-out and move-in cleaning in North Fresno (93720, 93711, 93730) from $325, including cleared cabinets, drawers, and walk-in closets.",
    heroTitle: "Move-out cleaning in North Fresno, CA",
    heroTrustLine:
      "From $325 | 5.0 Rated on Google | Liability insured, COI available on request",
    heroDescription:
      "Closing escrow in Copper River or Palm Bluffs, unpacking into a 93711 custom home, or turning keys in on a River Park or Friant Road townhome? Vacant North Fresno move-out and move-in cleaning starts at $325 with cleared cabinets, drawers, and closets included.",
    localHeading:
      "Vacant estate closings and condo lease handoffs across 93720, 93730, and 93711",
    local: [
      "North Fresno turnovers span two-bedroom apartments off Alluvial, Friant, and Champlain up to four- and five-bedroom golf-course and bluff houses with butler pantries, upstairs laundry rooms, and double walk-in closets. Once boxes leave, buyers and property managers open every drawer box, vanity cabinet, and pantry shelf.",
      "Our $325+ empty-home scope wipes the insides of all cleared kitchen cabinets, bathroom vanities, drawers, closet shelves, and hanging rods, alongside range-hood filters, accessible dishwasher interiors, baseboards, door frames, vents, light blind dusting, and edge-to-edge floors.",
      "Multi-cleaner teams dispatch with commercial HEPA vacuums and supplies so large North Fresno floor plans finish inside one scheduled day before movers unload or escrow closes.",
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
    photo: emptyHomeResultPhotos[5],
    contextualLinks: [
      { href: "/cleaning-services-north-fresno", label: "North Fresno cleaning hub" },
      { href: "/cleaning-services-fresno", label: "Main Fresno cleaning hub" },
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
    title: "Standard Cleaning in Woodward Park, CA",
    renderedTitle: "Standard Cleaning in Woodward Park, CA | New Star Cleaning",
    description:
      "Standard house cleaning in Woodward Park, Fresno (93720) from $165. Recurring upkeep for Woodward Lake, Friant Road, and Fort Washington homes.",
    heroTitle: "Standard cleaning in Woodward Park, Fresno",
    heroTrustLine:
      "From $165 | 5.0 Rated on Google | Liability insured, COI available on request",
    heroDescription:
      "Woodward Park and 93720 sit in the heart of our daily North Fresno route, keeping two-story Woodward Lake residences, Shepherd and Champlain family homes, and Friant Road or Audubon Drive townhomes cleanly maintained from $165.",
    localHeading:
      "Steady weekly and bi-weekly care for 93720 two-story homes and patio communities",
    local: [
      "Around Woodward Park, floor plans split between 2,400-to-3,600-square-foot two-story family houses with vaulted foyers, three or four baths, and travertine or porcelain downstairs tile, and low-maintenance patio homes or condos off Friant Road, Audubon Drive, and River Park. Both get consistent scheduled crew time matched to actual square footage and bath count.",
      "Park trails, bluff breezes, and active kids or dogs bring fine dust onto entry tile and pet hair onto carpeted stairs between visits. Every standard clean covers cleared kitchen islands and counters, gas cooktops, sinks, empty microwaves, full bathroom sanitizing, reachable surface and fan dusting, and vacuuming plus damp mopping across both stories.",
      "Bi-weekly service (15% off Visit #2+) is the most common rhythm in 93720, while busy family kitchens often step up to weekly visits (20% off Visit #2+) and smaller patio homes use monthly care (10% off Visit #2+).",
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
    photo: homeResultPhotos[1],
    contextualLinks: [
      { href: "/cleaning-services-woodward-park", label: "Woodward Park cleaning hub" },
      { href: "/cleaning-services-fresno", label: "Main Fresno cleaning hub" },
      { href: "/deep-cleaning-woodward-park", label: "Woodward Park deep cleaning" },
      { href: "/blog/house-cleaning-cost-fresno", label: "2026 Fresno recurring price guide" },
    ],
    faqs: [
      {
        question: "Which 93720 pockets around Woodward Park are on your recurring route?",
        answer:
          "We clean Woodward Lake, Shepherd Avenue, Audubon Drive, Champlain and Perrin corridors, Friant Road townhomes, River Park condos, and adjacent Fort Washington blocks six days a week.",
      },
      {
        question: "How much does recurring standard cleaning cost in Woodward Park?",
        answer:
          "Visits start at $165 for condos and smaller patio layouts and scale upfront by bedrooms, bathrooms, and square footage on two-story 93720 houses, with 10% to 20% recurring savings starting on Visit #2.",
      },
      {
        question: "Are your floor cleaners safe on honed travertine common in Woodward Lake homes?",
        answer:
          "Yes. Mention travertine or natural stone when booking so our crew uses neutral stone-safe floor and counter cleaners rather than acidic sprays.",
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
      "From $235 | 5.0 Rated on Google | Liability insured, COI available on request",
    heroDescription:
      "Two-story residences around Woodward Park, Woodward Lake, and Fort Washington (93720) collect bluff dust on plantation shutters, stair railings, and AC vents alongside mineral haze on walk-in glass showers. Our $235+ deep clean resets those details in one visit.",
    localHeading:
      "Resetting 93720 walk-in showers, shutters, stairways, and open kitchens",
    local: [
      "Inside 93720 family homes off Shepherd, Audubon, and Champlain, heavy summer air-conditioning cycles draw fine river-bluff and park trail dust onto high return grilles, ceiling fan blades, window sills, and louvered wood shutters. Upstairs and primary bathrooms add frameless glass enclosures, soaking tubs, and double vanities where Fresno hard water leaves chalky rings.",
      "Downstairs in open-plan kitchens, daily cooking leaves a thin film along range-hood baffles, backsplash tile, and island cabinet pulls. Our deep clean budgets focused scrubbing and hand-wiping time for all of those surfaces alongside full bedroom, bathroom, and floor cleaning.",
      "Check your exact 93720 flat rate online in seconds ($380 for a standard 3 bed, 2 bath, 1,500 sq ft home before extras), with multi-person crews assigned to larger two-story houses.",
      "Pairing HEPA dry-dusting on upper vents and shutter slats with stone-safe bathroom scrubbing leaves both floors of a Woodward Park home ready for holiday company, open-house photography, or ongoing bi-weekly upkeep.",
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
    photo: cleanBathroomPhoto,
    contextualLinks: [
      { href: "/cleaning-services-woodward-park", label: "Woodward Park cleaning hub" },
      { href: "/cleaning-services-fresno", label: "Main Fresno cleaning hub" },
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
          "Yes. Accessible window sills, shutter slats, stair balusters, handrails, door frames, vents, and baseboards are hand-wiped during a 93720 deep clean rather than brushed past with a feather duster.",
      },
      {
        question: "Can we add dusty patio slider tracks facing the backyard or park?",
        answer:
          "Yes. Reachable interior window and sliding-door glass (+$6 per pane) or glass plus scrubbed sills and tracks (+$9 per window) can be added directly in the calculator before booking.",
      },
      {
        question: "Is a recurring plan required to book a Woodward Park deep clean?",
        answer:
          "No. Book a standalone one-time deep clean anytime before hosting or open houses, or transition onto weekly or bi-weekly standard upkeep afterward for 15% to 20% Visit #2+ savings.",
      },
    ],
  },
  {
    citySlug: "woodward-park",
    serviceSlug: "move-out-cleaning",
    noindex: true,
    title: "Move-Out Cleaning in Woodward Park, CA",
    renderedTitle: "Move-Out Cleaning in Woodward Park, CA | New Star Cleaning",
    description:
      "Move-out and move-in cleaning in Woodward Park, Fresno (93720) from $325. Empty-home turnover with cleared cabinets, drawers, and closets included.",
    heroTitle: "Move-out cleaning in Woodward Park, Fresno",
    heroTrustLine:
      "From $325 | 5.0 Rated on Google | Liability insured, COI available on request",
    heroDescription:
      "Selling a two-story house in Woodward Lake, unpacking near Fort Washington, or turning over a townhome off Friant Road or Shepherd Avenue? Vacant 93720 move-out and move-in cleaning starts at $325 with cleared cabinets, drawers, and closets included.",
    localHeading:
      "Scoping vacant 93720 family homes and Friant corridor townhome turns",
    local: [
      "Empty-home turnovers in 93720 range from compact two-bedroom condos near River Park and Audubon Drive up to 3,400-square-foot two-story residences with butler pantries, deep island drawers, laundry-room cupboards, and double walk-in closets. Bright afternoon sun coming through bare backyard sliders highlights every dusty baseboard edge and cabinet shelf during a buyer or landlord walkthrough.",
      "Our $325+ vacant scope covers full kitchen and bathroom detailing, range-hood filters, accessible dishwasher interiors, baseboards, door casings, switch plates, vents, light blind dusting, edge-to-edge tile and carpet vacuuming/mopping, plus wiping inside every cleared cabinet, drawer, vanity, and closet.",
      "Two-to-three-cleaner insured crews arrive with HEPA vacuums and supplies so 93720 escrow and lease deadlines finish in one coordinated window.",
      "From lakeside custom houses off Woodward Lake Drive to gated townhomes near Fort Washington and Friant, we verify empty-cabinet readiness, optional oven or carpet extras, and lockbox access upfront so nothing stalls your final inspection. Sellers closing near Shepherd Avenue and incoming families unpacking near Woodward Park elementary corridors also receive itemized electronic receipts right after our crew finishes.",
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
    photo: emptyHomeResultPhotos[4],
    contextualLinks: [
      { href: "/cleaning-services-woodward-park", label: "Woodward Park cleaning hub" },
      { href: "/cleaning-services-fresno", label: "Main Fresno cleaning hub" },
      {
        href: "/blog/same-week-move-out-deep-cleaning-fresno-clovis",
        label: "Fast-turnaround escrow & lease cleaning guide",
      },
      { href: "/blog/move-out-cleaning-cost-fresno", label: "2026 Fresno move-out pricing breakdown" },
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
      "From $165 | 5.0 Rated on Google | Liability insured, COI available on request",
    heroDescription:
      "From tree-lined custom ranch properties along Van Ness Boulevard and Fig Garden Loop to established family homes near Bullard, Palm, and Maroa, weekly, bi-weekly, and monthly visits keep Fig Garden kitchens, baths, woodwork, and hardwood floors cared for from $165.",
    localHeading:
      "Surface-safe recurring upkeep for Old Fig Garden hardwood, brick, and stone",
    local: [
      "Old Fig Garden houses rarely follow a cookie-cutter tract blueprint. Single-story ranch footprints stretch across formal living rooms, dens, sunrooms, and long bedroom wings floored in site-finished white oak, walnut parquet, brick pavers, slate entries, and custom glazed tile. Outside, mature deodar cedars, pines, and sycamores drop fine seasonal dust and pollen around thresholds and window ledges.",
      "Standard visits treat those finishes with restraint: floors are carefully HEPA-vacuumed along seams before low-moisture damp microfiber mopping so wood planks never swell, and stone counters or vintage porcelain baths are wiped without acidic or abrasive chemicals.",
      "Pricing calculates transparently from the square footage and bathrooms in active use rather than a neighborhood markup, with 20% weekly, 15% bi-weekly, and 10% monthly discounts starting on Visit #2.",
      "Long circular driveways along Van Ness Boulevard, gated side courtyards off Fig Garden Loop, and indoor dogs are noted directly on your recurring profile so every arrival feels calm, familiar, and predictable.",
    ],
    homeNotes: [
      "Site-finished oak, parquet, brick pavers, and glazed tile receive dry HEPA vacuuming followed by controlled damp mopping.",
      "Canopy dust around front entries, hearths, and reachable window sills is cleared on every recurring stop.",
      "Unused guest wings or detached pool houses can be included or excluded upfront so your flat quote matches actual rooms cleaned.",
      "Crews arrive liability insured with supplies included; $0 is charged until your cleaning finishes.",
    ],
    routePlanningNote:
      "Fig Garden sits on our core weekday and Saturday Fresno route loop with online windows opening two days out.",
    assignedReviewId: "miranda-g",
    photo: kitchenSurfacesPhoto,
    contextualLinks: [
      { href: "/cleaning-services-fig-garden", label: "Fig Garden cleaning hub" },
      { href: "/cleaning-services-fresno", label: "Main Fresno cleaning hub" },
      { href: "/deep-cleaning-fig-garden", label: "Fig Garden woodwork & bath deep cleaning" },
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
          "Smaller cottages and townhomes start at $165, while larger custom ranch houses scale upfront by bedrooms, bathrooms, and square footage. Recurring plans save 10% to 20% starting on Visit #2.",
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
      "From $235 | 5.0 Rated on Google | Liability insured, COI available on request",
    heroDescription:
      "Custom ranch estates and mid-century homes in Old Fig Garden feature paneled doors, wainscoting, built-in bookcases, louvered shutters, and vintage tiled bathrooms that deserve patient hand wiping rather than a rushed wipe-down. Deep cleaning starts at $235.",
    localHeading:
      "Hand-wiping Fig Garden architectural woodwork and scrubbing wet rooms",
    local: [
      "Where newer subdivisions have flat drywall and vinyl trim, Old Fig Garden residences along Van Ness Boulevard, Fig Garden Loop, and Bullard hold yards of custom woodwork: crown molding ledges within reach, thick baseboards, louvered shutters, fireplace mantels, dining built-ins, and solid brass or chrome hardware that collect fine tree-canopy dust.",
      "Wet rooms in Fig Garden mix original colored ceramic tile and cast-iron tubs with remodeled marble or travertine walk-in showers. Our crews scrub soap residue, grout lines, and kitchen range hoods using surface-matched non-abrasive products that protect vintage glaze and stone polish.",
      "Homeowners frequently book this $235+ reset in late spring after heavy cedar and pine pollen drops, in autumn ahead of Christmas Tree Lane holiday hosting, or as Visit #1 before bi-weekly upkeep.",
      "For homes near Fig Garden Village, along Maroa and Fruit avenues, or north toward Bullard, our crew brings clean microfiber cloths, HEPA filtration vacuums, and neutral cleaners suited to custom cabinetry and older tile.",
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
    photo: vanityDetailPhoto,
    contextualLinks: [
      { href: "/cleaning-services-fig-garden", label: "Fig Garden cleaning hub" },
      { href: "/cleaning-services-fresno", label: "Main Fresno cleaning hub" },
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
          "If contractors sanded drywall across rooms or installed new bare cabinetry, request a walkthrough-scoped post-construction final clean so fine gypsum dust gets multi-pass HEPA removal.",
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
      "From $325 | 5.0 Rated on Google | Liability insured, COI available on request",
    heroDescription:
      "Prepping an Old Fig Garden ranch residence for real-estate photography, closing escrow along Van Ness or Bullard, or turning a vacant cottage or duplex? Empty-home cleaning starts at $325 with cleared custom cabinetry, linen built-ins, drawers, and closets included.",
    localHeading:
      "Detailing vacant Fig Garden ranch layouts, built-ins, and hardwood edges",
    local: [
      "When decades of rugs and furniture leave an Old Fig Garden house, dust outlines show along oak floor borders, brick hearths, hallway linen drawers, butler pantries, and cedar closets. Sellers and estate trustees preparing for listing photos need every cupboard box, vanity drawer, window sill, baseboard, and bathroom fixture clean in natural daylight.",
      "Every $325+ Fig Garden move-in and move-out clean includes full kitchen and bath scrubbing, range-hood filters, accessible dishwasher interiors, baseboards, door casings, switch plates, vents, light blind dusting, controlled damp-mopped hardwood and tile floors, and wiped interiors of all cleared cabinets, drawers, and closets.",
      "Two-to-three-person insured crews handle sprawling single-story ranch footprints inside one confirmed window, charging $0 until completion.",
      "Realtors, estate executors, and incoming buyers across Old Fig Garden use this exact empty-home package to clear decades of shelf dust from pantries, built-in drawers, hearths, and sunrooms before stagers or moving vans pull into the driveway. Every completed turnover along Van Ness Boulevard, Maroa Avenue, and Fig Garden Loop includes an itemized digital receipt and our 24-hour return promise on the written checklist.",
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
    photo: emptyHomeResultPhotos[1],
    contextualLinks: [
      { href: "/cleaning-services-fig-garden", label: "Fig Garden cleaning hub" },
      { href: "/cleaning-services-fresno", label: "Main Fresno cleaning hub" },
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
    title: "Standard Cleaning in Tower District, CA",
    renderedTitle: "Standard Cleaning in Tower District, CA | New Star Cleaning",
    description:
      "Standard house cleaning in Fresno Tower District (93728) from $165. Weekly, bi-weekly, or monthly care for Craftsman bungalows, duplexes, and rentals.",
    heroTitle: "Standard cleaning in Tower District, Fresno",
    heroTrustLine:
      "From $165 | 5.0 Rated on Google | Liability insured, COI available on request",
    heroDescription:
      "Weekly, bi-weekly, and monthly house cleaning across Fresno's Tower District (93728) starts at $165, caring for 1920s-1940s Craftsman bungalows, Wilson Island historic homes, duplexes, and courtyard apartments with upfront flat-rate pricing.",
    localHeading:
      "Routine care for 93728 oak floors, compact kitchens, and vintage tile baths",
    local: [
      "Homes around Olive, Wishon, Echo, Fulton, Palm, Wilson Island, and Fresno High pack historic woodwork and vintage materials into cozy footprints: narrow-strip oak floors, hex and subway bathroom tile, porcelain pedestal or cabinet sinks, built-in dining buffets, and front porches exposed to lively central-city street dust.",
      "Standard recurring visits cover cleared kitchen counters, sinks, gas stovetops, range hoods, empty microwave interiors, full bathroom scrubbing, reachable furniture and fan dusting, indoor trash removal, and edge-to-edge HEPA vacuuming followed by low-moisture damp mopping that never floods old wood seams.",
      "Compact 93728 apartments, duplexes, and two-bedroom bungalows sit right near our $165 floor, and recurring schedules save 20% weekly, 15% bi-weekly, or 10% monthly starting on Visit #2 with zero contracts.",
      "For front doors opening onto a shaded Craftsman porch near Fresno High, an upstairs exterior landing off Olive Avenue, or a quiet tree-lined block in Wilson Island, crews arrive inside a 30-minute window with every vacuum and cleaner needed. Indoor cats, fenced backyard dogs, alley driveway instructions, and older skeleton-key or keypad locks are recorded on your client profile so recurring visits run smoothly.",
    ],
    homeNotes: [
      "1920s-1940s oak planks and vintage ceramic bath tile receive gentle non-scratch cleaners and controlled damp mopping.",
      "Studios, upstairs walk-up apartments, duplexes, and single-family bungalows price fairly from actual rooms and baths.",
      "Include narrow-driveway, alley, or street-permit parking notes plus courtyard gate codes when booking.",
      "All supplies and HEPA vacuums arrive with our insured local crew; $0 is billed until completion.",
    ],
    routePlanningNote:
      "93728 sits minutes from our central Fresno dispatch hub with open Monday-Saturday windows starting two days out.",
    assignedReviewId: "miranda-g",
    photo: homeResultPhotos[2],
    contextualLinks: [
      { href: "/cleaning-services-tower-district", label: "Tower District cleaning hub" },
      { href: "/cleaning-services-fresno", label: "Main Fresno cleaning hub" },
      { href: "/deep-cleaning-tower-district", label: "Tower District Craftsman deep cleaning" },
      { href: "/blog/house-cleaning-cost-fresno", label: "2026 Fresno recurring cleaning rates" },
    ],
    faqs: [
      {
        question: "Which 93728 streets and pockets are on your Tower District route?",
        answer:
          "We clean throughout 93728 and adjacent central blocks, including Olive, Wishon, Echo, Fulton, Van Ness, Palm, Wilson Island, and the Fresno High neighborhood.",
      },
      {
        question: "How much does standard cleaning cost for a 93728 bungalow or apartment?",
        answer:
          "Maintained 1-to-2-bedroom apartments, duplex units, and compact bungalows start at $165, with 10% monthly, 15% bi-weekly, or 20% weekly recurring discounts starting on Visit #2 ($165 visit floor).",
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
      "From $235 | 5.0 Rated on Google | Liability insured, COI available on request",
    heroDescription:
      "Older 93728 Craftsman and Spanish Revival homes accumulate dust along tall profiled baseboards, five-panel doors, picture rails, built-ins, and floor vents alongside heavy wear in vintage tiled baths. Deep cleaning starts at $235 upfront.",
    localHeading:
      "Hand detail for historic 93728 woodwork, floor registers, and older baths",
    local: [
      "A 1930s bungalow near Wishon, Echo, or Fresno High holds triple the trim ledges of a contemporary drywall house. Deep window sills, dining-room hutches, thick door casings, wall or floor heating grates, and ceiling fan blades trap fine urban dust, while compact kitchens and single-bath tile surrounds work overtime every day.",
      "Starting at $235, our Tower District deep clean allocates the extra hand-wiping and scrubbing hours that routine maintenance skips: baseboards, door frames, switch plates, vents, sills, cabinet faces and pulls, stove hoods, reachable grout, and under-furniture floor edges.",
      "We also keep restoration boundaries honest on 80-to-100-year-old houses: removable soap scum, grease, and grime come clean, whereas chipped porcelain enamel, rust under crazed glaze, or painted-shut hardware is age wear rather than dirt.",
      "Renters settling into a character bungalow, homeowners preparing for porch-season gatherings near Wishon and Echo, and duplex owners refreshing a lived-in unit all get an upfront flat price online before booking.",
    ],
    homeNotes: [
      "Tall Craftsman baseboards, five-panel door casings, sills, and accessible hutch shelves are wiped by hand.",
      "Vintage subway and hex tile, pedestal sinks, cast-iron tubs, and gas stoves receive focused non-scratch scrubbing.",
      "Optional add-ons: inside oven (+$45), empty fridge (+$35), reachable interior window glass/tracks (+$6-$9), carpet (+$60/rm).",
      "Age-related porcelain wear, failing old caulk, or stained grout is treated gently without false restoration promises.",
    ],
    routePlanningNote:
      "Enter 93728 with the price estimator on this page to view your flat rate and reserve a Monday-Saturday window with $0 charged today. Free cancel or reschedule up to 24 hours before (50% after).",
    assignedReviewId: "miranda-g",
    photo: bathroomResultPhotos[2],
    contextualLinks: [
      { href: "/cleaning-services-tower-district", label: "Tower District cleaning hub" },
      { href: "/cleaning-services-fresno", label: "Main Fresno cleaning hub" },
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
    title: "Move-Out Cleaning in Tower District, CA",
    renderedTitle: "Move-Out Cleaning in Tower District, CA | New Star Cleaning",
    description:
      "Empty-unit move-out and move-in cleaning in Fresno Tower District (93728) from $325. Bungalow, duplex, and apartment turns with cabinets included.",
    heroTitle: "Move-out cleaning in Tower District, Fresno",
    heroTrustLine:
      "From $325 | 5.0 Rated on Google | Liability insured, COI available on request",
    heroDescription:
      "Turning keys in on a 93728 courtyard apartment, flipping a duplex or carriage unit near Olive or Wishon between tenants, or prepping a vacant Craftsman bungalow? Empty-unit cleaning starts at $325 with cleared cupboards, drawers, and closets included.",
    localHeading:
      "Fast, written-scope rental turnovers for 93728 apartments, duplexes, and bungalows",
    local: [
      "Rental handoffs in 93728 move on tight weekend and end-of-month schedules across studio walk-ups, back-alley carriage houses, fourplexes, and historic single-family rentals. Landlords and incoming tenants inspect built-in hallway linen drawers, deep kitchen cupboards, medicine cabinets, gas stove drip pans, tiled tub surrounds, and narrow oak floors.",
      "Starting at $325 for empty units in normal lived-in condition, our move-out clean includes wiping inside all cleared kitchen cupboards, drawers, bathroom vanities, medicine cabinets, and closets alongside full kitchen and bath sanitizing, baseboards, door frames, vents, light blind dusting, and edge-to-edge floor care.",
      "Tenants and small-plex owners can tack on inside-oven (+$45) and empty-refrigerator (+$35) cleaning upfront to match standard 93728 lease sheets with zero surprise day-of bills.",
      "From compact studio courtyard units near Fulton and Palm to two-story historic rentals near McKinley and Wilson Island, clear alley or curbside parking instructions and active utilities let our team turn the unit in a single afternoon. Tenants turning in keys and duplex owners preparing for new lease signings receive a timestamped receipt once the empty-unit inspection is done.",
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
    photo: emptyHomeResultPhotos[3],
    contextualLinks: [
      { href: "/cleaning-services-tower-district", label: "Tower District cleaning hub" },
      { href: "/cleaning-services-fresno", label: "Main Fresno cleaning hub" },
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
