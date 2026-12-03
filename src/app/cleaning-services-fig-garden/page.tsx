import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import ServiceAreaPage from "@/components/ServiceAreaPage";
import { serviceAreas } from "@/lib/serviceAreas";

const area = serviceAreas.find((a) => a.slug === "fig-garden")!;

const pageTitle = "House Cleaning in Fig Garden, Fresno | New Star Cleaning";
const pageDescription =
  "Recurring, deep, and empty-home house cleaning in Old Fig Garden and Van Ness Boulevard, Fresno. Surface-safe hardwood and stone care from $165.";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: {
    canonical: "/cleaning-services-fig-garden",
  },
  ...socialMetadata({
    title: pageTitle,
    description: pageDescription,
    url: "https://newstarcleaning.com/cleaning-services-fig-garden",
  }),
};

export default function FigGardenPage() {
  return <ServiceAreaPage area={area} />;
}
