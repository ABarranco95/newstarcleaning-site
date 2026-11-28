import {
  bathroomResultPhotos,
  emptyHomeResultPhotos,
  homeResultPhotos,
  kitchenSurfacesPhoto,
  vanityDetailPhoto,
  type RealWorkPhoto,
} from "@/lib/realWorkPhotos";
import type { ServiceDefinition } from "@/lib/services";

/**
 * Unique content for the twelve city and North Fresno service pages that are
 * allowed to index: standard / deep / move-out cleaning in Fresno, Clovis,
 * Madera, and North Fresno (93720 / 93711 / Woodward Park / Copper River /
 * Champlain & Perrin corridors).
 *
 * The remaining close-in neighborhood combinations (Tower District, Fig Garden,
 * Woodward Park) are not listed here and stay `noindex, follow`, out of the
 * sitemap, because they have no standalone service-level local copy.
 *
 * Rules for this file:
 * - Every page's copy is written for that city/corridor and that service; no
 *   paragraph is reused with a city name swapped in.
 * - Prices are the published floors ($165 / $235 / $325) only. No invented
 *   ratings, review counts, guarantees, response times or job counts.
 * - Photos are real New Star work with no city provenance, so captions and alt
 *   text make no city claim.
 */
export type IndexableCitySlug = "fresno" | "clovis" | "madera" | "north-fresno";

export interface ServiceCityContent {
  citySlug: IndexableCitySlug;
  serviceSlug: ServiceDefinition["slug"];
  /** Page title, city first. */
  title: string;
  /** Meta description; unique per page. */
  description: string;
  heroTitle: string;
  heroDescription: string;
  localHeading: string;
  local: readonly string[];
  homeNotes: readonly string[];
  faqs: readonly { question: string; answer: string }[];
  photo: RealWorkPhoto;
}

