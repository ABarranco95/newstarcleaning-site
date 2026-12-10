import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import ServiceDetailPage from "@/components/ServiceDetailPage";
import { getService } from "@/lib/services";

const service = getService("deep-cleaning")!;

export const metadata: Metadata = {
  title: { absolute: "Deep House Cleaning Fresno, Clovis & Madera | New Star" },
  description:
    "Detailed deep house cleaning in Fresno, Clovis & Madera. Baseboards, shower buildup, vents, fans, and floors quoted flat-rate for your home.",
  alternates: {
    canonical: "/services/deep-cleaning",
  },
  ...socialMetadata({
    title: "Deep House Cleaning Fresno, Clovis & Madera | New Star",
    description:
      "Deep cleaning for Fresno, Clovis, and Madera homes: kitchens, bathrooms, floors, baseboards, vents, and fixtures. Optional add-ons quoted separately.",
    url: "https://newstarcleaning.com/services/deep-cleaning",
  }),
};

export default function DeepCleaningPage() {
  return (
    <ServiceDetailPage
      service={service}
      h1="Deep house cleaning in Fresno, Clovis, and Madera"
    />
  );
}
