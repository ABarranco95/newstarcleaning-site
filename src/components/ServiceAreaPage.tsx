import Image from "next/image";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import BeforeAfterPairs from "@/components/BeforeAfterPairs";
import BookingPortalLink from "@/components/BookingPortalLink";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FaqList from "@/components/FaqList";
import GoogleMapEmbed from "@/components/GoogleMapEmbed";
import GoogleRating from "@/components/GoogleRating";
import HomeServices from "@/components/HomeServices";
import Icon from "@/components/Icon";
import LocalNotes from "@/components/LocalNotes";
import PriceCtaBand from "@/components/PriceCtaBand";
import PricePicker from "@/components/PricePicker";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
import SiteHero from "@/components/SiteHero";
import TrustStrip from "@/components/TrustStrip";
import WorkPhoto from "@/components/WorkPhoto";
import { business } from "@/lib/business";
import type { ServiceArea } from "@/lib/serviceAreas";
import { getServiceAreaSchema } from "@/lib/serviceAreas";
import { isIndexableCity } from "@/lib/serviceCityPages";
import { bathroomResultPhotos, cleanBathroomPhoto, emptyHomeResultPhotos, homeResultPhotos, kitchenSurfacesPhoto, vanityDetailPhoto, legacyShowerPair, ovenInteriorPair, refrigeratorFullPair, showerDetailPair, tubSurroundPair, ventDetailPair, pickUnusedPhoto, type RealWorkPhoto } from "@/lib/realWorkPhotos";
import { googleReviews } from "@/lib/googleReviews";
import { resolveDirectBookingUrl } from "@/lib/bookingPortal";

const siteUrl = "https://newstarcleaning.com";
const areaHeroPhotos: Record<string, RealWorkPhoto> = {
  fresno: homeResultPhotos[0],
  clovis: bathroomResultPhotos[1],
  madera: cleanBathroomPhoto,
  "north-fresno": homeResultPhotos[1],
  "tower-district": homeResultPhotos[2],
  "fig-garden": kitchenSurfacesPhoto,
  "woodward-park": bathroomResultPhotos[0],
};
const proofPairs = [tubSurroundPair, showerDetailPair, ventDetailPair, refrigeratorFullPair, ovenInteriorPair, legacyShowerPair];
const areaPairOffsets: Record<string, number> = {
  fresno: 0,
  clovis: 1,
  madera: 2,
  "north-fresno": 3,
  "fig-garden": 4,
  "woodward-park": 5,
  "tower-district": 2,
};
const reviews = ["merle-f", "daumdatta", "joel-s"].map((id) => googleReviews.find((review) => review.id === id)!);

// Fig Garden, Tower District and Woodward Park are Fresno neighborhoods, so the
// H1 names the city a visitor would recognize instead of a bare ", CA".
// North Fresno already carries the city in its name and keeps ", CA".
const FRESNO_NEIGHBORHOODS = new Set(["tower-district", "fig-garden", "woodward-park"]);

