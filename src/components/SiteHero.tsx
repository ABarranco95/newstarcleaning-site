import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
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
}: SiteHeroProps) {
  const hasRightVisual = Boolean(photo || visual);
  const isDark = tone === "dark";

  return (
    <section
      className={`site-hero-band${
        isDark
          ? " site-hero-band-dark ns-on-dark !bg-navy !border-white/15"
          : " !bg-paper !bg-none !border-hairline"
      }`}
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
          {eyebrow ? (
            <p
              className={`site-eyebrow !text-sm !font-normal !normal-case !tracking-normal ${
                isDark ? "!text-white/80" : "!text-slate"
              }`}
            >
              {eyebrow}
            </p>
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
          (photo ? (
            <figure className="site-hero-photo" data-work-photo="hero">
              <div
                className={`site-hero-photo-frame !rounded-lg overflow-hidden ${
                  isDark
                    ? "!border-white/15 !bg-navy"
                    : "!border-hairline !bg-band-subtle"
                }`}
              >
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
          <div className={hasRightVisual ? "site-hero-aside" : "site-hero-aside lg:[grid-area:photo]"}>
            {aside}
          </div>
        ) : null}
      </div>
    </section>
  );
}
