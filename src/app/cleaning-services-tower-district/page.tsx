import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import ServiceAreaPage from "@/components/ServiceAreaPage";
import { serviceAreas } from "@/lib/serviceAreas";

const area = serviceAreas.find((a) => a.slug === "tower-district")!;

const pageTitle = "House Cleaning in Tower District, Fresno | New Star Cleaning";
const pageDescription =
  "Recurring, deep, and move-out cleaning for Fresno Tower District (93728) Craftsman bungalows, duplexes, and apartments. Upfront flat rates from $165.";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: {
    canonical: "/cleaning-services-tower-district",
  },
  ...socialMetadata({
    title: pageTitle,
    description: pageDescription,
    url: "https://newstarcleaning.com/cleaning-services-tower-district",
  }),
};

export default function TowerDistrictPage() {
  return <ServiceAreaPage area={area} />;
}