export default function ServiceAreaPage({ area, comparison }: { area: ServiceArea; comparison?: ReactNode }) {
  const isCity = ["fresno", "clovis", "madera"].includes(area.slug);
  const isFresnoNeighborhood = FRESNO_NEIGHBORHOODS.has(area.slug);
  const heroLocation = isFresnoNeighborhood ? "Fresno" : "CA";
  const areaDisplay = isFresnoNeighborhood ? `${area.name}, Fresno` : `${area.name}, CA`;
  const directBookingUrl = resolveDirectBookingUrl();
  const heroPhoto = areaHeroPhotos[area.slug] ?? homeResultPhotos[0];
  const pairOffset = areaPairOffsets[area.slug] ?? 0;
  const areaProofPairs = [...proofPairs.slice(pairOffset), ...proofPairs.slice(0, pairOffset)];
  const usedPhotos = [heroPhoto, ...(area.planCards?.map((card) => card.photo) ?? [])];
  const bandPhoto = pickUnusedPhoto([bathroomResultPhotos[0], bathroomResultPhotos[1], homeResultPhotos[0], homeResultPhotos[2]], usedPhotos);
  const servicePhotos = {
    "standard-cleaning": pickUnusedPhoto([homeResultPhotos[0], homeResultPhotos[2], homeResultPhotos[1]], [...usedPhotos, bandPhoto]),
    "deep-cleaning": pickUnusedPhoto([cleanBathroomPhoto, bathroomResultPhotos[1], vanityDetailPhoto], [...usedPhotos, bandPhoto]),
    "move-out-cleaning": emptyHomeResultPhotos[1],
  };
  const planPhoto = area.planCards ? null : pickUnusedPhoto([bathroomResultPhotos[1], vanityDetailPhoto, homeResultPhotos[1], homeResultPhotos[2]], [...usedPhotos, bandPhoto, ...Object.values(servicePhotos)]);
  const areaFaqs = area.faqs || [
    { question: `Do you provide house cleaning in ${areaDisplay}?`, answer: `Yes. New Star Cleaning serves ${areaDisplay} with recurring standard cleaning, deep cleaning, and move-in/move-out cleaning. ${area.localProof}` },
    { question: isFresnoNeighborhood ? `Which areas around ${area.name} do you serve?` : `Which ${area.name} neighborhoods do you serve?`, answer: `We serve ${area.neighborhoods.slice(0, 4).join(", ")} and nearby parts of ${area.county}. If your exact neighborhood is not listed, request a quote and we will confirm coverage.` },
    { question: `What cleaning services are available in ${area.name}?`, answer: `${area.name} clients can book recurring standard cleaning, one-time deep cleaning, and move-in/move-out cleaning, plus optional add-ons like oven, fridge, interior windows, and carpet shampooing. Common local requests include ${area.commonJobs.slice(0, 2).join(" and ")}.` },
    { question: `How quickly can I book a cleaner in ${area.name}?`, answer: area.slug === "north-fresno" ? "Available windows depend on the address, cleaning scope and schedule. Enter your home details for pricing, then review the available times or contact us about a deadline." : area.bookingNote },
  ];

  return (
    <div className="site-reference">
      <SiteHero title={`House cleaning services in ${area.name}, ${heroLocation}.`} description={area.description} photo={heroPhoto} proof={<ProofRow tone="light" />} breadcrumbs={[{ label: "Home", href: "/" }, { label: "Service areas", href: "/service-areas" }]}>
        <PricePicker id="price" source={`organic_${area.slug}_price`} leadSource={`organic_${area.slug}_service_area`} defaultCity={area.name} directBookingUrl={directBookingUrl} quoteHref="#price" />
      </SiteHero>

      <section aria-labelledby="area-reviews-title"><div className="ns-section"><div className="ns-section-head"><h2 id="area-reviews-title" className="ns-h2">What customers say.</h2><GoogleRating prominent /></div><ReviewCards topic="home" reviews={reviews} lead /></div></section>

      <section className="site-muted" aria-labelledby="area-results-title"><div className="ns-section"><div className="ns-section-head"><h2 id="area-results-title" className="ns-h2">Before and after, from real New Star jobs.</h2></div><BeforeAfterPairs pairs={areaProofPairs} /><div className="home-section-more"><Link href="/our-work" className="home-text-link">See all of our work <span aria-hidden="true">→</span></Link></div></div></section>

      <section className="site-section" aria-labelledby="area-services-title">
        <div className="ns-section-head"><h2 id="area-services-title" className="ns-h2">Which cleaning do you need?</h2><Link href="/checklist" className="home-text-link">Full checklists <span aria-hidden="true">→</span></Link></div>
        <Suspense fallback={null}><HomeServices defaultCity={area.name} photos={servicePhotos}>
          <p className="home-service-notes">Oven and fridge interiors, interior window glass, and cabinet interiors on standard or deep cleans are optional add-ons. Move-in / move-out includes empty cabinet, drawer, and closet interiors.</p>
        </HomeServices></Suspense>
        {isIndexableCity(area.slug) && (
          <div className="site-links mt-6">
            <Link href={`/standard-cleaning-${area.slug}`} className="home-text-link">Standard cleaning in {area.name}</Link>
            <Link href={`/deep-cleaning-${area.slug}`} className="home-text-link">Deep cleaning in {area.name}</Link>
            <Link href={`/move-out-cleaning-${area.slug}`} className="home-text-link">Move-out cleaning in {area.name}</Link>
          </div>
        )}

      </section>

      <TrustStrip />

      {comparison ? (
        <section id="why-new-star" className="border-t border-line bg-white" aria-labelledby="area-compare-title">
          <div className="site-section">
            {comparison}
          </div>
        </section>
      ) : null}

      <section className="site-muted" aria-labelledby="area-local-title"><div className="site-section">
        {area.planCards ? <><div className="ns-section-head"><h2 id="area-local-title" className="ns-h2">{`Cleaning for ${area.name} homes.`}</h2></div><div className="site-plan-cards">{area.planCards.map((card) => <article className="site-plan-card" key={card.title}><div className="site-plan-frame" data-work-photo="detail"><Image src={card.photo.src} alt={card.photo.alt} fill sizes="(min-width: 1024px) 400px, 40vw" /></div><div><h3>{card.title}</h3><p>{card.body}</p></div></article>)}</div></> : planPhoto ? <div className="site-local-plan"><div><h2 id="area-local-title" className="ns-h2">{`Cleaning for ${area.name} homes.`}</h2><p>{area.localProof}</p></div><WorkPhoto photo={planPhoto} caption={`${planPhoto.caption} · New Star job`} /></div> : null}
      </div></section>



      <PriceCtaBand photo={bandPhoto} line={area.bookingNote} phoneLocation="area_price_band" />

      <section className="site-section site-split" aria-labelledby="area-nearby-title">
        <div className="site-copy">
          <p className="ns-kicker">Local coverage</p>
          <h2 id="area-nearby-title" className="ns-h2">{`Serving ${areaDisplay} & nearby service areas.`}</h2>
          <p className="site-intro">{`Active routes across ${area.neighborhoods.slice(0, 4).join(", ")}, and surrounding ${area.county} streets.`}</p>
          <div className="site-links">
            {area.nearbyAreas.map((nearby) => (
              <Link key={nearby} href={`/cleaning-services-${serviceAreaSlug(nearby)}`} className="home-text-link">
                House cleaning in {nearby}
              </Link>
            ))}
          </div>
          {area.guideLinks && area.guideLinks.length > 0 && (
            <div className="site-links mt-4">
              {area.guideLinks.map((guide) => (
                <Link key={guide.href} href={guide.href} className="home-text-link">
                  {guide.label} <span aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          )}
        </div>
        <GoogleMapEmbed areaName={area.name} />
      </section>

      <section className="site-muted"><div className="site-section site-split"><div className="site-copy"><h2>Questions about cleaning in {area.name}.</h2></div><div><FaqList faqs={areaFaqs} /><LocalNotes title={`More about cleaning in ${area.name}.`} notes={[
        { summary: `How we price a ${area.name} home`, children: <p>{area.localContent}</p> },
        { summary: `${area.name} neighborhoods`, children: <><p>{area.neighborhoods.join(", ")}</p>{area.neighborhoodNotes ? <dl>{area.neighborhoodNotes.map((note) => <div key={note.title}><dt>{note.title}</dt><dd>{note.body}</dd></div>)}</dl> : null}<p>If your exact area is not shown, send the address and we will confirm coverage before quoting.</p></> },
        ...(area.serviceDetails?.standard ? [{ id: "standard-cleaning", summary: `Regular cleaning in ${area.name}`, children: <p>{area.serviceDetails.standard}</p> }] : []),
        ...(area.serviceDetails ? [
          { id: "deep-cleaning", summary: `Deep cleaning in ${area.name}`, children: <><p>{area.serviceDetails.deep}</p><Link href="/services/deep-cleaning" className="home-text-link">See the full deep-cleaning scope →</Link></> },
          { id: "move-out-cleaning", summary: `Move-out cleaning in ${area.name}`, children: <><p>{area.serviceDetails.move}</p><Link href="/services/move-out-cleaning" className="home-text-link">See the full move-in/move-out scope →</Link></> },
        ] : []),
        { summary: "Homes we clean and the jobs we see most", children: <><h4>Homes we clean in {area.name}</h4><ul>{area.homeProfiles.map((item) => <li key={item}>{item}</li>)}</ul>{isCity && <Link href="/services/standard-cleaning#apartments" className="home-text-link">Apartment cleaning: what&apos;s included</Link>}<h4 className="mt-4">Common local requests</h4><ul>{area.commonJobs.map((item) => <li key={item}>{item}</li>)}</ul><h4 className="mt-4">Office or building-project cleaning</h4><p>Offices, small commercial spaces, and construction or renovation final cleans in {area.name} are scoped from a walkthrough or photo review before any proposal.</p><div className="site-links"><Link href="/services/commercial-cleaning" className="home-text-link">Office &amp; commercial cleaning ↗</Link><Link href="/services/post-construction-cleaning" className="home-text-link">Post-construction cleaning ↗</Link></div></> },
      ]} /></div></div></section>

      <section id="quote" aria-labelledby="area-closing-title">
        <div className="site-section">
          <div className="rounded-[24px] border border-[#dde5f0] bg-white p-6 shadow-[0_1px_3px_rgb(15_28_46/4%),0_18px_40px_-20px_rgb(15_28_46/12%)] sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div className="site-copy">
                <p className="ns-kicker">Upfront flat rate · $0 charged today</p>
                <h2 id="area-closing-title" className="mt-2">{`Book your ${area.name} cleaning online.`}</h2>
                <p className="site-intro">
                  Reserve your open arrival window online at your flat rate, jump back to the instant calculator above, or text our local team directly. Mon-Sat 8am-6pm.
                </p>
                {area.slug !== "north-fresno" ? <p className="site-note">{area.bookingNote}</p> : null}
              </div>
              <div className="grid gap-3">
                {directBookingUrl ? (
                  <Suspense fallback={<a href="#price" className="home-button w-full">Jump to instant calculator ↑</a>}>
                    <BookingPortalLink
                      baseUrl={directBookingUrl}
                      city={area.name}
                      sourcePage={`/cleaning-services-${area.slug}`}
                      ctaLocation="area_closing_band"
                      label="Book online at your price →"
                      showIcon={false}
                      className="home-button w-full"
                    />
                  </Suspense>
                ) : (
                  <Link href={`/book-now?city=${encodeURIComponent(area.name)}`} className="home-button w-full">
                    Book online at your price →
                  </Link>
                )}
                <a href="#price" className="home-button-secondary w-full">
                  Jump to instant calculator ↑
                </a>
                <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-1">
                  <a
                    href={business.phoneHref.replace("tel:", "sms:")}
                    className="home-text-link"
                    data-phone-location="area_quote_text"
                  >
                    <Icon name="message" />
                    <span>Text {business.phoneDisplay}</span>
                  </a>
                  <a
                    href={business.phoneHref}
                    className="home-text-link"
                    data-phone-location="area_quote"
                  >
                    <Icon name="phone" />
                    <span>Call {business.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BreadcrumbSchema items={[
        { name: "Home", url: siteUrl },
        { name: "Service Areas", url: `${siteUrl}/service-areas` },
        { name: `${area.name} Cleaning Services`, url: `${siteUrl}/cleaning-services-${area.slug}` },
      ]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Service",
        "@id": `${siteUrl}/cleaning-services-${area.slug}#service`,
        url: `${siteUrl}/cleaning-services-${area.slug}`,
        name: `House Cleaning Service in ${areaDisplay}`, description: area.description,
        provider: { "@id": `${siteUrl}/#localbusiness` },
        areaServed: getServiceAreaSchema(area),
        hasOfferCatalog: { "@type": "OfferCatalog", name: "Cleaning Services", itemListElement: [
          { "@type": "Offer", url: `${siteUrl}/services/standard-cleaning`, priceCurrency: "USD", priceSpecification: { "@type": "PriceSpecification", minPrice: 165, priceCurrency: "USD" }, itemOffered: { "@type": "Service", name: "Recurring & Standard House Cleaning", url: `${siteUrl}/services/standard-cleaning` } },
          { "@type": "Offer", url: `${siteUrl}/services/deep-cleaning`, priceCurrency: "USD", priceSpecification: { "@type": "PriceSpecification", minPrice: 235, priceCurrency: "USD" }, itemOffered: { "@type": "Service", name: "Deep Cleaning", url: `${siteUrl}/services/deep-cleaning` } },
          { "@type": "Offer", url: `${siteUrl}/services/move-out-cleaning`, priceCurrency: "USD", priceSpecification: { "@type": "PriceSpecification", minPrice: 325, priceCurrency: "USD" }, itemOffered: { "@type": "Service", name: "Move-In/Move-Out Cleaning", url: `${siteUrl}/services/move-out-cleaning` } },
          ...(isCity ? [
            { "@type": "Offer", url: `${siteUrl}/services/commercial-cleaning`, itemOffered: { "@type": "Service", name: "Office & Commercial Cleaning", url: `${siteUrl}/services/commercial-cleaning` } },
            { "@type": "Offer", url: `${siteUrl}/services/post-construction-cleaning`, itemOffered: { "@type": "Service", name: "Post-Construction Cleaning", url: `${siteUrl}/services/post-construction-cleaning` } },
          ] : []),
        ] },
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: areaFaqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
      }) }} />
    </div>
  );
}

function serviceAreaSlug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
