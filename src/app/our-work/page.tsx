import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { socialMetadata } from "@/lib/socialMeta";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FresnoWorkGallery, {
  type FresnoBeforeAfterPair,
  type FresnoGalleryPhoto,
} from "@/components/FresnoWorkGallery";
import GoogleRating from "@/components/GoogleRating";
import HomeQuoteLink from "@/components/HomeQuoteLink";
import Icon from "@/components/Icon";
import MarketPhone from "@/components/MarketPhone";
import ProofRow from "@/components/ProofRow";
import ReviewCards from "@/components/ReviewCards";
import SiteHero from "@/components/SiteHero";
import {
  bathroomResultPhotos,
  jettedTubPair,
  emptyHomeResultPhotos,
  homeResultPhotos,
  kitchenSurfacesPhoto,
  ovenInteriorPair,
  refrigeratorFullPair,
  tubSurroundPair,
  vanityDetailPhoto,
  ventDetailPair,
} from "@/lib/realWorkPhotos";
import "./our-work.css";

export const metadata: Metadata = {
  title: { absolute: "Before & After Cleaning Photos Fresno | New Star" },
  description:
    "Compare real shower, bathtub and appliance photos from New Star Cleaning. See what’s included and which details to request separately.",
  alternates: { canonical: "/our-work" },
  ...socialMetadata({
    title: "Before & After Cleaning Photos Fresno | New Star",
    description:
      "Compare real shower, bathtub and appliance photos from New Star Cleaning. See what’s included and which details to request separately.",
    url: "https://newstarcleaning.com/our-work",
  }),
};

const pairs: FresnoBeforeAfterPair[] = [
  {
    id: "shower-detail",
    pillLabel: "Shower",
    title: "Shower glass and tile",
    scopeBadge: "Included in Deep & Move-Out",
    caption:
      "Mineral buildup and soap residue scrubbed from shower glass and surround tile. Permanent hard-water etching on aged glass or tile can remain.",
    serviceSlug: "deep-cleaning",
    before: { src: "/photos/before1.jpg", alt: "Shower before cleaning" },
    after: { src: "/photos/after1.jpg", alt: "The same shower after cleaning" },
  },
  {
    id: "tub-surround",
    pillLabel: "Tub",
    title: "Tub and tile surround",
    scopeBadge: "Included in Deep & Move-Out",
    caption:
      "Tub and tile surround detail from a New Star visit. Reachable tile and tub buildup scrubbed clean.",
    serviceSlug: "deep-cleaning",
    before: { src: tubSurroundPair.before.src, alt: tubSurroundPair.before.alt },
    after: { src: tubSurroundPair.after.src, alt: tubSurroundPair.after.alt },
  },
  {
    id: "vent-cover",
    pillLabel: "Vent",
    title: "Return-air vent cover",
    scopeBadge: "Included in Deep & Move-Out",
    caption:
      "Reachable return-air grille and vent cover cleared of heavy dust buildup.",
    serviceSlug: "deep-cleaning",
    before: { src: ventDetailPair.before.src, alt: ventDetailPair.before.alt },
    after: { src: ventDetailPair.after.src, alt: ventDetailPair.after.alt },
  },
  {
    id: "inside-oven",
    pillLabel: "Oven",
    title: "Inside the oven",
    scopeBadge: "Optional add-on ($45)",
    isAddOn: true,
    caption: ovenInteriorPair.label,
    serviceSlug: "deep-cleaning",
    before: { src: ovenInteriorPair.before.src, alt: ovenInteriorPair.before.alt },
    after: { src: ovenInteriorPair.after.src, alt: ovenInteriorPair.after.alt },
  },
  {
    id: "refrigerator-interior",
    pillLabel: "Fridge",
    title: "Empty refrigerator interior",
    scopeBadge: "Optional add-on ($35)",
    isAddOn: true,
    caption: refrigeratorFullPair.label,
    serviceSlug: "move-out-cleaning",
    before: { src: refrigeratorFullPair.before.src, alt: refrigeratorFullPair.before.alt },
    after: { src: refrigeratorFullPair.after.src, alt: refrigeratorFullPair.after.alt },
  },
];

