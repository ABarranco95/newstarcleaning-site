import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FresnoWorkGallery, {
  type FresnoBeforeAfterPair,
  type FresnoGalleryPhoto,
} from "@/components/FresnoWorkGallery";
import GoogleRating from "@/components/GoogleRating";
import HomeBookingLink from "@/components/HomeBookingLink";
import HomeQuoteLink from "@/components/HomeQuoteLink";
import MarketPhone from "@/components/MarketPhone";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
import SiteHero from "@/components/SiteHero";
import { business } from "@/lib/business";
import {
  bathroomResultPhotos,
  emptyHomeResultPhotos,
  homeResultPhotos,
  kitchenSurfacesPhoto,
  legacyShowerPair,
  ovenInteriorPair,
  refrigeratorFullPair,
  showerDetailPair,
  tubSurroundPair,
  vanityDetailPhoto,
  ventDetailPair,
} from "@/lib/realWorkPhotos";
import { socialMetadata } from "@/lib/socialMeta";
import "./our-work.css";

const renderedTitle = "Before & After Cleaning Photos Fresno | New Star Cleaning";
const metaDescription =
  "Browse unedited before-and-after shower, oven, fridge, cooktop, and empty-home cleaning photos from New Star Cleaning jobs in Fresno, Clovis, and Madera.";

export const metadata: Metadata = {
  title: { absolute: renderedTitle },
  description: metaDescription,
  alternates: { canonical: "/our-work" },
  ...socialMetadata({
    title: renderedTitle,
    description: metaDescription,
    url: `${business.siteUrl}/our-work`,
  }),
};

const pairs: FresnoBeforeAfterPair[] = [
  {
    id: "shower",
    tabLabel: "Shower glass & wall",
    title: "Shower glass & wall",
    scopeNote: "Included in Deep ($235+) and Move-Out ($325+)",
    detail:
      "Hard-water spotting, soap scum, and corner buildup lifted from shower walls, fixtures, and caddies during a New Star Cleaning visit across Fresno, Clovis, and Madera.",
    serviceSlug: "deep-cleaning",
    before: { src: showerDetailPair.before.src, alt: showerDetailPair.before.alt },
    after: { src: showerDetailPair.after.src, alt: showerDetailPair.after.alt },
  },
  {
    id: "tub",
    tabLabel: "Tub & tile surround",
    title: "Tub & tile surround",
    scopeNote: "Included in Deep ($235+) and Move-Out ($325+)",
    detail:
      "Porcelain tubs, glazed tile walls, and reachable grout joints scrubbed clean and rinsed free of soap film.",
    serviceSlug: "deep-cleaning",
    before: { src: tubSurroundPair.before.src, alt: tubSurroundPair.before.alt },
    after: { src: tubSurroundPair.after.src, alt: tubSurroundPair.after.alt },
  },
  {
    id: "oven",
    tabLabel: "Inside oven (+$45)",
    title: "Inside oven (+$45)",
    scopeNote: "Optional add-on (+$45 when cool and empty)",
    isAddOn: true,
    detail:
      "Baked-on grease and carbonized residue removed from oven racks, cavity floor, and interior door glass when added to any Standard, Deep, or Move-Out appointment.",
    serviceSlug: "deep-cleaning",
    before: { src: ovenInteriorPair.before.src, alt: ovenInteriorPair.before.alt },
    after: { src: ovenInteriorPair.after.src, alt: ovenInteriorPair.after.alt },
  },
  {
    id: "fridge",
    tabLabel: "Inside fridge (+$35)",
    title: "Inside fridge (+$35)",
    scopeNote: "Optional add-on (+$35 when cleared)",
    isAddOn: true,
    detail:
      "Cleared refrigerator glass shelves, crisper drawers, door bins, and gaskets washed and wiped dry for move-out turnovers or kitchen resets.",
    serviceSlug: "move-out-cleaning",
    before: { src: refrigeratorFullPair.before.src, alt: refrigeratorFullPair.before.alt },
    after: { src: refrigeratorFullPair.after.src, alt: refrigeratorFullPair.after.alt },
  },
  {
    id: "vent",
    tabLabel: "Return vent cover",
    title: "Return vent cover",
    scopeNote: "Hand-wiped in Deep ($235+) and Move-Out ($325+)",
    detail:
      "Central Valley HVAC return grilles collect summer dust rapidly. Deep and Move-Out appointments wipe reachable vent covers, switch plates, door frames, and baseboards.",
    serviceSlug: "deep-cleaning",
    before: { src: ventDetailPair.before.src, alt: ventDetailPair.before.alt },
    after: { src: ventDetailPair.after.src, alt: ventDetailPair.after.alt },
  },
  {
    id: "legacyShower",
    tabLabel: "Enclosure buildup",
    title: "Enclosure buildup",
    scopeNote: "Extended mineral & soap-film scrub in Deep ($235+)",
    detail:
      "Walk-in shower enclosure restored through hand scrubbing on glass panels, door tracks, and tile ledges. Permanent glass etching on aged surfaces can remain.",
    serviceSlug: "deep-cleaning",
    before: { src: legacyShowerPair.before.src, alt: legacyShowerPair.before.alt },
    after: { src: legacyShowerPair.after.src, alt: legacyShowerPair.after.alt },
  },
];

