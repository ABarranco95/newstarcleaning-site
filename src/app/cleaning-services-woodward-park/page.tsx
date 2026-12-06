import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import ServiceAreaPage from "@/components/ServiceAreaPage";
import { serviceAreas } from "@/lib/serviceAreas";

const area = serviceAreas.find((a) => a.slug === "woodward-park")!;

export const metadata: Metadata = {
  title: "House Cleaning in Woodward Park, Fresno",
  description:
    "House cleaning in Woodward Park, Fresno (93720) from $165. Recurring upkeep, deep cleans & move-outs for Woodward Lake and Copper River. Book online.",
  alternates: {
    canonical: "/cleaning-services-woodward-park",
  },
  ...socialMetadata({
    title: "House Cleaning in Woodward Park, Fresno | New Star Cleaning",
    description:
      "House cleaning in Woodward Park, Fresno (93720) from $165. Recurring upkeep, deep cleans & move-outs for Woodward Lake and Copper River. Book online.",
    url: "https://newstarcleaning.com/cleaning-services-woodward-park",
  }),
};

export default function WoodwardParkPage() {
  return <ServiceAreaPage area={area} />;
}
