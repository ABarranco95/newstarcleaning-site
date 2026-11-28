import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  // Only local, real New Star photography is served; no remote image hosts.
  images: {
    remotePatterns: [],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // /pricing links from ads, GBP, and bookmarks land directly on the
      // canonical Fresno & Clovis house cleaning pricing guide.
      {
        source: "/pricing",
        destination: "/blog/house-cleaning-cost-fresno",
        permanent: true,
      },
      {
        source: "/house-cleaning-cost-fresno",
        destination: "/blog/house-cleaning-cost-fresno",
        permanent: true,
      },
      {
        source: "/deep-cleaning-cost-fresno",
        destination: "/blog/deep-cleaning-cost-fresno",
        permanent: true,
      },
      {
        source: "/move-out-cleaning-cost-fresno",
        destination: "/blog/move-out-cleaning-cost-fresno",
        permanent: true,
      },
      {
        source: "/house-cleaning-cost-clovis",
        destination: "/blog/house-cleaning-cost-clovis",
        permanent: true,
      },
      {
        source: "/house-cleaning-fresno",
        destination: "/cleaning-services-fresno",
        permanent: true,
      },
      {
        source: "/house-cleaning-clovis",
        destination: "/cleaning-services-clovis",
        permanent: true,
      },
      {
        source: "/house-cleaning-madera",
        destination: "/cleaning-services-madera",
        permanent: true,
      },
      {
        source: "/house-cleaning-north-fresno",
        destination: "/cleaning-services-north-fresno",
        permanent: true,
      },
      {
        source: "/reviews",
        destination: "/#home-reviews-title",
        permanent: true,
      },
      {
        source: "/cleaning-services-sanger",
        destination: "/service-areas",
        permanent: true,
      },
      {
        source: "/cleaning-services-selma",
        destination: "/service-areas",
        permanent: true,
      },
      {
        source: "/cleaning-services-kingsburg",
        destination: "/service-areas",
        permanent: true,
      },
      {
        source: "/cleaning-services-reedley",
        destination: "/service-areas",
        permanent: true,
      },
      {
        source: "/cleaning-services-visalia",
        destination: "/service-areas",
        permanent: true,
      },
      {
        source: "/cleaning-services-tulare",
        destination: "/service-areas",
        permanent: true,
      },
      {
        source: "/cleaning-services-hanford",
        destination: "/service-areas",
        permanent: true,
      },
      {
        source: "/cleaning-services-lemoore",
        destination: "/service-areas",
        permanent: true,
      },
      {
        source: "/blog/move-out-cleaning-checklist-get-your-deposit-back",
        destination: "/blog/move-out-cleaning-checklist-before-inspection",
        permanent: true,
      },
      {
        source: "/services/move-in-move-out",
        destination: "/services/move-out-cleaning",
        permanent: true,
      },
      {
        source: "/services/move-in-cleaning",
        destination: "/services/move-out-cleaning",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
