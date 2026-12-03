import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import ServiceDetailPage from "@/components/ServiceDetailPage";
import { getService } from "@/lib/services";

const service = getService("standard-cleaning")!;
const renderedTitle = "Standard & Recurring Cleaning Fresno | New Star Cleaning";
const metaDescription =
  "Standard and recurring house cleaning in Fresno, Clovis, and Madera from $165. Weekly, bi-weekly, and monthly upkeep with 10% to 20% Visit #2 savings.";

export const metadata: Metadata = {
  title: { absolute: renderedTitle },
  description: metaDescription,
  alternates: {
    canonical: "/services/standard-cleaning",
  },
  ...socialMetadata({
    title: renderedTitle,
    description: metaDescription,
    url: "https://newstarcleaning.com/services/standard-cleaning",
  }),
};

export default function StandardCleaningPage() {
  return (
    <ServiceDetailPage
      service={service}
      h1="Recurring and standard house cleaning in Fresno, Clovis & Madera"
      intro="Regular upkeep from $165 for Fresno, Clovis, and Madera homes: kitchen, bathrooms, dusting, and floors on the same checklist every visit. Book weekly, every two weeks, monthly, or one-time."
    />
  );
}
