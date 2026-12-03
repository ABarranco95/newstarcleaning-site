import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import ServiceDetailPage from "@/components/ServiceDetailPage";
import { getService } from "@/lib/services";

const service = getService("move-out-cleaning")!;
const renderedTitle = "Move-Out & Move-In Cleaning Fresno | New Star Cleaning";
const metaDescription =
  "Empty-home move-out and move-in cleaning in Fresno, Clovis, and Madera from $325. Includes cleared cabinets, drawers, closets, baseboards, and floors.";

export const metadata: Metadata = {
  title: { absolute: renderedTitle },
  description: metaDescription,
  alternates: {
    canonical: "/services/move-out-cleaning",
  },
  ...socialMetadata({
    title: renderedTitle,
    description: metaDescription,
    url: "https://newstarcleaning.com/services/move-out-cleaning",
  }),
};

export default function MoveOutCleaningPage() {
  return (
    <ServiceDetailPage
      service={service}
      h1="Move-out and move-in cleaning in Fresno, Clovis & Madera"
    />
  );
}
