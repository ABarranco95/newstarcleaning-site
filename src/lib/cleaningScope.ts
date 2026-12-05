import { FRESNO_ADDON_CATALOG, FRESNO_RATE_CARD } from "@/lib/fresnoPricingEngine";

/**
 * Canonical residential cleaning scope for New Star Cleaning.
 *
 * One source of truth for the 40-point room-by-room checklist, the optional
 * add-on menu, and the exact service labels the booking wizard accepts. Every
 * checklist surface (/checklist, service pages, city-service pages, home and
 * book-now previews) renders from this file so the scope never drifts.
 *
 * Rules:
 * - A room task is work that is genuinely included in at least one tier.
 *   Paid add-ons (oven, fridge, windows, carpet) are never counted as points.
 * - Each tier lists every task it performs. Copy never points at a lower tier
 *   as shorthand; visitors should not have to add plans together in their
 *   head.
 * - A task that gets more thorough in a higher tier stays ONE row whose text
 *   changes per tier (`upgrades`), so counts stay honest.
 */

export type ScopeTier = "STANDARD" | "DEEP" | "MOVE_OUT";

export const SCOPE_TIERS: readonly ScopeTier[] = ["STANDARD", "DEEP", "MOVE_OUT"];

const TIER_RANK: Record<ScopeTier, number> = { STANDARD: 0, DEEP: 1, MOVE_OUT: 2 };

/** Exact `nsc_service` labels accepted by apex-crm `websiteServiceType()`. */
export const CANONICAL_SERVICE_LABELS: Record<ScopeTier, string> = {
  STANDARD: "Standard recurring cleaning",
  DEEP: "Deep cleaning",
  MOVE_OUT: "Move-in / move-out cleaning",
};

export type ScopeServiceSlug = "standard-cleaning" | "deep-cleaning" | "move-out-cleaning";

export interface ScopeTierMeta {
  tier: ScopeTier;
  slug: ScopeServiceSlug;
  name: string;
  shortName: string;
  floor: number;
  priceLabel: string;
  fit: string;
}

export const SCOPE_TIER_META: Record<ScopeTier, ScopeTierMeta> = {
  STANDARD: {
    tier: "STANDARD",
    slug: "standard-cleaning",
    name: "Standard",
    shortName: "Standard",
    floor: FRESNO_RATE_CARD.STANDARD.floor,
    priceLabel: `$${FRESNO_RATE_CARD.STANDARD.floor}+`,
    fit: "Upkeep for a home that is cleaned regularly.",
  },
  DEEP: {
    tier: "DEEP",
    slug: "deep-cleaning",
    name: "Deep",
    shortName: "Deep",
    floor: FRESNO_RATE_CARD.DEEP.floor,
    priceLabel: `$${FRESNO_RATE_CARD.DEEP.floor}+`,
    fit: "First visits, seasonal resets, and rooms with buildup.",
  },
  MOVE_OUT: {
    tier: "MOVE_OUT",
    slug: "move-out-cleaning",
    name: "Move-Out",
    shortName: "Move-Out",
    floor: FRESNO_RATE_CARD.MOVE_OUT.floor,
    priceLabel: `$${FRESNO_RATE_CARD.MOVE_OUT.floor}+`,
    fit: "Empty homes before keys change hands.",
  },
};

export function tierFromServiceSlug(value: string | null | undefined): ScopeTier | null {
  if (!value) return null;
  const key = value.trim().toLowerCase();
  if (key === "standard-cleaning" || key === "standard" || key === "standard recurring cleaning") {
    return "STANDARD";
  }
  if (key === "deep-cleaning" || key === "deep" || key === "deep cleaning") return "DEEP";
  if (
    key === "move-out-cleaning" ||
    key === "move-out" ||
    key === "move_out" ||
    key === "move-in / move-out cleaning" ||
    key === "move-out cleaning"
  ) {
    return "MOVE_OUT";
  }
  return null;
}

export type ScopeRoomId = "kitchen" | "bathrooms" | "living" | "entry";

