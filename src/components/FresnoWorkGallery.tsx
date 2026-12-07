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
  note: string;
  category: Exclude<WorkGalleryCategory, "all">;
  categoryBadge: string;
  serviceSlug: "standard-cleaning" | "deep-cleaning" | "move-out-cleaning";
}

export interface FresnoBeforeAfterPair {
  id: string;
  pillLabel: string;
  title: string;
  scopeBadge: string;
  isAddOn?: boolean;
  caption: string;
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
  const dragRectRef = useRef<DOMRect | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const activePair = pairs[activePairIndex] ?? pairs[0];
  const isLeadPair = activePairIndex === 0;

  const filteredPhotos =
    activeCategory === "all"
      ? photos
      : photos.filter((photo) => photo.category === activeCategory);

  const counts = {
    all: photos.length,
    "kitchens-living": photos.filter((p) => p.category === "kitchens-living").length,
    bathrooms: photos.filter((p) => p.category === "bathrooms").length,
    "empty-homes": photos.filter((p) => p.category === "empty-homes").length,
  };

  const filterTabs: { id: WorkGalleryCategory; label: string }[] = [
    { id: "all", label: `All rooms (${counts.all})` },
    { id: "kitchens-living", label: `Kitchens & living (${counts["kitchens-living"]})` },
    { id: "bathrooms", label: `Bathrooms & tile (${counts.bathrooms})` },
    { id: "empty-homes", label: `Empty homes (${counts["empty-homes"]})` },
  ];

  const updateSliderFromClientX = useCallback((clientX: number, cachedRect?: DOMRect | null) => {
    const rect = cachedRect ?? stageRef.current?.getBoundingClientRect() ?? null;
    if (!rect || rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(95, Math.max(5, Math.round(raw * 10) / 10));
    setSliderPercent(clamped);
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRectRef.current = event.currentTarget.getBoundingClientRect();
    setIsDragging(true);
    updateSliderFromClientX(event.clientX, dragRectRef.current);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateSliderFromClientX(event.clientX, dragRectRef.current);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    dragRectRef.current = null;
    setIsDragging(false);
  };

  const handleCanvasKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 5;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setSliderPercent((prev) => Math.max(5, prev - step));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setSliderPercent((prev) => Math.min(95, prev + step));
    } else if (event.key === "Home") {
      event.preventDefault();
      setSliderPercent(5);
    } else if (event.key === "End") {
      event.preventDefault();
      setSliderPercent(95);
    }
  };