const galleryPhotos: FresnoGalleryPhoto[] = [
  {
    id: "kitchen-surfaces",
    src: kitchenSurfacesPhoto.src,
    alt: kitchenSurfacesPhoto.alt,
    label: "Kitchen counters and stainless appliances",
    category: "kitchens-living",
    categoryBadge: "Kitchens & living",
    serviceSlug: "standard-cleaning",
  },
  {
    id: "kitchen-granite-island",
    src: homeResultPhotos[0].src,
    alt: homeResultPhotos[0].alt,
    label: "Granite kitchen island and cooktop",
    category: "kitchens-living",
    categoryBadge: "Kitchens & living",
    serviceSlug: "standard-cleaning",
  },
  {
    id: "living-room",
    src: homeResultPhotos[1].src,
    alt: homeResultPhotos[1].alt,
    label: "Living area and wood-look floors",
    category: "kitchens-living",
    categoryBadge: "Kitchens & living",
    serviceSlug: "standard-cleaning",
  },
  {
    id: "bedroom-floors",
    src: homeResultPhotos[2].src,
    alt: homeResultPhotos[2].alt,
    label: "Bedroom surfaces and floors",
    category: "kitchens-living",
    categoryBadge: "Kitchens & living",
    serviceSlug: "standard-cleaning",
  },
  {
    id: "shower-bathtub",
    src: bathroomResultPhotos[0].src,
    alt: bathroomResultPhotos[0].alt,
    label: "Walk-in glass shower and freestanding tub",
    category: "bathrooms",
    categoryBadge: "Bathrooms",
    serviceSlug: "deep-cleaning",
  },
  {
    id: "primary-bathroom",
    src: bathroomResultPhotos[1].src,
    alt: bathroomResultPhotos[1].alt,
    label: "Primary bathroom double vanity and tub",
    category: "bathrooms",
    categoryBadge: "Bathrooms",
    serviceSlug: "deep-cleaning",
  },
  {
    id: "shower-tile",
    src: bathroomResultPhotos[2].src,
    alt: bathroomResultPhotos[2].alt,
    label: "Shower tile and tub surround",
    category: "bathrooms",
    categoryBadge: "Bathrooms",
    serviceSlug: "deep-cleaning",
  },
  {
    id: "double-vanity",
    src: vanityDetailPhoto.src,
    alt: vanityDetailPhoto.alt,
    label: "Double vanity cabinets and mirrors",
    category: "bathrooms",
    categoryBadge: "Bathrooms",
    serviceSlug: "standard-cleaning",
  },
  {
    id: "empty-kitchen-cabinets",
    src: emptyHomeResultPhotos[0].src,
    alt: emptyHomeResultPhotos[0].alt,
    label: "Vacant kitchen cabinets and floor",
    category: "empty-homes",
    categoryBadge: "Vacant turnovers",
    serviceSlug: "move-out-cleaning",
  },
  {
    id: "empty-dining-kitchen",
    src: emptyHomeResultPhotos[1].src,
    alt: emptyHomeResultPhotos[1].alt,
    label: "Unfurnished dining area and kitchen",
    category: "empty-homes",
    categoryBadge: "Vacant turnovers",
    serviceSlug: "move-out-cleaning",
  },
  {
    id: "empty-refrigerator",
    src: emptyHomeResultPhotos[2].src,
    alt: emptyHomeResultPhotos[2].alt,
    label: "Cleared refrigerator interior add-on",
    category: "empty-homes",
    categoryBadge: "Vacant turnovers",
    serviceSlug: "move-out-cleaning",
  },
  {
    id: "empty-bathroom",
    src: emptyHomeResultPhotos[3].src,
    alt: emptyHomeResultPhotos[3].alt,
    label: "Vacant bathroom vanity and fixtures",
    category: "empty-homes",
    categoryBadge: "Vacant turnovers",
    serviceSlug: "move-out-cleaning",
  },
  {
    id: "stairs-landing",
    src: emptyHomeResultPhotos[4].src,
    alt: emptyHomeResultPhotos[4].alt,
    label: "Stairway carpet and landing",
    category: "empty-homes",
    categoryBadge: "Vacant turnovers",
    serviceSlug: "move-out-cleaning",
  },
  {
    id: "empty-closet",
    src: emptyHomeResultPhotos[5].src,
    alt: emptyHomeResultPhotos[5].alt,
    label: "Cleared closet shelves and rods",
    category: "empty-homes",
    categoryBadge: "Vacant turnovers",
    serviceSlug: "move-out-cleaning",
  },
];

