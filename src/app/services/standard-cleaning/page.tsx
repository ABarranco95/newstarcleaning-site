import type { Metadata } from "next";
import { socialMetadata } from "@/lib/socialMeta";
import ServiceDetailPage from "@/components/ServiceDetailPage";
import { getService } from "@/lib/services";

const service = getService("standard-cleaning")!;

export const metadata: Metadata = {
  title: { absolute: "Standard & Recurring House Cleaning Fresno | New Star" },
  description:
    "Weekly, bi-weekly, and monthly house cleaning in Fresno, Clovis & Madera. Supplies included, no contracts, and flat-rate quotes sized to your home.",
  alternates: {
    canonical: "/services/standard-cleaning",
  },
  ...socialMetadata({
    title: "Standard & Recurring House Cleaning Fresno | New Star",
    description:
      "Weekly, bi-weekly, and monthly house cleaning in Fresno, Clovis & Madera. Supplies included, no contracts, and flat-rate quotes sized to your home.",
    url: "https://newstarcleaning.com/services/standard-cleaning",
  }),
};

export default function StandardCleaningPage() {
  return (
    <ServiceDetailPage
      service={service}
      h1="Recurring and standard house cleaning in Fresno and Clovis"
      intro="Steady upkeep for Fresno, Clovis, and Madera homes: kitchen, bathrooms, dry-dusted blinds and window sills, dusting, and HEPA-vacuumed floors on the same checklist every visit. Book weekly, every two weeks, monthly, or one-time."
    />
  );
}
