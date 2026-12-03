import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import ServiceAreaPage from "@/components/ServiceAreaPage";
import { serviceAreas } from "@/lib/serviceAreas";

const area = serviceAreas.find((a) => a.slug === "madera")!;

const pageTitle = "House Cleaning Services in Madera, CA | New Star Cleaning";
const pageDescription =
  "House cleaning in Madera, CA (93636 and 93637) for Tesoro Viejo, Riverstone, Madera Ranchos, Parkwood, and Downtown Madera. Flat rates from $165.";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: {
    canonical: "/cleaning-services-madera",
  },
  ...socialMetadata({
    title: pageTitle,
    description: pageDescription,
    url: "https://newstarcleaning.com/cleaning-services-madera",
  }),
};

export default function MaderaPage() {
  return <ServiceAreaPage area={area} />;
}
