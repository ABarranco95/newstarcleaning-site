import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import ServiceAreaPage from "@/components/ServiceAreaPage";
import { serviceAreas } from "@/lib/serviceAreas";

const area = serviceAreas.find((a) => a.slug === "tower-district")!;

export const metadata: Metadata = {
  title: { absolute: "House Cleaning in Tower District, Fresno | New Star" },
  description:
    "House cleaning in Fresno's Tower District (93728) from $165. Recurring, deep & move-out cleaning for Craftsman bungalows, duplexes & apartments.",
  alternates: {
    canonical: "/cleaning-services-tower-district",
  },
  ...socialMetadata({
    title: "House Cleaning in Tower District, Fresno | New Star",
    description:
      "House cleaning in Fresno's Tower District (93728) from $165. Recurring, deep & move-out cleaning for Craftsman bungalows, duplexes & apartments.",
    url: "https://newstarcleaning.com/cleaning-services-tower-district",
  }),
};

export default function TowerDistrictPage() {
  return <ServiceAreaPage area={area} />;
}