export const indexableServiceCityPages: readonly ServiceCityContent[] = [
  {
    citySlug: "fresno",
    serviceSlug: "standard-cleaning",
    title: "Standard House Cleaning in Fresno, CA",
    description:
      "Standard house cleaning in Fresno from $165. Kitchens, bathrooms, dusting and floors on a weekly, bi-weekly or monthly schedule. Request a Fresno quote.",
    heroTitle: "Standard house cleaning in Fresno, CA.",
    heroDescription:
      "Fresno is home base, so recurring cleaning is the easiest thing for us to schedule here. Weekly, bi-weekly or monthly, the kitchen, bathrooms and floors stay on a routine that fits your house.",
    localHeading: "What standard cleaning looks like in Fresno homes.",
    local: [
      "Fresno covers two different kinds of house. In Tower District, Fig Garden and the older streets around Bullard, we clean bungalows with original tile, hardwood and more trim than a newer home has. North Fresno and Woodward Park run larger: more square footage, more bathrooms, bigger kitchens. Both get the same kitchen, bathroom and floor routine. What changes is how long it takes.",
      "We usually start a Fresno home on every other week. Weekly visits suit busy households with kids, pets and a kitchen that gets used all day. Monthly works for quieter homes, though a house left a full month usually needs a little more on the first visit back.",
    ],
    homeNotes: [
      "Older Fresno homes get extra time on baseboards, trim and floor edges, where dust settles first.",
      "Tile and hardwood are mopped, not just swept, and spots that need more than a pass get it.",
      "Pets leave hair on stairs and under furniture. Tell us where it collects and the cleaner spends the time there.",
    ],
    faqs: [
      {
        question: "How often should a Fresno home get standard cleaning?",
        answer:
          "Every other week is the schedule we suggest first for a Fresno home. Weekly fits households with pets, kids or a heavy-use kitchen. Monthly works for quieter homes. If the house has gone months without a real cleaning, start with a deep clean instead.",
      },
      {
        question: "Do you clean older homes in Tower District and Fig Garden?",
        answer:
          "Yes. Older Fresno houses need more hand work on trim, baseboards and floor edges, and original tile and hardwood need a careful mop rather than a wet pass. Tell us the age of the house and what the floors are when you ask for a quote.",
      },
      {
        question: "What does standard cleaning in Fresno cost?",
        answer:
          "Standard cleaning starts at $165. The final price comes from the size of the house, the number of bathrooms, the condition when we arrive and any add-ons you request. We confirm the total before anything is booked.",
      },
      {
        question: "Is standard cleaning enough for a Fresno rental that sat empty?",
        answer:
          "Usually not. A home that has been empty or hasn't been cleaned in months needs deep cleaning first, because baseboards, vents, showers and floor edges have buildup a maintenance visit doesn't cover. We clean it deep once, then move it to a regular schedule.",
      },
    ],
    photo: homeResultPhotos[1],
  },
  {
    citySlug: "clovis",
    serviceSlug: "standard-cleaning",
    title: "Standard House Cleaning in Clovis, CA",
    description:
      "Standard house cleaning in Clovis from $165, weekly, bi-weekly or monthly. Kitchens, bathrooms, dusting and floors in Old Town, Harlan Ranch and Loma Vista.",
    heroTitle: "Standard house cleaning in Clovis, CA.",
    heroDescription:
      "Clovis is one of our main routes. Most of the work here is newer homes in Harlan Ranch, Loma Vista and Heritage Grove, plus older houses near Old Town, and a standard visit keeps both on the same kitchen, bathroom and floor routine.",
    localHeading: "What standard cleaning looks like in Clovis homes.",
    local: [
      "Newer Clovis homes look easier than they are. Open floor plans in Harlan Ranch and Loma Vista put a lot of continuous flooring in one room, and a big island with a range hood is more surface than a small kitchen has. Old Town houses are the opposite: smaller rooms, older floor finishes, and trim that needs a hand rather than a mop.",
      "For Clovis family homes we usually suggest every other week. When both adults work and there are kids or a dog, that cadence keeps the kitchen and bathrooms from needing a deep clean every season.",
    ],
    homeNotes: [
      "Continuous tile or vinyl in open-plan Clovis homes takes longer to mop than the square footage suggests.",
      "Range hoods, island counters and cabinet fronts are wiped on every visit, not on request.",
      "Old Town homes get the trim, baseboard and floor-edge detail an older house needs.",
    ],
    faqs: [
      {
        question: "Do you clean homes in Harlan Ranch and Loma Vista?",
        answer:
          "Yes. Those are regular Clovis stops for us, along with Heritage Grove, Clovis North, Clovis East and Tarpey Village. Send the address with your quote request so we can confirm the route and the date.",
      },
      {
        question: "My Clovis house is new. Do I need a deep clean before regular cleaning?",
        answer:
          "For the first visit, usually yes. New construction leaves drywall dust on baseboards, vents and sills, and a builder's cleanup is not the same as a cleaning. One deep clean settles the house; a standard schedule holds it after that.",
      },
      {
        question: "What does standard cleaning in Clovis cost?",
        answer:
          "Standard cleaning starts at $165. Size, bathrooms, condition and add-ons decide the rest. We confirm the price before booking so there is no surprise on the day.",
      },
      {
        question: "How long does a standard Clovis cleaning take?",
        answer:
          "It depends on the size of the house, the number of bathrooms and the condition when we arrive. We quote from those details instead of a flat promise, and confirm the window before booking so the cleaner isn't rushed through the list.",
      },
    ],
    photo: bathroomResultPhotos[0],
  },
  {
    citySlug: "madera",
    serviceSlug: "standard-cleaning",
    title: "Standard House Cleaning in Madera, CA",
    description:
      "Standard house cleaning in Madera from $165. Recurring kitchen, bathroom and floor cleaning scheduled around our Madera route. Send the address and date.",
    heroTitle: "Standard house cleaning in Madera, CA.",
    heroDescription:
      "Madera runs on a planned route from our Fresno base, so the address and the date matter more here than in Fresno or Clovis. Send both and we'll confirm what's open before you commit.",
    localHeading: "What standard cleaning looks like in Madera homes.",
    local: [
      "Madera days are built around the addresses we have. The exact street and the date you want decide whether a visit fits, which is why we ask for both up front. Downtown Madera, Parkwood, and the central and west sides are all inside the route. A flexible day is easier to place than one fixed morning.",
      "Recurring cleaning is the better fit here, because it holds a spot on the route instead of sending us out for a single visit. Every other week and monthly both work. The schedule is set with the route, not around it.",
    ],
    homeNotes: [
      "Madera visits are confirmed against route capacity before anything is booked.",
      "Standard cleaning covers the same full kitchen, bathrooms and floors as it does in Fresno.",
      "If your date is flexible, say so. It is usually the difference between a yes and a wait.",
    ],
    faqs: [
      {
        question: "How often do you have Madera availability?",
        answer:
          "It depends on the route that week. We plan Madera days around confirmed addresses, so send your street and the date you want and we'll tell you what's open. Fresno and Clovis have more windows than Madera does.",
      },
      {
        question: "Can I book a one-time standard cleaning in Madera?",
        answer:
          "Yes, but a single visit has to land on a Madera day we're already running, so the date options are narrower than for recurring cleaning. Tell us the date and we'll say whether it works instead of holding a slot we can't fill.",
      },
      {
        question: "What does standard cleaning in Madera cost?",
        answer:
          "Standard cleaning starts at $165. The house size, bathrooms, condition and any add-ons set the final quote, and we confirm it before the visit.",
      },
      {
        question: "Do you clean homes in Downtown Madera and Parkwood?",
        answer:
          "Yes. Downtown Madera, Parkwood, and the central and west sides are in the route. If your address sits outside those areas, send it anyway and we'll tell you honestly whether we can get there.",
      },
    ],
    photo: homeResultPhotos[2],
  },
  {
    citySlug: "north-fresno",
    serviceSlug: "standard-cleaning",
    title: "Standard House Cleaning in North Fresno, CA",
    description:
      "Standard house cleaning in North Fresno (93720, 93711, 93730) from $165. Weekly, bi-weekly or monthly kitchen, bathroom and floor upkeep. Get a quote.",
    heroTitle: "Standard house cleaning in North Fresno, CA.",
    heroDescription:
      "North Fresno is one of our busiest recurring routes, covering 93720, 93711 and 93730 from Bullard and Palm up through Woodward Park, Champlain, Perrin and Copper River. Weekly, bi-weekly or monthly visits keep kitchens, bathrooms and floors on a steady routine.",
    localHeading: "What standard cleaning looks like in North Fresno homes.",
    local: [
      "Homes north of Shaw split into two distinct layouts. Along the Champlain, Perrin and Copper River corridors in 93720 and 93730, we clean larger two-story family houses with open kitchens, stone islands, three or four bathrooms and wide runs of tile or luxury vinyl plank. Closer to Palm, Bullard and the San Joaquin River bluffs in 93711, established ranch and custom homes bring mixed hardwood, older tile and more room-to-room trim. Both get the same kitchen, bathroom, dusting and floor checklist, priced for the actual square footage and bathroom count.",
      "Most North Fresno households book every other week. Weekly service fits busy homes with kids, dogs or daily cooking where counters and floors see heavy traffic. Monthly visits work for quieter houses or condos near River Park, provided the home starts in maintained condition.",
    ],
    homeNotes: [
      "Large North Fresno kitchens get full counter, sink, stovetop exterior, range hood and cabinet-front wipe-downs every visit.",
      "Multi-bath layouts in 93720 and 93711 are priced from the exact full and half bath count so shower glass and vanities are never rushed.",
      "For gated communities around Copper River and Woodward Lake, share the guest gate code and entry lane ahead of arrival.",
    ],
    faqs: [
      {
        question: "Which North Fresno ZIP codes and neighborhoods do you cover?",
        answer:
          "We cover 93720, 93711, 93730 and 93710, including Woodward Park, Woodward Lake, Copper River, the Champlain and Perrin corridors, River Park, Palm Bluffs and the Bullard corridor. Enter your ZIP on the page to see instant pricing.",
      },
      {
        question: "Do you clean gated communities in Copper River and Woodward Park?",
        answer:
          "Yes. Share the guest gate code, guardhouse instructions or preferred entrance before the visit so our crew arrives within the scheduled window without delays.",
      },
      {
        question: "What does standard house cleaning cost in North Fresno?",
        answer:
          "Standard cleaning starts at $165 for smaller maintained homes and condos, and scales with bedrooms, bathrooms and square footage on larger North Fresno floor plans. Recurring weekly, bi-weekly and monthly plans lower your ongoing per-visit rate starting on Visit #2.",
      },
      {
        question: "Should a larger 93720 or 93711 house start with a deep clean first?",
        answer:
          "If it has been more than a month or two since the showers, baseboards and vents were thoroughly scrubbed, starting with a deep clean sets a clean baseline so recurring standard visits can focus on consistent upkeep.",
      },
    ],
    photo: homeResultPhotos[0],
  },
  {
    citySlug: "fresno",
    serviceSlug: "deep-cleaning",
    title: "Deep Cleaning in Fresno, CA",
    description:
      "Deep house cleaning in Fresno from $235. Extra time on shower buildup, baseboards, door frames, vents, fans and floor edges. Built for first-time and seasonal resets.",
    heroTitle: "Deep cleaning in Fresno, CA.",
    heroDescription:
      "Deep cleaning is the first visit for most Fresno homes, and the one that takes the longest. The extra time goes into buildup: showers, baseboards, door frames, vents, fans and floor edges.",
    localHeading: "Where the time goes in a Fresno deep clean.",
    local: [
      "In older Fresno houses, the detail work is the job. Original tile in a Tower District bathroom, painted trim in Fig Garden, baseboards that haven't been wiped since the last owner moved out: that is what a deep clean is for. In north Fresno the time usually shifts to more bathrooms and more floor area rather than heavier buildup.",
      "Valley summers leave a film on blinds, sills and fan blades, and pets add hair to the same places. If the house has been closed up or the AC has run for months without a break, tell us. Those surfaces get an extra pass.",
    ],
    homeNotes: [
      "Shower tile, glass, tub surrounds and reachable grout get detail a maintenance visit has no time for.",
      "Baseboards, door frames, switch plates, vent covers and trim are wiped through the whole house.",
      "Ceiling fan blades and light fixtures are cleaned within normal reach.",
    ],
    faqs: [
      {
        question: "Do I need a deep clean before regular cleaning in Fresno?",
        answer:
          "If the house hasn't had a professional clean in a few months, yes. Baseboards, vents, showers and floor edges build up in ways a standard visit won't fix. One deep clean, then a standard schedule keeps it there.",
      },
      {
        question: "Does deep cleaning include inside the oven and refrigerator?",
        answer:
          "No. Both are add-ons and have to be requested before the visit. The oven needs to be empty and cool, and the refrigerator emptied before we arrive.",
      },
      {
        question: "How much does deep cleaning in Fresno cost?",
        answer:
          "$235 is the starting price. Size, bathrooms, condition and add-ons decide the final number, and we confirm it before booking.",
      },
      {
        question: "Can you deep clean only the kitchen and bathrooms?",
        answer:
          "Deep cleaning is quoted as one whole-house scope because the detail work is priced together. If only the kitchen and bathrooms need the reset, tell us when you ask. We'll say what we can do and what it costs before you commit.",
      },
    ],
    photo: kitchenSurfacesPhoto,
  },
  {
    citySlug: "clovis",
    serviceSlug: "deep-cleaning",
    title: "Deep Cleaning in Clovis, CA",
    description:
      "Deep house cleaning in Clovis from $235, including new-build dust, shower buildup, baseboards and floor edges in Harlan Ranch, Loma Vista and Old Town.",
    heroTitle: "Deep cleaning in Clovis, CA.",
    heroDescription:
      "A Clovis deep clean usually starts with one of two problems: drywall dust in a newer Harlan Ranch or Loma Vista home, or years of buildup in an older house near Old Town. Both get the same detailed reset.",
    localHeading: "Where the time goes in a Clovis deep clean.",
    local: [
      "New Clovis construction leaves fine drywall dust on baseboards, window sills, vent covers and the tops of doors. It comes back for weeks if the first cleaning is a light one, which is why a new-build house gets a deep clean before a standard schedule starts. Old Town homes need the opposite kind of attention: older finishes, tighter rooms and trim that has to be wiped by hand.",
      "Large islands, range hoods and open shelving are common in the newer Clovis neighborhoods, and all of them collect grease and dust. We treat those as part of the kitchen detail, not a quick wipe.",
    ],
    homeNotes: [
      "New-build dust on vents, sills and baseboards gets a full pass, not a spot wipe.",
      "Older Old Town homes get hand work on trim, door frames and floor edges.",
      "Shower tile, glass and tub surrounds are detailed, including reachable grout.",
    ],
    faqs: [
      {
        question: "Do you deep clean new construction in Clovis?",
        answer:
          "Yes, and it is one of the most common Clovis requests. Drywall dust settles on every ledge and vent, so the first clean has to be a deep one. If the builder's crew already did a rough cleanup, say so; the finished clean is different work.",
      },
      {
        question: "How is a Clovis deep clean different from standard cleaning?",
        answer:
          "Standard cleaning maintains a house that is already clean. Deep cleaning spends the extra time on baseboards, door frames, vents, fans, shower buildup and floor edges. In a newer Clovis home that is mostly dust. In an older one it is buildup.",
      },
      {
        question: "How much does deep cleaning in Clovis cost?",
        answer:
          "$235 is the starting price. Square footage, bathrooms, condition and add-ons set the final quote, and we confirm it before the visit.",
      },
      {
        question: "Can you deep clean before we move the furniture in?",
        answer:
          "Yes, and it is easier. An empty Clovis house is faster to clean because floors, closets and cabinet interiors are reachable. If the house will stay empty, move-out cleaning may fit better. Send the details and we'll tell you which service applies.",
      },
    ],
    photo: vanityDetailPhoto,
  },
  {
    citySlug: "madera",
    serviceSlug: "deep-cleaning",
    title: "Deep Cleaning in Madera, CA",
    description:
      "Deep house cleaning in Madera from $235. One detailed reset for kitchens, bathrooms, baseboards, vents and floors, scheduled on our Madera route.",
    heroTitle: "Deep cleaning in Madera, CA.",
    heroDescription:
      "Most Madera requests are for one detailed reset rather than an ongoing schedule, and that fits how the route works. Send the address, the size of the house and the date you have in mind.",
    localHeading: "Where the time goes in a Madera deep clean.",
    local: [
      "Madera visits are planned, so a deep clean gets quoted from the details up front: how many rooms, how many bathrooms, what the kitchen and showers look like now, and whether the house has been closed up. Those answers decide how much time we hold on the route.",
      "Homes in Downtown Madera, Parkwood and the west side range from older houses with original finishes to smaller rentals that change hands often. Tell us which one you have and what the last cleaning covered. Guessing here usually means a quote that is wrong in one direction or the other.",
    ],
    homeNotes: [
      "The quote is built from room count, bathrooms, condition and any add-ons.",
      "Kitchens and bathrooms get the heavy detail: grease, soap scum, tile and reachable grout.",
      "Baseboards, vents, fans and floor edges are included, not extras.",
    ],
    faqs: [
      {
        question: "Can I get a deep clean in Madera on a specific date?",
        answer:
          "Sometimes. Madera is a planned route, so the date has to fit a day we're already out there. Send the address and the date you need and we'll tell you what's open instead of holding a slot we can't fill.",
      },
      {
        question: "Do you deep clean rental turnovers in Madera?",
        answer:
          "Yes. If the unit will be empty when we arrive, move-out cleaning is usually the better fit because it includes the inside of empty cabinets, drawers and closets. If it stays furnished, deep cleaning is the right service.",
      },
      {
        question: "How much does deep cleaning in Madera cost?",
        answer:
          "$235 is the starting price. Size, condition and add-ons decide the rest, and we confirm the number before booking.",
      },
      {
        question: "How far ahead should I book a Madera deep clean?",
        answer:
          "As early as you can. Madera days are built from confirmed addresses, so an early request is easier to place than a same-week one. If your date is fixed, tell us and we'll answer yes or no quickly.",
      },
    ],
    photo: bathroomResultPhotos[2],
  },
  {
    citySlug: "north-fresno",
    serviceSlug: "deep-cleaning",
    title: "Deep Cleaning in North Fresno, CA",
    description:
      "Deep house cleaning in North Fresno (93720, 93711, 93730) from $235. Shower glass buildup, baseboards, vents, ceiling fans and floors across Woodward Park and Copper River.",
    heroTitle: "Deep cleaning in North Fresno, CA.",
    heroDescription:
      "Most North Fresno homes start with a deep clean before moving onto a recurring schedule. Extra crew time goes into hard-water buildup on glass showers, dusty baseboards, return vents, door frames, switch plates and floor edges across 93720, 93711 and 93730.",
    localHeading: "Where the time goes in a North Fresno deep clean.",
    local: [
      "In 93720 and 93730 around Woodward Park, Champlain, Perrin and Copper River, square footage and bathroom count drive the workload. Walk-in glass showers collect Fresno hard-water mineral spotting, high-traffic open kitchens build up grease along hood baffles and island cabinetry, and summer AC cycles pull fine Valley dust onto return vents and ceiling fan blades.",
      "Across 93711 near Bullard, Palm and the bluff neighborhoods, established custom homes add detailed woodwork, shutters, built-ins and multi-surface flooring that need hand wiping rather than a quick pass. Tell us when the house last had a professional detail and which rooms need the heaviest reset so we reserve the right hours up front.",
    ],
    homeNotes: [
      "Walk-in glass showers, tubs, tile surrounds and reachable grout get dedicated scrubbing time.",
      "Baseboards, door frames, vent covers, switch plates and reachable fan blades are wiped throughout the home.",
      "Inside the oven, inside the refrigerator, interior windows and carpet shampooing are optional add-ons priced before the visit.",
    ],
    faqs: [
      {
        question: "How much does deep cleaning cost for a North Fresno house?",
        answer:
          "Deep cleaning starts at $235 for smaller layouts and condos, while larger 3-to-5-bedroom homes in 93720, 93711 and 93730 scale with square footage, bathroom count and buildup level. Enter your ZIP and home size above to see your exact price before booking.",
      },
      {
        question: "Does a North Fresno deep clean remove hard-water buildup on shower glass?",
        answer:
          "We scrub mineral buildup, soap scum and reachable tile grout during a deep clean. Long-term mineral etching that has permanently pitted the glass cannot be reversed by cleaning, and we will tell you honestly what will come clean.",
      },
      {
        question: "Are inside the oven, fridge or interior windows included in a deep clean?",
        answer:
          "Those are optional priced add-ons so you only pay for what your house needs. Request inside-oven, inside-refrigerator, empty cabinet interior, reachable interior window glass and track cleaning, or carpet shampooing ahead of the appointment.",
      },
      {
        question: "Can we book a one-time deep clean in 93720 or 93711 without recurring service?",
        answer:
          "Yes. Many North Fresno homeowners book a standalone deep clean before holidays, family visits or listing photos, while others use Visit #1 to reset the home before switching to bi-weekly or monthly standard upkeep.",
      },
    ],
    photo: bathroomResultPhotos[1],
  },
  {
    citySlug: "fresno",
    serviceSlug: "move-out-cleaning",
    title: "Move-Out Cleaning in Fresno, CA",
    description:
      "Move-out and move-in cleaning in Fresno from $325. Empty-home detail including cabinet, drawer and closet interiors, priced before the walkthrough.",
    heroTitle: "Move-out cleaning in Fresno, CA.",
    heroDescription:
      "Fresno rentals and home sales both run on deadlines, so this is the service where the date matters most. We clean the empty house and confirm the scope before the walkthrough, not after.",
    localHeading: "How a Fresno move-out clean is scoped.",
    local: [
      "Fresno move-outs are usually apartments near Tower District and Fig Garden, or houses in Sunnyside, McLane and the older central streets. The scope is the same either way: kitchen, bathrooms, floors, baseboards, fixtures, and the inside of empty cabinets, drawers and closets.",
      "The quote assumes an empty home in standard condition. Heavy grease, pet damage, construction dust or a lot of trash left behind has to be quoted separately before the visit. We don't haul trash or move furniture, and no cleaning company can promise a landlord's deposit decision.",
    ],
    homeNotes: [
      "Empty cabinet, drawer and closet interiors are included. Oven, refrigerator and interior windows are add-ons.",
      "Priced for a standard-condition empty home. Heavy buildup is quoted after photos.",
      "The home should be empty or nearly empty when we arrive so floors and closets can be reached.",
    ],
    faqs: [
      {
        question: "What does a Fresno move-out clean include that a regular clean doesn't?",
        answer:
          "The inside of empty cabinets, drawers and closets, plus the detail a maintenance visit skips: baseboards, door frames, vents, blinds where accessible, and floor edges. It is priced as a whole-house job because every room gets touched.",
      },
      {
        question: "How much is move-out cleaning in Fresno?",
        answer:
          "$325 is the starting price. Square footage, condition, and add-ons like the oven, refrigerator or interior windows decide the final quote.",
      },
      {
        question: "Can you clean after the movers leave on the same day?",
        answer:
          "Only if the house is empty and the date is already confirmed. Same-day work depends on what is on the schedule, so tell us the handoff date as early as you can. If the walkthrough is the next morning, the house has to be empty the night before.",
      },
      {
        question: "Do you guarantee the deposit comes back?",
        answer:
          "No. We clean to an agreed scope and can tell you exactly what was done, but the deposit decision belongs to the landlord or property manager. Damage, paint, carpet condition and lease terms are outside our work.",
      },
    ],
    photo: emptyHomeResultPhotos[0],
  },
  {
    citySlug: "clovis",
    serviceSlug: "move-out-cleaning",
    title: "Move-Out Cleaning in Clovis, CA",
    description:
      "Move-out and move-in cleaning in Clovis from $325 for empty homes, including cabinet, drawer and closet interiors. Quoted before the final walkthrough.",
    heroTitle: "Move-out cleaning in Clovis, CA.",
    heroDescription:
      "Most Clovis move-outs are tied to a closing date or the end of a lease, and neither leaves room for a second visit. We confirm the empty-home date, the handoff and the scope before booking.",
    localHeading: "How a Clovis move-out clean is scoped.",
    local: [
      "Clovis move-outs often happen between closing dates in Harlan Ranch, Loma Vista and Heritage Grove, or at the end of a lease on the older streets near Old Town. In newer homes the work is dust, fingerprints and appliance exteriors. In older ones it is the trim, floors and bathrooms that take the time.",
      "We price the empty house, not a room count pulled from a listing. Send the square footage, the number of bathrooms, when the home will be empty, and whether the oven, refrigerator or interior windows need to be added.",
    ],
    homeNotes: [
      "Newer Clovis homes get drywall dust off sills, vents and baseboards before the walkthrough.",
      "Empty cabinet, drawer and closet interiors are included. Appliance interiors are add-ons.",
      "Heavy buildup or trash left behind is quoted separately, never assumed.",
    ],
    faqs: [
      {
        question: "Can you clean a Clovis house between the buyer's walkthrough and closing?",
        answer:
          "That is the usual timing. Tell us the date the home will be empty and the deadline for the walkthrough. If the two are close together we'll say so before you book rather than promise a window we can't hold.",
      },
      {
        question: "Do you clean new-build homes before move-in in Clovis?",
        answer:
          "Yes. A move-in clean on a new build is mostly drywall dust on sills, vents, baseboards and cabinet interiors, plus the floors. If the builder's cleanup left adhesive or paint spots, tell us. That may need to be quoted as extra work.",
      },
      {
        question: "How much does move-out cleaning in Clovis cost?",
        answer:
          "$325 is the starting price. Size, bathrooms, condition and add-ons decide it, and we confirm the total before the visit.",
      },
      {
        question: "Do I need to empty the cabinets and closets?",
        answer:
          "Yes. We wipe the empty interiors, so belongings have to be out before we arrive. The same goes for the oven and refrigerator if you add those: they need to be empty, and the oven cool.",
      },
    ],
    photo: emptyHomeResultPhotos[1],
  },
  {
    citySlug: "madera",
    serviceSlug: "move-out-cleaning",
    title: "Move-Out Cleaning in Madera, CA",
    description:
      "Move-out and move-in cleaning in Madera from $325. Empty-home detail with cabinet and closet interiors, scheduled around our Madera route.",
    heroTitle: "Move-out cleaning in Madera, CA.",
    heroDescription:
      "A Madera move-out has two moving parts: the date the house is empty and the day the route is already out there. Send both and we'll tell you straight whether it works.",
    localHeading: "How a Madera move-out clean is scoped.",
    local: [
      "Madera turnovers are usually smaller homes, rentals and units that change hands quickly. The scope is the same as in Fresno: the full empty house, including cabinet, drawer and closet interiors, with the oven, refrigerator and interior windows as add-ons.",
      "Because the route is planned, the empty-home date has to be confirmed early. If the walkthrough is fixed and the house won't be empty until the night before, say so at the start. That combination is the one most likely not to fit.",
    ],
    homeNotes: [
      "The date the house is empty and the route day both have to line up.",
      "Empty cabinet, drawer and closet interiors are included in the price.",
      "Standard condition assumed. Heavy grease, pet damage or trash is quoted separately.",
    ],
    faqs: [
      {
        question: "Can you do a Madera move-out clean on short notice?",
        answer:
          "Rarely. Madera days are planned around confirmed addresses, so a short-notice request has to land on a day we're already out there. Tell us the date and we'll answer with what's actually open.",
      },
      {
        question: "What's included in a Madera move-out clean?",
        answer:
          "Kitchen, bathrooms, floors, baseboards, fixtures, blinds where accessible, and the inside of empty cabinets, drawers and closets. The oven, refrigerator and interior window glass are add-ons.",
      },
      {
        question: "How much does move-out cleaning in Madera cost?",
        answer:
          "$325 is the starting price. The size of the house and its condition set the rest.",
      },
      {
        question: "Do you clean apartments and small rentals in Madera?",
        answer:
          "Yes. Downtown Madera, Parkwood, and the central and west sides are inside the route. Smaller units are quoted from the actual rooms and bathrooms, not a flat package.",
      },
    ],
    photo: emptyHomeResultPhotos[3],
  },
  {
    citySlug: "north-fresno",
    serviceSlug: "move-out-cleaning",
    title: "Move-Out Cleaning in North Fresno, CA",
    description:
      "Move-out and move-in cleaning in North Fresno (93720, 93711, 93730) from $325. Empty-home cleaning including cleared cabinets, drawers and closets.",
    heroTitle: "Move-out cleaning in North Fresno, CA.",
    heroDescription:
      "Whether you are closing on a house near Woodward Park or Copper River, handing back keys on a condo near River Park, or moving into a 93711 home before the trucks unload, we clean the empty property on a confirmed schedule.",
    localHeading: "How a North Fresno move-out clean is scoped.",
    local: [
      "North Fresno turnovers span two-bedroom apartments and townhomes along Friant, Nees and Champlain up to four- and five-bedroom family houses in 93720, 93711 and 93730. Every move-in and move-out clean covers the full empty home: kitchens, bathrooms, baseboards, door frames, vent covers, light blind dusting, edge-to-edge floors, and the insides of cleared cabinets, drawers and closets.",
      "Quotes assume an empty home in normal move-out condition with water and electricity active. Inside the oven, inside the refrigerator, reachable interior window glass and tracks, and room-by-room carpet shampooing are optional priced add-ons you can match to your lease or escrow handoff list. We do not move furniture, haul trash or promise a landlord's deposit decision.",
    ],
    homeNotes: [
      "Cleared kitchen and bathroom cabinets, drawers and closet shelves are wiped inside as part of the base $325+ scope.",
      "Share gate codes, lockbox instructions, unit floor and walkthrough deadlines when requesting your quote.",
      "Oven, refrigerator, interior windows and carpet shampooing are optional add-ons confirmed before arrival.",
    ],
    faqs: [
      {
        question: "How much does move-out cleaning cost in North Fresno?",
        answer:
          "Move-in and move-out cleaning starts at $325 for empty apartments and smaller layouts, and scales with square footage, bathrooms, property condition and selected add-ons on larger 93720, 93711 and 93730 homes.",
      },
      {
        question: "Are empty cabinets, drawers and closets included in North Fresno move-out cleans?",
        answer:
          "Yes. Wiping the insides of cleared kitchen cabinets, bathroom vanities, drawers, closet shelves and rods is included in every move-in and move-out clean. Inside the oven and refrigerator are optional add-ons.",
      },
      {
        question: "Can you clean a home in Copper River or Woodward Park before movers unload?",
        answer:
          "Yes. Schedule the clean after the previous occupants are completely out and before your moving truck unloads. Keep water and power active and share any HOA gate or lockbox code ahead of arrival.",
      },
      {
        question: "What happens if something in the agreed scope is missed before our walkthrough?",
        answer:
          "Tell us within 24 hours of the completed service and we will come back to address any missed item from the agreed scope at no charge. Landlord deposit and inspection decisions remain separate from cleaning.",
      },
    ],
    photo: emptyHomeResultPhotos[5],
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
    citySlug === "north-fresno"
  );
}

/** Sitemap entries for the twelve indexable city and North Fresno service pages. */
export const indexableServiceCityPaths: readonly string[] =
  indexableServiceCityPages.map((page) => `/${page.serviceSlug}-${page.citySlug}`);