export default function OurWorkPage() {
  return (
    <div className="site-reference work-page">
      <SiteHero
        eyebrow="New Star Cleaning | Fresno, Clovis & Madera"
        title="Before and after photos from local New Star jobs"
        description="Inspect real shower enclosures, porcelain tubs, gas cooktops, return vents, appliance add-ons, and vacant turnovers cleaned by New Star Cleaning across Fresno, Clovis, and Madera."
        photo={homeResultPhotos[0]}
        proof={<ProofRow tone="light" />}
        breadcrumbs={[{ label: "New Star", href: "/" }]}
      >
        <div className="site-actions">
          <HomeBookingLink />
          <Suspense fallback={null}>
            <HomeQuoteLink className="home-button-secondary">Get a quote</HomeQuoteLink>
          </Suspense>
        </div>
        <nav className="work-category-nav" aria-label="Gallery sections">
          <a href="#before-after">Before and after pairs</a>
          <a href="#photo-gallery">Finished rooms</a>
          <a href="#work-reviews">Customer reviews</a>
        </nav>
      </SiteHero>

      <FresnoWorkGallery pairs={pairs} photos={galleryPhotos} />

      <section className="site-section site-split site-rule" aria-labelledby="work-standards-title">
        <div>
          <h2 id="work-standards-title">How every finish is priced and protected</h2>
          <p className="site-intro">
            Central Valley homes mix natural travertine and frameless shower glass in North
            Fresno and Clovis, vintage tile and site-finished oak in Old Fig Garden and the
            Tower District, and textured LVP in Madera and Riverstone.
          </p>
        </div>
        <div className="site-area-prose">
          <p>
            Every cleaning crew arrives with commercial HEPA vacuums, clean color-coded
            microfiber cloths, and surface-appropriate solutions so granite islands, coated
            cabinet faces, and hardwood floors are cleaned without abrasive scratching.
            Standard maintenance cleaning starts at $165, deep cleaning resets start at
            $235, and empty-home move-in or move-out cleaning starts at $325.
          </p>
          <p>
            You pay $0 when reserving online, and your card on file is captured only after
            your visit finishes. New Star Cleaning is liability insured, with a certificate
            of insurance (COI) available on request. If an item on your written 45-point
            checklist is overlooked, call or text (559) 785-2822 within 24 hours and we
            return to make it right at no charge.
          </p>
          <div className="site-links">
            <Link href="/checklist">Compare all 45 checklist tasks</Link>
            <Link href="/service-areas">Check Fresno, Clovis &amp; Madera routes</Link>
          </div>
        </div>
      </section>

      <section id="work-reviews" className="work-reviews" aria-labelledby="work-reviews-title">
        <div className="home-wrap">
          <div className="ns-section-head">
            <div>
              <h2 id="work-reviews-title" className="ns-h2">
                What Fresno, Clovis, and Madera homeowners say
              </h2>
            </div>
            <GoogleRating prominent />
          </div>
          <ReviewCards topic="home" />
        </div>
      </section>

      <section className="ns-moon-haze-stage" aria-labelledby="work-closing-title">
        <div className="relative z-10 mx-auto max-w-[1200px] px-5 md:px-8 lg:px-10">
          <div className="rounded-[14px] border border-hairline bg-paper p-6 text-ink lg:p-8 site-split">
            <div>
              <h2 id="work-closing-title">Have a shower, oven, or turnover that needs this reset?</h2>
              <p className="site-intro">
                See your exact flat rate online for Standard ($165+), Deep ($235+), or
                Move-Out ($325+) cleaning across Fresno, Clovis, and Madera, or call our
                local desk at {business.phoneDisplay}.
              </p>
            </div>
            <div>
              <div className="site-actions mt-0">
                <HomeBookingLink />
                <Suspense fallback={null}>
                  <HomeQuoteLink className="home-button-secondary">Get a quote</HomeQuoteLink>
                </Suspense>
              </div>
              <MarketPhone className="site-hero-phone mt-4" location="our_work_cta" />
            </div>
          </div>
        </div>
      </section>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: business.siteUrl },
          { name: "Our Work", url: `${business.siteUrl}/our-work` },
        ]}
      />
    </div>
  );
}