export interface ScopeTask {
  id: string;
  /** Tier where this task first becomes part of the service. */
  addedIn: ScopeTier;
  /** Customer-facing text at the tier where it is added. */
  text: string;
  /** In-place upgrades: same row, more thorough work from that tier up. */
  upgrades?: Partial<Record<ScopeTier, string>>;
  /** Short per-tier note for the desktop compare view. */
  notes?: Partial<Record<ScopeTier, string>>;
  /** Neutral row label for the compare view when the text changes per tier. */
  compareLabel?: string;
}

export interface ScopeRoom {
  id: ScopeRoomId;
  name: string;
  chipLabel: string;
  tasks: readonly ScopeTask[];
}

export const CLEANING_ROOMS: readonly ScopeRoom[] = [
  {
    id: "kitchen",
    name: "Kitchen & Dining",
    chipLabel: "Kitchen",
    tasks: [
      {
        id: "k-counters",
        addedIn: "STANDARD",
        text: "Cleared counters and backsplash wiped and sanitized",
      },
      {
        id: "k-sink",
        addedIn: "STANDARD",
        text: "Sink basin scrubbed and faucet polished",
      },
      {
        id: "k-stovetop",
        addedIn: "STANDARD",
        text: "Stovetop, burner grates, and control knobs degreased",
      },
      {
        id: "k-hood",
        addedIn: "STANDARD",
        text: "Range hood exterior wiped",
      },
      {
        id: "k-microwave",
        addedIn: "STANDARD",
        text: "Microwave wiped inside and out when empty",
      },
      {
        id: "k-appliances",
        addedIn: "STANDARD",
        text: "Fridge, oven, and dishwasher exteriors wiped",
      },
      {
        id: "k-cabinet-fronts",
        addedIn: "STANDARD",
        text: "Cabinet and drawer fronts spot-cleaned around pulls",
        upgrades: { DEEP: "Full cabinet faces, handles, and pulls hand-wiped" },
        notes: { STANDARD: "Spot-clean", DEEP: "Full faces", MOVE_OUT: "Full faces" },
        compareLabel: "Cabinet and drawer fronts, handles, and pulls",
      },
      {
        id: "k-backsplash-detail",
        addedIn: "DEEP",
        text: "Backsplash grease and grout lines hand-scrubbed",
      },
      {
        id: "k-small-appliances",
        addedIn: "DEEP",
        text: "Small-appliance exteriors wiped and detailed",
      },
      {
        id: "k-baseboards",
        addedIn: "DEEP",
        text: "Kitchen baseboards, toe kicks, and door casings hand-wiped",
      },
      {
        id: "k-cabinet-interiors",
        addedIn: "MOVE_OUT",
        text: "Inside empty cabinets, drawers, and pantry shelves wiped",
      },
      {
        id: "k-dishwasher-filters",
        addedIn: "MOVE_OUT",
        text: "Empty dishwasher interior, filter, and range hood filter degreased",
      },
    ],
  },
  {
    id: "bathrooms",
    name: "Bathrooms & Tile",
    chipLabel: "Bathrooms",
    tasks: [
      {
        id: "b-toilets",
        addedIn: "STANDARD",
        text: "Toilets scrubbed and disinfected: bowl, seat, lid, and exterior",
      },
      {
        id: "b-tub-shower",
        addedIn: "STANDARD",
        text: "Tubs, showers, and tile walls scrubbed and rinsed",
      },
      {
        id: "b-glass-mirrors",
        addedIn: "STANDARD",
        text: "Mirrors and shower glass polished streak-free",
      },
      {
        id: "b-vanity",
        addedIn: "STANDARD",
        text: "Vanity counters, sinks, and faucets scrubbed and dried",
      },
      {
        id: "b-vanity-fronts",
        addedIn: "STANDARD",
        text: "Vanity cabinet fronts spot-cleaned",
        upgrades: { DEEP: "Vanity cabinet faces and handles fully hand-wiped" },
        notes: { STANDARD: "Spot-clean", DEEP: "Full faces", MOVE_OUT: "Full faces" },
        compareLabel: "Vanity cabinet fronts and handles",
      },
      {
        id: "b-fixtures",
        addedIn: "STANDARD",
        text: "Towel bars, paper holders, and reachable fixtures wiped",
      },
      {
        id: "b-descale",
        addedIn: "DEEP",
        text: "Shower-glass mineral spots, soap scum, and reachable grout scrubbed",
      },
      {
        id: "b-behind-toilet",
        addedIn: "DEEP",
        text: "Behind the toilet base, hinges, and tight floor corners detailed",
      },
      {
        id: "b-trim",
        addedIn: "DEEP",
        text: "Bathroom baseboards, door frames, and exhaust vent cover wiped",
      },
      {
        id: "b-cabinet-interiors",
        addedIn: "MOVE_OUT",
        text: "Inside empty vanities, drawers, and medicine cabinets wiped",
      },
    ],
  },
  {
    id: "living",
    name: "Bedrooms & Living",
    chipLabel: "Bedrooms",
    tasks: [
      {
        id: "l-dusting",
        addedIn: "STANDARD",
        text: "Furniture tops, dressers, shelves, and tables dusted",
      },
      {
        id: "l-fans",
        addedIn: "STANDARD",
        text: "Ceiling fans and light fixtures dusted within reach",
        upgrades: { DEEP: "Ceiling fan blades and light fixtures hand-wiped within reach" },
        notes: { STANDARD: "Dusted", DEEP: "Hand-wiped", MOVE_OUT: "Hand-wiped" },
        compareLabel: "Ceiling fans and light fixtures within reach",
      },
      {
        id: "l-mirrors",
        addedIn: "STANDARD",
        text: "Mirrors and reachable glass tabletops cleaned",
      },
      {
        id: "l-decor",
        addedIn: "STANDARD",
        text: "Lamps, picture frames, and decor surfaces lightly dusted",
      },
      {
        id: "l-cobwebs",
        addedIn: "STANDARD",
        text: "Visible cobwebs cleared from corners and ceilings within reach",
      },
      {
        id: "l-baseboards",
        addedIn: "DEEP",
        text: "Baseboards hand-wiped room by room",
      },
      {
        id: "l-doors",
        addedIn: "DEEP",
        text: "Doors, door frames, and light switch plates wiped",
      },
      {
        id: "l-vents",
        addedIn: "DEEP",
        text: "Return vents and register covers wiped",
      },
      {
        id: "l-sills",
        addedIn: "DEEP",
        text: "Window sills and lock ledges wiped",
      },
      {
        id: "l-blinds",
        addedIn: "MOVE_OUT",
        text: "Accessible blinds dusted on both sides",
      },
    ],
  },
  {
    id: "entry",
    name: "Entryways, Closets & Floors",
    chipLabel: "Entry",
    tasks: [
      {
        id: "e-entry",
        addedIn: "STANDARD",
        text: "Front entry, foyer, and hallway surfaces wiped",
      },
      {
        id: "e-carpet",
        addedIn: "STANDARD",
        text: "Carpets and rugs vacuumed throughout",
      },
      {
        id: "e-hard-floors",
        addedIn: "STANDARD",
        text: "Hard floors vacuumed and damp-mopped throughout",
      },
      {
        id: "e-trash",
        addedIn: "STANDARD",
        text: "Trash emptied and liners replaced",
      },
      {
        id: "e-edges",
        addedIn: "DEEP",
        text: "Floor edges and tight corners detailed with a crevice tool",
      },
      {
        id: "e-under-furniture",
        addedIn: "DEEP",
        text: "Under accessible furniture vacuumed without moving heavy pieces",
        upgrades: { MOVE_OUT: "Vacant floors vacuumed and mopped wall to wall" },
        notes: { DEEP: "Under furniture", MOVE_OUT: "Wall to wall" },
        compareLabel: "Floors under furniture and along walls",
      },
      {
        id: "e-closets",
        addedIn: "MOVE_OUT",
        text: "Inside empty closets: shelves, rods, and floors wiped",
      },
      {
        id: "e-laundry",
        addedIn: "MOVE_OUT",
        text: "Empty laundry area shelves, cabinets, and floor wiped",
      },
    ],
  },
];

