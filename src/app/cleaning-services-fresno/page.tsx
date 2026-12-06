import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import ServiceAreaPage from "@/components/ServiceAreaPage";
import WhyNewStarComparison from "@/components/WhyNewStarComparison";
import { serviceAreas } from "@/lib/serviceAreas";

const area = serviceAreas.find((a) => a.slug === "fresno")!;

export const metadata: Metadata = {
  title: { absolute: "House Cleaning Services & Cleaners in Fresno, CA | New Star" },
  description:
    "House cleaning services and local house cleaners in Fresno, CA. Standard, deep, and move-out cleaning across Woodward Park, Fig Garden, and Tower District.",
  alternates: {
    canonical: "/cleaning-services-fresno",
  },
  ...socialMetadata({
    title: "House Cleaning Services & Cleaners in Fresno, CA | New Star",
    description:
      "House cleaning services and local house cleaners in Fresno, CA. Standard, deep, and move-out cleaning across Woodward Park, Fig Garden, and Tower District.",
    url: "https://newstarcleaning.com/cleaning-services-fresno",
  }),
};

export default function FresnoPage() {
  return (
    <ServiceAreaPage
      area={area}
      comparison={<WhyNewStarComparison headingId="area-compare-title" />}
    />
  );
}
