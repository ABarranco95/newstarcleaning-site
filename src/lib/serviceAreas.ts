import type { RealWorkPhoto } from "@/lib/realWorkPhotos";

export interface ServiceAreaTierRow {
  tier: string;
  floor: string;
  summary: string;
  href: string;
  ctaLabel: string;
}

export interface ServiceAreaInlineAnchor {
  before: string;
  anchor: string;
  after: string;
}

export interface ServiceAreaCorridorGuide {
  heading: string;
  detail: string;
}

export interface ServiceAreaHeadings {
  neighborhoodsList: string;
  homeProfiles: string;
  commonJobs: string;
  corridors: string;
  tiers: string;
  checklistLink: string;
  pricing: string;
  results: string;
  workLink: string;
  feedback: string;
  guides: string;
  nearby: string;
  faq: string;
  closingKicker: string;
  closingHeading: string;
  secondaryCta: string;
}

export interface ServiceArea {
  slug: string;
  name: string;
  county: string;
  areaType: string;
  isPrimary: boolean;
  h1: string;
  description: string;
  servedZips: string[];
  neighborhoods: string[];
  nearbyAreas: string[];
  routeDispatchHeading: string;
  routeDispatchParagraphs: string[];
  localCorridorGuides: ServiceAreaCorridorGuide[];
  headings: ServiceAreaHeadings;
  neighborhoodNotes?: { title: string; body: string }[];
  planCards?: { title: string; body: string; photo: RealWorkPhoto }[];
  localContent: string;
  localProof: string;
  localProofParts?: ServiceAreaInlineAnchor;
  homeProfiles: string[];
  commonJobs: string[];
  bookingNote: string;
  ssrTierRows: ServiceAreaTierRow[];
  contextualBodyLinks: { href: string; label: string }[];
  serviceDetails?: {
    standard?: string;
    deep: string;
    move: string;
  };
  faqs: { question: string; answer: string }[];
  guideLinks?: { href: string; label: string }[];
}

export function getServiceAreaSchema(area: Pick<ServiceArea, "slug" | "name">) {
  if (["fig-garden", "north-fresno", "tower-district", "woodward-park"].includes(area.slug)) {
    return {
      "@type": "Place",
      name: area.name,
      containedInPlace: { "@type": "City", name: "Fresno", addressRegion: "CA" },
    };
  }
  return { "@type": "City", name: area.name, addressRegion: "CA" };
}

