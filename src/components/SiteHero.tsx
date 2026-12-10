import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { RealWorkPair, RealWorkPhoto } from "@/lib/realWorkPhotos";

interface SiteHeroProps {
  title: string;
  description?: ReactNode;
  descriptionBeforeProof?: boolean;
  eyebrow?: string;
  photo?: RealWorkPhoto;
  beforeAfterPair?: RealWorkPair;
  visual?: ReactNode;
  breadcrumbs?: { label: string; href: string }[];
  children?: ReactNode;
  aside?: ReactNode;
  proof?: ReactNode;
  tone?: "light" | "dark";
}

export default function SiteHero({
  title,
  description,
  descriptionBeforeProof = false,
  photo,
  beforeAfterPair,
  visual,
  breadcrumbs,
  children,
  aside,
  proof,
  tone = "light",
}: SiteHeroProps) {
  const hasRightVisual = Boolean(photo || beforeAfterPair || visual);
  const isDark = tone === "dark";

  return (
    <section
      className={`site-hero-band${isDark ? " site-hero-band-dark ns-on-dark" : ""}`}
    >
      <div className={`site-hero${hasRightVisual || aside ? " site-hero-visual" : ""}`}>
        <div className="site-hero-copy">
          {breadcrumbs ? (
            <nav className="site-breadcrumbs" aria-label="Breadcrumb">
              {breadcrumbs.map((crumb) => (
                <Link href={crumb.href} key={crumb.href}>
                  {crumb.label}
                </Link>
              ))}
            </nav>
          ) : null}
          <h1>{title}</h1>
          {descriptionBeforeProof && description ? (
            <p className="site-hero-description">{description}</p>
          ) : null}
          {proof}
          {!descriptionBeforeProof && description ? (
            <p className="site-hero-description">{description}</p>
          ) : null}
        </div>
        {children ? <div className="site-hero-action">{children}</div> : null}
        {visual ??
          (beforeAfterPair ? (
            <figure className="site-hero-photo site-hero-ba" data-work-photo="hero">
              <div className="site-hero-ba-grid">
                <div className="site-hero-ba-panel">
                  <Image
                    src={beforeAfterPair.before.src}
                    alt={beforeAfterPair.before.alt}
                    fill
                    sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 50vw"
                    className="object-cover"
                  />
                  <span className="site-hero-ba-pill site-hero-ba-pill-before">Before</span>
                </div>
                <div className="site-hero-ba-panel">
                  <Image
                    src={beforeAfterPair.after.src}
                    alt={beforeAfterPair.after.alt}
                    fill
                    preload
                    fetchPriority="high"
                    sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 50vw"
                    className="object-cover"
                  />
                  <span className="site-hero-ba-pill site-hero-ba-pill-after">After</span>
                </div>
              </div>
              <figcaption>{beforeAfterPair.label}</figcaption>
            </figure>
          ) : photo ? (
            <figure className="site-hero-photo" data-work-photo="hero">
              <div className="site-hero-photo-frame">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 560px, (min-width: 640px) 90vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="ns-sr">{photo.caption}</figcaption>
            </figure>
          ) : null)}
        {aside ? (
          <div className={hasRightVisual ? "site-hero-aside" : "site-hero-aside site-hero-aside-photo"}>
            {aside}
          </div>
        ) : null}
      </div>
    </section>
  );
}
