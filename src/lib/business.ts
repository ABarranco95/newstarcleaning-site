export const business = {
  name: "New Star Cleaning",
  legalName: "NEW STAR CLEANING LLC",
  siteUrl: "https://newstarcleaning.com",
  phoneDisplay: "(559) 785-2822",
  phoneE164: "+1-559-785-2822",
  phoneHref: "tel:+15597852822",
  email: "support@newstarcleaning.com",
  hoursDisplay: "Mon-Sat 8am-6pm",
  // Public Google identity (Angel / Front, 2026-11-16): the surviving verified
  // profile is CID 17160713985942079636, service-area only, no public street
  // address. The retired 132 W Nees Ave listing is gone; its review link now
  // dead-ends at google.com.
  googleMapsUrl: "https://www.google.com/maps?cid=17160713985942079636",
  // Google's own review-solicitation link for that profile. This is the review
  // destination New Star sends; Apex's review_url setting must match it.
  googleReviewUrl: "https://g.page/r/CZTIJ-hyGifuEBM/review",
  // Google profile the recorded review read came from. It is not the public
  // profile, and it is unconfirmed: Front has not said which of the two Madera
  // listings is New Star's, so neither Madera CID is claimed as New Star's here.
  recordedProfileUrls: ["https://www.google.com/maps?cid=13545152036473270457"],
  facebookUrl: "https://www.facebook.com/people/New-Star-Cleaning/61588657059106/",
  yelpUrl: "https://www.yelp.com/biz/new-star-cleaning-fresno",
  serviceAreaName: "Fresno, Clovis & Madera",
  serviceAreaDescription: "Serving Fresno, Clovis & Madera",
  cities: ["Fresno", "Clovis", "Madera"],
  address: {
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
