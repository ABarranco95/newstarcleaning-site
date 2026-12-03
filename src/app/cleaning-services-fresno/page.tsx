import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import ServiceAreaPage from "@/components/ServiceAreaPage";
import WhyNewStarComparison from "@/components/WhyNewStarComparison";
import { serviceAreas } from "@/lib/serviceAreas";

const area = serviceAreas.find((a) => a.slug === "fresno")!;

const pageTitle = "House Cleaning Services & Cleaners in Fresno, CA | New Star";
const pageDescription =
  "House cleaning services in Fresno, CA from $165 standard, $235 deep, and $325 move-out. Serving Woodward Park, Old Fig Garden, and Tower District.";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: {
    canonical: "/cleaning-services-fresno",
  },
  ...socialMetadata({
    title: pageTitle,
    description: pageDescription,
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
