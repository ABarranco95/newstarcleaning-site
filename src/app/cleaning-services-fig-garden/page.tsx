import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import ServiceAreaPage from "@/components/ServiceAreaPage";
import { serviceAreas } from "@/lib/serviceAreas";

const area = serviceAreas.find((a) => a.slug === "fig-garden")!;

export const metadata: Metadata = {
  title: "House Cleaning in Fig Garden, Fresno",
  description:
    "House cleaning in Old Fig Garden & 93704 from $165. Recurring, deep & move-out cleaning for custom ranch homes, hardwood & vintage tile. Book online.",
  alternates: {
    canonical: "/cleaning-services-fig-garden",
  },
  ...socialMetadata({
    title: "House Cleaning in Fig Garden, Fresno | New Star Cleaning",
    description:
      "House cleaning in Old Fig Garden & 93704 from $165. Recurring, deep & move-out cleaning for custom ranch homes, hardwood & vintage tile. Book online.",
    url: "https://newstarcleaning.com/cleaning-services-fig-garden",
  }),
};

export default function FigGardenPage() {
  return <ServiceAreaPage area={area} />;
}