export type TaskChange = "base" | "new" | "upgrade";

export interface TierTask {
  id: string;
  roomId: ScopeRoomId;
  text: string;
  /** How this task relates to the previous tier. */
  change: TaskChange;
  /** Text this task had on the previous tier, when it was upgraded in place. */
  previousText?: string;
  /** The tier that introduced the change, or the tier itself for base tasks. */
  changeTier: ScopeTier;
}

export interface TierRoomGroup {
  room: ScopeRoom;
  tasks: TierTask[];
}

function previousTier(tier: ScopeTier): ScopeTier | null {
  if (tier === "DEEP") return "STANDARD";
  if (tier === "MOVE_OUT") return "DEEP";
  return null;
}

export function isTaskIncluded(task: ScopeTask, tier: ScopeTier): boolean {
  return TIER_RANK[task.addedIn] <= TIER_RANK[tier];
}

/** Text the crew performs for this task on the given tier (null when excluded). */
export function getTaskText(task: ScopeTask, tier: ScopeTier): string | null {
  if (!isTaskIncluded(task, tier)) return null;
  let text = task.text;
  for (const step of SCOPE_TIERS) {
    if (TIER_RANK[step] > TIER_RANK[tier]) break;
    const upgraded = task.upgrades?.[step];
    if (upgraded) text = upgraded;
  }
  return text;
}

