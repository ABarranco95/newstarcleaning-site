import type { Metadata } from "next";
import localFont from "next/font/local";
import "./nsc-tokens.css";
import "./globals.css";
import "./home-reference.css";
import "./site-reference.css";
import "./brand-system.css";
import "./fresno-flagship.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SchemaMarkup from "@/components/SchemaMarkup";
import AnalyticsTags from "@/components/AnalyticsTags";
import PageViewTracker from "@/components/PageViewTracker";
import WebsiteCallTracker from "@/components/WebsiteCallTracker";
import PaidAttributionTracker from "@/components/PaidAttributionTracker";
import MobileContactActions from "@/components/MobileContactActions";
import { SOCIAL_IMAGE } from "@/lib/socialMeta";

// Mona Sans variable (SIL OFL 1.1): wght 200-900, wdth 75-125 from one self-hosted file.
// The font-stretch range descriptor lets headings use the width axis (112.5% display).
const monaSans = localFont({
  src: "./fonts/MonaSansVF.woff2",
  weight: "200 900",
  style: "normal",
  variable: "--font-nsc",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://newstarcleaning.com"),
  title: {
    default: "Fresno House Cleaning Services | New Star Cleaning",
    template: "%s | New Star Cleaning",
  },
  description:
    "Local house cleaning in Fresno, Clovis, and Madera. Upfront flat-rate pricing for recurring, deep, and move-out cleaning with insured local crews.",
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
      { url: "/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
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
    <html lang="en" className={monaSans.variable}>
      <body className="font-sans antialiased text-ink bg-paper">
        <AnalyticsTags />
        <PageViewTracker />
        <PaidAttributionTracker />
        <WebsiteCallTracker />
        <SchemaMarkup />
        <Header />
        <main className="nsc-main min-h-dvh">{children}</main>
        <Footer />
        <MobileContactActions />
      </body>
    </html>
  );
}
