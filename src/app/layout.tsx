import type { Metadata } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "./home-reference.css";
import "./site-reference.css";
import "./brand-system.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SchemaMarkup from "@/components/SchemaMarkup";
import WebSiteSchema from "@/components/WebSiteSchema";
import AnalyticsTags from "@/components/AnalyticsTags";
import PageViewTracker from "@/components/PageViewTracker";
import WebsiteCallTracker from "@/components/WebsiteCallTracker";
import PaidAttributionTracker from "@/components/PaidAttributionTracker";
import MobileContactActions from "@/components/MobileContactActions";
import HolidayExitOfferModal from "@/components/HolidayExitOfferModal";
import ScrollRevealObserver from "@/components/ScrollRevealObserver";
import { Suspense } from "react";
import { SOCIAL_IMAGE } from "@/lib/socialMeta";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  variable: "--font-display",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://newstarcleaning.com"),
  applicationName: "New Star Cleaning",
  title: {
    default: "Fresno House Cleaning Services | New Star Cleaning",
    template: "%s | New Star Cleaning",
  },
  description:
    "Fresno house cleaning services from local house cleaners serving Fresno, Clovis, and Madera. Upfront flat-rate pricing for recurring, deep, and move-out cleaning.",
  keywords: [
    "house cleaning Fresno",
    "fresno house cleaning services",
    "cleaning service Fresno CA",
    "house cleaners in Clovis CA",
    "recurring house cleaning Clovis",
    "house cleaning Madera",
    "deep cleaning Fresno",
    "move out cleaning Fresno",
    "commercial cleaning Fresno",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://newstarcleaning.com",
    siteName: "New Star Cleaning",
    title: "Fresno House Cleaning Services | New Star Cleaning",
    description:
      "Fresno house cleaning services and local house cleaners for Fresno, Clovis, Madera, and nearby Fresno neighborhoods.",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fresno House Cleaning Services | New Star Cleaning",
    description:
      "Fresno house cleaning services and local house cleaners for Fresno, Clovis, Madera, and nearby Fresno neighborhoods.",
    images: [SOCIAL_IMAGE.url],
  },
  icons: {
    icon: [
      { url: "/brand/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/brand/favicon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/favicon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/brand/favicon-48.png",
    apple: "/brand/favicon-180.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased text-ink bg-paper">
        <AnalyticsTags />
        <PageViewTracker />
        <PaidAttributionTracker />
        <WebsiteCallTracker />
        <WebSiteSchema />
        <SchemaMarkup />
        <Header />
        <main className="min-h-dvh">{children}</main>
        <Footer />
        <ScrollRevealObserver />
        <Suspense fallback={null}>
          <MobileContactActions />
          <HolidayExitOfferModal />
        </Suspense>
      </body>
    </html>
  );
}