function toTierTask(task: ScopeTask, roomId: ScopeRoomId, tier: ScopeTier): TierTask | null {
  const text = getTaskText(task, tier);
  if (!text) return null;
  const prev = previousTier(tier);
  if (!prev || tier === "STANDARD") {
    return { id: task.id, roomId, text, change: "base", changeTier: tier };
  }
  const prevText = getTaskText(task, prev);
  if (prevText === null) {
    return { id: task.id, roomId, text, change: "new", changeTier: tier };
  }
  if (prevText !== text) {
    return { id: task.id, roomId, text, change: "upgrade", previousText: prevText, changeTier: tier };
  }
  return { id: task.id, roomId, text, change: "base", changeTier: task.addedIn };
}

/** Every task performed on a tier, room by room, flattened. */
export function getTasksForTier(tier: ScopeTier): TierTask[] {
  return getRoomGroupsForTier(tier).flatMap((group) => group.tasks);
}

/** Every task performed on a tier, grouped by room in checklist order. */
export function getRoomGroupsForTier(tier: ScopeTier): TierRoomGroup[] {
  return CLEANING_ROOMS.map((room) => ({
    room,
    tasks: room.tasks
      .map((task) => toTierTask(task, room.id, tier))
      .filter((task): task is TierTask => task !== null),
  }));
}

/** Tasks a tier adds or upgrades compared with the tier below it. */
export function getTierDelta(tier: ScopeTier): TierTask[] {
  return getTasksForTier(tier).filter((task) => task.change !== "base");
}

export const CHECKLIST_POINT_TOTAL = CLEANING_ROOMS.reduce((sum, room) => sum + room.tasks.length, 0);

export const TIER_TASK_COUNTS: Record<ScopeTier, number> = {
  STANDARD: getTasksForTier("STANDARD").length,
  DEEP: getTasksForTier("DEEP").length,
  MOVE_OUT: getTasksForTier("MOVE_OUT").length,
};

export const TIER_DELTA_COUNTS: Record<ScopeTier, number> = {
  STANDARD: 0,
  DEEP: getTierDelta("DEEP").length,
  MOVE_OUT: getTierDelta("MOVE_OUT").length,
};

/** Plain-language room summaries (standalone per tier) for compact tables. */
export function summarizeRoomForTier(roomId: ScopeRoomId, tier: ScopeTier): string {
  const group = getRoomGroupsForTier(tier).find((item) => item.room.id === roomId);
  if (!group) return "";
  return group.tasks.map((task) => task.text).join("; ");
}

