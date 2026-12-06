import type { RealWorkPhoto } from "@/lib/realWorkPhotos";

export interface ServiceArea {
  slug: string;
  name: string;
  county: string;
  areaType: string;
  isPrimary: boolean;
  description: string;
  neighborhoods: string[];
  nearbyAreas: string[];
  neighborhoodNotes?: { title: string; body: string }[];
  planCards?: { title: string; body: string; photo: RealWorkPhoto }[];
  localContent: string;
  localProof: string;
  homeProfiles: string[];
  commonJobs: string[];
  bookingNote: string;
  serviceDetails?: {
    standard?: string;
    deep: string;
    move: string;
  };
  faqs?: { question: string; answer: string }[];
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
    description:
      "We're local house cleaners based in Fresno, CA. Whether your home needs recurring house cleaning services, more time on buildup, or empty-home move-out cleaning, we price it upfront before you book.",
    neighborhoods: [
      "North Fresno",
      "Woodward Park",
      "Fig Garden",
      "Bullard",
      "Northwest Fresno",
      "Sunnyside",
      "McLane",
      "Central Fresno",
      "Tower District",
    ],
    nearbyAreas: ["North Fresno", "Woodward Park", "Fig Garden", "Clovis", "Madera", "Tower District"],
    localContent:
      "An older Fresno bungalow with detailed trim needs a different kind of attention than a larger North Fresno two-story home. Our house cleaners in Fresno ask about your floors and the rooms you want help with before quoting. For a deep clean, we get into the baseboards, door frames and reachable fixtures alongside the kitchen and bathrooms.",
    localProof:
      "Fresno is home base for our local house cleaners. We clean houses, condos, and apartments across 93720, 93730, 93711, 93704, 93727, and 93728, from Woodward Park, Copper River, and Old Fig Garden to Sunnyside and the Tower District. Tell us your address and we'll check open dates.",
    homeProfiles: [
      "Newer single-family homes north of Shaw with more bathrooms and floor area",
      "Apartments, condos, duplexes, and single-family homes",
      "Older homes with detailed trim, tile, or hardwood surfaces",
    ],
    commonJobs: [
      "Weekly, bi-weekly, and monthly maintenance cleaning",
      "First-time and seasonal deep cleaning",
      "Move-in and move-out cleaning for empty homes",
    ],
    bookingNote:
      "Appointment options depend on the address, service, home size, and requested date. We confirm the available window before booking.",
    serviceDetails: {
      deep: "From detailed trim in older homes to more bathrooms and floor area in larger homes, the work depends on the property. Tell us which rooms and buildup areas need attention.",
      move: "Share the empty-home date, walkthrough deadline and access details. Empty cabinet, drawer and closet interiors are included; oven and fridge interiors and window cleaning are optional add-ons.",
    },
    faqs: [
      {
        question: "Which Fresno ZIP codes and neighborhoods do your house cleaners serve?",
        answer:
          "Our Fresno crews serve 93720 (Woodward Park), 93730 (Copper River and Fort Washington), 93711 (Bullard, Palm Bluffs, and Van Ness Extension), 93704 (Old Fig Garden), 93727 (Sunnyside and Tarpey Village border), and 93728 (Tower District), along with nearby Central Fresno streets.",
      },
      {
        question: "How much do house cleaning services in Fresno, CA cost?",
        answer:
          "Flat-rate residential visits start at $165 for standard maintenance cleaning, $235 for deep cleaning, and $325 for empty-home move-in or move-out cleaning. Recurring weekly (20% off), bi-weekly (15% off), and monthly (10% off) discounts start on Visit #2.",
      },
      {
        question: "Should I book standard cleaning or deep cleaning for my Fresno home?",
        answer:
          "Standard cleaning ($165+) maintains kitchens, bathrooms, reachable dusting, and floors in homes already in good shape. Deep cleaning ($235+) adds shower glass and tile buildup scrubbing plus hand-wiped baseboards, door frames, switch plates, return vents, and reachable ceiling fans.",
      },
      {
        question: "When is my card charged and do your Fresno cleaners bring supplies?",
        answer:
          "Yes. Our cleaners bring all professional supplies, color-coded microfiber cloths, and HEPA vacuums, and dry dusting of reachable blinds and sills is included. We carry general liability insurance with a COI available on request. Nothing is charged at booking: a temporary hold is placed within 24 hours of arrival and captured only after completion.",
      },
    ],
    guideLinks: [
      { href: "/blog/house-cleaning-sunnyside-tarpey-village-fresno", label: "Sunnyside & Tarpey Village cleaning guide (93727)" },
      { href: "/blog/house-cleaning-copper-river-fort-washington-fresno", label: "Copper River & Fort Washington cleaning guide" },
      { href: "/blog/molly-maid-merry-maids-alternative-fresno-clovis", label: "Franchise maid chains vs. local Fresno cleaners" },
      { href: "/blog/same-week-move-out-deep-cleaning-fresno-clovis", label: "Same-week move-out & deep cleaning guide" },
    ],
  },
  {
    slug: "clovis",
    name: "Clovis",
    county: "Fresno County",
    areaType: "Core route",
    isPrimary: true,
    description:
      "House cleaning services from local house cleaners in Clovis, CA (93611, 93612, and 93619), serving Old Town Clovis, Harlan Ranch, Loma Vista, Quail Lake, and Clovis North with recurring, deep, and move-out cleaning.",
    neighborhoods: [
      "Old Town Clovis",
      "Harlan Ranch",
      "Loma Vista",
      "Tarpey Village",
      "Clovis East",
      "Heritage Grove",
      "Clovis North",
      "Quail Lake",
    ],
    nearbyAreas: ["Fresno", "Woodward Park", "North Fresno", "Madera"],
    localContent:
      "From older homes near Old Town Clovis (93612) to open floor plans in Harlan Ranch, Loma Vista, Quail Lake, and Heritage Grove (93619 and 93611), our house cleaners in Clovis, CA price from your actual home size, bathroom count, and condition rather than guessing. Need shower glass buildup scrubbed, new-build drywall dust cleared, or extra attention on a large kitchen island? Tell us when you check your quote.",
    localProof:
      "Clovis is one of our primary daily routes. Homeowners across 93611, 93612, and 93619 book our Clovis house cleaning services for weekly or bi-weekly upkeep, one-time deep cleaning resets, and empty-home move-in or move-out cleaning, with supplies and general liability insurance included.",
    homeProfiles: [
      "Older homes and townhomes near Old Town Clovis and Tarpey Village (93612)",
      "Newer two-story and open-plan homes in Harlan Ranch, Loma Vista, Quail Lake, and Heritage Grove (93619 & 93611)",
      "Family homes in Clovis North and Clovis East needing recurring kitchen, bathroom, and floor care",
    ],
    commonJobs: [
      "Weekly, bi-weekly, and monthly recurring house cleaning services",
      "First-time deep cleaning and post-builder dust resets",
      "Move-in and move-out cleaning for empty Clovis homes and rentals",
    ],
    bookingNote:
      "Share the Clovis address and preferred timing with the quote request. We confirm the available window before booking.",
    serviceDetails: {
      standard: "Weekly, bi-weekly, and monthly recurring house cleaning across 93611, 93612, and 93619 keeps kitchens, bathrooms, dusting, and continuous tile or LVP floors caught up.",
      deep: "Old Town Clovis homes and newer Harlan Ranch and Loma Vista floor plans differ. Share the room count and shower, baseboard or fixture buildup so we can quote the right work.",
      move: "Tell us when the home will be empty, the handoff date and which cabinets and closets will be cleared. Empty cabinets, drawers, and closets are included, and we confirm the cleaning window before booking.",
    },
    faqs: [
      {
        question: "Which ZIP codes and neighborhoods do your house cleaners in Clovis, CA serve?",
        answer:
          "Our house cleaners serve all of Clovis, CA across 93611, 93612, and 93619, including Old Town Clovis, Harlan Ranch, Loma Vista, Quail Lake, Heritage Grove, Clovis North, Clovis East, and Tarpey Village.",
      },
      {
        question: "How much do house cleaning services in Clovis cost?",
        answer:
          "Flat-rate Clovis house cleaning starts at $165 for standard cleaning, $235 for deep cleaning, and $325 for empty-home move-in or move-out cleaning. Enter your Clovis ZIP code above to see your exact price before booking.",
      },
      {
        question: "Do you clean new-construction homes in Loma Vista and Harlan Ranch?",
        answer:
          "Yes. New builds in 93619 and 93611 often hold fine drywall dust on baseboards, window sills, and return vents after builder handoff. Starting with a deep clean or empty-home move-in clean clears that residue before recurring upkeep begins.",
      },
      {
        question: "Do your Clovis house cleaners bring their own supplies?",
        answer:
          "Yes. We bring professional supplies, separate color-coded microfiber cloths for kitchens and bathrooms, and HEPA vacuums, with dry dusting of reachable blinds and sills included. We carry general liability insurance (COI available on request). Let us know ahead of time if your stone counters or hardwood floors need a specific product.",
      },
    ],
    guideLinks: [
      { href: "/blog/house-cleaning-harlan-ranch-loma-vista-clovis", label: "Harlan Ranch, Loma Vista & Quail Lake guide (93619)" },
      { href: "/blog/house-cleaning-sunnyside-tarpey-village-fresno", label: "Tarpey Village & Sunnyside cleaning guide" },
      { href: "/blog/house-cleaning-cost-clovis", label: "2026 Clovis house cleaning price guide" },
      { href: "/blog/same-week-move-out-deep-cleaning-fresno-clovis", label: "Same-week move-out & deep cleaning in Clovis" },
    ],
  },
  {
    slug: "madera",
    name: "Madera",
    county: "Madera County",
    areaType: "Core route",
    isPrimary: true,
    description:
      "House cleaning services across Madera, CA (93636 and 93637), serving Tesoro Viejo, Riverstone, Madera Ranchos, Rolling Hills, Parkwood, and Downtown Madera with recurring, deep, and move-out cleaning.",
    neighborhoods: [
      "Tesoro Viejo",
      "Riverstone",
      "Madera Ranchos",
      "Rolling Hills",
      "Parkwood",
      "Downtown Madera",
      "Central Madera",
      "West Madera",
    ],
    nearbyAreas: ["Fresno", "Clovis", "Woodward Park"],
    localContent:
      "A brand-new build in Tesoro Viejo or Riverstone (93636) along the Highway 41 and Avenue 12 corridor cleans very differently from an acreage ranch home in Madera Ranchos or Rolling Hills, or an established home near Parkwood and Downtown Madera (93637). Fine builder dust on luxury vinyl plank, quartz islands, and plantation shutters needs systematic detail work, while ranch properties often need extra time for valley dust, pet hair, and hard-water mineral scale on shower glass. Tell us your home size, bathroom count, and priority rooms so we price the actual work up front.",
    localProof:
      "Madera and the 93636 Highway 41 and Avenue 12 corridor sit directly on our North Fresno route. Homeowners across Tesoro Viejo, Riverstone, Madera Ranchos, Rolling Hills, Parkwood, and Downtown Madera (93637) book our local house cleaners for weekly or bi-weekly upkeep, first-visit deep cleans, and empty-home move-in or move-out turnovers, with supplies and general liability insurance included.",
    neighborhoodNotes: [
      {
        title: "Tesoro Viejo and Riverstone (93636)",
        body: "Master-planned communities off Highway 41 and Avenue 12 often hold post-builder drywall dust in vents, window tracks, and tall baseboards alongside wide continuous LVP and quartz surfaces.",
      },
      {
        title: "Madera Ranchos and Rolling Hills (93636)",
        body: "Ranch-style and larger-lot homes along the Avenue 12 corridor frequently need focused scrub time on hard-water shower glass, window sills, agricultural dust, and multi-pet floor care.",
      },
      {
        title: "Parkwood and Downtown Madera (93637)",
        body: "Single-family houses, townhomes, and rentals across 93637 book planned-route recurring cleaning, seasonal deep resets, and empty-home move-out turnovers.",
      },
    ],
    homeProfiles: [
      "Master-planned new-construction homes in Tesoro Viejo and Riverstone (93636) off Hwy 41 and Ave 12",
      "Ranch-style and larger-lot homes in Madera Ranchos and Rolling Hills (93636)",
      "Single-family homes, townhomes, and empty turnovers in Parkwood and Downtown Madera (93637)",
    ],
    commonJobs: [
      "Deep cleaning for kitchens, bathrooms, floors, post-builder dust, and detail areas",
      "Weekly, every-two-weeks and monthly recurring cleaning across 93636 and 93637",
      "Move-in and move-out cleaning for empty homes and new-build closings",
    ],
    bookingNote:
      "Share the Madera address (93636 or 93637) and preferred timing with the quote request. We confirm the available window before booking.",
    serviceDetails: {
      standard:
        "Weekly, bi-weekly, and monthly recurring house cleaning across Tesoro Viejo, Riverstone, Madera Ranchos (93636), Parkwood, and Downtown Madera (93637) keeps kitchens, bathrooms, dusting, and hard floors caught up from $165.",
      deep: "From post-builder dust in Tesoro Viejo and Riverstone to hard-water shower buildup in Madera Ranchos and Downtown Madera, deep cleaning starts at $235 and resets baseboards, vents, door frames, and bathrooms.",
      move: "Tell us when the Madera home will be empty and your closing or lease deadline. Essentials move-in and move-out cleaning starts at $325 and includes cleared cabinet, drawer, and closet interiors, with Complete Out-the-Door available to bundle inside fridge, inside oven, and interior windows and tracks. We confirm the cleaning window before booking.",
    },
    faqs: [
      {
        question: "Do you clean homes in Tesoro Viejo, Riverstone, and Madera Ranchos (93636)?",
        answer:
          "Yes. Our crews run regular routes along the Highway 41 and Avenue 12 corridor in 93636, serving Tesoro Viejo, Riverstone, Madera Ranchos, and Rolling Hills, as well as Parkwood and Downtown Madera in 93637.",
      },
      {
        question: "How much does house cleaning cost in Madera, Tesoro Viejo, and Riverstone?",
        answer:
          "Flat-rate Madera pricing starts at $165 for standard upkeep, $235 for deep cleaning, and $325 for empty-home move-in or move-out cleaning, with 10% to 20% recurring discounts starting on Visit #2.",
      },
      {
        question: "Should a new build in Riverstone or Tesoro Viejo book a deep clean or move-in clean?",
        answer:
          "Builder rough cleanups often leave fine gypsum dust inside return vents, window tracks, shutters, and tall baseboards. Book a $325+ move-in clean while the house is still empty before movers unload, or a $235+ deep clean if you have already moved in, then switch to recurring bi-weekly upkeep.",
      },
      {
        question: "Can you scrub hard-water shower scale and valley dust in Madera Ranchos?",
        answer:
          "Yes. Ranch-style homes in Madera Ranchos and Rolling Hills often deal with well or municipal mineral spots on shower glass plus agricultural dust along sills and baseboards. Our $235+ deep clean dedicates real scrub time to those areas, with supplies and general liability insurance included.",
      },
    ],
    guideLinks: [
      { href: "/blog/house-cleaning-tesoro-viejo-riverstone-madera", label: "Tesoro Viejo & Riverstone cleaning guide (93636)" },
      { href: "/blog/house-cleaning-madera-ranchos-bonadelle-ranchos", label: "Madera Ranchos & Rolling Hills cleaning guide (93636)" },
      { href: "/blog/same-week-move-out-deep-cleaning-fresno-clovis", label: "Same-week move-out & deep cleaning guide" },
    ],
  },
  {
    slug: "north-fresno",
    name: "North Fresno",
    county: "Fresno County",
    areaType: "Fresno neighborhood",
    isPrimary: false,
    description:
      "We clean homes all over North Fresno, including Woodward Park, Copper River, Bullard, Palm Bluffs, Van Ness Extension, and Fig Garden. Regular house cleaning, deep cleans for buildup, or an empty home before a move.",
    neighborhoods: [
      "Woodward Park",
      "Copper River",
      "Bullard",
      "Palm Bluffs",
      "Van Ness Extension",
      "Champlain and Perrin",
      "Fig Garden",
      "River Park",
    ],
    nearbyAreas: ["Fresno", "Woodward Park", "Fig Garden", "Clovis", "Madera"],
    localContent:
      "A condo near River Park and a larger estate near Copper River or Palm Bluffs need different amounts of work. We price from the home size, bathrooms, condition and optional work you choose, not the neighborhood name. Tell us about stairs, flooring and rooms that need extra attention so we can plan the visit.",
    localProof:
      "North of Shaw across 93720, 93730, and 93711, homes around Bullard, Palm Bluffs, Van Ness Extension, River Park, Woodward Park, and Copper River range from condos and townhomes to multi-bath estates. Tell us which surfaces need care and which rooms get the most use. A kitchen that needs regular upkeep is different work from shower glass or baseboards with buildup.",
    neighborhoodNotes: [
      { title: "Woodward Park, Champlain/Perrin, and Copper River (93720 & 93730)", body: "For a condo or townhome, include the unit number, floor and stair or elevator access. For larger two-story or golf-course homes, include the full bathroom count, approximate square footage, and gated entry instructions." },
      { title: "Bullard, Palm Bluffs, and Van Ness Extension (93711)", body: "Tell us about hardwood floors, travertine or natural stone showers, detailed trim, or any surface that needs a pH-neutral product. We plan the cleaning around the materials in your home." },
    ],
    homeProfiles: [
      "Condos and townhomes around River Park, Champlain, and Woodward Park",
      "Two-story and gated estate homes in Copper River (93730) and Woodward Park (93720)",
      "Custom ranch and bluff homes around Bullard, Palm Bluffs, and Van Ness Extension (93711)",
    ],
    commonJobs: [
      "Weekly, every-two-weeks and monthly recurring cleaning",
      "Deep cleaning for baseboards, shower glass, vents and fixtures",
      "Move-in and move-out cleaning for empty homes",
    ],
    bookingNote:
      "For a gated community, tell us which entrance to use, how guest entry works and where we can park. Share any access-hour restrictions before we confirm an arrival window.",
    serviceDetails: {
      deep: "A deep clean adds baseboards, vent covers, door frames and extra attention to buildup. Tell us whether the work is concentrated in the kitchen or showers, or spread through the home, so we can quote the actual scope.",
      move: "Tell us when the home will be empty and your walkthrough date. Empty cabinet, drawer and closet interiors are included; oven and fridge interiors and window cleaning are optional add-ons.",
    },
    faqs: [
      {
        question: "Which North Fresno neighborhoods and ZIP codes do you cover?",
        answer:
          "We cover Copper River, Alicante, and Fort Washington (93730), Woodward Park, Champlain, and Perrin (93720), Bullard, Palm Bluffs, and Van Ness Extension (93711), and Old Fig Garden (93704).",
      },
      {
        question: "How do you price larger two-story and estate homes in Copper River and Palm Bluffs?",
        answer:
          "Quotes are calculated up front from square footage, bathroom count, stairs, and condition rather than open-ended hourly billing. Standard cleaning starts at $165, deep cleaning at $235, and empty-home move-in or move-out cleaning at $325, with 2-to-3-person crews assigned to larger floor plans.",
      },
      {
        question: "How does gated access work in Copper River, Woodward Lake, or bluff neighborhoods?",
        answer:
          "Include your guest gate code, guardhouse check-in procedure, preferred entry gate, and parking instructions when booking so our crew arrives smoothly during your confirmed window.",
      },
      {
        question: "Are travertine showers and hardwood floors in North Fresno cleaned with safe products?",
        answer:
          "Yes. Mention natural stone, marble, travertine, or hardwood finishes in your quote request so our cleaners bring pH-appropriate products and avoid acidic descalers on stone.",
      },
    ],
    guideLinks: [
      { href: "/blog/house-cleaning-copper-river-fort-washington-fresno", label: "Copper River & Fort Washington cleaning guide (93730)" },
      { href: "/blog/house-cleaning-old-fig-garden-van-ness-extension", label: "Van Ness Extension, Palm Bluffs & Bullard guide (93711)" },
    ],
  },
  {
    slug: "fig-garden",
    name: "Fig Garden",
    county: "Fresno County",
    areaType: "Fresno neighborhood",
    isPrimary: false,
    description:
      "New Star Cleaning serves Old Fig Garden (93704), Van Ness Boulevard, and Shaw/Palm homes with recurring maintenance, detailed deep cleaning, and move-related cleaning.",
    neighborhoods: [
      "Old Fig Garden",
      "Van Ness Boulevard",
      "Palm and Shaw",
      "Bullard corridor",
    ],
    nearbyAreas: ["Fresno", "North Fresno", "Woodward Park", "Clovis", "Tower District"],
    localContent:
      "Fig Garden includes older ranch homes and larger remodeled floor plans across 93704 and adjacent 93711 where room count, hardwood or natural-stone flooring, mature tree-canopy dust, pets, and detail areas change the workload substantially. Those details are confirmed before pricing.",
    localProof:
      "Fig Garden is part of our core Fresno route across 93704, from Old Fig Garden and Van Ness Boulevard to Palm and Shaw. Quotes are based on the actual home rather than a neighborhood label or a one-size package.",
    homeProfiles: [
      "Custom ranch homes with detailed woodwork, shutters, and hardwood or stone flooring",
      "Larger homes along Van Ness Boulevard and Old Fig Garden with multiple bathrooms and living areas",
      "Maintained 93704 homes that book weekly, bi-weekly, or monthly cleaning",
    ],
    commonJobs: [
      "Recurring kitchen, bathroom, dusting, and pH-neutral floor care",
      "Deep cleaning for baseboards, shutters, fans, trim, and buildup",
      "Pre-event, post-remodel, move-in, and move-out cleaning",
    ],
    bookingNote:
      "Share square footage, bathrooms, pets, surface notes, and priority areas so we can confirm pricing and timing accurately.",
    faqs: [
      {
        question: "Do you clean homes in Old Fig Garden (93704) and along Van Ness Boulevard?",
        answer:
          "Yes. Our crews clean throughout Old Fig Garden (93704), Christmas Tree Lane / Van Ness Boulevard, Fig Garden Loop, the Shaw and Palm corridors, and adjacent Van Ness Extension and Bullard streets in 93711.",
      },
      {
        question: "How do you care for hardwood, vintage tile, and natural stone in Fig Garden homes?",
        answer:
          "Established ranch homes and remodeled properties in 93704 frequently feature site-finished hardwood, slate, travertine, or glazed vintage tile. Share surface details when requesting your quote so we use pH-neutral cleaners and microfiber cloths suited to your finishes.",
      },
      {
        question: "How much does house cleaning cost for larger ranch layouts in Old Fig Garden?",
        answer:
          "Flat-rate pricing starts at $165 for standard cleaning, $235 for deep cleaning, and $325 for empty-home move-in or move-out cleaning, scaling transparently with square footage, bathroom count, tree-canopy dust, and pet care.",
      },
      {
        question: "Can I book a one-time pre-hosting or post-remodel deep clean in Fig Garden?",
        answer:
          "Yes. You can book a standalone $235+ deep clean before hosting or a walkthrough-scoped post-remodel final clean after kitchen and bathroom upgrades, with no recurring contract required.",
      },
    ],
    guideLinks: [
      { href: "/blog/house-cleaning-old-fig-garden-van-ness-extension", label: "Old Fig Garden & Van Ness Extension cleaning guide" },
      { href: "/blog/molly-maid-merry-maids-alternative-fresno-clovis", label: "Comparing franchise maid chains vs. local cleaners" },
    ],
  },
  {
    slug: "woodward-park",
    name: "Woodward Park",
    county: "Fresno County",
    areaType: "Fresno neighborhood",
    isPrimary: false,
    description:
      "New Star Cleaning serves Woodward Park (93720), Woodward Lake, Friant Road, and Copper River homes with recurring, deep, and move-related cleaning.",
    neighborhoods: [
      "Woodward Lake",
      "Copper River",
      "Friant Road corridor",
      "Champlain Drive",
      "River Park",
    ],
    nearbyAreas: ["Fresno", "North Fresno", "Fig Garden", "Clovis", "Madera"],
    localContent:
      "Woodward Park (93720) and nearby Copper River (93730) include condos, townhomes, and large two-story single-family homes along Friant Road, Champlain, and Woodward Lake. Square footage, bathrooms, pets, stairs, and requested detail work are the main pricing variables.",
    localProof:
      "Woodward Park is one of our busiest North Fresno routes across 93720 and 93730. We confirm the address, gated entry notes, and appointment options before booking.",
    homeProfiles: [
      "Condos and townhomes near Woodward Park, Friant Road, and River Park",
      "Larger two-story and lakefront homes around Woodward Lake and Copper River",
      "Maintained 93720 family homes using weekly or bi-weekly recurring cleaning",
    ],
    commonJobs: [
      "Recurring cleaning for kitchens, bathrooms, bedrooms, and floors",
      "Deep cleaning for hard-water shower glass, baseboards, vents, and ceiling fans",
      "Move-in and move-out cleaning for empty 93720 and 93730 homes",
    ],
    bookingNote:
      "Include the address, home size, service type, gate instructions, and preferred date so we can confirm a window.",
    faqs: [
      {
        question: "Which neighborhoods around Woodward Park and 93720 do you clean?",
        answer:
          "We serve Woodward Park, Woodward Lake, Champlain and Perrin corridors, Shepherd Avenue, River Park, the Friant Road corridor, and neighboring Copper River and Fort Washington communities in 93720 and 93730.",
      },
      {
        question: "What do recurring, deep, and move-out cleanings cost in Woodward Park?",
        answer:
          "Flat-rate Woodward Park visits start at $165 for standard upkeep, $235 for deep cleaning, and $325 for empty-home move-in or move-out cleaning, with 10% to 20% recurring savings starting on Visit #2.",
      },
      {
        question: "Can your crew tackle hard-water spots on 93720 walk-in shower glass?",
        answer:
          "Yes. North Fresno hard water leaves mineral buildup on frameless shower doors and fixtures. Our $235+ deep clean budgets dedicated bathroom scrubbing alongside hand-wiped baseboards, return vents, and ceiling fans.",
      },
      {
        question: "Do you clean both Woodward Park condos and large two-story estates?",
        answer:
          "Yes. Share unit numbers and stair or gate access for condos near Friant Road and River Park, or full bathroom counts and square footage for larger two-story homes in Woodward Lake and Copper River.",
      },
    ],
    guideLinks: [
      { href: "/blog/house-cleaning-copper-river-fort-washington-fresno", label: "Copper River, Alicante & Fort Washington guide" },
      { href: "/blog/house-cleaning-tesoro-viejo-riverstone-madera", label: "Hwy 41 North: Tesoro Viejo & Riverstone guide" },
    ],
  },
  {
    slug: "tower-district",
    name: "Tower District",
    county: "Fresno County",
    areaType: "Fresno neighborhood",
    isPrimary: false,
    description:
      "New Star Cleaning serves Tower District (93728) historic bungalows, apartments, and duplexes with recurring, deep, and move-in/move-out cleaning.",
    neighborhoods: [
      "Olive Avenue corridor",
      "Wishon Avenue",
      "Echo Avenue",
      "Palm Avenue",
      "Wilson Island",
    ],
    nearbyAreas: ["Fresno", "North Fresno", "Fig Garden", "Woodward Park", "Clovis"],
    localContent:
      "Tower District (93728) properties often have older tile, original hardwood, deep wood trim, built-ins, compact kitchens, and tighter driveway or walk-up access. We ask about the surfaces, parking, stairs, and current condition before pricing the visit.",
    localProof:
      "Tower District is part of our core Fresno route across 93728. Its historic bungalows and multi-unit duplexes make accurate home and condition details especially useful before a deep or move-out clean.",
    homeProfiles: [
      "Historic 93728 bungalows and Craftsman homes with original hardwood, tile, and built-ins",
      "Duplexes, upstairs walk-ups, apartments, and compact cottages",
      "Empty rentals and duplex units being turned between tenants",
    ],
    commonJobs: [
      "Dust, baseboard, built-in hutch, fan, and trim detail",
      "Kitchen and vintage-tile bathroom deep cleaning",
      "Empty-unit move-out cleaning for 93728 apartments, duplexes, and homes",
    ],
    bookingNote:
      "Include parking, stairs, gate access, and the preferred date in the quote request so we can confirm the right arrival window.",
    faqs: [
      {
        question: "Which Tower District streets and 93728 property types do you clean?",
        answer:
          "We clean historic bungalows, Craftsman homes, upstairs walk-up apartments, and duplex units across 93728, including Olive, Wishon, Echo, Fulton, Palm, and Wilson Island.",
      },
      {
        question: "How much does apartment or duplex move-out cleaning cost in the Tower District?",
        answer:
          "Empty-unit move-out cleaning in 93728 starts at $325 for studios, 1-bedroom, and compact 2-bedroom rentals in normal condition, and automatically includes cleared kitchen cabinets, bathroom vanities, drawers, and closets. Oven (+$45) and fridge (+$35) interiors are optional add-ons.",
      },
      {
        question: "How do you clean original woodwork, built-ins, and older bathroom tile in 93728?",
        answer:
          "Older Tower District bungalows collect dust along deep window sills, built-in cabinets, picture rails, and floor or wall vents. Our $235+ deep clean allocates hand-wiping time for woodwork and careful scrubbing on older glazed tile without harsh abrasives.",
      },
      {
        question: "What access and utility details are needed for a 93728 rental turnover?",
        answer:
          "Share street or alley parking notes, gate codes, upstairs stair access, and confirm that water, lighting, and electricity stay on through the end of the move-out cleaning window.",
      },
    ],
    guideLinks: [
      { href: "/blog/apartment-move-out-cleaning-fresno", label: "Apartment & duplex move-out pricing in Fresno" },
      { href: "/blog/same-week-move-out-deep-cleaning-fresno-clovis", label: "Same-week move-out & deep cleaning guide" },
    ],
  },
];
