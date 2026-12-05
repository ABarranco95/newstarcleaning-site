import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { HeroProofChip } from "@/components/GoogleRating";
import type { RealWorkPhoto } from "@/lib/realWorkPhotos";

interface SiteHeroProps {
  title: string;
  description?: ReactNode;
  descriptionBeforeProof?: boolean;
  eyebrow?: string;
  photo?: RealWorkPhoto;
  visual?: ReactNode;
  breadcrumbs?: { label: string; href: string }[];
  children?: ReactNode;
  aside?: ReactNode;
  proof?: ReactNode;
  tone?: "light" | "dark";
  /** Below 1024px render the hero photo as a compact 16:9 strip (e.g. /checklist). */
  compactPhoto?: boolean;
  /** Frosted proof chip over the photo. Defaults to the approved standing line; pass false to hide. */
  photoBadge?: ReactNode | false;
}

export function HeroPhotoBadge({ children }: { children?: ReactNode }) {
  return <HeroProofChip>{children}</HeroProofChip>;
}

export default function SiteHero({
  title,
  description,
  descriptionBeforeProof = false,
  eyebrow,
  photo,
  visual,
  breadcrumbs,
  children,
  aside,
  proof,
  tone = "light",
  compactPhoto = false,
  photoBadge,
}: SiteHeroProps) {
  const hasRightVisual = Boolean(photo || visual);
  const isDark = tone === "dark";
  const showPhotoFirst = Boolean(photo && !visual);
  return (
    <section
      data-site-hero=""
      className={`site-hero-band${isDark ? " site-hero-band-dark ns-on-dark" : ""}`}
    >
      <div
        className={`site-hero${hasRightVisual || aside ? " site-hero-visual" : ""}`}
        data-hero-photo={showPhotoFirst ? "" : undefined}
        data-compact-photo={compactPhoto ? "" : undefined}
      >
        <div className="site-hero-copy">
          {breadcrumbs && (
            <nav className="site-breadcrumbs" aria-label="Breadcrumb">
              {breadcrumbs.map((crumb) => (
                <Link href={crumb.href} key={crumb.href}>
                  {crumb.label}
                </Link>
              ))}
            </nav>
          )}
          {eyebrow && <p className="site-eyebrow">{eyebrow}</p>}
          <h1>{title}</h1>
          {descriptionBeforeProof && description && (
            <p className="site-hero-description">{description}</p>
          )}
          {proof}
          {!descriptionBeforeProof && description && (
            <p className="site-hero-description">{description}</p>
          )}
        </div>
        {children ? <div className="site-hero-action">{children}</div> : null}
        {visual ??
          (photo ? (
            <figure className="site-hero-photo" data-work-photo="hero">
              <div className="site-hero-photo-frame">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 560px, (min-width: 640px) 90vw, 100vw"
                />
                {photoBadge === false ? null : <HeroPhotoBadge>{photoBadge}</HeroPhotoBadge>}
              </div>
            </figure>
          ) : null)}
        {aside ? (
          <div
            className={
              hasRightVisual ? "site-hero-aside" : "site-hero-aside lg:[grid-area:photo]"
            }
          >
            {aside}
          </div>
        ) : null}
      </div>
    </section>
  );
}