/**
 * Short standalone room summaries for compact comparison tables (home,
 * city-service pages). Each cell names the actual work for that tier; none
 * points at another tier.
 */
export const ROOM_TIER_SUMMARIES: Record<ScopeRoomId, Record<ScopeTier, string>> = {
  kitchen: {
    STANDARD:
      "Counters, sink, stovetop, range hood, microwave, and appliance fronts cleaned; cabinet fronts spot-cleaned.",
    DEEP:
      "Counters, sink, stovetop, hood, microwave, and appliance fronts cleaned; full cabinet faces, backsplash grout, small appliances, and baseboards hand-detailed.",
    MOVE_OUT:
      "Counters, sink, stovetop, hood, and appliance fronts cleaned; cabinet faces, backsplash, and baseboards detailed; inside empty cabinets, dishwasher, and hood filter wiped.",
  },
  bathrooms: {
    STANDARD:
      "Toilets, tubs, showers, tile, mirrors, vanities, and fixtures cleaned; vanity fronts spot-cleaned.",
    DEEP:
      "Toilets, tubs, showers, mirrors, vanities, and fixtures cleaned; mineral spots, grout, behind the toilet, baseboards, and vent cover detailed.",
    MOVE_OUT:
      "Toilets, tubs, showers, mirrors, and fixtures cleaned; grout, baseboards, and vent cover detailed; inside empty vanities, drawers, and medicine cabinets wiped.",
  },
  living: {
    STANDARD:
      "Furniture, shelves, decor, and mirrors dusted; ceiling fans and fixtures dusted within reach; cobwebs cleared.",
    DEEP:
      "Furniture, decor, and mirrors dusted; fans and fixtures hand-wiped; baseboards, doors, switch plates, vents, and window sills wiped.",
    MOVE_OUT:
      "Surfaces dusted; fans and fixtures hand-wiped; baseboards, doors, switch plates, vents, and sills wiped; accessible blinds dusted on both sides.",
  },
  entry: {
    STANDARD:
      "Entry and hallways wiped; carpets vacuumed, hard floors mopped, and trash emptied.",
    DEEP:
      "Entry and hallways wiped; floors vacuumed and mopped with edges, corners, and under furniture detailed.",
    MOVE_OUT:
      "Entry and hallways wiped; vacant floors cleaned wall to wall; inside empty closets and the laundry area wiped.",
  },
};

// ---------------------------------------------------------------------------
// Optional add-ons (never counted as checklist points)
// ---------------------------------------------------------------------------

/** Exact add-on slugs accepted by apex-crm `URL_ADDON_SLUGS`. */
export type BookingAddOnSlug =
  | "inside_oven"
  | "inside_fridge"
  | "interior_windows_glass"
  | "interior_windows_full"
  | "window_tracks"
  | "blind_dusting"
  | "blinds"
  | "carpet_shampoo_room"
  | "carpet_shampoo_stairs"
  | "carpet_shampoo_hall";

export interface AddOnVariant {
  slug: BookingAddOnSlug;
  label: string;
  price: number;
  priceLabel: string;
}

export interface OptionalAddOn {
  /** Booking slug, or `empty_cabinets` for the quoted note (no booking slug). */
  slug: BookingAddOnSlug | "empty_cabinets";
  name: string;
  /** Price in whole dollars, or null when quoted on request. */
  price: number | null;
  priceLabel: string;
  detail: string;
  /** Tiers where this work is already part of the service at $0. */
  includedOn: readonly ScopeTier[];
  /** Text shown when the work is already included on the selected tier. */
  includedDetail?: string;
  /** False when the booking wizard has no slug for it (quoted in notes). */
  bookable: boolean;
  /** Alternate booking slugs a visitor can choose between. */
  variants?: readonly AddOnVariant[];
}

const addon = (slug: BookingAddOnSlug) => FRESNO_ADDON_CATALOG[slug];

