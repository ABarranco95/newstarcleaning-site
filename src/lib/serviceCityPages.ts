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
 * Unique content for all twenty-one city and Fresno neighborhood service pages
 * that are allowed to index: standard / deep / move-out cleaning in Fresno,
 * Clovis, Madera, North Fresno, Woodward Park, Fig Garden, and Tower District.
 *
 * Rules for this file:
 * - Every page's copy is written for that city/neighborhood and that service; no
 *   paragraph is reused with a city name swapped in.
 * - Prices are the published floors ($165 / $235 / $325) only. No invented
 *   ratings, review counts, guarantees, response times or job counts.
 * - Photos are real New Star work with no city provenance, so captions and alt
 *   text make no city claim.
 */
export type IndexableCitySlug =
  | "fresno"
  | "clovis"
  | "madera"
  | "north-fresno"
  | "woodward-park"
  | "fig-garden"
  | "tower-district";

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
    heroTitle: "Standard house cleaning in Fresno, CA",
    heroDescription:
      "Fresno is home base, so recurring cleaning is the easiest thing for us to schedule here. Weekly, bi-weekly or monthly, the kitchen, bathrooms and floors stay on a routine that fits your house.",
    localHeading: "What standard cleaning looks like in Fresno homes",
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
      "Standard house cleaning in Clovis from $165. Weekly, bi-weekly or monthly kitchens, bathrooms, dusting and floors in Old Town, Harlan Ranch & Loma Vista.",
    heroTitle: "Standard house cleaning in Clovis, CA",
    heroDescription:
      "Clovis is one of our main routes. Most of the work here is newer homes in Harlan Ranch, Loma Vista and Heritage Grove, plus older houses near Old Town, and a standard visit keeps both on the same kitchen, bathroom and floor routine.",
    localHeading: "What standard cleaning looks like in Clovis homes",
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
    heroTitle: "Standard house cleaning in Madera, CA",
    heroDescription:
      "Madera runs on a planned route from our Fresno base, so the address and the date matter more here than in Fresno or Clovis. Send both and we'll confirm what's open before you commit.",
    localHeading: "What standard cleaning looks like in Madera homes",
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
    title: "Standard Cleaning in North Fresno, CA",
    description:
      "Standard house cleaning in North Fresno (93720, 93711, 93730) from $165. Weekly, bi-weekly or monthly kitchen, bathroom and floor upkeep. Get a quote.",
    heroTitle: "Standard house cleaning in North Fresno, CA",
    heroDescription:
      "North Fresno is one of our busiest recurring routes, covering 93720, 93711 and 93730 from Bullard and Palm up through Woodward Park, Champlain, Perrin and Copper River. Weekly, bi-weekly or monthly visits keep kitchens, bathrooms and floors on a steady routine.",
    localHeading: "What standard cleaning looks like in North Fresno homes",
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
      "Deep house cleaning in Fresno from $235. Extra time on shower buildup, baseboards, vents, fans & floor edges. Supplies included. Book online.",
    heroTitle: "Deep cleaning in Fresno, CA",
    heroDescription:
      "Deep cleaning is the first visit for most Fresno homes, and the one that takes the longest. The extra time goes into buildup: showers, baseboards, door frames, vents, fans and floor edges.",
    localHeading: "Where the time goes in a Fresno deep clean",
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
    heroTitle: "Deep cleaning in Clovis, CA",
    heroDescription:
      "A Clovis deep clean usually starts with one of two problems: drywall dust in a newer Harlan Ranch or Loma Vista home, or years of buildup in an older house near Old Town. Both get the same detailed reset.",
    localHeading: "Where the time goes in a Clovis deep clean",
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
    heroTitle: "Deep cleaning in Madera, CA",
    heroDescription:
      "Most Madera requests are for one detailed reset rather than an ongoing schedule, and that fits how the route works. Send the address, the size of the house and the date you have in mind.",
    localHeading: "Where the time goes in a Madera deep clean",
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
      "Deep cleaning in North Fresno (93720, 93711, 93730) from $235. Shower glass buildup, baseboards, vents & fans across Woodward Park & Copper River.",
    heroTitle: "Deep cleaning in North Fresno, CA",
    heroDescription:
      "Most North Fresno homes start with a deep clean before moving onto a recurring schedule. Extra crew time goes into hard-water buildup on glass showers, dusty baseboards, return vents, door frames, switch plates and floor edges across 93720, 93711 and 93730.",
    localHeading: "Where the time goes in a North Fresno deep clean",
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
    heroTitle: "Move-out cleaning in Fresno, CA",
    heroDescription:
      "Fresno rentals and home sales both run on deadlines, so this is the service where the date matters most. We clean the empty house and confirm the scope before the walkthrough, not after.",
    localHeading: "How a Fresno move-out clean is scoped",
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
          "Essentials empty-home turnover starts at $325 and includes cleared cabinets, drawers, and closets plus dry blind dusting. For a full handoff, Complete Out-the-Door bundles inside fridge (+$35), inside oven (+$45), and auto-sized interior windows and tracks (+$9/window).",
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
    heroTitle: "Move-out cleaning in Clovis, CA",
    heroDescription:
      "Most Clovis move-outs are tied to a closing date or the end of a lease, and neither leaves room for a second visit. We confirm the empty-home date, the handoff and the scope before booking.",
    localHeading: "How a Clovis move-out clean is scoped",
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
          "Essentials starts at $325 with cleared cabinets, drawers, and closets included. You can also select Complete Out-the-Door online to bundle inside fridge (+$35), inside oven (+$45), and auto-sized interior windows and tracks (+$9/window) before booking.",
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
    heroTitle: "Move-out cleaning in Madera, CA",
    heroDescription:
      "A Madera move-out has two moving parts: the date the house is empty and the day the route is already out there. Send both and we'll tell you straight whether it works.",
    localHeading: "How a Madera move-out clean is scoped",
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
    heroTitle: "Move-out cleaning in North Fresno, CA",
    heroDescription:
      "Whether you are closing on a house near Woodward Park or Copper River, handing back keys on a condo near River Park, or moving into a 93711 home before the trucks unload, we clean the empty property on a confirmed schedule.",
    localHeading: "How a North Fresno move-out clean is scoped",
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
  {
    citySlug: "woodward-park",
    serviceSlug: "standard-cleaning",
    title: "Standard Cleaning in Woodward Park, CA",
    description:
      "Standard house cleaning in Woodward Park, Fresno (93720) from $165. Recurring upkeep for Woodward Lake, Copper River Ranch, and Fort Washington homes.",
    heroTitle: "Standard house cleaning in Woodward Park, Fresno",
    heroDescription:
      "Woodward Park and 93720 sit in the middle of our busiest North Fresno route, covering Woodward Lake, Copper River Ranch, and the Friant and Fort Washington corridors with steady weekly, bi-weekly, and monthly upkeep.",
    localHeading: "What standard cleaning looks like in Woodward Park homes",
    local: [
      "Most Woodward Park houses are two-story family floor plans with three or four bathrooms, granite or quartz kitchen islands, walk-in glass showers, and long runs of travertine, porcelain tile, or wide-plank LVP. Even when the rooms stay tidy, keeping up with multiple bathrooms and 2,400 to 3,600 square feet of hard flooring takes consistent scheduled hours rather than a rushed surface pass.",
      "Along Friant Road, Audubon Drive, and Shepherd Avenue we also clean townhomes and patio homes that need lighter recurring visits. Bi-weekly cleaning is our most popular rhythm in 93720, while households with active kids, dogs, or daily cooking often prefer weekly visits.",
    ],
    homeNotes: [
      "Travertine, porcelain tile, and LVP floors across open downstairs living areas are vacuumed and damp-mopped edge to edge.",
      "Granite and quartz islands, gas cooktops, range hoods, and stainless exteriors are wiped clean every visit.",
      "For gated streets in Woodward Lake and Copper River Ranch, share your guest gate code or call-box instructions ahead of arrival.",
    ],
    faqs: [
      {
        question: "Which Woodward Park neighborhoods and streets do you serve?",
        answer:
          "We serve all of 93720 and surrounding 93730 pockets, including Woodward Lake, Copper River Ranch, Fort Washington, Champlain and Perrin corridors, Shepherd Avenue, and townhomes near Friant Road and River Park.",
      },
      {
        question: "How much does recurring standard cleaning cost in Woodward Park?",
        answer:
          "Standard house cleaning starts at $165 for condos and smaller patio homes, and scales up front with bedroom count, bathroom count, and square footage on larger two-story 93720 houses. Weekly, bi-weekly, and monthly plans save 10% to 20% starting on Visit #2.",
      },
      {
        question: "How do you care for travertine, natural stone, and glass showers?",
        answer:
          "Let us know if your counters or floors are travertine or unsealed natural stone so our crew uses surface-safe neutral cleaners rather than acidic products. Frameless shower glass and chrome fixtures are wiped dry to limit Fresno water spotting between visits.",
      },
      {
        question: "Do Woodward Park homes need a deep clean before starting bi-weekly service?",
        answer:
          "If it has been more than a month or two since shower glass, tall baseboards, and return vents were thoroughly scrubbed, starting with a one-time deep clean resets the house so ongoing standard visits stay smooth and predictable.",
      },
    ],
    photo: homeResultPhotos[1],
  },
  {
    citySlug: "woodward-park",
    serviceSlug: "deep-cleaning",
    title: "Deep Cleaning in Woodward Park, Fresno",
    description:
      "Deep cleaning in Woodward Park, Fresno (93720) from $235. Dedicated time for glass showers, travertine edges, shutters, vents, and baseboards.",
    heroTitle: "Deep cleaning in Woodward Park, Fresno",
    heroDescription:
      "Two-story homes around Woodward Lake, Fort Washington, and Copper River Ranch have extra bathrooms, plantation shutters, and tall baseboards where Valley dust and hard-water film settle first. Our deep clean tackles that buildup in one structured visit.",
    localHeading: "Where the time goes in a Woodward Park deep clean",
    local: [
      "In 93720 homes, bathrooms and high-volume AC circulation create most of the heavy detail work. Walk-in glass shower enclosures and soaking tubs collect Fresno hard-water mineral haze, double vanities build up residue around faucets, and summer air conditioning pulls fine bluff and trail dust onto return vents, plantation shutters, and ceiling fan blades.",
      "In open-concept kitchens off Champlain, Perrin, and Copper River, cooking film settles along range-hood baffles, upper cabinet trim, and stone backsplashes. A deep clean reserves dedicated scrubbing and hand-wiping hours for those surfaces alongside every bedroom, stairway, and floor.",
    ],
    homeNotes: [
      "Frameless glass showers, tile surrounds, soaking tubs, and reachable grout lines receive extended scrubbing time.",
      "Tall baseboards, door casings, switch plates, return vents, and reachable fan blades are wiped throughout both stories.",
      "Inside the oven, inside the refrigerator, reachable interior windows, and carpet shampooing are optional add-ons priced up front.",
    ],
    faqs: [
      {
        question: "What does a deep clean cost for a two-story home in 93720?",
        answer:
          "Deep cleaning starts at $235 for smaller condos and patio homes, and scales by square footage, full and half bathroom count, and current buildup on larger 3-to-5-bedroom Woodward Park houses. Enter your 93720 ZIP above to see your exact flat rate.",
      },
      {
        question: "Can a deep clean remove mineral spots on Woodward Park glass shower doors?",
        answer:
          "We scrub soap film, hard-water mineral deposits, and tile grout during every deep clean. If years of untreated hard water have permanently etched the glass surface itself, we will let you know what comes clean versus what is permanent wear.",
      },
      {
        question: "Do you hand-wipe plantation shutters and stair railings?",
        answer:
          "Yes. Accessible window sills, shutter louvers, stair balusters, handrails, door frames, and baseboards are wiped during a deep clean rather than skipped with a quick feather duster.",
      },
      {
        question: "Can we book a one-time deep clean before hosting or listing a home in Copper River?",
        answer:
          "Yes. Many 93720 homeowners book a standalone deep clean before holiday guests, open houses, or listing photography, with no recurring contract required.",
      },
    ],
    photo: cleanBathroomPhoto,
  },
  {
    citySlug: "woodward-park",
    serviceSlug: "move-out-cleaning",
    title: "Move-Out Cleaning in Woodward Park, CA",
    description:
      "Move-out and move-in cleaning in Woodward Park, Fresno (93720) from $325. Empty-home detail with cleared cabinets, drawers, and walk-in closets included.",
    heroTitle: "Move-out cleaning in Woodward Park, Fresno",
    heroDescription:
      "Closing escrow near Woodward Lake or Copper River Ranch, or turning over a townhome off Friant or Shepherd? We clean the empty property on your handoff timeline, including cleared cabinets, drawers, and closets.",
    localHeading: "How a Woodward Park move-out clean is scoped",
    local: [
      "Empty-home turnovers in 93720 range from two-bedroom condos near River Park and Audubon Drive to four- and five-bedroom two-story houses with butler's pantries, laundry cabinetry, and oversized walk-in closets. Once the furniture is out, every dusty baseboard, drawer box, closet shelf, and tile edge shows in daylight during the final walkthrough.",
      "Our $325+ move-in and move-out scope covers full kitchen and bathroom scrubbing, baseboards, door frames, vent covers, light blind dusting, edge-to-edge floors, and wiping the insides of all cleared cabinets, drawers, and closets. Inside the oven, inside the refrigerator, reachable interior window glass and tracks, and room-by-room carpet shampooing can be added up front.",
    ],
    homeNotes: [
      "Walk-in closets, pantry shelving, kitchen cabinets, and vanity drawers are wiped inside when completely emptied.",
      "Share HOA gate codes, realtor lockbox instructions, and escrow or lease deadlines when booking.",
      "Keep water and electricity on through the end of the visit; trash hauling and deposit guarantees are outside cleaning scope.",
    ],
    faqs: [
      {
        question: "How much does move-out or move-in cleaning cost in Woodward Park?",
        answer:
          "Empty-home move-in and move-out cleaning starts at $325 for condos and smaller layouts, and scales with square footage, bathroom count, condition, and optional add-ons on larger two-story 93720 homes.",
      },
      {
        question: "Are walk-in closets and butler's pantry cabinets included?",
        answer:
          "Yes. As long as shelves, drawers, and cabinets are cleared of personal items beforehand, wiping the interiors of kitchen cabinets, pantries, bathroom vanities, and closets is included in the base move-out price.",
      },
      {
        question: "Can you clean a Woodward Lake or Copper River home between closing and moving trucks?",
        answer:
          "Yes. Many buyers schedule a move-in clean right after keys transfer and before movers unload boxes. Share the gate code and lockbox details so our crew can start on time.",
      },
      {
        question: "Can we add carpet shampooing or oven and fridge interiors for a 93720 rental?",
        answer:
          "Yes. Inside the oven (+$45), inside an empty refrigerator (+$35), reachable interior window glass and tracks (+$6 to +$9 per window), and carpet shampooing (+$60/room, +$45/stairway) can all be added when you book.",
      },
    ],
    photo: emptyHomeResultPhotos[4],
  },
  {
    citySlug: "fig-garden",
    serviceSlug: "standard-cleaning",
    title: "Standard Cleaning in Fig Garden, Fresno",
    description:
      "Standard house cleaning in Old Fig Garden & 93704 from $165. Weekly, bi-weekly, or monthly care for custom ranch homes, oak hardwood, and vintage tile.",
    heroTitle: "Standard house cleaning in Fig Garden, Fresno",
    heroDescription:
      "From tree-lined custom ranch estates along Van Ness Boulevard and Christmas Tree Lane to classic 93704 family homes near Shaw and Palm, we keep Fig Garden kitchens, bathrooms, woodwork, and floors on a steady routine.",
    localHeading: "What standard cleaning looks like in Fig Garden homes",
    local: [
      "Old Fig Garden and surrounding 93704 streets clean differently than newer tract subdivisions. Mature redwoods, pines, and sycamores drop fine outdoor dust around entryways and deep window sills, while sprawling single-story ranch footprints spread formal living rooms, dens, dining rooms, and sunrooms across wide oak hardwood and custom tile floors.",
      "Our recurring weekly, bi-weekly, and monthly standard visits cover kitchens, bathrooms, reachable dusting, and careful floor vacuuming and damp mopping suited to sealed wood, brick pavers, and glazed tile. We price from your actual square footage and bathroom count rather than guessing from the neighborhood name.",
    ],
    homeNotes: [
      "Original oak hardwood, parquet, and custom glazed tile are vacuumed and damp-mopped carefully without overwetting.",
      "Wide ranch layouts with second dens, sunrooms, or guest baths are priced transparently from the rooms in use.",
      "Outdoor canopy dust around entries, hearths, and accessible sills is cleared on every recurring visit.",
    ],
    faqs: [
      {
        question: "Do you clean homes in Old Fig Garden and along Van Ness Boulevard?",
        answer:
          "Yes. We regularly serve Old Fig Garden, Van Ness Boulevard (Christmas Tree Lane), the Shaw and Palm corridors, Bullard-area 93704 streets, and Fig Garden Loop.",
      },
      {
        question: "How do your cleaners handle original hardwood and custom tile in 93704?",
        answer:
          "We vacuum hard floors thoroughly before using a controlled damp mop, and we never flood wood seams. If your home has oiled hardwood, unsealed stone, or vintage tile that requires a specific cleaner, tell us before the visit.",
      },
      {
        question: "What does standard house cleaning cost in Fig Garden?",
        answer:
          "Standard cleaning starts at $165 for smaller maintained 93704 cottages and condos, and scales with square footage and bathroom count on larger custom ranch estates. Recurring schedules save 10% to 20% starting on Visit #2.",
      },
      {
        question: "Can we exclude an unused guest wing or detached pool house?",
        answer:
          "Tell us how many bedrooms, bathrooms, and square feet are included in the scope you want cleaned before booking so we confirm an accurate flat-rate quote in writing.",
      },
    ],
    photo: kitchenSurfacesPhoto,
  },
  {
    citySlug: "fig-garden",
    serviceSlug: "deep-cleaning",
    title: "Deep Cleaning in Fig Garden, Fresno, CA",
    description:
      "Deep cleaning in Fig Garden, Fresno (93704) from $235. Detailed hand-wiping for custom millwork, built-ins, shutters, vintage tile baths, and baseboards.",
    heroTitle: "Deep cleaning in Fig Garden, Fresno",
    heroDescription:
      "Custom ranch homes and mid-century houses in 93704 feature paneled doors, built-in bookcases, shutters, and vintage tile bathrooms that need patient hand detail rather than a fast wipe. Our deep clean is built for that reset.",
    localHeading: "Where the time goes in a Fig Garden deep clean",
    local: [
      "In Old Fig Garden and surrounding 93704 homes, detail time goes into architectural woodwork and older wet rooms. Built-in shelving, wainscoting, louvered shutters, thick baseboards, and brass or chrome door hardware trap fine Central Valley dust over time, while vintage tiled showers and cast-iron tubs need careful scrubbing along grout lines and glass tracks.",
      "Many Fig Garden homeowners book a deep clean ahead of holiday entertaining along Van Ness, after remodel work wraps up, or as Visit #1 before transitioning onto bi-weekly standard upkeep.",
    ],
    homeNotes: [
      "Paneled doors, baseboards, window casings, shutters, and accessible built-in ledges are hand-wiped room by room.",
      "Vintage and remodeled tile showers, tubs, double vanities, and kitchen range hoods get dedicated buildup scrubbing.",
      "Optional add-ons include inside oven, inside refrigerator, empty cabinet interiors, reachable interior windows, and carpet shampooing.",
    ],
    faqs: [
      {
        question: "How much does a deep clean cost in Old Fig Garden (93704)?",
        answer:
          "Deep cleaning starts at $235 for smaller 1-to-2-bedroom homes and scales with square footage, bathroom count, trim detail, and buildup on larger 93704 ranch properties. Check your exact flat rate in the calculator above.",
      },
      {
        question: "Is vintage colored bathroom tile safe during a deep clean?",
        answer:
          "Yes. Older glazed ceramic tile and porcelain tubs common in 93704 homes are scrubbed without harsh abrasives or acid cleaners that could dull vintage glaze or fixture plating. Age-related grout staining or crazing is noted honestly.",
      },
      {
        question: "Do you clean inside built-in cabinets or china hutches during a deep clean?",
        answer:
          "Exterior cabinet faces, handles, and open accessible ledges are wiped in a deep clean. Cleaning inside closed cabinets or drawers is available as an optional add-on when those shelves are cleared ahead of time.",
      },
      {
        question: "When is the best season to book a Fig Garden deep clean?",
        answer:
          "Late spring after heavy tree pollen drops and autumn ahead of holiday gatherings (and Christmas Tree Lane season) are the two most popular windows for 93704 deep cleans.",
      },
    ],
    photo: vanityDetailPhoto,
  },
  {
    citySlug: "fig-garden",
    serviceSlug: "move-out-cleaning",
    title: "Move-Out Cleaning in Fig Garden, Fresno",
    description:
      "Move-out and move-in cleaning in Fig Garden (93704) from $325. Empty-home cleaning for ranch estates, townhomes, and rentals with cabinets included.",
    heroTitle: "Move-out cleaning in Fig Garden, Fresno",
    heroDescription:
      "Preparing an Old Fig Garden ranch home for listing photos, closing escrow on a 93704 property, or turning over a duplex near Shaw and Palm? We detail the empty house on a confirmed schedule.",
    localHeading: "How a Fig Garden move-out clean is scoped",
    local: [
      "93704 move-in and move-out cleans frequently involve custom homes with deep kitchen pantries, hallway linen built-ins, cedar or walk-in closets, and multiple tiled bathrooms, alongside townhomes and apartments near Palm, Bullard, and Fig Garden Village. When decades of furniture come out, dust lines along hardwood edges, baseboards, and cabinet shelves need a thorough reset.",
      "Every $325+ move-in and move-out clean includes full kitchen and bathroom detailing, baseboards, door frames, switch plates, vent covers, light blind dusting, edge-to-edge floors, and wiping the insides of all cleared cabinets, drawers, and closets. Oven and fridge interiors, interior window glass and tracks, and carpet shampooing are optional priced extras.",
    ],
    homeNotes: [
      "Cleared hallway linen built-ins, kitchen pantries, vanity drawers, and closets are wiped inside as part of base scope.",
      "Hardwood, brick, and custom tile floors are vacuumed along every baseboard edge and damp-mopped cleanly.",
      "Property must be empty with water and power active; we do not move furniture, haul debris, or guarantee deposit outcomes.",
    ],
    faqs: [
      {
        question: "What does move-out or estate-prep cleaning cost in Fig Garden?",
        answer:
          "Move-in and move-out cleaning starts at $325 for empty apartments and compact cottages in 93704, and scales by square footage, bathroom count, condition, and selected add-ons on larger Fig Garden ranch homes.",
      },
      {
        question: "Are hallway linen drawers and built-in storage included when empty?",
        answer:
          "Yes. All cleared built-in drawers, kitchen and bath cabinets, pantry shelves, and closet interiors are wiped inside during a move-in or move-out clean.",
      },
      {
        question: "Can you clean a 93704 house before real-estate listing photos?",
        answer:
          "Yes. If the home is already vacant, booking a move-out clean (plus optional interior window glass and appliance interiors) gets kitchens, baths, floors, and cabinetry photo-ready before open houses.",
      },
      {
        question: "What if we just remodeled part of a Fig Garden house before moving in?",
        answer:
          "If contractors left heavy drywall sanding dust, paint splatter, or millwork sawdust across the rooms, let us quote post-construction cleaning instead so our crew brings the extra multi-pass vacuuming hours required.",
      },
    ],
    photo: emptyHomeResultPhotos[1],
  },
  {
    citySlug: "tower-district",
    serviceSlug: "standard-cleaning",
    title: "Standard Cleaning in Tower District, CA",
    description:
      "Standard house cleaning in Fresno's Tower District (93728) from $165. Weekly, bi-weekly, or monthly care for Craftsman bungalows, duplexes, and apartments.",
    heroTitle: "Standard house cleaning in Tower District, Fresno",
    heroDescription:
      "From 1920s and 1930s Craftsman bungalows near Olive, Wishon, and Wilson Island to apartments and duplexes across 93728, we keep Tower District kitchens, vintage baths, and hardwood floors cleanly maintained.",
    localHeading: "What standard cleaning looks like in Tower District homes",
    local: [
      "Tower District properties pack a lot of character into tighter footprints: narrow-plank oak hardwood, hex and subway bathroom tile, built-in dining buffets, coved ceilings, and compact kitchens with older porcelain sinks. Because streets around Olive, Wishon, Echo, and Palm stay lively year-round, fine street dust settles quickly on front window sills, porch entries, and wood floors.",
      "Weekly, bi-weekly, and monthly standard visits cover your kitchen counters, sink, stovetop, microwave interior (when empty), bathrooms, accessible dusting, and full floor vacuuming and damp mopping, starting at $165.",
    ],
    homeNotes: [
      "Original 1920s-1940s oak floors and vintage bathroom tile get careful vacuuming and low-moisture damp mopping.",
      "Compact bungalows, upstairs walk-up apartments, and duplexes are priced fairly from actual size and bath count.",
      "Share driveway, alley, or street-parking notes and any gate or porch-entry instructions when booking.",
    ],
    faqs: [
      {
        question: "Which Tower District streets and pockets do you clean?",
        answer:
          "We clean houses, duplexes, and apartments throughout 93728 and adjacent central streets, including the Olive, Wishon, Echo, Fulton, Van Ness, and Palm corridors plus Wilson Island and Fresno High.",
      },
      {
        question: "How much does standard cleaning cost for a Tower District bungalow or apartment?",
        answer:
          "Standard cleaning starts at $165 for maintained 1-to-2-bedroom apartments, duplexes, and smaller bungalows, with 10% to 20% recurring savings starting on Visit #2 for monthly, bi-weekly, or weekly schedules.",
      },
      {
        question: "Are your supplies safe on old wood floors and vintage porcelain?",
        answer:
          "Yes. We avoid harsh scouring powders on older porcelain tubs and sinks and use controlled damp mopping on original hardwood. Let us know if you have a specialty finish you want treated a specific way.",
      },
      {
        question: "How do you handle tight parking or upstairs duplex access in 93728?",
        answer:
          "Just include a quick note on whether driveway space is open, if street permits apply, and whether your unit uses an outside staircase or shared courtyard gate so our crew arrives prepared.",
      },
    ],
    photo: homeResultPhotos[2],
  },
  {
    citySlug: "tower-district",
    serviceSlug: "deep-cleaning",
    title: "Deep Cleaning in Tower District, Fresno",
    description:
      "Deep cleaning in Fresno's Tower District (93728) from $235. Hand detail for historic Craftsman trim, built-ins, vintage tile grout, vents, and baseboards.",
    heroTitle: "Deep cleaning in Tower District, Fresno",
    heroDescription:
      "Older 93728 Craftsman and Spanish Revival homes collect buildup along thick window casings, picture rails, floor vents, and vintage bathroom tile. Our deep clean puts dedicated hand work into those details.",
    localHeading: "Where the time goes in a Tower District deep clean",
    local: [
      "Historic homes and long-term rentals near Olive Avenue, Palm, and Fresno High have far more trim ledges than modern drywall construction. Tall profiled baseboards, five-panel doors, dining-room built-ins, window sills, and floor or wall registers trap layers of dust, while older compact kitchens and single-bath tile surrounds see heavy daily wear.",
      "A deep clean starts at $235 and gives our crew the extra hours needed to hand-wipe baseboards, door frames, switch plates, vents, and reachable ceiling fans while thoroughly scrubbing shower tile, cast-iron tubs, stovetops, and cabinet faces.",
    ],
    homeNotes: [
      "Thick Craftsman baseboards, door casings, window sills, and accessible built-in shelves are wiped by hand.",
      "Vintage hex tile, subway surrounds, pedestal or vanity sinks, and kitchen stovetops get heavy detail scrubbing.",
      "Aged grout wear, chipped enamel, or painted-over hardware is cleaned carefully without promising restoration.",
    ],
    faqs: [
      {
        question: "How much does a deep clean cost in the Tower District?",
        answer:
          "Deep cleaning starts at $235 for apartments, duplexes, and smaller 1-to-2-bedroom 93728 bungalows, and scales with square footage, bathroom count, and buildup level on larger two-story historic homes.",
      },
      {
        question: "What is the difference between deep cleaning and restoration on a 1930s bathroom?",
        answer:
          "Deep cleaning removes soap scum, surface mildew, grease, and loose grime from tile, grout, and tubs. Permanent porcelain chips, rust stains under old glaze, or failing caulk are age-related wear rather than removable dirt.",
      },
      {
        question: "Can we add inside the oven, fridge, or interior windows to a 93728 deep clean?",
        answer:
          "Yes. Inside the oven (+$45), inside the refrigerator (+$35), reachable interior window glass and tracks (+$6 to +$9 per window), and carpet shampooing (+$60/room) can all be selected before your appointment.",
      },
      {
        question: "Should a newly rented or purchased Tower bungalow get a deep clean first?",
        answer:
          "Yes. If the property is already furnished, book a deep clean; if the bungalow or apartment is still completely empty, book our move-in/move-out clean ($325+) so cleared cabinet, drawer, and closet interiors are wiped too.",
      },
    ],
    photo: bathroomResultPhotos[2],
  },
  {
    citySlug: "tower-district",
    serviceSlug: "move-out-cleaning",
    title: "Move-Out Cleaning in Tower District, CA",
    description:
      "Move-out and move-in cleaning in Tower District (93728) from $325. Empty bungalow, duplex, and apartment turnovers with cabinets and closets included.",
    heroTitle: "Move-out cleaning in Tower District, Fresno",
    heroDescription:
      "Moving out of a 93728 apartment, turning a duplex between tenants near Olive or Wishon, or prepping an empty historic bungalow before keys change hands? We clean the vacant unit to a clear written checklist.",
    localHeading: "How a Tower District move-out clean is scoped",
    local: [
      "Tower District rental turnovers move fast, especially on studio and one- or two-bedroom courtyard apartments, carriage units, duplexes, and older single-family bungalows. Landlords and incoming tenants look closely inside built-in hallway drawers, vintage kitchen cupboards, narrow closets, stove tops, and tiled tub surrounds.",
      "Starting at $325 for empty units in normal condition, our move-in and move-out clean covers full kitchen and bathroom scrubbing, baseboards, door frames, vents, light blind dusting, edge-to-edge hardwood and tile floors, plus wiping the insides of all cleared cabinets, drawers, and closets.",
    ],
    homeNotes: [
      "Cleared vintage kitchen cupboards, built-in drawers, medicine cabinets, and closets are wiped inside at no extra charge.",
      "Include unit number, upstairs/downstairs stair access, gate codes, and parking details with your quote request.",
      "Oven (+$45) and fridge (+$35) interiors are popular lease add-ons; keep utilities active until the clean finishes.",
    ],
    faqs: [
      {
        question: "What does apartment or duplex move-out cleaning cost in 93728?",
        answer:
          "Move-in and move-out cleaning starts at $325 for empty studios, 1-bedroom, and compact 2-bedroom Tower District apartments or bungalows in normal condition, scaling up for larger houses or heavy grease and buildup.",
      },
      {
        question: "Are built-in dining hutches and hallway linen drawers included?",
        answer:
          "Yes. When the property is empty and all built-in drawers, shelves, cupboards, and closets are cleared of belongings, wiping their interiors is included in our move-out scope.",
      },
      {
        question: "Do you work with Tower District landlords and small-plex owners on turnovers?",
        answer:
          "Yes. Duplex, fourplex, and rental-home owners across 93728 book us between tenants. Make sure painters or handymen finish dusty repair work first and leave water and power turned on for our crew.",
      },
      {
        question: "Does move-out cleaning guarantee my security deposit back?",
        answer:
          "No cleaning service can guarantee a landlord's deposit decision because worn paint, floor scratches, and repairs sit outside cleaning scope. If anything in our agreed move-out checklist is missed, tell us within 24 hours and we return to fix it at no charge.",
      },
    ],
    photo: emptyHomeResultPhotos[3],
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

/** Sitemap entries for all twenty-one content-backed city and Fresno neighborhood service pages. */
export const indexableServiceCityPaths: readonly string[] =
  indexableServiceCityPages.map((page) => `/${page.serviceSlug}-${page.citySlug}`);