  const selectPair = (index: number, scrollToStage = false) => {
    setActivePairIndex(index);
    setSliderPercent(50);
    if (scrollToStage) {
      const stageEl = document.getElementById("before-after");
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      stageEl?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  const activeLightboxPhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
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
      } else if (event.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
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
              <h2 id="work-ba-title">Before and after results</h2>
            </div>
            <p className="work-ba-note">
              Staining, hard-water etching, and wear on aged surfaces can remain after cleaning.
              Oven and refrigerator interiors are optional add-ons.
            </p>
          </div>

          <div className="work-pair-tabs" role="tablist" aria-label="Before and after surfaces">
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
                  <span>{item.pillLabel}</span>
                  {item.isAddOn ? <small className="work-tab-addon">(Add-on)</small> : null}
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
                aria-label={`Compare ${activePair.title} before and after cleaning`}
                aria-valuemin={5}
                aria-valuemax={95}
                aria-valuenow={Math.round(sliderPercent)}
                onKeyDown={handleCanvasKeyDown}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className={`work-slider-canvas${isDragging ? " is-dragging" : ""}`}
              >
                <div className="work-slider-layer">
                  <Image
                    key={`${activePair.id}-after`}
                    src={activePair.after.src}
                    alt={activePair.after.alt}
                    fill
                    sizes="(min-width: 1024px) 760px, 94vw"
                    className="work-slider-img"
                    {...(isLeadPair
                      ? { priority: true }
                      : { loading: "lazy", decoding: "async" })}
                  />
                </div>

                <div
                  className="work-slider-before"
                  style={{ clipPath: `inset(0 ${100 - sliderPercent}% 0 0)` }}
                >
                  <Image
                    key={`${activePair.id}-before`}
                    src={activePair.before.src}
                    alt={activePair.before.alt}
                    fill
                    sizes="(min-width: 1024px) 760px, 94vw"
                    className="work-slider-img"
                    {...(isLeadPair
                      ? { priority: true }
                      : { loading: "lazy", decoding: "async" })}
                  />
                </div>

                <span
                  className={`work-slider-tag work-slider-tag-before${
                    sliderPercent < 14 ? " is-hidden" : ""
                  }`}
                >
                  Before
                </span>
                <span
                  className={`work-slider-tag work-slider-tag-after${
                    sliderPercent > 86 ? " is-hidden" : ""
                  }`}
                >
                  After
                </span>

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
                      aria-hidden="true"
                    >
                      <path d="M7.5 6L3.5 10l4 4M12.5 6l4 4-4 4" />
                    </svg>
                  </span>
                </div>
              </div>

              <div className="work-slider-controls">
                <button
                  type="button"
                  onClick={() => setSliderPercent(92)}
                  aria-pressed={sliderPercent >= 88}
                  className="work-snap-btn"
                >
                  Before
                </button>
                <input
                  type="range"
                  min={5}
                  max={95}
                  step={1}
                  value={Math.round(sliderPercent)}
                  onChange={(e) => setSliderPercent(Number(e.target.value))}
                  aria-label={`Before and after position for ${activePair.title}`}
                  className="work-range-input"
                />
                <button
                  type="button"
                  onClick={() => setSliderPercent(8)}
                  aria-pressed={sliderPercent <= 12}
                  className="work-snap-btn"
                >
                  After
                </button>
              </div>
            </div>

            <aside className="work-stage-panel">
              <span className="work-scope-context">{activePair.scopeBadge}</span>
              <h3>{activePair.title}</h3>
              <p>{activePair.caption}</p>

              <div className="work-stage-actions">
                <Link
                  href={`/book-now?service=${activePair.serviceSlug}`}
                  className="home-button"
                >
                  See your price for this scope
                </Link>
                <Link href="/checklist" className="work-stage-link">
                  View room-by-room checklist
                </Link>
              </div>
            </aside>
          </div>

          <div className="work-compact-pairs-wrap">
            <div className="work-pairs">
              {pairs.map((item, sliderIdx) => (
                <figure key={item.id} className="work-pair">
                  <div className="work-pair-head">
                    <strong>{item.title}</strong>
                    <span>{item.scopeBadge}</span>
                  </div>
                  <div className="work-pair-images">
                    <a
                      className="work-pair-image"
                      href={item.before.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Compare ${item.title} before cleaning`}
                      onClick={(e) => {
                        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                          e.preventDefault();
                          selectPair(sliderIdx, true);
                        }
                      }}
                    >
                      <Image
                        src={item.before.src}
                        alt={item.before.alt}
                        fill
                        loading="lazy"
                        decoding="async"
                        sizes="(min-width: 1024px) 220px, 44vw"
                      />
                      <span className="work-pair-corner work-pair-corner-before" aria-hidden="true">
                        Before
                      </span>
                    </a>
                    <a
                      className="work-pair-image"
                      href={item.after.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Compare ${item.title} after cleaning`}
                      onClick={(e) => {
                        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                          e.preventDefault();
                          selectPair(sliderIdx, true);
                        }
                      }}
                    >
                      <Image
                        src={item.after.src}
                        alt={item.after.alt}
                        fill
                        loading="lazy"
                        decoding="async"
                        sizes="(min-width: 1024px) 220px, 44vw"
                      />
                      <span className="work-pair-corner work-pair-corner-after" aria-hidden="true">
                        After
                      </span>
                    </a>
                  </div>
                  <figcaption className="ns-sr">{item.caption}</figcaption>
                </figure>
              ))}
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
              Move-in / move-out scope
            </Link>
          </div>
        </div>

        <div className="home-wrap work-gallery-body">
          <div className="work-gallery-head">
            <h2 id="work-gallery-heading">Finished rooms and empty-home turnovers</h2>
            <p>
              Move-in and move-out cleaning includes empty cabinet, drawer, and closet interiors.
              Oven, refrigerator, and interior window glass are optional add-ons.
            </p>
          </div>

          <div className="work-photo-grid">
            {filteredPhotos.map((photo, index) => (
              <figure key={photo.id} className="work-photo-card">
                <a
                  className="work-card-image"
                  href={photo.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View full-size photo: ${photo.label}`}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                      e.preventDefault();
                      lastTriggerRef.current = e.currentTarget;
                      setLightboxIndex(index);
                    }
                  }}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    loading="lazy"
                    decoding="async"
                    sizes="(min-width: 1024px) 300px, (min-width: 640px) 46vw, 92vw"
                    className="work-photo-img"
                  />
                </a>
                <figcaption className="ns-sr">
                  {photo.label}: {photo.note}
                </figcaption>
              </figure>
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
          <div ref={dialogRef} className="work-lightbox-dialog">
            <div className="work-lightbox-topbar">
              <div className="work-lightbox-counter">
                <span className="work-lightbox-cat">{activeLightboxPhoto.categoryBadge}</span>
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
                ‹
              </button>

              <div className="work-lightbox-img-wrap">
                <Image
                  src={activeLightboxPhoto.src}
                  alt={activeLightboxPhoto.alt}
                  fill
                  loading="lazy"
                  decoding="async"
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
                ›
              </button>
            </div>

            <div className="work-lightbox-footer">
              <div className="work-lightbox-caption">
                <h3 id="fresno-lightbox-title">{activeLightboxPhoto.label}</h3>
                <p>{activeLightboxPhoto.note}</p>
              </div>
              <Link
                href={`/book-now?service=${activeLightboxPhoto.serviceSlug}`}
                onClick={closeLightbox}
                className="home-button"
              >
                See your price
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