const galleryPhotos: FresnoGalleryPhoto[] = [
  {
    id: "kitchen-surfaces",
    src: kitchenSurfacesPhoto.src,
    alt: kitchenSurfacesPhoto.alt,
    label: "Kitchen surfaces",
    note: "Counters, sink, cabinet fronts, stainless exteriors, and tile floor.",
    category: "kitchens-living",
    categoryBadge: "Kitchens & living",
    serviceSlug: "standard-cleaning",
  },
  {
    id: "kitchen-granite-island",
    src: homeResultPhotos[0].src,
    alt: homeResultPhotos[0].alt,
    label: "Kitchen with granite island",
    note: "Granite island, cooktop, and pendant fixtures wiped clean.",
    category: "kitchens-living",
    categoryBadge: "Kitchens & living",
    serviceSlug: "standard-cleaning",
  },
  {
    id: "living-room",
    src: homeResultPhotos[1].src,
    alt: homeResultPhotos[1].alt,
    label: "Living room",
    note: "Accessible dusting, rug vacuuming, and wood-look floor care.",
    category: "kitchens-living",
    categoryBadge: "Kitchens & living",
    serviceSlug: "standard-cleaning",
  },
  {
    id: "bedroom-floors",
    src: homeResultPhotos[2].src,
    alt: homeResultPhotos[2].alt,
    label: "Bedroom",
    note: "Bedroom dusting and wood-look floors. Bed making and linens are not included.",
    category: "kitchens-living",
    categoryBadge: "Kitchens & living",
    serviceSlug: "standard-cleaning",
  },
  {
    id: "shower-bathtub",
    src: bathroomResultPhotos[0].src,
    alt: bathroomResultPhotos[0].alt,
    label: "Shower and bathtub",
    note: "Walk-in glass shower, freestanding tub, and wood-look floor detail.",
    category: "bathrooms",
    categoryBadge: "Bathrooms & tile",
    serviceSlug: "deep-cleaning",
  },
  {
    id: "primary-bathroom",
    src: bathroomResultPhotos[1].src,
    alt: bathroomResultPhotos[1].alt,
    label: "Primary bathroom",
    note: "Freestanding tub, double vanity counters, mirrors, and floor.",
    category: "bathrooms",
    categoryBadge: "Bathrooms & tile",
    serviceSlug: "deep-cleaning",
  },
  {
    id: "shower-tile",
    src: bathroomResultPhotos[2].src,
    alt: bathroomResultPhotos[2].alt,
    label: "Shower tile",
    note: "Reachable shower tile and tub surround cleaned and rinsed.",
    category: "bathrooms",
    categoryBadge: "Bathrooms & tile",
    serviceSlug: "deep-cleaning",
  },
  {
    id: "double-vanity",
    src: vanityDetailPhoto.src,
    alt: vanityDetailPhoto.alt,
    label: "Double vanity",
    note: "Dark wood cabinet fronts, mirrors, sinks, and chrome fixtures.",
    category: "bathrooms",
    categoryBadge: "Bathrooms & tile",
    serviceSlug: "standard-cleaning",
  },
  {
    id: "empty-kitchen-cabinets",
    src: emptyHomeResultPhotos[0].src,
    alt: emptyHomeResultPhotos[0].alt,
    label: "Kitchen cabinets and floor",
    note: "Empty white kitchen cabinets and wood-look tile floor.",
    category: "empty-homes",
    categoryBadge: "Empty homes",
    serviceSlug: "move-out-cleaning",
  },
  {
    id: "empty-dining-kitchen",
    src: emptyHomeResultPhotos[1].src,
    alt: emptyHomeResultPhotos[1].alt,
    label: "Dining and kitchen",
    note: "Unfurnished dining room and kitchen turnover detail.",
    category: "empty-homes",
    categoryBadge: "Empty homes",
    serviceSlug: "move-out-cleaning",
  },
  {
    id: "empty-refrigerator",
    src: emptyHomeResultPhotos[2].src,
    alt: emptyHomeResultPhotos[2].alt,
    label: "Refrigerator interior",
    note: "Optional add-on ($35): empty refrigerator shelves and drawers wiped clean.",
    category: "empty-homes",
    categoryBadge: "Empty homes",
    serviceSlug: "move-out-cleaning",
  },
  {
    id: "empty-bathroom",
    src: emptyHomeResultPhotos[3].src,
    alt: emptyHomeResultPhotos[3].alt,
    label: "Bathroom interior",
    note: "Bathroom fixtures, vanity, and surfaces cleaned for turnover.",
    category: "empty-homes",
    categoryBadge: "Empty homes",
    serviceSlug: "move-out-cleaning",
  },
  {
    id: "stairs-landing",
    src: emptyHomeResultPhotos[4].src,
    alt: emptyHomeResultPhotos[4].alt,
    label: "Stairs and landing",
    note: "Carpeted stairs and upper landing vacuumed edge to edge.",
    category: "empty-homes",
    categoryBadge: "Empty homes",
    serviceSlug: "move-out-cleaning",
  },
  {
    id: "empty-closet",
    src: emptyHomeResultPhotos[5].src,
    alt: emptyHomeResultPhotos[5].alt,
    label: "Empty closet",
    note: "Empty closet shelving, hanging rods, and tile floor wiped clean.",
    category: "empty-homes",
    categoryBadge: "Empty homes",
    serviceSlug: "move-out-cleaning",
  },
];

