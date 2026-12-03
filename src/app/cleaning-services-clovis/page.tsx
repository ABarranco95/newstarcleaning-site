import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import ServiceAreaPage from "@/components/ServiceAreaPage";
import { serviceAreas } from "@/lib/serviceAreas";

const area = serviceAreas.find((a) => a.slug === "clovis")!;

const pageTitle = "House Cleaning Services & Cleaners in Clovis, CA | New Star";
const pageDescription =
  "House cleaning services in Clovis, CA (93611, 93612, 93619) from $165. Serving Old Town Clovis, Harlan Ranch, and Loma Vista with upfront pricing.";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: {
    canonical: "/cleaning-services-clovis",
  },
  ...socialMetadata({
    title: pageTitle,
    description: pageDescription,
    url: "https://newstarcleaning.com/cleaning-services-clovis",
  }),
};

export default function ClovisPage() {
  return <ServiceAreaPage area={area} />;
}
