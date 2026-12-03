import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import ServiceAreaPage from "@/components/ServiceAreaPage";
import { serviceAreas } from "@/lib/serviceAreas";

const area = serviceAreas.find((a) => a.slug === "woodward-park")!;

const pageTitle = "House Cleaning in Woodward Park, Fresno | New Star Cleaning";
const pageDescription =
  "Recurring, deep, and move-out house cleaning in Woodward Park, Fresno (93720), serving Woodward Lake, Friant Road, and Copper River from $165.";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: {
    canonical: "/cleaning-services-woodward-park",
  },
  ...socialMetadata({
    title: pageTitle,
    description: pageDescription,
    url: "https://newstarcleaning.com/cleaning-services-woodward-park",
  }),
};

export default function WoodwardParkPage() {
  return <ServiceAreaPage area={area} />;
}
