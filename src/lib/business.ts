// Atomic gate for the 647 W Shaw Ave Google Business Profile entity switch.
// Keep `false` until: (1) GBP support case 1-0569000042138 finishes moving reviews,
// (2) live Maps readback on CID 3858860756482309949 is verified, and
// (3) Angel gives explicit approval. See SHAW-SWITCH-RUNBOOK.md.
export const shawEntityLive: boolean = false;

export const shawEntity = {
  name: "New Star Cleaning",
  streetAddress: "647 W Shaw Ave",
  addressLocality: "Fresno",
  addressRegion: "CA",
  postalCode: "93704",
  addressCountry: "US",
  formattedAddress: "647 W Shaw Ave, Fresno, CA 93704",
  telephone: "+1-559-785-2822",
  phoneDisplay: "(559) 785-2822",
  cid: "3858860756482309949",
  mapsUrl: "https://www.google.com/maps?cid=3858860756482309949",
  directionsUrl: "https://maps.google.com/?cid=3858860756482309949",
  embedUrl: "https://www.google.com/maps?cid=3858860756482309949&output=embed",
  geo: {
    // Public Maps preview coordinates; confirm in GBP dashboard on switch day.
    latitude: 36.8081802,
    longitude: -119.8048803,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "08:00",
      closes: "17:00",
    },
  ],
  hoursDisplay: "Mon-Fri 8 AM to 6 PM, Sat 8 AM to 5 PM",
} as const;

const serviceAreaMapsUrl = "https://www.google.com/maps?cid=17160713985942079636";
const serviceAreaEmbedUrl =
  "https://www.google.com/maps?q=New+Star+Cleaning+Fresno+CA&cid=17160713985942079636&output=embed";
const serviceAreaCompactEmbedUrl =
  "https://maps.google.com/maps?cid=17160713985942079636&output=embed";

export const business = {
  name: "New Star Cleaning",
  legalName: "NEW STAR CLEANING LLC",
  siteUrl: "https://newstarcleaning.com",
  phoneDisplay: "(559) 785-2822",
  phoneE164: "+1-559-785-2822",
  phoneHref: "tel:+15597852822",
  email: "support@newstarcleaning.com",
  shawEntityLive,
  // Public Google identity: active service-area profile CID 17160713985942079636
  // while shawEntityLive is false; switches atomically to CID 3858860756482309949 when true.
  googleMapsUrl: shawEntityLive ? shawEntity.mapsUrl : serviceAreaMapsUrl,
  googleMapsDirectionsUrl: shawEntityLive
    ? shawEntity.directionsUrl
    : serviceAreaMapsUrl,
  googleMapsEmbedUrl: shawEntityLive ? shawEntity.embedUrl : serviceAreaEmbedUrl,
  googleMapsCompactEmbedUrl: shawEntityLive
    ? shawEntity.embedUrl
    : serviceAreaCompactEmbedUrl,
  hoursDisplay: shawEntity.hoursDisplay,
  // Google review-solicitation link for the active profile; update on Shaw switch day.
  googleReviewUrl: "https://g.page/r/CZTIJ-hyGifuEBM/review",
  // Recorded profile provenance for verbatim review excerpts.
  recordedProfileUrls: ["https://www.google.com/maps?cid=13545152036473270457"],
  facebookUrl: "https://www.facebook.com/people/New-Star-Cleaning/61588657059106/",
  yelpUrl: "https://www.yelp.com/biz/new-star-cleaning-fresno",
  serviceAreaName: "Fresno, Clovis & Madera",
  serviceAreaDescription: "Serving Fresno, Clovis & Madera",
  cities: ["Fresno", "Clovis", "Madera"],
  streetAddress: shawEntityLive ? shawEntity.formattedAddress : null,
  address: shawEntityLive
    ? {
        streetAddress: shawEntity.streetAddress,
        addressLocality: shawEntity.addressLocality,
        addressRegion: shawEntity.addressRegion,
        postalCode: shawEntity.postalCode,
        addressCountry: shawEntity.addressCountry,
      }
    : {
        addressLocality: "Fresno",
        addressRegion: "CA",
        addressCountry: "US",
      },
} as const;

export const businessAreaServed = [
  { "@type": "City", name: "Fresno", addressRegion: "CA" },
  { "@type": "City", name: "Clovis", addressRegion: "CA" },
  { "@type": "City", name: "Madera", addressRegion: "CA" },
] as const;
