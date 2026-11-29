import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import ServiceAreaPage from "@/components/ServiceAreaPage";
import { serviceAreas } from "@/lib/serviceAreas";

const area = serviceAreas.find((a) => a.slug === "madera")!;

export const metadata: Metadata = {
  title: "House Cleaning Services in Madera, CA",
  description:
    "House cleaning in Madera, CA (93636 & 93637), serving Tesoro Viejo, Riverstone, Madera Ranchos, Parkwood, and Downtown Madera. Upfront pricing from $165.",
  alternates: {
    canonical: "/cleaning-services-madera",
  },
  ...socialMetadata({
    title: "House Cleaning Services in Madera, CA | New Star Cleaning",
    description:
      "Madera house cleaning across Tesoro Viejo, Riverstone, Madera Ranchos (93636), Parkwood, and Downtown Madera (93637). Request upfront pricing online.",
    url: "https://newstarcleaning.com/cleaning-services-madera",
  }),
};

export default function MaderaPage() {
  return <ServiceAreaPage area={area} />;
}