export default function OurWorkPage() {
  return (
    <div className="site-reference">
      <div className="work-page">
        <SiteHero
          eyebrow="Fresno, Clovis, and Madera"
          title="Our cleaning work, up close"
          description="See the same surfaces before and after cleaning. Open any photo for a closer look, or browse the finished rooms below."
          visual={
            <div className="work-hero-comparison" data-work-photo="hero">
              <div className="work-pair-images">
                {(["before", "after"] as const).map((side) => (
                  <figure key={side}>
                    <figcaption>{side === "before" ? "Before" : "After"}</figcaption>
                    <a
                      className="work-pair-image"
                      href={jettedTubPair[side].src}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View full-size photo: Jetted tub, ${side} cleaning (opens new tab)`}
                    >
                      <Image
                        src={jettedTubPair[side].src}
                        alt={jettedTubPair[side].alt}
                        fill
                        preload
                        sizes="(min-width: 1024px) 280px, 45vw"
                      />
                      <span className="work-view-photo" aria-hidden="true">View photo ↗</span>
                    </a>
                  </figure>
                ))}
              </div>
              <p>Jetted tub · The basin was scrubbed. Some wear around the rim remains.</p>
            </div>
          }
          proof={<ProofRow tone="light" />}
          breadcrumbs={[{ label: "Home", href: "/" }]}
        >
          <div className="site-actions">
            <Link href="/book-now#quote" className="home-button">Get a quote</Link>
          </div>
          <nav className="work-category-nav" aria-label="Gallery sections">
            <a href="#before-after">Before and after</a>
            <a href="#photo-gallery">Rooms (14)</a>
            <a href="#work-reviews">Reviews</a>
          </nav>
        </SiteHero>

        <FresnoWorkGallery pairs={pairs} photos={galleryPhotos} />

        <section id="work-reviews" className="work-reviews" aria-labelledby="work-reviews-title">
          <div className="home-wrap">
            <div className="ns-section-head">
              <div>
                <h2 id="work-reviews-title" className="ns-h2">
                  What customers say on Google
                </h2>
              </div>
              <GoogleRating prominent />
            </div>
            <ReviewCards topic="home" />
          </div>
        </section>

        <section className="ns-moon-haze" aria-labelledby="work-closing-title">
          <div className="home-wrap">
            <div className="ns-closing-sheet work-closing-sheet">
              <div className="work-closing-copy">
                <h2 id="work-closing-title">Need a room or home reset like this?</h2>
                <p>
                  Tell us which rooms or buildup areas need attention. We confirm the scope,
                  optional add-ons, and exact arrival window before you book.
                </p>
                <div className="work-closing-links">
                  <Link href="/checklist" className="work-inline-link">
                    See 45-point checklist
                  </Link>
                  <Link href="/service-areas" className="work-inline-link">
                    Check Fresno, Clovis, and Madera areas
                  </Link>
                </div>
              </div>

              <div className="work-closing-actions">
                <Suspense
                  fallback={
                    <Link href="/#quote" className="home-button">
                      See your price
                    </Link>
                  }
                >
                  <HomeQuoteLink className="home-button">Get a quote</HomeQuoteLink>
                </Suspense>
                <MarketPhone className="work-closing-phone" location="our_work_cta">
                  <Icon name="phone" />{" "}
                </MarketPhone>
              </div>
            </div>
          </div>
        </section>

        <BreadcrumbSchema
          items={[
            { name: "Home", url: "https://newstarcleaning.com" },
            { name: "Our Work", url: "https://newstarcleaning.com/our-work" },
          ]}
        />
      </div>
    </div>
  );
}