export const serviceAreas: ServiceArea[] = [
  {
    slug: "fresno",
    name: "Fresno",
    county: "Fresno County",
    areaType: "Home base",
    isPrimary: true,
    h1: "House cleaning services in Fresno, CA",
    description:
      "Locally owned in Fresno, New Star Cleaning handles recurring upkeep (from $165), buildup deep resets (from $235), and empty-home move-outs (from $325) with exact flat-rate totals shown before you book.",
    servedZips: ["93711", "93720", "93727", "93728", "93730"],
    neighborhoods: [
      "North Fresno",
      "Woodward Park",
      "Old Fig Garden",
      "Bullard & Palm Bluffs",
      "Copper River",
      "Sunnyside",
      "Tower District",
      "Central Fresno",
    ],
    nearbyAreas: ["North Fresno", "Woodward Park", "Fig Garden", "Tower District", "Clovis", "Madera"],
    routeDispatchHeading: "How Fresno housing stock and water conditions shape the job",
    routeDispatchParagraphs: [
      "Fresno properties span a century of residential building styles, and no single timed routine fits all of them. North along Friant Road, Champlain, Perrin, and Copper River (93720 and 93730), crews work through 2,400-to-4,000-square-foot two-story homes where frameless walk-in showers collect municipal hard-water mineral spotting and wide tile or vinyl plank floors connect open kitchens to family rooms. Across Bullard, Palm Bluffs, Van Ness Extension (93711), and Old Fig Garden, mature redwoods and cedars shed fine outdoor dust onto deep window sills, louvered shutters, site-finished oak floors, and natural stone baths.",
      "South toward the Tower District (93728) and east into Sunnyside (93727), jobs shift between 1920s Craftsman bungalows with original hex tile and built-in hutches, multi-unit duplex turnovers, and sprawling ranch estates near Sunnyside Country Club. Because Fresno is our dispatch base, two-to-three-cleaner teams run Monday through Saturday routes across every side of town, bringing commercial HEPA vacuums, microfiber systems, and surface-appropriate cleaning agents.",
    ],
    headings: {
      neighborhoodsList: "Active Fresno zones on daily loops",
      homeProfiles: "Residential layouts we dispatch for in Fresno",
      commonJobs: "Frequent Fresno booking types",
      corridors: "Fresno corridors, water minerals, and finish care",
      tiers: "Published Fresno flat-rate service tiers",
      checklistLink: "Inspect the 45-point checklist",
      pricing: "How Fresno flat totals and arrival windows lock in",
      results: "Completed Fresno cleaning transformations",
      workLink: "Browse all before and after photos",
      feedback: "Google review from a Fresno client",
      guides: "Fresno service routes and pricing guides",
      nearby: "Connected city and neighborhood hubs",
      faq: "Common Fresno house cleaning questions",
      closingKicker: "Fresno dispatch | $0 due at booking",
      closingHeading: "Reserve your Fresno arrival window",
      secondaryCta: "Jump to Fresno calculator",
    },
    localCorridorGuides: [
      {
        heading: "Woodward Park, Champlain, and Copper River routes (93720 and 93730)",
        detail:
          "North-side Fresno residences along Friant Road, Shepherd Avenue, Champlain, and Copper River Ranch frequently run 2,600 to 4,200 square feet with vaulted entries, open stair spindles, dual-sink primary suites, and oversized kitchen islands. Municipal hard water leaves stubborn white spotting on frameless shower enclosures and dark chrome fixtures within weeks of heavy daily use. Dispatching multi-cleaner teams keeps upstairs bedrooms, carpeted landings, downstairs porcelain plank, and multi-bath resets moving together inside one confirmed arrival window rather than stretching into the evening. Families in 93720 and 93730 commonly pair an initial $235+ deep clean with bi-weekly maintenance so kitchen grease, window sill grit, and shower buildup never stack back up.",
      },
      {
        heading: "Bullard, Palm Bluffs, Van Ness Extension, and Old Fig Garden (93711)",
        detail:
          "West of Blackstone toward Bullard, Palm Bluffs, Van Ness Extension, and Old Fig Garden, residential layouts shift to sprawling single-story ranches and custom bluff estates shaded by mature cedars, redwoods, and sycamores. Spring pollen and summer dry needle drop drift across porch thresholds, brick hearths, wood plantation shutters, and deep window casings. Our Fresno crews dry-vacuum floor seams first and switch to low-moisture neutral microfiber pads on site-finished white oak, travertine, and slate so natural stone stays unetched and wood planks never cup. Flagging waxed hardwood, unsealed marble counters, or detached casitas when booking lets our dispatch lead pack the matching stone-safe sprays and assign accurate labor hours upfront.",
      },
      {
        heading: "Sunnyside (93727), Tower District (93728), and Central Fresno turnovers",
        detail:
          "Southeast around Sunnyside Country Club, Kings Canyon, and Ventura St corridors alongside central blocks in the Tower District and Fresno High, our dispatch desk balances larger ranch properties with historic 1920s bungalows, duplexes, and courtyard walk-ups. Older kitchens and vintage subway-tile baths need hand-wiped degreasing and non-abrasive scrubbing rather than gritty powders. Sharing alley garage notes, shared driveway parking, or realtor lockbox details when booking lets our crews unload quickly and finish before escrow walkthroughs. Landlords and sellers across 93727 and 93728 rely on our vacant $325+ move-out tier because cleared kitchen cabinets, drawers, and closets come included automatically without hidden room surcharges.",
      },
    ],
    localContent:
      "Pricing a Fresno visit starts with bedrooms, full and half bathrooms, square footage, and current surface condition rather than an open hourly clock. Homes up to 3,499 square feet calculate instantly online; properties at 3,500 square feet and above on deep or vacant cleans get a quick photo check so crew hours and your flat total lock in before arrival.",
    localProof:
      "Hundreds of happy clients across Fresno book New Star Cleaning for weekly (20% off Visit #2+), bi-weekly (15% off Visit #2+), and monthly (10% off Visit #2+) upkeep, standalone seasonal deep cleans, and deadline-driven escrow or lease turnovers. Nothing is charged today when reserving online; a temporary card hold runs within 24 hours of arrival and captures only after work finishes. Free cancel or reschedule up to 24 hours before (50% after).",
    homeProfiles: [
      "Two-story family houses and gated golf-course homes in Woodward Park and Copper River (93720, 93730)",
      "Custom ranch estates with hardwood, travertine, and shutters in Old Fig Garden and Palm Bluffs (93711)",
      "Historic 1920s-1940s bungalows, courtyard apartments, and duplexes in Tower District (93728) and Sunnyside (93727)",
    ],
    commonJobs: [
      "Weekly, bi-weekly, and monthly recurring house cleaning from $165",
      "First-visit and seasonal deep cleaning resets from $235",
      "Vacant escrow and apartment move-in or move-out turnovers from $325",
    ],
    bookingNote:
      "Open Monday-Saturday arrival windows start two days out across Fresno. Free cancel or reschedule up to 24 hours before (50% after).",
    ssrTierRows: [
      {
        tier: "Standard cleaning",
        floor: "From $165",
        summary:
          "Maintained Fresno kitchens, bathrooms, reachable dusting, and vacuumed/mopped floors; save 10% to 20% starting Visit #2.",
        href: "/standard-cleaning-fresno",
        ctaLabel: "Standard cleaning in Fresno",
      },
      {
        tier: "Deep cleaning",
        floor: "From $235",
        summary:
          "Adds shower glass and grout scrubbing plus hand-wiped baseboards, door frames, switch plates, return vents, and ceiling fans.",
        href: "/deep-cleaning-fresno",
        ctaLabel: "Deep cleaning in Fresno",
      },
      {
        tier: "Move-in / move-out",
        floor: "From $325",
        summary:
          "Full vacant-home clean including wiped interiors of cleared kitchen cabinets, bathroom vanities, drawers, and closets.",
        href: "/move-out-cleaning-fresno",
        ctaLabel: "Move-out cleaning in Fresno",
      },
    ],
    contextualBodyLinks: [
      { href: "/standard-cleaning-woodward-park", label: "Standard cleaning in Woodward Park" },
      { href: "/deep-cleaning-fig-garden", label: "Deep cleaning in Fig Garden" },
      { href: "/move-out-cleaning-tower-district", label: "Move-out cleaning in Tower District" },
      { href: "/deep-cleaning-north-fresno", label: "Deep cleaning in North Fresno" },
      { href: "/blog/house-cleaning-cost-fresno", label: "2026 Fresno house cleaning cost guide" },
      { href: "/services/commercial-cleaning", label: "Month-to-month Fresno office cleaning" },
    ],
    faqs: [
      {
        question: "Which Fresno neighborhoods and ZIP codes are on your daily schedule?",
        answer:
          "Daily crews cover Woodward Park (93720), Copper River and Fort Washington (93730), Bullard, Palm Bluffs, and Van Ness Extension (93711), Old Fig Garden, Sunnyside (93727), Tower District (93728), and adjacent central Fresno blocks.",
      },
      {
        question: "How are Fresno house cleaning quotes calculated before booking?",
        answer:
          "Rates calculate from bedroom count, full and half bathrooms, square footage, and interior buildup starting at $165 for standard upkeep, $235 for deep cleaning, and $325 for vacant move-outs. Inside-oven (+$45) and inside-refrigerator (+$35) add-ons are itemized before you confirm.",
      },
      {
        question: "When does New Star Cleaning charge my card on file?",
        answer:
          "You pay $0 today when reserving your window. Roughly 24 hours before arrival we place a temporary authorization hold for your confirmed total, and payment captures only after the crew finishes cleaning. Free cancel or reschedule up to 24 hours before (50% after).",
      },
      {
        question: "Do your Fresno cleaners bring supplies and carry liability insurance?",
        answer:
          "Yes. Every crew brings vacuums, microfiber cloths, and surface-appropriate products, and New Star Cleaning is liability insured with a certificate of insurance (COI) available on request.",
      },
      {
        question: "How do recurring Fresno discounts apply after the first visit?",
        answer:
          "Your first visit establishes the baseline condition at regular flat-rate pricing, and starting on Visit #2 you automatically save 20% on weekly plans, 15% on bi-weekly plans, or 10% on monthly plans while respecting the $165 visit floor.",
      },
      {
        question: "What happens if an item on our Fresno cleaning checklist gets missed?",
        answer:
          "Tell us within 24 hours of the completed appointment and we send a team member back to make that agreed task right at no extra charge.",
      },
    ],
    guideLinks: [
      { href: "/blog/house-cleaning-cost-fresno", label: "2026 Fresno house cleaning cost guide" },
      { href: "/blog/house-cleaning-sunnyside-tarpey-village-fresno", label: "Sunnyside & Tarpey Village cleaning guide (93727)" },
      { href: "/blog/house-cleaning-copper-river-fort-washington-fresno", label: "Copper River & Fort Washington cleaning guide" },
      { href: "/blog/molly-maid-merry-maids-alternative-fresno-clovis", label: "Franchise maid chains vs. local Fresno cleaners" },
    ],
  },
  {
    slug: "clovis",
    name: "Clovis",
    county: "Fresno County",
    areaType: "Core route",
    isPrimary: true,
    h1: "House cleaning services in Clovis, CA",
    description:
      "Clovis homeowners across 93611, 93612, and 93619 book New Star Cleaning for recurring family-home upkeep (from $165), post-builder and hard-water deep cleans (from $235), and vacant escrow turnovers (from $325).",
    servedZips: ["93611", "93612", "93619"],
    neighborhoods: [
      "Old Town Clovis",
      "Harlan Ranch",
      "Loma Vista",
      "Heritage Grove",
      "Quail Lake",
      "Clovis North",
      "Clovis East",
      "Tarpey Village",
    ],
    nearbyAreas: ["Fresno", "Woodward Park", "North Fresno", "Madera"],
    routeDispatchHeading: "Cleaning newer Clovis master-planned floor plans vs Old Town homes",
    routeDispatchParagraphs: [
      "Clovis routes split between high-square-footage master-planned subdivisions in 93619 and 93611 and older character properties around 93612. East along Highway 168 in Harlan Ranch, Loma Vista, Heritage Grove, Clovis North, and gated Quail Lake, two-story residences feature continuous porcelain plank or LVP downstairs, expansive quartz waterfall islands, five-burner gas cooktops, and three or four bathrooms. Ongoing foothill grading and nearby homebuilding push fine pale dust onto white five-inch baseboards, window tracks, stair banisters, and ceiling return grilles every week.",
      "Closer to Pollasky Avenue, Clovis Avenue, Old Town Clovis, and unincorporated Tarpey Village (93612), crews encounter mature shade trees, single-story ranch floor plans, textured ceramic grout, and paneled wood doors that call for hand wiping instead of a wide flat mop alone. Our Clovis teams run Monday through Saturday routes with zero travel surcharges, bringing neutral stone-safe sprays, HEPA filtration vacuums, and clean color-coded cloths to every house.",
    ],
    headings: {
      neighborhoodsList: "Clovis subdivisions and districts we serve",
      homeProfiles: "Clovis home styles on our daily calendar",
      commonJobs: "Popular Clovis residential appointments",
      corridors: "Clovis neighborhoods, tract dust, and floor care",
      tiers: "Clovis upfront residential tiers",
      checklistLink: "View full 45-point checklist",
      pricing: "How Clovis flat-rate quotes and schedules work",
      results: "Recent Clovis before and after work",
      workLink: "Explore our photo gallery",
      feedback: "Verified review from a homeowner",
      guides: "Clovis service pages and local articles",
      nearby: "Surrounding Valley cleaning routes",
      faq: "Clovis house cleaning FAQs",
      closingKicker: "Clovis daily loops | Pay after work finishes",
      closingHeading: "Schedule your Clovis home cleaning",
      secondaryCta: "Open Clovis price estimator",
    },
    localCorridorGuides: [
      {
        heading: "Harlan Ranch, Loma Vista, and Heritage Grove new builds (93619 and 93611)",
        detail:
          "Active earthmoving east of Temperance and along Shepherd and Ashlan sends fine pale silt across Harlan Ranch, Loma Vista, and Heritage Grove streets all summer. Inside newer two-story Clovis tracts, that gypsum and grading dust collects in tall five-inch baseboards, sliding glass tracks, stair stringers, and ceiling return grilles. Our deep and empty-home move-in cleans pair dry HEPA vacuuming with hand-wiped trim passes before damp mopping wide porcelain plank and quartz waterfall counters, clearing builder grit without scratching matte cabinet finishes. Many 93619 buyers schedule an empty-home clean right after builder orientation so boxes unpack into dust-free pantries and bedrooms.",
      },
      {
        heading: "Quail Lake, Clovis North, and Clovis East gated and family streets",
        detail:
          "Homeowners around Quail Lake, Clovis North, and Clovis East typically juggle busy school schedules, multi-bath upstairs wings, stainless five-burner ranges, and indoor-outdoor family rooms opening onto covered patios. Weekly and bi-weekly routes keep kitchen islands, glass backsplashes, primary shower enclosures, and high-traffic tile entries caught up before soap film and mineral spotting harden. Save your Quail Lake guardhouse call-in name, keypad entry code, or pet notes on your booking profile so crews clear the gate smoothly inside your 30-minute window. Sending a two-cleaner team handles both stories steadily without disrupting work-from-home offices.",
      },
      {
        heading: "Old Town Clovis, Pollasky Avenue, and Tarpey Village lots (93612)",
        detail:
          "Around Pollasky Avenue, Clovis Avenue, and unincorporated Tarpey Village, older cottages, townhomes, and single-story ranch properties sit under mature shade trees with textured ceramic grout, paneled interior doors, and original wood cabinets. Those rooms call for slower detail wiping on trim edges, switch plates, and window sills rather than speed-mopping open hallways. For rental exits or pre-listing turnovers in 93612, our vacant $325+ move-out tier wipes cleared pantry shelves, drawers, vanities, and closets, while inside-oven ($45) and inside-refrigerator ($35) work can be added individually when needed.",
      },
    ],
    localContent:
      "Your Clovis flat rate locks in online from actual square footage, bedrooms, bathrooms, and condition before we put a crew on the schedule. Recurring weekly (20% off), bi-weekly (15% off), and monthly (10% off) discounts start on Visit #2 while respecting the $165 visit minimum.",
    localProof:
      "From brand-new builder handoffs in Loma Vista to long-time family homes near Old Town Clovis, hundreds of happy clients book our Fresno house cleaners on daily Clovis routes with our written 45-point checklist, $0 due at booking, and 24-hour make-it-right return on agreed tasks. Free cancel or reschedule up to 24 hours before (50% after).",
    localProofParts: {
      before:
        "From brand-new builder handoffs in Loma Vista to long-time family homes near Old Town Clovis, hundreds of happy clients book our ",
      anchor: "Fresno house cleaners",
      after:
        " on daily Clovis routes with our written 45-point checklist, $0 due at booking, and 24-hour make-it-right return on agreed tasks. Free cancel or reschedule up to 24 hours before (50% after).",
    },
    homeProfiles: [
      "Open-concept two-story family homes in Harlan Ranch, Loma Vista, and Heritage Grove (93619, 93611)",
      "Gated lakefront and custom residences in Quail Lake and Clovis North",
      "Established cottages, townhomes, and ranch lots around Old Town Clovis and Tarpey Village (93612)",
    ],
    commonJobs: [
      "Bi-weekly and weekly family-home floor, island, and bathroom maintenance ($165+)",
      "Post-builder drywall dust and hard-water glass deep resets ($235+)",
      "Pre-closing escrow and HOA rental move-in or move-out cleans ($325+)",
    ],
    bookingNote:
      "Select an open Mon-Sat Clovis arrival window online starting two days out. Include Quail Lake or HOA gate instructions when booking.",
    ssrTierRows: [
      {
        tier: "Standard cleaning",
        floor: "From $165",
        summary:
          "Weekly, bi-weekly, or monthly upkeep for Clovis island kitchens, bathrooms, dusting, and continuous tile or LVP floors.",
        href: "/standard-cleaning-clovis",
        ctaLabel: "Standard cleaning in Clovis",
      },
      {
        tier: "Deep cleaning",
        floor: "From $235",
        summary:
          "Clears new-build tract dust and mineral shower scale across baseboards, vents, fans, door casings, and multi-bath layouts.",
        href: "/deep-cleaning-clovis",
        ctaLabel: "Deep cleaning in Clovis",
      },
      {
        tier: "Move-in / move-out",
        floor: "From $325",
        summary:
          "Vacant Clovis home and rental turnovers with cleared kitchen cabinets, pantry shelves, drawers, and closets wiped inside.",
        href: "/move-out-cleaning-clovis",
        ctaLabel: "Move-out cleaning in Clovis",
      },
    ],
    contextualBodyLinks: [
      { href: "/standard-cleaning-clovis", label: "Recurring standard cleaning in Clovis" },
      { href: "/deep-cleaning-clovis", label: "Deep house cleaning in Clovis" },
      { href: "/move-out-cleaning-clovis", label: "Move-out cleaning in Clovis" },
      { href: "/blog/house-cleaning-cost-clovis", label: "2026 Clovis house cleaning price guide" },
      { href: "/blog/house-cleaning-harlan-ranch-loma-vista-clovis", label: "Harlan Ranch & Loma Vista 93619 guide" },
    ],
    faqs: [
      {
        question: "Which Clovis ZIP codes and gated communities do your crews cover?",
        answer:
          "We serve every neighborhood in 93611, 93612, and 93619, including Old Town Clovis, Harlan Ranch, Loma Vista, Heritage Grove, Clovis North, Clovis East, Tarpey Village, and gated Quail Lake.",
      },
      {
        question: "Should a brand-new build in Loma Vista or Heritage Grove book standard or deep cleaning first?",
        answer:
          "Book a $325+ vacant move-in clean before movers unload if the home is empty, or a $235+ deep clean if furniture is already inside. Builder rough cleanups leave fine gypsum dust in return vents, window tracks, and tall baseboards that needs a dry-capture and hand-wipe pass before standard upkeep begins.",
      },
      {
        question: "Are recurring Clovis house cleaning schedules tied to a contract?",
        answer:
          "No. Residential recurring service is cleaning to cleaning with zero long-term contracts. You save 10% monthly, 15% bi-weekly, or 20% weekly starting on Visit #2, and cancellation is free until 24 hours before your arrival window.",
      },
      {
        question: "Do you also clean professional suites and clinics in Clovis?",
        answer:
          "Yes. We provide walkthrough-scoped office, dental, and clinic cleaning along Herndon, Temperance, and Clovis Avenue on month-to-month, no long contracts terms, with liability insurance and COI available on request.",
      },
      {
        question: "How do Clovis crews handle vinyl plank floors and quartz kitchen islands?",
        answer:
          "Crews dry-vacuum grit off LVP seams first, damp-mop with neutral residue-free cleaner so planks never look streaky, and wipe quartz waterfall counters without abrasive pads or harsh bleach sprays.",
      },
      {
        question: "Can I add inside oven or interior refrigerator cleaning to a Clovis visit?",
        answer:
          "Yes. Inside-oven cleaning ($45) and empty refrigerator interior cleaning ($35) can be toggled directly in the price calculator so your updated flat total locks before arrival.",
      },
    ],
    guideLinks: [
      { href: "/blog/house-cleaning-cost-clovis", label: "2026 Clovis house cleaning price guide" },
      { href: "/blog/house-cleaning-harlan-ranch-loma-vista-clovis", label: "Harlan Ranch, Loma Vista & Quail Lake guide (93619)" },
      { href: "/blog/house-cleaning-sunnyside-tarpey-village-fresno", label: "Tarpey Village & Sunnyside cleaning guide" },
      { href: "/blog/same-week-move-out-deep-cleaning-fresno-clovis", label: "Same-week move-out & deep cleaning in Clovis" },
    ],
  },
  {
    slug: "madera",
    name: "Madera",
    county: "Madera County",
    areaType: "Corridor route",
    isPrimary: true,
    h1: "House cleaning services in Madera, CA",
    description:
      "Serving Madera County across 93636 and 93637, New Star Cleaning runs scheduled routes into Tesoro Viejo, Riverstone, Madera Ranchos, Rolling Hills, Parkwood, and Downtown Madera from $165.",
    servedZips: ["93636", "93637"],
    neighborhoods: [
      "Tesoro Viejo",
      "Riverstone",
      "Madera Ranchos",
      "Bonadelle Ranchos",
      "Rolling Hills",
      "Parkwood",
      "Downtown Madera",
      "West Madera",
    ],
    nearbyAreas: ["Fresno", "North Fresno", "Woodward Park", "Clovis"],
    routeDispatchHeading: "Highway 41 and Avenue 12 corridor batching vs 93637 Madera routes",
    routeDispatchParagraphs: [
      "Madera County encompasses three distinct residential environments, and our dispatch desk plans crew hours around each one. Just north of the San Joaquin River off Highway 41 and Avenue 12 in 93636, master-planned villages in Riverstone and Tesoro Viejo feature contemporary two-story layouts with textured LVP flooring, matte-black or brushed-brass plumbing trim, waterfall quartz counters, and plantation shutters exposed to active construction dust.",
      "East and west along Avenue 12 through Madera Ranchos, Bonadelle Ranchos, and Rolling Hills (93636), single-story ranch homes sit on half-acre to two-acre parcels where orchard dust, indoor-outdoor pets, and mineral-heavy well or district water test shower glass and entry tile. Farther northwest in 93637 around Parkwood, Central Madera, and Downtown Madera, single-family houses and rentals book grouped route windows for recurring care, seasonal deep scrubs, and vacant turnovers.",
    ],
    headings: {
      neighborhoodsList: "Madera County communities on our calendar",
      homeProfiles: "Madera property styles we clean regularly",
      commonJobs: "Typical Madera County service bookings",
      corridors: "Hwy 41 villages, ranch parcels, and 93637 blocks",
      tiers: "Madera flat-rate tiers with zero trip fees",
      checklistLink: "Review our 45-point checklist",
      pricing: "Corridor batching and upfront Madera pricing",
      results: "Before and after proof from local jobs",
      workLink: "See full results gallery",
      feedback: "Customer feedback on our deep work",
      guides: "Madera cleaning routes and local guides",
      nearby: "Adjacent Fresno and Clovis coverage",
      faq: "Questions from Madera homeowners",
      closingKicker: "93636 & 93637 routes | Zero mileage fees",
      closingHeading: "Lock in your Madera cleaning slot",
      secondaryCta: "Check Madera calculator",
    },
    localCorridorGuides: [
      {
        heading: "Tesoro Viejo and Riverstone new-construction villages (93636)",
        detail:
          "Crossing the San Joaquin River on Highway 41 into Riverstone and Tesoro Viejo brings crews straight into fast-growing villages where neighboring phase grading kicks fine dust across porches and window screens. Newly delivered kitchens hold chalky cabinet grit inside drawer glides, butler pantries, and overhead shelving alongside matte-black or brushed-brass plumbing trim that spots easily under harsh sprays. Booking a $325+ empty move-in clean before movers unload or a $235+ deep clean after move-in resets every baseboard, register, and textured vinyl plank floor cleanly. Because 93636 connects directly onto our North Fresno corridor, multiple weekday and Saturday windows stay open each week.",
      },
      {
        heading: "Madera Ranchos, Bonadelle Ranchos, and Rolling Hills acreage (93636)",
        detail:
          "Along Avenue 12 and Road 36 through Madera Ranchos, Bonadelle Ranchos, and Rolling Hills, half-acre to two-acre ranch homes experience seasonal orchard harvest dust, active outdoor pets, and mineral-rich private well or local district water. Shower glass, fiberglass surrounds, and porcelain tile grout accumulate chalky scale faster than urban tract baths. Our crews bring commercial HEPA vacuums for heavy pet hair along floor edges and dedicate real deep-clean scrubbing time to mineral buildup while being upfront whenever older glass shows permanent etching. Recurring bi-weekly visits keep entry tile, dog hair, and bath fixtures manageable year-round.",
      },
      {
        heading: "Parkwood, Central Madera, and Downtown Madera route days (93637)",
        detail:
          "Northwest in 93637 across Parkwood, West Madera, Central Madera, and Downtown Madera, we group residential maintenance, seasonal deep cleans, and vacant landlord turnovers onto planned Madera dispatch blocks. Batching 93637 appointments eliminates mileage surcharges so homeowners and property managers pay the exact same $165 standard, $235 deep, and $325 vacant move-out rate card used across Fresno and Clovis. For fixed closing dates or end-of-month lease inspections, booking four to seven days ahead locks your preferred morning or afternoon window, with inside-oven ($45) and inside-refrigerator ($35) add-ons priced upfront.",
      },
    ],
    localContent:
      "Because Madera crews dispatch from our Fresno base, 93636 Highway 41 stops connect directly onto North Fresno loops multiple days a week, while 93637 appointments confirm against scheduled Madera route days. Every Madera quote uses our published $165 / $235 / $325 floors with zero mileage fees.",
    localProof:
      "Homeowners in Riverstone, Tesoro Viejo, Madera Ranchos, and 93637 see their exact price before booking, pay $0 upfront to reserve, and get a 2-to-3-cleaner team of insured Fresno house cleaners who bring commercial HEPA vacuums and supplies. Free cancel or reschedule up to 24 hours before (50% after).",
    localProofParts: {
      before:
        "Homeowners in Riverstone, Tesoro Viejo, Madera Ranchos, and 93637 see their exact price before booking, pay $0 upfront to reserve, and get a 2-to-3-cleaner team of insured ",
      anchor: "Fresno house cleaners",
      after: " who bring commercial HEPA vacuums and supplies. Free cancel or reschedule up to 24 hours before (50% after).",
    },
    homeProfiles: [
      "Master-planned new builds in Tesoro Viejo and Riverstone (93636) along Hwy 41 and Ave 12",
      "Half-acre to two-acre ranch houses in Madera Ranchos, Bonadelle Ranchos, and Rolling Hills (93636)",
      "Established single-family homes, townhomes, and rental turnovers in Parkwood and Downtown Madera (93637)",
    ],
    commonJobs: [
      "Recurring weekly and bi-weekly upkeep along the 93636 Hwy 41 corridor ($165+)",
      "Well-water shower scale, agricultural dust, and builder-dust deep cleans ($235+)",
      "Vacant new-construction move-ins and 93637 rental move-out turnovers ($325+)",
    ],
    bookingNote:
      "Share your Madera address (93636 or 93637) in the calculator to check instant pricing and planned route days, or text (559) 785-2822 with a fixed escrow handoff date. We confirm the available window before booking.",
    ssrTierRows: [
      {
        tier: "Standard cleaning",
        floor: "From $165",
        summary:
          "Planned-route weekly, bi-weekly, and monthly upkeep for 93636 and 93637 kitchens, baths, dusting, and hard floors.",
        href: "/standard-cleaning-madera",
        ctaLabel: "Standard cleaning in Madera",
      },
      {
        tier: "Deep cleaning",
        floor: "From $235",
        summary:
          "Removes Riverstone/Tesoro builder dust and Madera Ranchos hard-water shower mineral buildup, baseboards, and vents.",
        href: "/deep-cleaning-madera",
        ctaLabel: "Deep cleaning in Madera",
      },
      {
        tier: "Move-in / move-out",
        floor: "From $325",
        summary:
          "Empty-home closing and lease turnovers with cleared kitchen cabinets, vanity drawers, and closet shelves wiped inside.",
        href: "/move-out-cleaning-madera",
        ctaLabel: "Move-out cleaning in Madera",
      },
    ],
    contextualBodyLinks: [
      { href: "/standard-cleaning-madera", label: "Standard cleaning in Madera" },
      { href: "/deep-cleaning-madera", label: "Deep cleaning in Madera" },
      { href: "/move-out-cleaning-madera", label: "Move-out cleaning in Madera" },
      { href: "/blog/house-cleaning-tesoro-viejo-riverstone-madera", label: "Tesoro Viejo & Riverstone 93636 pricing guide" },
      { href: "/blog/house-cleaning-madera-ranchos-bonadelle-ranchos", label: "Madera Ranchos & Rolling Hills 93636 guide" },
    ],
    faqs: [
      {
        question: "Do Tesoro Viejo, Riverstone, or Madera Ranchos homes pay an out-of-town trip fee?",
        answer:
          "No. Both 93636 and 93637 sit inside our published service map with zero travel surcharges. Standard upkeep starts at $165, deep cleaning at $235, and vacant move-in or move-out cleaning at $325.",
      },
      {
        question: "How does route scheduling differ between 93636 (Hwy 41) and 93637 (Downtown Madera)?",
        answer:
          "93636 communities sit ten minutes north of our Woodward Park and Copper River loops, so multiple weekday and Saturday windows open each week. 93637 addresses group onto planned Madera route days, making recurring plans or booking several days ahead ideal.",
      },
      {
        question: "Can a deep clean clear hard-water mineral scale in Madera Ranchos showers?",
        answer:
          "Our $235+ deep clean budgets real scrubbing time for soap scum and mineral deposits on glass and tile. Where years of untreated well water have permanently etched the glass surface, we point out permanent wear honestly before starting.",
      },
      {
        question: "Should we book move-in cleaning before movers arrive at a new Riverstone house?",
        answer:
          "Yes. Scheduling a $325+ vacant move-in clean after builder sign-off and before boxes arrive lets our team vacuum construction grit out of cabinet boxes, drawers, window tracks, and closet shelves while every room is wide open.",
      },
      {
        question: "How do you clean matte-black fixtures and plantation shutters in Tesoro Viejo?",
        answer:
          "Crews dry-dust shutter slats with microfiber wands first and wipe matte-black or brushed-brass faucets using gentle neutral sprays rather than harsh descalers that can spot powder-coated hardware.",
      },
      {
        question: "Can Madera Ranchos homes with multiple pets get regular bi-weekly floor care?",
        answer:
          "Yes. Commercial HEPA vacuums pull pet hair from baseboards, rugs, and tile grout edges before damp mopping, and bi-weekly plans automatically save 15% starting on Visit #2.",
      },
    ],
    guideLinks: [
      { href: "/blog/house-cleaning-tesoro-viejo-riverstone-madera", label: "Tesoro Viejo & Riverstone 93636 pricing guide" },
      { href: "/blog/house-cleaning-madera-ranchos-bonadelle-ranchos", label: "Madera Ranchos & Rolling Hills 93636 guide" },
      { href: "/blog/same-week-move-out-deep-cleaning-fresno-clovis", label: "Same-week move-out & deep cleaning guide" },
    ],
  },
  {
    slug: "north-fresno",
    name: "North Fresno",
    county: "Fresno County",
    areaType: "Fresno neighborhood",
    isPrimary: false,
    h1: "House cleaning services in North Fresno, CA",
    description:
      "North Fresno crews run daily routes across 93720, 93730, and 93711, serving Copper River, Alicante, Fort Washington, Bullard, Palm Bluffs, Van Ness Extension, and River Park from $165.",
    servedZips: ["93711", "93720", "93730"],
    neighborhoods: [
      "Copper River & Alicante",
      "Fort Washington",
      "Woodward Park",
      "Champlain & Perrin",
      "Bullard Corridor",
      "Palm Bluffs",
      "Van Ness Extension",
      "River Park",
    ],
    nearbyAreas: ["Fresno", "Woodward Park", "Fig Garden", "Clovis", "Madera"],
    routeDispatchHeading: "Multi-bath estates, bluff ranch homes, and gated North Fresno entry",
    routeDispatchParagraphs: [
      "North Fresno combines the highest concentration of 3,000-plus-square-foot multi-bath residences in the Central Valley with townhomes and condos near River Park and Friant Road. In 93730 and 93720 around Copper River Country Club, Alicante, and Fort Washington, two-story houses pair honed travertine or marble primary baths with tall baseboards, wrought-iron stair railings, and open island kitchens. West into 93711 along Palm Bluffs, Bullard, and the San Joaquin River bluffs off Van Ness Extension, custom estates introduce oiled hardwood, wood shutters, and expansive single-story wings.",
      "Sending a solo cleaner into a four-bathroom North Fresno house drags a routine visit across an entire day. We assign two-to-three-person insured crews to larger 93730, 93720, and 93711 floor plans so bathrooms, stairs, dusting, and mopping finish inside a predictable arrival window, and we store guardhouse or keypad instructions on your profile for smooth gate entry.",
    ],
    headings: {
      neighborhoodsList: "North-side enclaves covered daily",
      homeProfiles: "North Fresno estates and townhomes we clean",
      commonJobs: "Most booked North Fresno visits",
      corridors: "Gated golf enclaves, river bluffs, and 93720 condos",
      tiers: "North Fresno service tiers and starting floors",
      checklistLink: "Read the 45-point task list",
      pricing: "Estate sizing and instant North Fresno quoting",
      results: "Verified before and after cleaning work",
      workLink: "View more job photos",
      feedback: "Note from a recurring client",
      guides: "North Fresno route links and neighborhood guides",
      nearby: "Other Fresno, Clovis, and Madera hubs",
      faq: "North Fresno house cleaning questions",
      closingKicker: "93711, 93720 & 93730 | Insured teams",
      closingHeading: "Book your North Fresno cleaning slot",
      secondaryCta: "Estimate North Fresno rate",
    },
    localCorridorGuides: [
      {
        heading: "Copper River Country Club, Alicante, and Fort Washington estates (93730)",
        detail:
          "Golf-course and gated homes in 93730 routinely combine three to five bathrooms, butler pantries, wrought-iron staircases, double-height foyers, and honed travertine or marble slabs. Because acidic descalers dull natural stone on contact, our North Fresno teams note stone surfaces on your job sheet and switch to neutral cleansers alongside low-moisture microfiber floor pads. Saving your Copper River guardhouse name or vendor gate PIN on file keeps morning arrival windows running smoothly without phone tag. Larger estates over 3,500 square feet receive a quick layout or photo check before deep or vacant visits so multi-cleaner staffing locks in upfront.",
      },
      {
        heading: "Palm Bluffs, Van Ness Extension, and Bullard bluff streets (93711)",
        detail:
          "West along the San Joaquin River bluffs through Palm Bluffs, Van Ness Extension, and the Bullard corridor, sprawling custom ranch wings pair oiled or site-finished oak floors with wide wood shutters, formal dining built-ins, and stone-hearth living rooms. Dry river-bluff breezes settle fine dust onto tall window sills and ceiling fan blades between visits. Our multi-cleaner teams divide kitchen, bathroom, and woodwork zones concurrently so large single-story footprints finish cleanly without rushing floor seams. Weekly and bi-weekly recurring schedules keep high-visibility granite islands and glass entry doors maintained between family gatherings.",
      },
      {
        heading: "River Park, Champlain, Perrin, and Friant Road townhomes (93720)",
        detail:
          "Compact condos, patio homes, and gated townhomes near River Park, Champlain Drive, and Perrin Avenue often need tighter recurring upkeep rather than full-estate staffing. Instant flat-rate pricing scales strictly by bedroom count, bathrooms, and square footage from $165 standard, $235 deep, and $325 empty move-out, with oven interior ($45) and empty refrigerator ($35) extras listed clearly during checkout. Include unit numbers, guest parking stalls, and smart-lock instructions when picking your slot online so your team arrives ready on the first knock.",
      },
    ],
    localContent:
      "Homes up to 3,499 square feet price live with the price estimator on this page from exact bedrooms, bathrooms, and square footage. Custom estates at 3,500 square feet and larger on deep or vacant cleans get a fast photo review so crew size and flat-rate pricing are confirmed upfront.",
    localProof:
      "North Fresno is the densest recurring route zone for our Fresno house cleaners. Hundreds of happy clients rely on our pH-neutral stone care, commercial HEPA vacuums, supplies included, and post-completion card capture.",
    localProofParts: {
      before: "North Fresno is the densest recurring route zone for our ",
      anchor: "Fresno house cleaners",
      after:
        ". Hundreds of happy clients rely on our pH-neutral stone care, commercial HEPA vacuums, supplies included, and post-completion card capture.",
    },
    homeProfiles: [
      "Golf-course and gated two-story estates in Copper River, Alicante, and Fort Washington (93730, 93720)",
      "Bluff custom ranch properties around Palm Bluffs, Van Ness Extension, and Bullard (93711)",
      "Condos, patio homes, and townhomes near River Park and Champlain Drive",
    ],
    commonJobs: [
      "Bi-weekly and weekly 2-to-3-cleaner recurring maintenance ($165+)",
      "Frameless glass shower, shutter, vent, and baseboard deep resets ($235+)",
      "Escrow closing and River Park condo move-in or move-out cleans ($325+)",
    ],
    bookingNote:
      "Save guest gate codes, guardhouse call-in names, and stone or wood surface notes on your booking so our North Fresno team arrives ready.",
    ssrTierRows: [
      {
        tier: "Standard cleaning",
        floor: "From $165",
        summary:
          "Steady weekly, bi-weekly, or monthly care for North Fresno kitchens, stone or tile baths, dusting, and floors.",
        href: "/standard-cleaning-north-fresno",
        ctaLabel: "Standard cleaning in North Fresno",
      },
      {
        tier: "Deep cleaning",
        floor: "From $235",
        summary:
          "Detailed scrubbing for walk-in glass showers, double vanities, tall baseboards, AC return vents, and ceiling fans.",
        href: "/deep-cleaning-north-fresno",
        ctaLabel: "Deep cleaning in North Fresno",
      },
      {
        tier: "Move-in / move-out",
        floor: "From $325",
        summary:
          "Vacant North Fresno house and condo turnovers including cleared kitchen cabinetry, butler pantries, drawers, and closets.",
        href: "/move-out-cleaning-north-fresno",
        ctaLabel: "Move-out cleaning in North Fresno",
      },
    ],
    contextualBodyLinks: [
      { href: "/standard-cleaning-north-fresno", label: "Standard cleaning in North Fresno" },
      { href: "/deep-cleaning-north-fresno", label: "Deep cleaning in North Fresno" },
      { href: "/move-out-cleaning-north-fresno", label: "Move-out cleaning in North Fresno" },
      { href: "/cleaning-services-woodward-park", label: "Woodward Park neighborhood hub" },
      { href: "/blog/house-cleaning-copper-river-fort-washington-fresno", label: "Copper River & Fort Washington 93730 guide" },
    ],
    faqs: [
      {
        question: "Which North Fresno ZIP codes and gated enclaves do you serve?",
        answer:
          "We clean daily across 93730 (Copper River, Alicante, Fort Washington), 93720 (Woodward Park, Champlain, Perrin, River Park), and 93711 (Palm Bluffs, Bullard, Van Ness Extension).",
      },
      {
        question: "How do your cleaners protect travertine, marble, and engineered wood in 93730 and 93711?",
        answer:
          "Flag natural stone or specialty wood finishes when booking. Crews skip acidic descalers on marble and travertine, using neutral stone-safe cleaners and low-moisture microfiber floor pads instead.",
      },
      {
        question: "How are North Fresno homes over 3,500 square feet quoted?",
        answer:
          "Layouts under 3,500 square feet show an instant flat total online. At 3,500 square feet and above on deep or vacant cleans, share quick room photos or layout specs so we assign a multi-cleaner team and lock your flat price before arrival.",
      },
      {
        question: "Can we coordinate guardhouse check-ins at Copper River or bluff gates?",
        answer:
          "Yes. Enter the entry gate street, guardhouse phone procedure, or vendor keypad code during Step 2 of booking so your crew clears the gate inside your 30-minute arrival window.",
      },
      {
        question: "How many cleaners show up for a four-bath North Fresno house?",
        answer:
          "We typically assign two to three cleaners to larger multi-bath floor plans across 93730, 93720, and 93711 so bathrooms, stairs, kitchens, and floors wrap up smoothly inside one scheduled block.",
      },
      {
        question: "Are butler pantries and walk-in closets included in North Fresno move-out cleans?",
        answer:
          "Yes. Once shelves and drawers are cleared, our $325+ vacant move-out tier includes wiping interiors of kitchen cabinets, butler pantries, bathroom vanities, drawers, and closets.",
      },
    ],
    guideLinks: [
      { href: "/blog/house-cleaning-copper-river-fort-washington-fresno", label: "Copper River & Fort Washington 93730 guide" },
      { href: "/blog/house-cleaning-old-fig-garden-van-ness-extension", label: "Van Ness Extension, Palm Bluffs & Bullard guide (93711)" },
    ],
  },
  {
    slug: "fig-garden",
    name: "Fig Garden",
    county: "Fresno County",
    areaType: "Fresno neighborhood",
    isPrimary: false,
    h1: "House cleaning services in Fig Garden, Fresno",
    description:
      "Careful residential cleaning across Old Fig Garden, Van Ness Boulevard, Fig Garden Loop, and adjacent Bullard and Palm streets, built around custom ranch layouts, hardwood, and vintage tile from $165.",
    servedZips: ["93711"],
    neighborhoods: [
      "Old Fig Garden",
      "Van Ness Boulevard (Christmas Tree Lane)",
      "Fig Garden Loop",
      "Palm & Bullard Corridors",
      "Maroa & Fruit Streets",
    ],
    nearbyAreas: ["Fresno", "North Fresno", "Woodward Park", "Tower District", "Clovis"],
    routeDispatchHeading: "Caring for Old Fig Garden hardwood, vintage glaze tile, and tree-canopy dust",
    routeDispatchParagraphs: [
      "Old Fig Garden stands apart from newer Fresno tract developments in both materials and layout. Wide tree-lined lots under mature deodar cedars, pines, and sycamores surround sprawling single-story ranch houses, mid-century modern residences, and remodeled traditional estates. Inside, formal living rooms, dens, sunrooms, and long bedroom hallways often run across site-finished white oak, parquet, brick pavers, slate entries, and original colored ceramic bathroom tile.",
      "Canopy pollen in spring and dry needle drop through summer push fine outdoor grit onto porch thresholds, brick hearths, louvered wood shutters, and deep window casings. Our Fig Garden crews dry-vacuum floor seams carefully before using controlled damp microfiber pads that never puddle on wood, and scrub vintage porcelain tubs and stone showers without harsh scouring powders or acid sprays.",
    ],
    headings: {
      neighborhoodsList: "Old Fig Garden corridors on our route",
      homeProfiles: "Custom ranch and mid-century layouts",
      commonJobs: "Frequent Fig Garden cleaning scopes",
      corridors: "Hardwood ranches, remodeled stone baths, and tree-canopy care",
      tiers: "Fig Garden surface-safe cleaning tiers",
      checklistLink: "See complete 45-point scope",
      pricing: "Sizing custom Fig Garden ranch footprints",
      results: "Real detail work from New Star crews",
      workLink: "See before and after archive",
      feedback: "What clients say on Google",
      guides: "Fig Garden service pages and surface guides",
      nearby: "Neighboring Fresno and Clovis routes",
      faq: "Fig Garden cleaning questions",
      closingKicker: "Old Fig Garden & Van Ness | Surface-safe care",
      closingHeading: "Pick your Fig Garden arrival window",
      secondaryCta: "Calculate Fig Garden quote",
    },
    localCorridorGuides: [
      {
        heading: "Old Fig Garden and Christmas Tree Lane single-story ranch homes",
        detail:
          "Wide lots beneath towering deodar cedars along Christmas Tree Lane and Old Fig Garden feature classic single-story ranch footprints with formal living rooms, sunken dens, enclosed sunrooms, and brick paver or slate entries. Seasonal pollen and dry pine needles work into wood floor seams and hearth ledges every week. Our crews run commercial HEPA vacuums along plank edges before using tightly wrung neutral microfiber pads that lift tracked-in grit while protecting site-finished oak and parquet finishes from excess moisture. Regular bi-weekly upkeep keeps long bedroom hallways and porch foyers clear through both spring bloom and fall leaf drop.",
      },
      {
        heading: "Van Ness Boulevard and Fig Garden Loop remodeled stone kitchens and baths",
        detail:
          "Many properties along Van Ness Boulevard and Fig Garden Loop pair original architectural millwork with remodeled chef kitchens, soapstone or marble islands, custom inset cabinetry, and glass-enclosed stone showers. Deep cleaning ($235+) gives crews scheduled hand-wiping time for raised door panels, hallway wainscoting, louvered wood shutters, ceiling vents, and cabinet fronts. Flagging unsealed stone or waxed wood in your booking notes keeps every chemical choice aligned with your home's finishes. Ahead of December hosting along Christmas Tree Lane, booking a November deep clean clears summer canopy dust before decorations go up.",
      },
      {
        heading: "Maroa, Fruit, Palm, and Bullard vintage tile and vacant estate turns",
        detail:
          "Mid-century cottages and family houses near Maroa, Fruit, Palm, and Bullard often preserve original colored ceramic wall tile, cast-iron tubs, hallway linen drawers, and cedar-lined closets. Non-abrasive cleaners protect vintage porcelain glaze without scratching aged surfaces. When preparing a vacant Fig Garden home for listing photography, estate settlement, or post-remodel move-in, our $325+ move-out tier wipes cleared cabinetry, drawers, and closets inside, with oven ($45) and empty refrigerator ($35) interiors available whenever appliances stay behind.",
      },
    ],
    localContent:
      "Because Fig Garden properties vary from cozy two-bedroom cottages to 4,200-square-foot ranch footprints with guest wings, pricing calculates strictly from the rooms, bathrooms, and square footage included in your visit scope.",
    localProof:
      "Homeowners along Van Ness Boulevard, Christmas Tree Lane, Fig Garden Loop, and Bullard book our Fresno house cleaners ahead of holiday entertaining, after kitchen renovations, and on recurring bi-weekly schedules.",
    localProofParts: {
      before:
        "Homeowners along Van Ness Boulevard, Christmas Tree Lane, Fig Garden Loop, and Bullard book our ",
      anchor: "Fresno house cleaners",
      after:
        " ahead of holiday entertaining, after kitchen renovations, and on recurring bi-weekly schedules.",
    },
    homeProfiles: [
      "Single-story custom ranch estates with oak hardwood, brick pavers, and built-in millwork",
      "Remodeled properties along Van Ness Boulevard and Fig Garden Loop with stone primary baths",
      "Classic mid-century family houses and townhomes near Bullard, Palm, and Maroa",
    ],
    commonJobs: [
      "Surface-safe weekly and bi-weekly hardwood, stone, and kitchen upkeep ($165+)",
      "Pre-holiday and post-pollen shutter, millwork, and bathroom deep cleans ($235+)",
      "Vacant estate-sale, listing-photo, and remodel handoff cleans ($325+)",
    ],
    bookingNote:
      "Note oiled wood, unsealed stone, detached guest rooms, or driveway gate instructions when checking your Fig Garden quote.",
    ssrTierRows: [
      {
        tier: "Standard cleaning",
        floor: "From $165",
        summary:
          "Controlled damp-mop hardwood care, stone-safe kitchen and bath cleaning, and canopy-dust upkeep on a recurring schedule.",
        href: "/standard-cleaning-fig-garden",
        ctaLabel: "Standard cleaning in Fig Garden",
      },
      {
        tier: "Deep cleaning",
        floor: "From $235",
        summary:
          "Hand-wiped paneled doors, wainscoting, built-in ledges, shutters, baseboards, vents, and non-abrasive vintage tile scrubbing.",
        href: "/deep-cleaning-fig-garden",
        ctaLabel: "Deep cleaning in Fig Garden",
      },
      {
        tier: "Move-in / move-out",
        floor: "From $325",
        summary:
          "Vacant Fig Garden ranch and cottage turnovers including cleared hallway linen drawers, pantries, cabinets, and cedar closets.",
        href: "/move-out-cleaning-fig-garden",
        ctaLabel: "Move-out cleaning in Fig Garden",
      },
    ],
    contextualBodyLinks: [
      { href: "/standard-cleaning-fig-garden", label: "Standard cleaning in Fig Garden" },
      { href: "/deep-cleaning-fig-garden", label: "Deep cleaning in Fig Garden" },
      { href: "/move-out-cleaning-fig-garden", label: "Move-out cleaning in Fig Garden" },
      { href: "/cleaning-services-north-fresno", label: "North Fresno & Palm Bluffs cleaning" },
      { href: "/blog/house-cleaning-old-fig-garden-van-ness-extension", label: "Old Fig Garden & Van Ness Extension surface guide" },
    ],
    faqs: [
      {
        question: "Do your crews clean along Christmas Tree Lane, Van Ness Boulevard, and Fig Garden Loop?",
        answer:
          "Yes. Old Fig Garden, Van Ness Boulevard, Fig Garden Loop, Maroa, Fruit, Palm, and neighboring Bullard and Van Ness Extension streets sit on our core weekday and Saturday Fresno loops.",
      },
      {
        question: "How do you clean original oak floors and mid-century glazed bathroom tile safely?",
        answer:
          "We HEPA-vacuum wood seams and edges first, damp-mop with low-moisture neutral cleaner so planks never swell, and clean vintage ceramic tile and cast-iron tubs without abrasive grit or acid.",
      },
      {
        question: "Can we book a one-time deep clean before holiday hosting on Van Ness?",
        answer:
          "Yes. Standalone $235+ deep cleans are popular in late spring after tree pollen drops and in November ahead of holiday gatherings, with zero recurring commitment required.",
      },
      {
        question: "What if our Fig Garden house just finished a kitchen or bath remodel?",
        answer:
          "Single-room lived-in dust resets often fit a $235+ deep clean, whereas multi-room contractor drywall sanding or vacant new cabinetry should be scoped as a written post-construction final clean.",
      },
      {
        question: "Can we exclude a detached guest house or closed-off formal room from the quote?",
        answer:
          "Yes. Enter only the active bedrooms, bathrooms, and approximate square footage you want cleaned, and note closed rooms in your visit instructions so pricing reflects your exact scope.",
      },
      {
        question: "How do crews clean louvered wood shutters and wide Fig Garden window sills?",
        answer:
          "During a $235+ deep clean, crews dust shutter slats carefully, wipe deep wooden casings, and clear tracked canopy pollen along sills without soaking painted woodwork.",
      },
    ],
    guideLinks: [
      { href: "/blog/house-cleaning-old-fig-garden-van-ness-extension", label: "Old Fig Garden & Van Ness Extension surface guide" },
      { href: "/blog/molly-maid-merry-maids-alternative-fresno-clovis", label: "Comparing franchise maid chains vs. local cleaners" },
    ],
  },
  {
    slug: "woodward-park",
    name: "Woodward Park",
    county: "Fresno County",
    areaType: "Fresno neighborhood",
    isPrimary: false,
    h1: "House cleaning services in Woodward Park, Fresno",
    description:
      "Daily 93720 house cleaning around Woodward Park, Woodward Lake, Shepherd Avenue, Audubon Drive, and Friant Road, with instant flat-rate pricing from $165 standard, $235 deep, and $325 move-out.",
    servedZips: ["93720", "93730"],
    neighborhoods: [
      "Woodward Lake",
      "Friant Road Corridor",
      "Shepherd & Champlain",
      "Audubon Drive",
      "Fort Washington Border",
      "River Park Condos",
    ],
    nearbyAreas: ["Fresno", "North Fresno", "Fig Garden", "Clovis", "Madera"],
    routeDispatchHeading: "Two-story 93720 floor plans, lakeside trail dust, and walk-in glass showers",
    routeDispatchParagraphs: [
      "Neighborhoods bordering Woodward Park and Woodward Lake in 93720 keep our North Fresno crews busy six days a week. Between Shepherd Avenue, Audubon Drive, Champlain, and Perrin, family residences typically span 2,200 to 3,600 square feet across two levels with vaulted entryways, carpeted bedrooms upstairs, travertine or wide porcelain tile downstairs, and multi-head glass shower enclosures. Alongside those larger layouts, gated townhomes and patio communities off Friant Road and River Park book compact recurring visits.",
      "Summer air conditioning and dry bluffs around the park pull fine trail dust onto return registers, plantation shutter louvers, stair balusters, and sliding patio door tracks, while Fresno hard water leaves mineral rings on chrome and frameless glass. Scheduling from exact bathroom count and square footage gives crews the time needed to wipe both stories without rushing.",
    ],
    headings: {
      neighborhoodsList: "93720 communities on our Woodward Park loop",
      homeProfiles: "Woodward Park layouts we service weekly",
      commonJobs: "Frequent 93720 cleaning jobs",
      corridors: "Woodward Lake two-story homes, trail dust, and Friant condos",
      tiers: "Woodward Park 93720 cleaning tiers",
      checklistLink: "Open full 45-point checklist",
      pricing: "Instant 93720 flat rates and recurring savings",
      results: "Before and after proof from New Star teams",
      workLink: "Inspect full work gallery",
      feedback: "Google review from a repeat homeowner",
      guides: "Woodward Park service routes and 93720 guides",
      nearby: "Connected Fresno, Clovis, and Madera hubs",
      faq: "Woodward Park 93720 cleaning FAQs",
      closingKicker: "93720 daily routes | Supplies included",
      closingHeading: "Schedule your Woodward Park visit",
      secondaryCta: "View 93720 instant price",
    },
    localCorridorGuides: [
      {
        heading: "Woodward Lake, Audubon Drive, and Shepherd Avenue two-story homes (93720)",
        detail:
          "Cul-de-sacs around Woodward Lake, Audubon Drive, and Shepherd Avenue are anchored by 2,200-to-3,600-square-foot two-story family layouts with upstairs bedroom wings, jack-and-jill baths, open kitchen islands, and wide downstairs tile or travertine floors. Weekly (20% off Visit #2+) and bi-weekly (15% off Visit #2+) visits prevent grease haze on stainless hoods, fingerprints on stair railings, and soap scum in busy upstairs tubs from stacking up between seasons. Because our teams operate in 93720 six days a week, switching from a one-time deep reset into a regular weekday morning slot is straightforward.",
      },
      {
        heading: "Champlain, Perrin, and Fort Washington border corridors (93720 and 93730)",
        detail:
          "Dry air blowing off the park trails and river bluffs carries fine valley grit straight onto plantation shutter slats, ceiling return vents, sliding glass door tracks, and tall baseboards. At the same time, Fresno municipal hard water dots frameless walk-in shower doors and rain shower heads with mineral haze. Our $235+ deep clean allocates real scrubbing time for shower glass, grout lines, vents, and detailed trim wiping across both stories before switching over to lighter recurring upkeep. Multi-bath homes finish smoothly when paired with a two-or-three-cleaner insured crew.",
      },
      {
        heading: "Friant Road and River Park gated townhomes, condos, and escrow turns",
        detail:
          "Gated patio homes, multi-level townhomes, and condos along Friant Road and River Park book compact recurring plans and empty-unit turnovers all year. Our vacant $325+ move-in and move-out tier automatically includes wiping cleared kitchen cabinetry, butler pantries, bathroom drawers, and walk-in closet shelves, while inside-oven ($45) and empty-fridge ($35) interiors stay optional so you only pay for appliances that need work. Add HOA gate codes, unit numbers, and guest parking spots during booking so your team enters on time.",
      },
    ],
    localContent:
      "Enter 93720 in the instant price calculator to view your flat rate for one-time or recurring service. Weekly plans save 20%, bi-weekly plans save 15%, and monthly plans save 10% starting on Visit #2.",
    localProof:
      "From Woodward Lake cul-de-sacs to Friant Road townhomes, 93720 households get insured Fresno house cleaners, all supplies brought to the door, $0 charged at booking, and a 24-hour make-it-right promise. Free cancel or reschedule up to 24 hours before (50% after).",
    localProofParts: {
      before: "From Woodward Lake cul-de-sacs to Friant Road townhomes, 93720 households get insured ",
      anchor: "Fresno house cleaners",
      after: ", all supplies brought to the door, $0 charged at booking, and a 24-hour make-it-right promise. Free cancel or reschedule up to 24 hours before (50% after).",
    },
    homeProfiles: [
      "Two-story family homes with three to four baths in Woodward Lake and Champlain/Perrin (93720)",
      "Patio homes, condos, and gated townhomes along Friant Road, Audubon Drive, and River Park",
      "Golf-adjacent residences bordering Fort Washington and Copper River (93720, 93730)",
    ],
    commonJobs: [
      "Bi-weekly and weekly 93720 family-home floor, kitchen, and bath upkeep ($165+)",
      "Hard-water shower glass, shutter, stair railing, and baseboard deep cleans ($235+)",
      "Vacant 93720 escrow closings and Friant condo lease turnovers ($325+)",
    ],
    bookingNote:
      "Include gate codes for Woodward Lake enclaves or unit and stair notes for Friant Road townhomes when selecting your arrival window.",
    ssrTierRows: [
      {
        tier: "Standard cleaning",
        floor: "From $165",
        summary:
          "Recurring weekly, bi-weekly, or monthly care for 93720 island kitchens, multiple baths, stairs, and tile or LVP floors.",
        href: "/standard-cleaning-woodward-park",
        ctaLabel: "Standard cleaning in Woodward Park",
      },
      {
        tier: "Deep cleaning",
        floor: "From $235",
        summary:
          "Scrubs mineral-spotted shower glass and tubs while hand-wiping 93720 shutters, baseboards, vents, and ceiling fans.",
        href: "/deep-cleaning-woodward-park",
        ctaLabel: "Deep cleaning in Woodward Park",
      },
      {
        tier: "Move-in / move-out",
        floor: "From $325",
        summary:
          "Empty 93720 house and townhome turnovers with cleared kitchen cabinets, butler pantries, drawers, and walk-in closets wiped.",
        href: "/move-out-cleaning-woodward-park",
        ctaLabel: "Move-out cleaning in Woodward Park",
      },
    ],
    contextualBodyLinks: [
      { href: "/standard-cleaning-woodward-park", label: "Standard cleaning in Woodward Park" },
      { href: "/deep-cleaning-woodward-park", label: "Deep cleaning in Woodward Park" },
      { href: "/move-out-cleaning-woodward-park", label: "Move-out cleaning in Woodward Park" },
      { href: "/cleaning-services-north-fresno", label: "North Fresno cleaning routes" },
      { href: "/blog/house-cleaning-copper-river-fort-washington-fresno", label: "93720 & 93730 estate cleaning guide" },
    ],
    faqs: [
      {
        question: "Which 93720 streets and communities around Woodward Park are covered?",
        answer:
          "We clean all of 93720 including Woodward Lake, Audubon Drive, Shepherd Avenue, Champlain and Perrin corridors, River Park townhomes, Friant Road complexes, and neighboring Fort Washington streets.",
      },
      {
        question: "How much does bi-weekly cleaning cost for a two-story 93720 house?",
        answer:
          "Standard visits start at $165 for condos and smaller patio homes and scale upfront by bedrooms, bathrooms, and square footage on larger two-story houses. Bi-weekly schedules take 15% off starting on Visit #2.",
      },
      {
        question: "Can your crew tackle hard-water haze on frameless 93720 shower doors?",
        answer:
          "Yes. Deep cleaning ($235+) allocates scrubbing time for mineral buildup, soap residue, and tile grout, followed by dry polishing on glass and fixtures. Permanent glass etching from years of untreated water is noted upfront.",
      },
      {
        question: "Do we need to be home during a Woodward Park cleaning appointment?",
        answer:
          "No. Many 93720 clients share a garage keypad, smart-lock code, or gate pass for their confirmed 30-minute arrival window and inspect the finished home afterward.",
      },
      {
        question: "Do Woodward Park visits cover upstairs carpet vacuuming and downstairs tile mopping?",
        answer:
          "Yes. Every standard, deep, and vacant clean covers HEPA vacuuming across upstairs bedrooms, landings, and stairs alongside vacuuming and damp mopping downstairs porcelain tile, travertine, or LVP.",
      },
      {
        question: "How far ahead should I reserve a Friday move-out slot in 93720?",
        answer:
          "Standard openings start two days out, and booking four to seven days ahead for end-of-month Fridays secures your preferred morning window ahead of escrow key handoffs.",
      },
    ],
    guideLinks: [
      { href: "/blog/house-cleaning-copper-river-fort-washington-fresno", label: "93720 & 93730 estate cleaning guide" },
      { href: "/blog/house-cleaning-tesoro-viejo-riverstone-madera", label: "Hwy 41 North: Tesoro Viejo & Riverstone guide" },
    ],
  },
  {
    slug: "tower-district",
    name: "Tower District",
    county: "Fresno County",
    areaType: "Fresno neighborhood",
    isPrimary: false,
    h1: "House cleaning services in Tower District, Fresno",
    description:
      "Flat-rate residential and rental turnover cleaning across Fresno's Tower District (93728), built for 1920s-1940s Craftsman bungalows, Spanish Revival cottages, duplexes, and walk-up apartments from $165.",
    servedZips: ["93728"],
    neighborhoods: [
      "Olive Avenue Corridor",
      "Wishon & Echo Avenues",
      "Fulton & Van Ness",
      "Palm Avenue",
      "Wilson Island",
      "Fresno High Area",
    ],
    nearbyAreas: ["Fresno", "Fig Garden", "North Fresno", "Woodward Park", "Clovis"],
    routeDispatchHeading: "Historic 93728 bungalows, vintage bath tile, and multi-unit rental turnovers",
    routeDispatchParagraphs: [
      "Properties across 93728 around Olive, Wishon, Echo, Palm, Wilson Island, and Fresno High carry architectural details you never see in modern subdivisions: narrow-plank oak floors, coved plaster ceilings, thick five-panel doors, dining-room built-in buffets, floor heating grates, and original hex or subway tile bathrooms with cast-iron tubs. Lively central streets also push steady urban dust onto front porch entries, deep wood window sills, and screen tracks.",
      "Tower District is equally active for tenant and landlord turnovers on studios, upstairs walk-up apartments, carriage units, and duplexes. Narrow shared driveways, alley garages, and exterior stairs make clear access notes valuable before arrival, and older porcelain or glazed tile requires non-abrasive scrubbing rather than harsh powders that scratch vintage finishes.",
    ],
    headings: {
      neighborhoodsList: "93728 blocks and historic pockets",
      homeProfiles: "Tower District bungalows and multi-unit homes",
      commonJobs: "Most requested 93728 cleaning visits",
      corridors: "Craftsman woodwork, vintage porcelain baths, and rental turns",
      tiers: "Tower District 93728 flat-rate tiers",
      checklistLink: "Check our 45-point checklist",
      pricing: "Upfront 93728 pricing for studios to historic homes",
      results: "Completed detail cleans by local teams",
      workLink: "See before and after portfolio",
      feedback: "Recent 5-star Google review",
      guides: "Tower District routes and turnover resources",
      nearby: "Other Fresno and Clovis areas",
      faq: "Tower District 93728 questions",
      closingKicker: "93728 bungalows & rentals | Insured crew",
      closingHeading: "Reserve your Tower District clean",
      secondaryCta: "Check 93728 flat rate",
    },
    localCorridorGuides: [
      {
        heading: "Wishon, Echo, and Fresno High Craftsman bungalows (93728)",
        detail:
          "Bungalows built in the 1920s through 1940s along Wishon, Echo, and the Fresno High blocks showcase thick painted or stained trim, picture rails, dining-room built-in buffets, floor heating registers, and narrow-plank oak flooring. Street traffic and older double-hung windows pull dark central-city dust onto deep sills and screen ledges. Our $235+ deep clean slows down to hand-wipe woodwork, ledges, and baseboards while mopping oak floors with low-moisture microfiber pads so water never sits inside older wood seams. Many Wishon and Fresno High households start with a one-time deep clean and move onto monthly or bi-weekly upkeep so built-in millwork stays clear.",
      },
      {
        heading: "Wilson Island, Fulton, and Van Ness historic two-story homes",
        detail:
          "Larger two-story period homes in Wilson Island and along Fulton and Van Ness feature original hex floor tile, vintage glazed subway tile surrounds, pedestal sinks, and heavy cast-iron tubs. Harsh scouring powders dull older enamel and strip grout sealers quickly. Crews bring non-scratch bathroom cleaners, HEPA vacuums for stairs and rugs, and color-coded cloths to keep compact kitchens, butler nooks, and period bathrooms clean on weekly, bi-weekly, or monthly schedules starting at $165. Note vintage brass hardware, original linoleum, or fragile glass cupboard doors in your booking details so the crew brings the gentlest cloths.",
      },
      {
        heading: "Olive and Palm duplex, fourplex, and walk-up apartment turnovers",
        detail:
          "Near Olive Avenue and Palm Avenue, outgoing tenants and small-plex landlords regularly book empty-unit move-out cleans ahead of key handoffs and deposit walkthroughs. Our $325+ vacant turnover tier wipes inside cleared vintage cupboards, drawers, medicine cabinets, bathroom vanities, and closets, with oven ($45) and empty fridge ($35) interiors priced upfront whenever kitchen appliances need deep degreasing. Including alley parking directions, shared courtyard gate codes, and exterior stair details helps crews arrive and unload smoothly.",
      },
    ],
    localContent:
      "For everything from a compact one-bedroom 93728 apartment to a two-story historic home on Wilson Island, our online calculator prices from actual bedrooms, bathrooms, and square footage starting at $165 standard, $235 deep, and $325 vacant move-out.",
    localProof:
      "Tower District homeowners, tenants, and small-plex landlords count on our Fresno house cleaners for upfront written scope, supplies and HEPA vacuums included, liability insurance, and $0 charged until the job is finished. Free cancel or reschedule up to 24 hours before (50% after).",
    localProofParts: {
      before: "Tower District homeowners, tenants, and small-plex landlords count on our ",
      anchor: "Fresno house cleaners",
      after:
        " for upfront written scope, supplies and HEPA vacuums included, liability insurance, and $0 charged until the job is finished. Free cancel or reschedule up to 24 hours before (50% after).",
    },
    homeProfiles: [
      "1920s-1940s Craftsman and Spanish Revival bungalows around Wishon, Echo, and Fresno High (93728)",
      "Larger historic two-story residences in Wilson Island and along Van Ness and Fulton",
      "Duplexes, fourplexes, carriage houses, and upstairs walk-up apartments near Olive and Palm",
    ],
    commonJobs: [
      "Recurring hardwood, compact kitchen, and vintage-bath upkeep ($165+)",
      "Hand-wiped Craftsman woodwork, built-in hutch, vent, and tile deep resets ($235+)",
      "Vacant 93728 apartment, duplex, and bungalow lease turnovers ($325+)",
    ],
    bookingNote:
      "Share street or alley parking notes, shared courtyard gate codes, and upstairs walk-up access details when booking in 93728.",
    ssrTierRows: [
      {
        tier: "Standard cleaning",
        floor: "From $165",
        summary:
          "Low-moisture oak floor mopping, porcelain-safe bath care, and kitchen upkeep on weekly, bi-weekly, or monthly schedules.",
        href: "/standard-cleaning-tower-district",
        ctaLabel: "Standard cleaning in Tower District",
      },
      {
        tier: "Deep cleaning",
        floor: "From $235",
        summary:
          "Hand detail for thick Craftsman baseboards, picture rails, built-ins, floor registers, and older tiled tub surrounds.",
        href: "/deep-cleaning-tower-district",
        ctaLabel: "Deep cleaning in Tower District",
      },
      {
        tier: "Move-in / move-out",
        floor: "From $325",
        summary:
          "Vacant 93728 apartment, duplex, and bungalow turns including cleared vintage cupboards, drawers, medicine cabinets, and closets.",
        href: "/move-out-cleaning-tower-district",
        ctaLabel: "Move-out cleaning in Tower District",
      },
    ],
    contextualBodyLinks: [
      { href: "/standard-cleaning-tower-district", label: "Standard cleaning in Tower District" },
      { href: "/deep-cleaning-tower-district", label: "Deep cleaning in Tower District" },
      { href: "/move-out-cleaning-tower-district", label: "Move-out cleaning in Tower District" },
      { href: "/blog/apartment-move-out-cleaning-fresno", label: "Fresno apartment & duplex move-out pricing" },
      { href: "/blog/move-out-cleaning-checklist-before-inspection", label: "Rental turnover inspection checklist" },
    ],
    faqs: [
      {
        question: "Which 93728 streets and property types do you clean in the Tower District?",
        answer:
          "We clean Craftsman bungalows, two-story historic houses, duplexes, courtyard apartments, and carriage units across 93728, including Olive, Wishon, Echo, Fulton, Palm, Wilson Island, and Fresno High streets.",
      },
      {
        question: "What does a vacant apartment or duplex move-out clean cost in 93728?",
        answer:
          "Empty-unit move-out cleaning starts at $325 for studios, 1-bedroom, and compact 2-bedroom rentals in normal condition, and includes wiping inside cleared kitchen cupboards, drawers, bathroom vanities, and closets. Oven (+$45) and fridge (+$35) interiors are optional add-ons.",
      },
      {
        question: "Are your cleaning products safe on 1930s porcelain tubs and narrow oak floors?",
        answer:
          "Yes. Crews use non-scratch cleaners on older porcelain and glazed ceramic tile plus damp microfiber mopping on original oak planks so water never pools in wood seams.",
      },
      {
        question: "What should landlords or outgoing tenants confirm before a 93728 turnover visit?",
        answer:
          "Make sure all furniture, trash, and repair dust are out, keep electricity, lighting, and hot water turned on through the end of the window, and include alley or street parking notes with your booking.",
      },
      {
        question: "Can crews handle upstairs walk-up duplexes and carriage apartments without elevators?",
        answer:
          "Yes. Let us know about exterior stairs, locked side gates, or narrow shared driveways in Step 2 of booking so the crew plans parking and equipment carry cleanly.",
      },
      {
        question: "Do you provide receipts and liability insurance documentation for Tower District landlords?",
        answer:
          "Yes. You receive an itemized digital receipt after payment captures, and New Star Cleaning is liability insured with a certificate of insurance (COI) available on request.",
      },
    ],
    guideLinks: [
      { href: "/blog/apartment-move-out-cleaning-fresno", label: "Fresno apartment & duplex move-out pricing" },
      { href: "/blog/move-out-cleaning-checklist-before-inspection", label: "Rental turnover inspection checklist" },
    ],
  },
];
