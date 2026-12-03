"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

export type WorkGalleryCategory =
  | "all"
  | "kitchens-living"
  | "bathrooms"
  | "empty-homes";

export interface FresnoGalleryPhoto {
  id: string;
  src: string;
  alt: string;
  label: string;
  category: Exclude<WorkGalleryCategory, "all">;
  categoryBadge: string;
  serviceSlug: "standard-cleaning" | "deep-cleaning" | "move-out-cleaning";
}

export interface FresnoBeforeAfterPair {
  id: string;
  tabLabel: string;
  title: string;
  scopeNote: string;
  isAddOn?: boolean;
  detail: string;
  serviceSlug: "standard-cleaning" | "deep-cleaning" | "move-out-cleaning";
  before: {
    src: string;
    alt: string;
  };
  after: {
    src: string;
    alt: string;
  };
}

interface FresnoWorkGalleryProps {
  pairs: FresnoBeforeAfterPair[];
  photos: FresnoGalleryPhoto[];
}

export default function FresnoWorkGallery({ pairs, photos }: FresnoWorkGalleryProps) {
  const [activePairIndex, setActivePairIndex] = useState(0);
  const [sliderPercent, setSliderPercent] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [activeCategory, setActiveCategory] = useState<WorkGalleryCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const activePair = pairs[activePairIndex] ?? pairs[0];

  const filteredPhotos =
    activeCategory === "all"
      ? photos
      : photos.filter((photo) => photo.category === activeCategory);

  const filterTabs: { id: WorkGalleryCategory; label: string }[] = [
    { id: "all", label: "All rooms" },
    { id: "kitchens-living", label: "Kitchens & living" },
    { id: "bathrooms", label: "Bathrooms" },
    { id: "empty-homes", label: "Vacant turnovers" },
  ];

  const updateSliderFromClientX = useCallback((clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(96, Math.max(4, Math.round(raw * 10) / 10));
    setSliderPercent(clamped);
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updateSliderFromClientX(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateSliderFromClientX(event.clientX);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setIsDragging(false);
  };

  const handleCanvasKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setSliderPercent((prev) => Math.max(4, prev - 5));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setSliderPercent((prev) => Math.min(96, prev + 5));
    } else if (event.key === "Home") {
      event.preventDefault();
      setSliderPercent(12);
    } else if (event.key === "End") {
      event.preventDefault();
      setSliderPercent(88);
    }
  };

  const selectPair = (index: number) => {
    setActivePairIndex(index);
    setSliderPercent(50);
  };

  const activeLightboxPhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrevPhoto = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  const showNextPhoto = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev + 1) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrevPhoto();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showNextPhoto();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrevPhoto, showNextPhoto]);

  return (
    <>
      <section
        id="before-after"
        className="work-ba-band"
        aria-labelledby="work-ba-title"
      >
        <div className="home-wrap">
          <div className="work-ba-head">
            <div>
              <h2 id="work-ba-title">Before and after surface comparisons</h2>
            </div>
            <p className="work-ba-note">
              Compare six documented cleaning pairs across glass showers, tub surrounds,
              inside-oven and refrigerator add-ons, and HVAC return vents. Permanent etching
              or wear on aged surfaces can remain after cleaning.
            </p>
          </div>

          <div
            className="work-pair-tabs"
            role="tablist"
            aria-label="Choose a before and after comparison"
          >
            {pairs.map((item, idx) => {
              const selected = idx === activePairIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => selectPair(idx)}
                  className={`work-pair-tab${selected ? " is-active" : ""}`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="work-stage-grid">
            <div className="work-slider-frame">
              <div
                ref={stageRef}
                role="slider"
                tabIndex={0}
                aria-label={`Before and after comparison for ${activePair.title}. Use left and right arrow keys to adjust.`}
                aria-valuemin={4}
                aria-valuemax={96}
                aria-valuenow={Math.round(sliderPercent)}
                onKeyDown={handleCanvasKeyDown}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className={`work-slider-canvas${isDragging ? " is-dragging" : ""}`}
              >
                <Image
                  src={activePair.after.src}
                  alt={activePair.after.alt}
                  fill
                  sizes="(min-width: 1024px) 760px, (min-width: 640px) 92vw, 100vw"
                  className="work-slider-img"
                  draggable={false}
                />

                <div
                  className="work-slider-before"
                  style={{ clipPath: `inset(0 ${100 - sliderPercent}% 0 0)` }}
                >
                  <Image
                    src={activePair.before.src}
                    alt={activePair.before.alt}
                    fill
                    sizes="(min-width: 1024px) 760px, (min-width: 640px) 92vw, 100vw"
                    className="work-slider-img"
                    draggable={false}
                  />
                </div>

                <span className="work-slider-label work-slider-label-before">Before</span>
                <span className="work-slider-label work-slider-label-after">After</span>

                <div
                  className="work-slider-divider"
                  style={{ left: `${sliderPercent}%` }}
                  aria-hidden="true"
                >
                  <span className="work-slider-handle">
                    <svg
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      width="18"
                      height="18"
                    >
                      <path d="M7.5 6L3.5 10l4 4M12.5 6l4 4-4 4" />
                    </svg>
                  </span>
                </div>
              </div>

              <div className="work-slider-controls">
                <button
                  type="button"
                  onClick={() => setSliderPercent(88)}
                  className="work-snap-btn"
                >
                  Before
                </button>
                <input
                  type="range"
                  min={4}
                  max={96}
                  step={1}
                  value={Math.round(sliderPercent)}
                  onChange={(e) => setSliderPercent(Number(e.target.value))}
                  aria-label={`Adjust before and after divider for ${activePair.title}`}
                  className="work-range-input"
                />
                <button
                  type="button"
                  onClick={() => setSliderPercent(12)}
                  className="work-snap-btn"
                >
                  After
                </button>
              </div>
            </div>

            <div className="work-stage-panel">
              <span
                className={`work-scope-tag${activePair.isAddOn ? " is-addon" : " is-included"}`}
              >
                {activePair.scopeNote}
              </span>
              <h3>{activePair.title}</h3>
              <p>{activePair.detail}</p>

              <div className="work-stage-actions">
                <Link
                  href={`/book-now?service=${activePair.serviceSlug}`}
                  className="home-button work-stage-cta"
                >
                  Price this scope online
                </Link>
                <Link href="/checklist" className="work-stage-link">
                  Read the 45-point checklist
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="photo-gallery"
        className="work-gallery-section"
        aria-labelledby="work-gallery-heading"
      >
        <div className="work-filter-sticky">
          <div className="home-wrap work-filter-inner">
            <div className="work-filter-tabs" role="tablist" aria-label="Filter room photos">
              {filterTabs.map((tab) => {
                const selected = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setActiveCategory(tab.id);
                      setLightboxIndex(null);
                    }}
                    className={`work-filter-tab${selected ? " is-active" : ""}`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <Link href="/services/move-out-cleaning" className="work-filter-side-link">
              Move-In / Move-Out scope ($325+)
            </Link>
          </div>
        </div>

        <div className="home-wrap work-gallery-body">
          <div className="work-gallery-head">
            <h2 id="work-gallery-heading">Finished rooms and vacant home turnovers</h2>
            <p>
              Filter real completed rooms across kitchens, living areas, bathrooms, and
              empty-home move-out turnovers. Standard visits start at $165, deep cleans
              start at $235, and empty-home move-outs start at $325 with cleared cabinet,
              drawer, and closet interiors included.
            </p>
          </div>

          <div className="work-photo-grid">
            {filteredPhotos.map((photo, index) => (
              <div key={photo.id} className="work-photo-card">
                <button
                  type="button"
                  className="work-card-image"
                  aria-label={`Open full-size photo: ${photo.label}`}
                  onClick={() => setLightboxIndex(index)}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 300px, (min-width: 640px) 46vw, 92vw"
                    className="work-photo-img"
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {activeLightboxPhoto && lightboxIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="fresno-lightbox-title"
          className="work-lightbox-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeLightbox();
          }}
        >
          <div className="work-lightbox-dialog">
            <div className="work-lightbox-topbar">
              <div className="work-lightbox-counter">
                <span className="work-lightbox-tag">{activeLightboxPhoto.categoryBadge}</span>
                <span>
                  {lightboxIndex + 1} of {filteredPhotos.length}
                </span>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo viewer"
                className="work-lightbox-close"
              >
                Close
              </button>
            </div>

            <div className="work-lightbox-stage">
              <button
                type="button"
                onClick={showPrevPhoto}
                aria-label="Previous photo"
                className="work-lightbox-nav work-lightbox-prev"
              >
                &lsaquo;
              </button>

              <div className="work-lightbox-img-wrap">
                <Image
                  src={activeLightboxPhoto.src}
                  alt={activeLightboxPhoto.alt}
                  fill
                  sizes="(min-width: 1024px) 900px, 96vw"
                  className="object-contain"
                />
              </div>

              <button
                type="button"
                onClick={showNextPhoto}
                aria-label="Next photo"
                className="work-lightbox-nav work-lightbox-next"
              >
                &rsaquo;
              </button>
            </div>

            <div className="work-lightbox-footer">
              <h3 id="fresno-lightbox-title" className="work-lightbox-title">
                {activeLightboxPhoto.label}
              </h3>
              <Link
                href={`/book-now?service=${activeLightboxPhoto.serviceSlug}`}
                onClick={closeLightbox}
                className="home-button"
              >
                See your flat-rate price
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
