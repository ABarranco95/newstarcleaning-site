import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import GoogleAdsLandingPageClient from "./GoogleAdsLandingPageClient";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";
import "./paid-reference.css";

const directBookingUrl = resolveDirectBookingUrl();
const CANONICAL_URL = "https://newstarcleaning.com/google-ads";

type PaidPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function firstParam(value: string | string[] | undefined): string | null {
  return (Array.isArray(value) ? value[0] : value) ?? null;
}

const META_BY_INTENT = {
  default: {
    title: "House Cleaning Fresno, Clovis & Madera | New Star Cleaning",
    description:
      "See your exact cleaning price online before booking in Fresno, Clovis, and Madera. Open Mon-Sat starting 2 days out. $0 charged today; insured crew.",
  },
  firstDeep20: {
    title: "20% Off Your First Clean in Fresno | New Star Cleaning",
    description:
      "Get 20% off your first clean in Fresno, Clovis, and Madera. See your exact price online before booking, pick a Mon-Sat slot, and pay $0 today to hold.",
  },
  move: {
    title: "Empty-Home Move-Out Cleaning Fresno | New Star Cleaning",
    description:
      "Empty-home move-in and move-out cleaning in Fresno, Clovis, and Madera from $325. Empty cabinets, drawers, and closets wiped inside. $0 charged today.",
  },
  deep: {
    title: "Book Deep House Cleaning in Fresno | New Star Cleaning",
    description:
      "Detailed one-time and first-visit deep house cleaning in Fresno, Clovis, and Madera from $235. Baseboards, showers, vents, and floors. $0 due today.",
  },
  commercial: {
    title: "Commercial & Office Cleaning Services in Fresno, CA",
    description:
      "Month-to-month, no long contracts commercial and office cleaning across Fresno, Clovis, and Madera. Liability insured with COI available on request.",
  },
  postConstruction: {
    title: "Post-Construction Final Clean Fresno | New Star Cleaning",
    description:
      "Walkthrough-scoped post-construction and remodel final cleaning across Fresno, Clovis, and Madera. Fine drywall dust removed. COI available on request.",
  },
} as const;

export async function generateMetadata({ searchParams }: PaidPageProps): Promise<Metadata> {
  const params = await searchParams;
  const lane = (firstParam(params.lane) || "").trim().toLowerCase();
  const service = (firstParam(params.service) || "").trim().toLowerCase();
  const offer = (firstParam(params.offer) || "").trim().toLowerCase();

  let selected: { readonly title: string; readonly description: string } = META_BY_INTENT.default;
  if (lane.includes("post") || service.includes("post")) {
    selected = META_BY_INTENT.postConstruction;
  } else if (
    lane.includes("commercial") ||
    lane.includes("office") ||
    service.includes("commercial") ||
    service.includes("office")
  ) {
    selected = META_BY_INTENT.commercial;
  } else if (offer === "first_deep_20") {
    selected = META_BY_INTENT.firstDeep20;
  } else if (lane.includes("move") || service.includes("move")) {
    selected = META_BY_INTENT.move;
  } else if (lane.includes("deep") || service.includes("deep")) {
    selected = META_BY_INTENT.deep;
  }

  return {
    title: { absolute: selected.title },
    description: selected.description,
    ...socialMetadata({
      title: selected.title,
      description: selected.description,
      url: CANONICAL_URL,
    }),
    alternates: { canonical: CANONICAL_URL },
    robots: { index: false, follow: false },
  };
}

export default async function GoogleAdsLandingPage({ searchParams }: PaidPageProps) {
  const params = await searchParams;
  return (
    <div data-paid-layout-version="photo-led-v5-continuity">
      <GoogleAdsLandingPageClient
        directBookingUrl={directBookingUrl}
        lane={firstParam(params.lane)}
        service={firstParam(params.service)}
        city={firstParam(params.city)}
        frequency={firstParam(params.frequency)}
        offer={firstParam(params.offer)}
      />
    </div>
  );
}
