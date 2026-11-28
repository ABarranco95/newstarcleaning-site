import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import ServiceAreaPage from "@/components/ServiceAreaPage";
import { serviceAreas } from "@/lib/serviceAreas";

const area = serviceAreas.find((a) => a.slug === "clovis")!;

export const metadata: Metadata = {
  title: { absolute: "House Cleaning Services & Cleaners in Clovis, CA | New Star" },
  description:
    "House cleaning services and local house cleaners in Clovis, CA (93611, 93612, 93619). Serving Old Town Clovis, Harlan Ranch, and Loma Vista. Upfront pricing.",
  alternates: {
    canonical: "/cleaning-services-clovis",
  },
  ...socialMetadata({
    title: "House Cleaning Services & Cleaners in Clovis, CA | New Star",
    description:
      "House cleaning services and local house cleaners in Clovis, CA (93611, 93612, 93619). Serving Old Town Clovis, Harlan Ranch, and Loma Vista. Upfront pricing.",
    url: "https://newstarcleaning.com/cleaning-services-clovis",
  }),
};

export default function ClovisPage() {
  return <ServiceAreaPage area={area} />;
}
