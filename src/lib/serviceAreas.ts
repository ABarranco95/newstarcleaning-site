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
      "We're a local Fresno team handling everything from regular home upkeep to full deep cleans and empty move-outs across town. Enter your ZIP and home size below to see a clear flat price before you book.",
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
      "South toward the Tower District (93728) and east into Sunnyside (93727), we clean 1920s Craftsman bungalows with original hex tile, multi-unit duplex turnovers, and single-story ranch homes near Sunnyside Country Club. Because we are based right here in Fresno, we send 1 to 2 cleaners (or 3 on larger deep and move-out jobs) Monday through Saturday with vacuums, microfiber cloths, and surface-safe cleaners included.",
    ],
    headings: {
      neighborhoodsList: "Fresno neighborhoods we clean",
      homeProfiles: "Fresno homes we clean most often",
      commonJobs: "Frequent Fresno booking types",
      corridors: "How we clean across different parts of Fresno",
      tiers: "Fresno cleaning services and starting rates",
      checklistLink: "See the 45-point checklist",
      pricing: "How Fresno pricing and scheduling work",
      results: "Before and after work from our crews",
      workLink: "Browse all before and after photos",
      feedback: "What clients say on Google",
      guides: "Fresno cleaning pages and cost guides",
      nearby: "Nearby areas we serve",
      faq: "Common Fresno house cleaning questions",
      closingKicker: "Monday through Saturday in Fresno",
      closingHeading: "Book your Fresno cleaning",
      secondaryCta: "Check your price above",
    },
    localCorridorGuides: [
      {
        heading: "Woodward Park and Copper River two-story homes (93720 & 93730)",
        detail:
          "North-side Fresno homes along Friant Road, Shepherd Avenue, Champlain, and Copper River often run 2,600 to 4,200 square feet with vaulted entries, open stair spindles, dual-sink primary baths, and wide kitchen islands. Fresno tap water leaves white mineral spotting on frameless shower doors and dark fixtures within a few weeks. Sending 1 to 2 cleaners (or 3 on larger deep and move-out jobs) keeps upstairs bedrooms, stairs, downstairs hard floors, and multiple bathrooms moving together so the visit wraps up in one scheduled block. Many 93720 and 93730 families start with a $235+ deep clean and move onto bi-weekly upkeep afterward.",
      },
      {
        heading: "Palm Bluffs and Old Fig Garden ranch homes (93711)",
        detail:
          "West toward Bullard, Palm Bluffs, Van Ness Extension, and Old Fig Garden, floor plans shift to wide single-story ranches and custom bluff homes under mature cedars and sycamores. Spring pollen and summer dust settle across porch thresholds, brick hearths, wood shutters, and deep window sills. Our crews vacuum floor seams dry first and use lightly dampened neutral microfiber pads on white oak, travertine, and slate so stone stays clean without etching and wood planks stay flat. Note oiled wood, unsealed stone counters, or detached guest rooms when booking so we bring the right cleaners and schedule enough time.",
      },
      {
        heading: "Sunnyside ranches and Tower District bungalows (93727 & 93728)",
        detail:
          "Around Sunnyside Country Club in 93727 and central blocks in the Tower District and Fresno High (93728), we clean both larger ranch lots and 1920s bungalows or duplexes. Older kitchens and vintage subway-tile baths get hand degreasing and non-scratch scrubbing that protects old porcelain glaze. Sharing alley parking notes, shared driveway access, or lockbox codes when booking helps our team unload and finish ahead of walkthrough deadlines. Landlords and sellers in 93727 and 93728 book our $325+ empty-home move-out clean because cleared kitchen cabinets, drawers, and closets are wiped inside as part of the base rate.",
      },
    ],
    localContent:
      "We price Fresno homes upfront from your bedroom count, full and half bathrooms, square footage, and current buildup so you never watch an hourly clock. Homes up to 3,499 square feet show a flat price online right away, and homes at 3,500 square feet or above on deep or empty move-out cleans get a quick photo check first so we confirm the right crew size and flat total.",
    localProof:
      "Hundreds of happy clients across Fresno trust our insured local crews for regular weekly or bi-weekly upkeep, one-time seasonal deep cleans, and empty-home move-outs. Starting on your second recurring visit, weekly schedules save 20%, bi-weekly saves 15%, and monthly saves 10%. You pay $0 today when booking online, with a temporary card hold about 24 hours before arrival and final payment only after the cleaning is done. Free cancel or reschedule up to 24 hours before (50% after).",
    homeProfiles: [
      "Two-story family houses and gated golf-course homes in Woodward Park and Copper River (93720, 93730)",
      "Custom ranch estates with hardwood, travertine, and shutters in Old Fig Garden and Palm Bluffs (93711)",
      "Historic 1920s-1940s bungalows, courtyard apartments, and duplexes in Tower District (93728) and Sunnyside (93727)",
    ],
    commonJobs: [
      "Recurring weekly or bi-weekly house cleaning from $165 (monthly available too)",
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
          "Maintained Fresno kitchens, bathrooms, reachable dusting, and vacuumed or mopped floors, with 10% to 20% off starting on your second recurring visit.",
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
      { href: "/services/standard-cleaning", label: "Standard house cleaning overview" },
      { href: "/services/deep-cleaning", label: "Deep cleaning overview" },
      { href: "/services/move-out-cleaning", label: "Move-in and move-out cleaning overview" },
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
          "Your first clean sets the baseline at our regular flat rate, and starting on your second visit you save 20% weekly, 15% every two weeks, or 10% monthly while keeping the $165 visit minimum.",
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
      "Our crews clean across Clovis Monday through Saturday, from newer two-story homes in Loma Vista and Harlan Ranch to older ranch houses near Old Town. Enter your ZIP and room count below to see your flat price.",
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
    routeDispatchHeading: "Cleaning newer Clovis tracts and older Old Town homes",
    routeDispatchParagraphs: [
      "Clovis routes split between high-square-footage master-planned subdivisions in 93619 and 93611 and older character properties around 93612. East along Highway 168 in Harlan Ranch, Loma Vista, Heritage Grove, Clovis North, and gated Quail Lake, two-story residences feature continuous porcelain plank or LVP downstairs, expansive quartz waterfall islands, five-burner gas cooktops, and three or four bathrooms. Ongoing foothill grading and nearby homebuilding push fine pale dust onto white five-inch baseboards, window tracks, stair banisters, and ceiling return grilles every week.",
      "Closer to Pollasky Avenue, Old Town Clovis, and Tarpey Village (93612), mature trees shade single-story ranch layouts with ceramic tile grout and paneled wood doors that need real hand wiping. We send 1 to 2 cleaners (or 3 on larger deep and move-out jobs) across Clovis Monday through Saturday with zero travel fees, bringing vacuums, clean microfiber cloths, and neutral floor cleaners.",
    ],
    headings: {
      neighborhoodsList: "Clovis subdivisions and districts we serve",
      homeProfiles: "Clovis home styles on our daily calendar",
      commonJobs: "Popular Clovis residential appointments",
      corridors: "Builder dust and floor care across Clovis",
      tiers: "Clovis cleaning services and starting rates",
      checklistLink: "View full 45-point checklist",
      pricing: "How Clovis flat-rate quotes and schedules work",
      results: "Before and after work from our crews",
      workLink: "Explore our photo gallery",
      feedback: "Customer feedback on Google",
      guides: "Clovis service pages and local articles",
      nearby: "Nearby areas we serve",
      faq: "Clovis house cleaning FAQs",
      closingKicker: "Monday through Saturday in Clovis",
      closingHeading: "Schedule your Clovis home cleaning",
      secondaryCta: "Check your price above",
    },
    localCorridorGuides: [
      {
        heading: "Newer homes in Loma Vista and Harlan Ranch (93619 & 93611)",
        detail:
          "Active earthmoving east of Temperance and along Shepherd and Ashlan sends fine pale silt across Harlan Ranch, Loma Vista, and Heritage Grove streets all summer. Inside newer two-story Clovis tracts, that gypsum and grading dust collects in tall five-inch baseboards, sliding glass tracks, stair stringers, and ceiling return grilles. Our deep and empty-home move-in cleans pair dry HEPA vacuuming with hand-wiped trim passes before damp mopping wide porcelain plank and quartz waterfall counters, clearing builder grit without scratching matte cabinet finishes. Many 93619 buyers schedule an empty-home clean right after builder orientation so boxes unpack into dust-free pantries and bedrooms.",
      },
      {
        heading: "Family homes around Quail Lake and Clovis North",
        detail:
          "Households around Quail Lake, Clovis North, and Clovis East stay busy with school schedules, upstairs bedroom wings, gas cooktops, and patio doors opening to the backyard. Weekly or bi-weekly visits keep kitchen islands, shower glass, and high-traffic tile entries caught up before hard-water spots set in. Save your Quail Lake gate call-in name, keypad code, or pet notes when booking so our crew clears the gate within your scheduled arrival window.",
      },
      {
        heading: "Older ranch homes near Old Town Clovis and Tarpey Village (93612)",
        detail:
          "Around Pollasky Avenue, Old Town Clovis, and Tarpey Village, older single-story ranches and townhomes sit under mature trees with textured bath tile, paneled doors, and wood cabinets that need steady hand wiping on trim and window sills. When a 93612 rental or listing is empty, our $325+ move-out clean wipes inside cleared pantry shelves, drawers, vanities, and closets, with inside-oven ($45) and empty fridge ($35) cleaning available as add-ons.",
      },
    ],
    localContent:
      "Your Clovis flat rate is set upfront from your square footage, bedrooms, bathrooms, and home condition before we put a crew on the calendar. Starting on your second recurring visit, weekly plans save 20%, bi-weekly saves 15%, and monthly saves 10% while keeping the $165 visit minimum.",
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
          "No. Residential recurring service goes cleaning to cleaning with no contracts. Starting on your second visit, you save 20% weekly, 15% every two weeks, or 10% monthly, and canceling or moving a visit is free up to 24 hours ahead.",
      },
      {
        question: "Do you also clean professional suites and clinics in Clovis?",
        answer:
          "Yes. We clean offices, dental practices, and clinics along Herndon, Temperance, and Clovis Avenue on month-to-month terms with no long contracts. We are insured with a certificate of insurance (COI) available on request.",
      },
      {
        question: "How do Clovis crews handle vinyl plank floors and quartz kitchen islands?",
        answer:
          "Crews dry-vacuum grit off LVP seams first, damp-mop with neutral residue-free cleaner so planks never look streaky, and wipe quartz waterfall counters without abrasive pads or harsh bleach sprays.",
      },
      {
        question: "Can I add inside oven or interior refrigerator cleaning to a Clovis visit?",
        answer:
          "Yes. You can add inside-oven cleaning ($45 when cool and empty) and empty refrigerator cleaning ($35) upfront when booking so your flat total is set before we arrive.",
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
    county: "Madera, Madera Ranchos, Tesoro Viejo & Riverstone",
    areaType: "Corridor route",
    isPrimary: true,
    h1: "House cleaning services in Madera, CA",
    description:
      "We run regular cleaning routes across Madera and Madera Ranchos along with Tesoro Viejo and Riverstone at our standard Fresno rates. Enter your ZIP and home details below to see your flat price with zero travel fees.",
    servedZips: ["93636", "93637"],
    neighborhoods: [
      "Tesoro Viejo",
      "Riverstone",
      "Madera Ranchos",
      "Avenue 12 Corridor (93636)",
      "Highway 41 Corridor (93636)",
      "Central Madera (93637)",
      "Downtown Madera",
      "Madera 93637",
    ],
    nearbyAreas: ["Fresno", "North Fresno", "Woodward Park", "Clovis"],
    routeDispatchHeading: "Cleaning new builds off Highway 41 and established Madera homes",
    routeDispatchParagraphs: [
      "Our Madera service covers two connected areas across 93636 and 93637. Just north of the San Joaquin River off Highway 41 and Avenue 12 in 93636, newer homes in Riverstone and Tesoro Viejo pair textured LVP floors, matte-black bath fixtures, quartz islands, and shutters that pick up fine dust from nearby homebuilding.",
      "Along Avenue 12 in Madera Ranchos (93636), ranch properties deal with orchard dust, indoor-outdoor pets, and hard well or district water on glass showers and tile entries. Over in 93637 across Downtown and Central Madera, homeowners and landlords book scheduled route days for regular upkeep, seasonal deep cleans, and empty-home turnovers.",
    ],
    headings: {
      neighborhoodsList: "Madera communities we serve",
      homeProfiles: "Madera property styles we clean regularly",
      commonJobs: "Common Madera cleaning jobs",
      corridors: "New builds off Highway 41 and ranch homes in Madera",
      tiers: "Madera cleaning services and starting rates",
      checklistLink: "Review our 45-point checklist",
      pricing: "How Madera scheduling and flat pricing work",
      results: "Before and after proof from local jobs",
      workLink: "See full results gallery",
      feedback: "Customer feedback on our deep work",
      guides: "Madera cleaning routes and local guides",
      nearby: "Adjacent Fresno and Clovis coverage",
      faq: "Questions from Madera homeowners",
      closingKicker: "Scheduled routes across 93636 and 93637",
      closingHeading: "Schedule your Madera cleaning",
      secondaryCta: "Check your price above",
    },
    localCorridorGuides: [
      {
        heading: "Tesoro Viejo and Riverstone new-construction villages (93636)",
        detail:
          "Crossing the San Joaquin River on Highway 41 into Riverstone and Tesoro Viejo brings crews straight into fast-growing villages where neighboring phase grading kicks fine dust across porches and window screens. Newly delivered kitchens hold chalky cabinet grit inside drawer glides, butler pantries, and overhead shelving alongside matte-black or brushed-brass plumbing trim that spots easily under harsh sprays. Booking a $325+ empty move-in clean before movers unload or a $235+ deep clean after move-in resets every baseboard, register, and textured vinyl plank floor cleanly. Because 93636 connects directly onto our North Fresno corridor, multiple weekday and Saturday windows stay open each week.",
      },
      {
        heading: "Ranch homes and acreage in Madera Ranchos (93636)",
        detail:
          "Along Avenue 12 through Madera Ranchos, larger single-story ranch homes pick up seasonal orchard dust, outdoor pet hair, and mineral scale from private well or district water. Shower glass, tub surrounds, and tile grout build up white residue faster than city tract baths. Our crews vacuum pet hair along floor edges and spend focused scrubbing time on removable mineral buildup, while letting you know honestly if older glass has permanent etching. Bi-weekly upkeep keeps entry tile and bathrooms easy to maintain all year.",
      },
      {
        heading: "Scheduled route days in Madera (93637)",
        detail:
          "Across Central and Downtown Madera in 93637, we group recurring visits, seasonal deep cleans, and empty rental turnovers onto scheduled Madera route days. Grouping nearby stops lets us charge the exact same $165 standard, $235 deep, and $325 empty move-out starting rates we use in Fresno and Clovis with zero travel fees. If you have a fixed escrow closing or lease inspection date, booking four to seven days ahead gives you the widest choice of morning or afternoon times, with inside-oven ($45) and empty fridge ($35) add-ons priced upfront.",
      },
    ],
    localContent:
      "Communities off Highway 41 in 93636 tie into our North Fresno routes several days a week, while 93637 Madera addresses book onto scheduled Madera route days. Every quote uses our standard $165, $235, and $325 starting floors with zero travel fees.",
    localProof:
      "Homeowners in Madera, Madera Ranchos, Tesoro Viejo, and Riverstone see their flat price upfront, pay $0 today to reserve, and get 1 to 2 cleaners (or 3 on larger deep and move-out jobs) from our insured team of Fresno house cleaners with all vacuums and supplies included. Free cancel or reschedule up to 24 hours before (50% after).",
    localProofParts: {
      before:
        "Homeowners in Madera, Madera Ranchos, Tesoro Viejo, and Riverstone see their flat price upfront, pay $0 today to reserve, and get 1 to 2 cleaners (or 3 on larger deep and move-out jobs) from our insured team of ",
      anchor: "Fresno house cleaners",
      after: " who bring commercial HEPA vacuums and supplies. Free cancel or reschedule up to 24 hours before (50% after).",
    },
    homeProfiles: [
      "Master-planned new builds in Tesoro Viejo and Riverstone (93636) along Hwy 41 and Ave 12",
      "Acreage and ranch houses along Avenue 12 in Madera Ranchos (93636)",
      "Single-family homes, townhomes, and rental turnovers in Central and Downtown Madera (93637)",
    ],
    commonJobs: [
      "Recurring weekly and bi-weekly upkeep along the 93636 Hwy 41 corridor ($165+)",
      "Well-water shower scale, agricultural dust, and builder-dust deep cleans ($235+)",
      "Vacant new-construction move-ins and 93637 rental move-out turnovers ($325+)",
    ],
    bookingNote:
      "Enter 93636 or 93637 above to check your flat price and open route days, or text (559) 785-2822 if you are working around a fixed closing date.",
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
      { href: "/blog/house-cleaning-madera-ranchos-bonadelle-ranchos", label: "Madera Ranchos 93636 cleaning guide" },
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
          "Crews dry-dust shutter slats with microfiber dusters first and wipe matte-black or brushed-brass faucets with gentle neutral cleaners that will not spot powder-coated finishes.",
      },
      {
        question: "Can Madera Ranchos homes with multiple pets get regular bi-weekly floor care?",
        answer:
          "Yes. We vacuum pet hair from baseboards, rugs, and tile edges before damp mopping, and bi-weekly schedules save 15% starting on your second visit.",
      },
    ],
    guideLinks: [
      { href: "/blog/house-cleaning-tesoro-viejo-riverstone-madera", label: "Tesoro Viejo & Riverstone 93636 pricing guide" },
      { href: "/blog/house-cleaning-madera-ranchos-bonadelle-ranchos", label: "Madera Ranchos 93636 cleaning guide" },
      { href: "/blog/same-week-move-out-deep-cleaning-fresno-clovis", label: "Same-week move-out & deep cleaning guide" },
    ],
  },
  {
    slug: "north-fresno",
    name: "North Fresno",
    county: "Fresno County",
    areaType: "Fresno neighborhood",
    isPrimary: false,
    h1: "House cleaning services in North Fresno",
    description:
      "We clean in North Fresno six days a week, from multi-bath homes near Copper River and Palm Bluffs to condos around River Park. Enter your ZIP and home size below to see your flat price.",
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
    routeDispatchHeading: "Cleaning multi-bath North Fresno homes and bluff properties",
    routeDispatchParagraphs: [
      "North Fresno combines the highest concentration of 3,000-plus-square-foot multi-bath residences in the Central Valley with townhomes and condos near River Park and Friant Road. In 93730 and 93720 around Copper River Country Club, Alicante, and Fort Washington, two-story houses pair honed travertine or marble primary baths with tall baseboards, wrought-iron stair railings, and open island kitchens. West into 93711 along Palm Bluffs, Bullard, and the San Joaquin River bluffs off Van Ness Extension, custom estates introduce oiled hardwood, wood shutters, and expansive single-story wings.",
      "We send 1 to 2 cleaners on condos and standard visits (or 3 cleaners on larger deep and move-out jobs) across 93730, 93720, and 93711 so multi-bath homes finish in one reasonable window, and we keep your guardhouse or keypad notes on file for gate entry.",
    ],
    headings: {
      neighborhoodsList: "North-side enclaves covered daily",
      homeProfiles: "North Fresno estates and townhomes we clean",
      commonJobs: "Most booked North Fresno visits",
      corridors: "Local care from Copper River to Palm Bluffs",
      tiers: "North Fresno cleaning services and starting rates",
      checklistLink: "Read the 45-point task list",
      pricing: "How North Fresno pricing works",
      results: "Before and after work from our crews",
      workLink: "View more job photos",
      feedback: "Note from a recurring client",
      guides: "North Fresno route links and neighborhood guides",
      nearby: "Other areas we serve",
      faq: "North Fresno house cleaning questions",
      closingKicker: "Monday through Saturday in North Fresno",
      closingHeading: "Book your North Fresno cleaning",
      secondaryCta: "Check your price above",
    },
    localCorridorGuides: [
      {
        heading: "Gated homes around Copper River and Fort Washington (93730)",
        detail:
          "Golf-course and gated homes in 93730 often combine three to five bathrooms, butler pantries, wrought-iron staircases, double-height foyers, and honed travertine or marble slabs. Because acidic descalers dull natural stone on contact, our North Fresno teams note stone surfaces on your job sheet and use neutral cleaners with low-moisture microfiber floor pads. Saving your Copper River guardhouse name or gate PIN on file keeps morning arrival windows running smoothly. Larger homes at 3,500 square feet and above get a quick photo check before deep or empty move-out visits so the right crew size and flat rate are confirmed upfront.",
      },
      {
        heading: "Custom ranch homes in Palm Bluffs and Van Ness Extension (93711)",
        detail:
          "West along the San Joaquin River bluffs through Palm Bluffs, Van Ness Extension, and Bullard, wide custom ranch homes pair oiled or site-finished oak floors with wood shutters, dining built-ins, and stone-hearth living rooms. Dry river-bluff breezes settle fine dust onto tall window sills and ceiling fan blades between visits. Sending 1 to 2 cleaners (or 3 on larger deep and move-out jobs) keeps kitchen, bathroom, and woodwork tasks moving together so large single-story homes finish in one scheduled block. Weekly and bi-weekly schedules keep granite islands and glass entry doors caught up between family gatherings.",
      },
      {
        heading: "Condos and townhomes near River Park and Champlain (93720)",
        detail:
          "Smaller condos, patio homes, and gated townhomes around River Park, Champlain Drive, and Perrin Avenue are priced strictly by bedroom count, bathrooms, and square footage starting at $165 standard, $235 deep, and $325 empty move-out. Inside-oven ($45) and empty fridge ($35) cleaning are optional add-ons when booking. Share your unit number, guest parking spot, and keypad code so our cleaner gets right to the door.",
      },
    ],
    localContent:
      "Homes up to 3,499 square feet show a flat price online from your bedrooms, bathrooms, and square footage. Homes at 3,500 square feet and larger on deep or empty move-out cleans get a quick photo check first so we confirm crew size and your flat rate upfront.",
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
      "Bi-weekly and weekly recurring home upkeep ($165+)",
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
        href: "/standard-cleaning-fresno",
        ctaLabel: "Standard cleaning in Fresno",
      },
      {
        tier: "Deep cleaning",
        floor: "From $235",
        summary:
          "Detailed scrubbing for walk-in glass showers, double vanities, tall baseboards, AC return vents, and ceiling fans.",
        href: "/deep-cleaning-fresno",
        ctaLabel: "Deep cleaning in Fresno",
      },
      {
        tier: "Move-in / move-out",
        floor: "From $325",
        summary:
          "Vacant North Fresno house and condo turnovers including cleared kitchen cabinetry, butler pantries, drawers, and closets.",
        href: "/move-out-cleaning-fresno",
        ctaLabel: "Move-out cleaning in Fresno",
      },
    ],
    contextualBodyLinks: [
      { href: "/cleaning-services-fresno", label: "House cleaning across Fresno" },
      { href: "/services/standard-cleaning", label: "Standard house cleaning checklist" },
      { href: "/services/deep-cleaning", label: "Deep cleaning details" },
      { href: "/cleaning-services-woodward-park", label: "House cleaning in Woodward Park" },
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
          "Homes under 3,500 square feet show a flat price online right away. At 3,500 square feet and above on deep or empty move-out cleans, share a few room photos or layout details so we confirm the right crew size and flat rate before arrival.",
      },
      {
        question: "Can we coordinate guardhouse check-ins at Copper River or bluff gates?",
        answer:
          "Yes. Share the gate street, guardhouse call-in instructions, or keypad code when booking so our crew clears the gate smoothly within your scheduled arrival window.",
      },
      {
        question: "How many cleaners show up for a four-bath North Fresno house?",
        answer:
          "We send 1 to 2 cleaners on standard visits and up to 3 cleaners on larger deep or move-out jobs across 93730, 93720, and 93711 so bathrooms, stairs, kitchens, and floors finish in one scheduled block.",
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
      "Old Fig Garden ranch homes have real oak floors and vintage bath tile that need careful hand work without harsh sprays. Enter your ZIP and room count below to see a clear flat price for your home.",
    servedZips: ["93711"],
    neighborhoods: [
      "Old Fig Garden",
      "Van Ness Boulevard (Christmas Tree Lane)",
      "Fig Garden Loop",
      "Palm & Bullard Streets",
      "Maroa & Fruit Streets",
    ],
    nearbyAreas: ["Fresno", "North Fresno", "Woodward Park", "Tower District", "Clovis"],
    routeDispatchHeading: "Caring for Old Fig Garden hardwood floors and vintage bath tile",
    routeDispatchParagraphs: [
      "Old Fig Garden stands apart from newer Fresno tract developments in both materials and layout. Wide tree-lined lots under mature deodar cedars, pines, and sycamores surround sprawling single-story ranch houses, mid-century modern residences, and remodeled traditional estates. Inside, formal living rooms, dens, sunrooms, and long bedroom hallways often run across site-finished white oak, parquet, brick pavers, slate entries, and original colored ceramic bathroom tile.",
      "Canopy pollen in spring and dry needle drop through summer push fine outdoor grit onto porch thresholds, brick hearths, louvered wood shutters, and deep window casings. Our Fig Garden crews dry-vacuum floor seams carefully before using controlled damp microfiber pads that never puddle on wood, and scrub vintage porcelain tubs and stone showers without harsh scouring powders or acid sprays.",
    ],
    headings: {
      neighborhoodsList: "Old Fig Garden streets we clean",
      homeProfiles: "Custom ranch and mid-century layouts",
      commonJobs: "Common Fig Garden cleaning jobs",
      corridors: "Woodwork and bath care across Old Fig Garden",
      tiers: "Fig Garden cleaning services and starting rates",
      checklistLink: "See complete 45-point scope",
      pricing: "How Fig Garden pricing works",
      results: "Real detail work from New Star crews",
      workLink: "See before and after archive",
      feedback: "What clients say on Google",
      guides: "Fig Garden service pages and surface guides",
      nearby: "Neighboring Fresno and Clovis routes",
      faq: "Fig Garden cleaning questions",
      closingKicker: "Weekday and Saturday visits in Fig Garden",
      closingHeading: "Book your Fig Garden cleaning",
      secondaryCta: "Check your price above",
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
        heading: "Mid-century tile care and empty-home cleans near Maroa and Bullard",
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
        href: "/standard-cleaning-fresno",
        ctaLabel: "Standard cleaning in Fresno",
      },
      {
        tier: "Deep cleaning",
        floor: "From $235",
        summary:
          "Hand-wiped paneled doors, wainscoting, built-in ledges, shutters, baseboards, vents, and non-abrasive vintage tile scrubbing.",
        href: "/deep-cleaning-fresno",
        ctaLabel: "Deep cleaning in Fresno",
      },
      {
        tier: "Move-in / move-out",
        floor: "From $325",
        summary:
          "Vacant Fig Garden ranch and cottage turnovers including cleared hallway linen drawers, pantries, cabinets, and cedar closets.",
        href: "/move-out-cleaning-fresno",
        ctaLabel: "Move-out cleaning in Fresno",
      },
    ],
    contextualBodyLinks: [
      { href: "/cleaning-services-fresno", label: "House cleaning across Fresno" },
      { href: "/services/deep-cleaning", label: "Deep cleaning details" },
      { href: "/services/move-out-cleaning", label: "Move-in and move-out details" },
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
      "Our teams work around Woodward Park and Friant Road six days a week, cleaning two-story family houses and patio homes with all supplies included. Enter your ZIP and home details below to check your flat price.",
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
    routeDispatchHeading: "Cleaning two-story Woodward Park homes and walk-in showers",
    routeDispatchParagraphs: [
      "Neighborhoods bordering Woodward Park and Woodward Lake in 93720 keep our North Fresno crews busy six days a week. Between Shepherd Avenue, Audubon Drive, Champlain, and Perrin, family residences typically span 2,200 to 3,600 square feet across two levels with vaulted entryways, carpeted bedrooms upstairs, travertine or wide porcelain tile downstairs, and multi-head glass shower enclosures. Alongside those larger layouts, gated townhomes and patio communities off Friant Road and River Park book compact recurring visits.",
      "Summer air conditioning and dry bluffs around the park pull fine trail dust onto return registers, plantation shutter louvers, stair balusters, and sliding patio door tracks, while Fresno hard water leaves mineral rings on chrome and frameless glass. Scheduling from exact bathroom count and square footage gives crews the time needed to wipe both stories without rushing.",
    ],
    headings: {
      neighborhoodsList: "93720 communities on our Woodward Park loop",
      homeProfiles: "Woodward Park layouts we service weekly",
      commonJobs: "Frequent 93720 cleaning jobs",
      corridors: "How we clean around Woodward Lake and Friant Road",
      tiers: "Woodward Park cleaning services and starting rates",
      checklistLink: "Open full 45-point checklist",
      pricing: "Instant 93720 flat rates and recurring savings",
      results: "Before and after proof from New Star teams",
      workLink: "Inspect full work gallery",
      feedback: "Customer feedback on Google",
      guides: "Woodward Park service routes and 93720 guides",
      nearby: "Other areas we serve",
      faq: "Woodward Park 93720 cleaning FAQs",
      closingKicker: "Six days a week around Woodward Park",
      closingHeading: "Schedule your Woodward Park visit",
      secondaryCta: "Check your price above",
    },
    localCorridorGuides: [
      {
        heading: "Two-story homes around Woodward Lake and Shepherd Avenue",
        detail:
          "Cul-de-sacs around Woodward Lake, Audubon Drive, and Shepherd Avenue are filled with 2,200-to-3,600-square-foot two-story family homes with upstairs bedroom wings, shared kids' baths, large kitchen islands, and tile or travertine downstairs. Weekly (20% off starting on your second visit) and bi-weekly (15% off) cleanings keep range hoods, stair railings, and upstairs showers from building up grime. Because our crews are in 93720 six days a week, moving from a first deep clean onto a regular weekday slot is simple.",
      },
      {
        heading: "Homes along Champlain and Fort Washington (93720 & 93730)",
        detail:
          "Dry air off the park trails and bluffs pushes fine dust onto wood shutters, ceiling air returns, patio door tracks, and tall baseboards, while Fresno hard water spots frameless shower glass. Our $235+ deep clean sets aside time to scrub shower doors and grout and hand-wipe trim across both floors before lighter recurring upkeep. Sending 1 to 2 cleaners (or 3 on larger deep and move-out jobs) keeps multi-bath visits on schedule.",
      },
      {
        heading: "Gated townhomes and condos off Friant Road and River Park",
        detail:
          "Gated patio homes, multi-level townhomes, and condos along Friant Road and River Park book compact recurring plans and empty-unit turnovers all year. Our vacant $325+ move-in and move-out tier automatically includes wiping cleared kitchen cabinetry, butler pantries, bathroom drawers, and walk-in closet shelves, while inside-oven ($45) and empty-fridge ($35) interiors stay optional so you only pay for appliances that need work. Add HOA gate codes, unit numbers, and guest parking spots during booking so your team enters on time.",
      },
    ],
    localContent:
      "Your 93720 flat rate scales directly from your bedrooms, bathrooms, and square footage for one-time or recurring visits. Starting on your second recurring clean, weekly visits save 20% and bi-weekly visits save 15% (or 10% monthly, $165 visit minimum).",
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
        href: "/standard-cleaning-fresno",
        ctaLabel: "Standard cleaning in Fresno",
      },
      {
        tier: "Deep cleaning",
        floor: "From $235",
        summary:
          "Scrubs mineral-spotted shower glass and tubs while hand-wiping 93720 shutters, baseboards, vents, and ceiling fans.",
        href: "/deep-cleaning-fresno",
        ctaLabel: "Deep cleaning in Fresno",
      },
      {
        tier: "Move-in / move-out",
        floor: "From $325",
        summary:
          "Empty 93720 house and townhome turnovers with cleared kitchen cabinets, butler pantries, drawers, and walk-in closets wiped.",
        href: "/move-out-cleaning-fresno",
        ctaLabel: "Move-out cleaning in Fresno",
      },
    ],
    contextualBodyLinks: [
      { href: "/cleaning-services-fresno", label: "House cleaning across Fresno" },
      { href: "/services/standard-cleaning", label: "Recurring standard cleaning scope" },
      { href: "/services/deep-cleaning", label: "Deep cleaning scope" },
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
          "Standard visits start at $165 for condos and smaller patio homes and scale upfront by bedrooms, bathrooms, and square footage on larger two-story houses. Bi-weekly schedules save 15% starting on your second visit.",
      },
      {
        question: "Can your crew tackle hard-water haze on frameless 93720 shower doors?",
        answer:
          "Yes. Deep cleaning ($235+) allocates scrubbing time for mineral buildup, soap residue, and tile grout, followed by dry polishing on glass and fixtures. Permanent glass etching from years of untreated water is noted upfront.",
      },
      {
        question: "Do we need to be home during a Woodward Park cleaning appointment?",
        answer:
          "No. Many 93720 clients leave a garage keypad code, smart-lock PIN, or gate pass for their scheduled arrival window and check the house once we finish.",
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
      "We clean older Craftsman bungalows and rental units across the Tower District using gentle products safe for original hardwood and vintage tile. Enter your ZIP and unit size below to see your flat rate upfront.",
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
    routeDispatchHeading: "Cleaning historic Tower District bungalows and rental units",
    routeDispatchParagraphs: [
      "Properties across 93728 around Olive, Wishon, Echo, Palm, Wilson Island, and Fresno High carry architectural details you never see in modern subdivisions: narrow-plank oak floors, coved plaster ceilings, thick five-panel doors, dining-room built-in buffets, floor heating grates, and original hex or subway tile bathrooms with cast-iron tubs. Lively central streets also push steady urban dust onto front porch entries, deep wood window sills, and screen tracks.",
      "We also handle plenty of tenant and landlord move-out cleans for studios, upstairs walk-ups, carriage units, and duplexes. Narrow shared driveways and alley parking make quick access notes helpful before we arrive, and we use non-scratch cleaners on older porcelain tubs and vintage tile glaze.",
    ],
    headings: {
      neighborhoodsList: "93728 blocks and historic pockets",
      homeProfiles: "Tower District bungalows and multi-unit homes",
      commonJobs: "Most requested 93728 cleaning visits",
      corridors: "Woodwork care and apartment turnovers in 93728",
      tiers: "Tower District cleaning services and starting rates",
      checklistLink: "Check our 45-point checklist",
      pricing: "Upfront 93728 pricing for studios to historic homes",
      results: "Completed detail cleans by local teams",
      workLink: "See before and after portfolio",
      feedback: "What clients say on Google",
      guides: "Tower District routes and turnover resources",
      nearby: "Other Fresno and Clovis areas",
      faq: "Tower District 93728 questions",
      closingKicker: "Monday through Saturday in 93728",
      closingHeading: "Reserve your Tower District clean",
      secondaryCta: "Check your price above",
    },
    localCorridorGuides: [
      {
        heading: "Craftsman bungalows near Wishon and Fresno High",
        detail:
          "Bungalows built in the 1920s through 1940s along Wishon, Echo, and the Fresno High blocks showcase thick painted or stained trim, picture rails, dining-room built-in buffets, floor heating registers, and narrow-plank oak flooring. Street traffic and older double-hung windows pull dark central-city dust onto deep sills and screen ledges. Our $235+ deep clean slows down to hand-wipe woodwork, ledges, and baseboards while mopping oak floors with low-moisture microfiber pads so water never sits inside older wood seams. Many Wishon and Fresno High households start with a one-time deep clean and move onto monthly or bi-weekly upkeep so built-in millwork stays clear.",
      },
      {
        heading: "Historic two-story homes in Wilson Island and along Van Ness",
        detail:
          "Larger two-story period homes in Wilson Island and along Fulton and Van Ness feature original hex floor tile, vintage glazed subway tile surrounds, pedestal sinks, and heavy cast-iron tubs. Harsh scouring powders dull older enamel and strip grout sealers quickly. Crews bring non-scratch bathroom cleaners, HEPA vacuums for stairs and rugs, and color-coded cloths to keep compact kitchens, butler nooks, and period bathrooms clean on weekly, bi-weekly, or monthly schedules starting at $165. Note vintage brass hardware, original linoleum, or fragile glass cupboard doors in your booking details so the crew brings the gentlest cloths.",
      },
      {
        heading: "Duplex and apartment turnovers near Olive and Palm",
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
        href: "/standard-cleaning-fresno",
        ctaLabel: "Standard cleaning in Fresno",
      },
      {
        tier: "Deep cleaning",
        floor: "From $235",
        summary:
          "Hand detail for thick Craftsman baseboards, picture rails, built-ins, floor registers, and older tiled tub surrounds.",
        href: "/deep-cleaning-fresno",
        ctaLabel: "Deep cleaning in Fresno",
      },
      {
        tier: "Move-in / move-out",
        floor: "From $325",
        summary:
          "Vacant 93728 apartment, duplex, and bungalow turns including cleared vintage cupboards, drawers, medicine cabinets, and closets.",
        href: "/move-out-cleaning-fresno",
        ctaLabel: "Move-out cleaning in Fresno",
      },
    ],
    contextualBodyLinks: [
      { href: "/cleaning-services-fresno", label: "House cleaning across Fresno" },
      { href: "/services/move-out-cleaning", label: "Vacant move-out cleaning scope" },
      { href: "/services/deep-cleaning", label: "Deep cleaning scope" },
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
        question: "Do you carry liability insurance for Tower District landlords and property managers?",
        answer:
          "Yes. Payment captures only after the cleaning is finished, and New Star Cleaning is insured with a certificate of insurance (COI) available on request.",
      },
    ],
    guideLinks: [
      { href: "/blog/apartment-move-out-cleaning-fresno", label: "Fresno apartment & duplex move-out pricing" },
      { href: "/blog/move-out-cleaning-checklist-before-inspection", label: "Rental turnover inspection checklist" },
    ],
  },
];
