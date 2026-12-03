import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import ServiceAreaPage from "@/components/ServiceAreaPage";
import { serviceAreas } from "@/lib/serviceAreas";

const area = serviceAreas.find((a) => a.slug === "north-fresno")!;

const pageTitle = "House Cleaning in North Fresno, CA | New Star Cleaning";
const pageDescription =
  "Recurring, deep, and move-out house cleaning in North Fresno (93720, 93711, 93730), covering Woodward Park, Bullard, Palm Bluffs, and Copper River.";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: {
    canonical: "/cleaning-services-north-fresno",
  },
  ...socialMetadata({
    title: pageTitle,
    description: pageDescription,
    url: "https://newstarcleaning.com/cleaning-services-north-fresno",
  }),
};

export default function NorthFresnoPage() {
  return <ServiceAreaPage area={area} />;
}
