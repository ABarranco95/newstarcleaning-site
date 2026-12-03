import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import ServiceDetailPage from "@/components/ServiceDetailPage";
import { getService } from "@/lib/services";

const service = getService("deep-cleaning")!;
const renderedTitle = "Deep House Cleaning Fresno & Clovis | New Star Cleaning";
const metaDescription =
  "Deep house cleaning in Fresno, Clovis, and Madera from $235. Scrubs shower glass, tile, baseboards, door frames, vents, fans, kitchens, and floors.";

export const metadata: Metadata = {
  title: { absolute: renderedTitle },
  description: metaDescription,
  alternates: {
    canonical: "/services/deep-cleaning",
  },
  ...socialMetadata({
    title: renderedTitle,
    description: metaDescription,
    url: "https://newstarcleaning.com/services/deep-cleaning",
  }),
};

export default function DeepCleaningPage() {
  return (
    <ServiceDetailPage
      service={service}
      h1="Deep house cleaning in Fresno, Clovis & Madera"
    />
  );
}