export const OPTIONAL_ADDONS: readonly OptionalAddOn[] = [
  {
    slug: "inside_oven",
    name: "Inside oven",
    price: addon("inside_oven").dollars,
    priceLabel: `+$${addon("inside_oven").dollars}`,
    detail: "Racks, walls, and door glass degreased. Oven must be cool and empty.",
    includedOn: [],
    bookable: true,
  },
  {
    slug: "inside_fridge",
    name: "Inside fridge",
    price: addon("inside_fridge").dollars,
    priceLabel: `+$${addon("inside_fridge").dollars}`,
    detail: "Shelves, bins, and drawers washed once food is cleared.",
    includedOn: [],
    bookable: true,
  },
  {
    slug: "interior_windows_full",
    name: "Interior windows",
    price: addon("interior_windows_full").dollars,
    priceLabel: `+$${addon("interior_windows_full").dollars}/window`,
    detail: "Reachable interior panes. Choose glass plus tracks and sills, or glass only.",
    includedOn: [],
    bookable: true,
    variants: [
      {
        slug: "interior_windows_full",
        label: "Glass + tracks",
        price: addon("interior_windows_full").dollars,
        priceLabel: `+$${addon("interior_windows_full").dollars}/window`,
      },
      {
        slug: "interior_windows_glass",
        label: "Glass only",
        price: addon("interior_windows_glass").dollars,
        priceLabel: `+$${addon("interior_windows_glass").dollars}/window`,
      },
    ],
  },
  {
    slug: "blind_dusting",
    name: "Blind dusting",
    price: addon("blind_dusting").dollars,
    priceLabel: `+$${addon("blind_dusting").dollars}/set`,
    detail: "Both sides of every slat dusted on accessible blinds.",
    includedOn: ["MOVE_OUT"],
    includedDetail: "Accessible blinds are dusted on every Move-Out clean.",
    bookable: true,
  },
  {
    slug: "carpet_shampoo_room",
    name: "Carpet shampoo",
    price: addon("carpet_shampoo_room").dollars,
    priceLabel: `+$${addon("carpet_shampoo_room").dollars}/room`,
    detail: `Hot-water extraction per room. Stairs +$${addon("carpet_shampoo_stairs").dollars}, hallways +$${addon("carpet_shampoo_hall").dollars}; set counts when you book.`,
    includedOn: [],
    bookable: true,
  },
  {
    slug: "empty_cabinets",
    name: "Inside empty cabinets",
    price: null,
    priceLabel: "Quoted",
    detail: "Cleared kitchen and bath cabinets wiped inside. Mention it in your booking notes.",
    includedOn: ["MOVE_OUT"],
    includedDetail: "Empty cabinets, drawers, and closets are wiped inside on every Move-Out clean.",
    bookable: false,
  },
];

export function isAddOnIncluded(item: OptionalAddOn, tier: ScopeTier): boolean {
  return item.includedOn.includes(tier);
}

/** Scope boundaries shown under every checklist. */
export const SCOPE_BOUNDARIES: readonly string[] = [
  "Laundry, dishes, or bed making",
  "Organizing, packing, or decluttering",
  "Exterior windows or ladder work",
  "Moving furniture over 25 lbs",
  "Biohazards, mold, or restoration",
];

export const DEFAULT_DIRECT_BOOKING_URL = "https://book.newstarcleaning.com/book";

/** Fallback href for the booking wizard with exact apex-crm prefill params. */
export function buildScopeBookingHref(args: {
  baseUrl: string;
  tier: ScopeTier;
  addons?: readonly string[];
  city?: string;
  sourcePage?: string;
}): string {
  try {
    const url = new URL(args.baseUrl);
    url.searchParams.set("nsc_service", CANONICAL_SERVICE_LABELS[args.tier]);
    if (args.addons && args.addons.length > 0) {
      url.searchParams.set("nsc_addons", args.addons.join(","));
    }
    if (args.city) url.searchParams.set("nsc_city", args.city);
    url.searchParams.set("market", "fresno");
    url.searchParams.set("nsc_market", "fresno");
    url.searchParams.set(
      "utm_source_page",
      args.sourcePage ? `newstarcleaning.com${args.sourcePage}` : "newstarcleaning.com",
    );
    return url.toString();
  } catch {
    return args.baseUrl;
  }
}
