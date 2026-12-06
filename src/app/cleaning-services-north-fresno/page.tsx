import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import ServiceAreaPage from "@/components/ServiceAreaPage";
import { serviceAreas } from "@/lib/serviceAreas";

const area = serviceAreas.find((a) => a.slug === "north-fresno")!;

export const metadata: Metadata = {
  title: "House Cleaning in North Fresno, CA",
  description:
    "House cleaning in North Fresno (93720, 93711, 93730) from $165. Serving Woodward Park, Copper River, Bullard, and Fig Garden with upfront pricing.",
  alternates: {
    canonical: "/cleaning-services-north-fresno",
  },
  ...socialMetadata({
    title: "House Cleaning in North Fresno, CA | New Star Cleaning",
    description:
      "House cleaning in North Fresno (93720, 93711, 93730) from $165. Serving Woodward Park, Copper River, Bullard, and Fig Garden with upfront pricing.",
    url: "https://newstarcleaning.com/cleaning-services-north-fresno",
  }),
};

export default function NorthFresnoPage() {
  return <ServiceAreaPage area={area} />;
}
