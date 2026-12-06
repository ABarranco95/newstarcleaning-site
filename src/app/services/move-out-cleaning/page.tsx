import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import ServiceDetailPage from "@/components/ServiceDetailPage";
import { getService } from "@/lib/services";

const service = getService("move-out-cleaning")!;

export const metadata: Metadata = {
  title: { absolute: "Move-Out & Move-In Cleaning Fresno & Clovis | New Star" },
  description:
    "Empty-home move-out and move-in cleaning in Fresno, Clovis & Madera from $325. Cleared cabinets and closets included, plus oven/fridge options.",
  alternates: {
    canonical: "/services/move-out-cleaning",
  },
  ...socialMetadata({
    title: "Move-Out & Move-In Cleaning Fresno & Clovis | New Star",
    description:
      "Move-out and move-in cleaning in Fresno, Clovis, and Madera, including empty cabinet and closet interiors. Oven and refrigerator interiors are optional add-ons.",
    url: "https://newstarcleaning.com/services/move-out-cleaning",
  }),
};

export default function MoveOutCleaningPage() {
  return (
    <ServiceDetailPage
      service={service}
      h1="Move-out and move-in cleaning in Fresno, Clovis, and Madera"
    />
  );
}
