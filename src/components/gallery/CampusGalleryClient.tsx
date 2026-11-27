"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Pause,
  Play,
  X,
} from "lucide-react";
import { CAMPUS_MEDIA, GALLERY_PHOTOS, type CampusPhoto } from "@/lib/media";

type GalleryCategory =
  | "All"
  | "Campus & Courtyard"
  | "Classrooms"
  | "Facilities & Transport";

const CATEGORIES: GalleryCategory[] = [
  "All",
  "Campus & Courtyard",
  "Classrooms",
  "Facilities & Transport",
];

const PHOTO_CATEGORIES: Record<string, Exclude<GalleryCategory, "All">> = {
  "students-campus": "Campus & Courtyard",
  "fountain-students": "Campus & Courtyard",
  classroom: "Classrooms",
  mural: "Classrooms",
  pool: "Facilities & Transport",
  bus: "Facilities & Transport",
  "campus-walk": "Campus & Courtyard",
};

const STREAM_COLUMNS: Array<{
  id: string;
  trackClassName: string;
  visibilityClassName: string;
  photos: CampusPhoto[];
}> = [
  {
    id: "stream-col-1",
    trackClassName: "mms-gallery-track",
    visibilityClassName: "",
    photos: [
      CAMPUS_MEDIA.studentsCampus,
      CAMPUS_MEDIA.classroom,
      CAMPUS_MEDIA.pool,
      CAMPUS_MEDIA.mural,
    ],
  },
  {
    id: "stream-col-2",
    trackClassName: "mms-gallery-track mms-gallery-track--reverse",
    visibilityClassName: "",
    photos: [
      CAMPUS_MEDIA.fountainStudents,
      CAMPUS_MEDIA.bus,
      CAMPUS_MEDIA.campusWalk,
      CAMPUS_MEDIA.studentsCampus,
    ],
  },
  {
    id: "stream-col-3",
    trackClassName: "mms-gallery-track mms-gallery-track--slow",
    visibilityClassName: "hidden lg:block",
    photos: [
      CAMPUS_MEDIA.mural,
      CAMPUS_MEDIA.campusWalk,
      CAMPUS_MEDIA.classroom,
      CAMPUS_MEDIA.fountainStudents,
    ],
  },
];

function getPhotoCategory(photo: CampusPhoto): Exclude<GalleryCategory, "All"> {
  return PHOTO_CATEGORIES[photo.id] ?? "Campus & Courtyard";
}

export function CampusGalleryClient() {
  const [isStreamPaused, setIsStreamPaused] = useState(false);
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [lightboxPhotos, setLightboxPhotos] = useState<CampusPhoto[]>(GALLERY_PHOTOS);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === "All") {
      return GALLERY_PHOTOS;
    }
    return GALLERY_PHOTOS.filter(
      (photo) => getPhotoCategory(photo) === activeCategory
    );
  }, [activeCategory]);

  const activePhoto =
    activeIndex !== null ? lightboxPhotos[activeIndex] ?? null : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  const openLightbox = (photoId: string, scopePhotos: CampusPhoto[]) => {
    const idx = scopePhotos.findIndex((item) => item.id === photoId);
    setLightboxPhotos(scopePhotos);
    setActiveIndex(idx >= 0 ? idx : 0);
  };

  const closeLightbox = () => {
    setActiveIndex(null);
  };

  const showPrev = () => {
    setActiveIndex((prev) => {
      if (prev === null || lightboxPhotos.length === 0) return prev;
      return (prev - 1 + lightboxPhotos.length) % lightboxPhotos.length;
    });
  };

  const showNext = () => {
    setActiveIndex((prev) => {
      if (prev === null || lightboxPhotos.length === 0) return prev;
      return (prev + 1) % lightboxPhotos.length;
    });
  };

  const archiveGridClass =
    filteredPhotos.length === 2
      ? "mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2"
      : "mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <>
      {/* Band 1: Pauseable Vertical Campus Stream (Arc Optical Club tribute) */}
      <section className="border-b border-rule bg-paper-2 py-20 md:py-28">
        <div className="mms-container">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl" data-reveal="heading">
              <h2 className="font-display font-bold text-primary">
                Campus life in motion
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-2 sm:text-lg">
                Sunlit courtyard gatherings, guided discovery inside prepared
                classrooms, weekly swimming sessions, and daily bus arrivals.
                Hover, focus, or pause to inspect any frame.
              </p>
            </div>

            <div className="shrink-0" data-reveal="button">
              <button
                type="button"
                aria-pressed={isStreamPaused}
                onClick={() => setIsStreamPaused((prev) => !prev)}
                className="inline-flex min-h-12 items-center gap-2.5 whitespace-nowrap rounded-full border border-rule bg-surface px-6 py-3 text-sm font-semibold text-primary transition-[background-color,border-color,color,transform] duration-[var(--dur-short)] ease-[var(--ease-out)] hover:-translate-y-0.5 hover:border-primary hover:bg-primary-soft motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                {isStreamPaused ? (
                  <>
                    <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Resume</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div
            className="mms-gallery-wall relative mt-10 grid h-[460px] grid-cols-2 gap-4 overflow-hidden rounded-[var(--radius-card)] bg-paper p-4 shadow-[var(--shadow-card)] sm:h-[540px] sm:gap-5 sm:p-5 lg:h-[620px] lg:grid-cols-3 motion-reduce:h-auto"
            data-paused={isStreamPaused ? "true" : "false"}
            data-no-reveal="true"
            role="region"
            aria-label="Continuous vertical stream of campus photographs"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-14 bg-gradient-to-b from-paper to-transparent motion-reduce:hidden"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-14 bg-gradient-to-t from-paper to-transparent motion-reduce:hidden"
            />

            {STREAM_COLUMNS.map((column) => (
              <div
                key={column.id}
                className={`h-full overflow-hidden motion-reduce:h-auto ${column.visibilityClassName}`}
              >
                <div className={column.trackClassName}>
                  <div className="flex flex-col gap-4 pb-4 sm:gap-5 sm:pb-5">
                    {column.photos.map((photo, idx) => (
                      <button
                        key={`${column.id}-a-${photo.id}-${idx}`}
                        type="button"
                        onClick={() => openLightbox(photo.id, GALLERY_PHOTOS)}
                        aria-label={`Open photograph: ${photo.caption}`}
                        className="group relative block aspect-square w-full overflow-hidden rounded-[var(--radius-inner)] bg-paper-2 text-left shadow-[var(--shadow-card)] transition-transform duration-[var(--dur-short)] ease-[var(--ease-out)] hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                      >
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          sizes="(min-width: 1024px) 28vw, 46vw"
                          quality={90}
                          placeholder="blur"
                          className="object-cover"
                          style={{ objectPosition: photo.objectPosition }}
                        />
                      </button>
                    ))}
                  </div>

                  <div
                    aria-hidden="true"
                    className="flex flex-col gap-4 pb-4 sm:gap-5 sm:pb-5 motion-reduce:hidden"
                  >
                    {column.photos.map((photo, idx) => (
                      <button
                        key={`${column.id}-b-${photo.id}-${idx}`}
                        type="button"
                        tabIndex={-1}
                        aria-hidden="true"
                        onClick={() => openLightbox(photo.id, GALLERY_PHOTOS)}
                        className="relative block aspect-square w-full overflow-hidden rounded-[var(--radius-inner)] bg-paper-2 text-left shadow-[var(--shadow-card)] transition-transform duration-[var(--dur-short)] ease-[var(--ease-out)] hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                      >
                        <Image
                          src={photo.src}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 28vw, 46vw"
                          quality={90}
                          placeholder="blur"
                          className="object-cover"
                          style={{ objectPosition: photo.objectPosition }}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Band 2: Filterable Campus Archive + Accessible Native Dialog Lightbox */}
      <section className="bg-paper py-20 md:py-28">
        <div className="mms-container">
          <div className="flex flex-col justify-between gap-6 border-b border-rule pb-8 lg:flex-row lg:items-end">
            <div data-reveal="heading">
              <h2 className="font-display font-bold text-primary">
                Campus archive
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-ink-2">
                Select a campus area below and open any photograph for a full,
                untrimmed view.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter campus photographs by category"
              className="flex flex-wrap items-center gap-2.5"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`inline-flex min-h-11 items-center rounded-full px-4 py-2 text-sm font-semibold transition-[background-color,border-color,color] duration-[var(--dur-short)] ease-[var(--ease-out)] motion-reduce:transition-none ${
                      isActive
                        ? "bg-accent text-accent-ink shadow-[var(--shadow-card)]"
                        : "border border-rule bg-surface text-ink-2 hover:border-primary/50 hover:bg-paper-2 hover:text-primary"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-6 text-sm font-semibold text-muted" aria-live="polite">
            Showing {filteredPhotos.length} of {GALLERY_PHOTOS.length} campus
            photographs
          </p>

          <div className={archiveGridClass}>
            {filteredPhotos.map((photo) => {
              const category = getPhotoCategory(photo);
              return (
                <button
                  key={photo.id}
                  type="button"
                  data-reveal="card"
                  onClick={() => openLightbox(photo.id, filteredPhotos)}
                  aria-label={`View larger photograph: ${photo.caption}`}
                  className="group flex h-full w-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-surface text-left shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-[var(--dur-short)] ease-[var(--ease-out)] hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <span className="relative block aspect-square w-full overflow-hidden bg-paper-2">
                    <span
                      data-reveal="image"
                      className="relative block h-full w-full"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                        quality={90}
                        placeholder="blur"
                        className="object-cover"
                        style={{ objectPosition: photo.objectPosition }}
                      />
                    </span>
                  </span>

                  <span className="flex flex-1 flex-col justify-between gap-4 p-6">
                    <span className="block">
                      <span className="inline-block rounded-full bg-paper-2 px-3 py-1 text-xs font-semibold text-primary">
                        {category}
                      </span>
                      <span className="mt-3 block font-display text-xl font-bold leading-snug text-primary transition-colors duration-[var(--dur-short)] group-hover:text-accent-text motion-reduce:transition-none">
                        {photo.caption}
                      </span>
                    </span>

                    <span className="inline-flex items-center gap-2 border-t border-rule/70 pt-4 text-sm font-semibold text-primary">
                      <Expand className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Open full view</span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        aria-modal="true"
        aria-label={
          activePhoto ? activePhoto.caption : "Campus photograph viewer"
        }
        onClose={() => setActiveIndex(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeLightbox();
          }
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            showPrev();
          } else if (e.key === "ArrowRight") {
            e.preventDefault();
            showNext();
          }
        }}
        className="m-auto max-h-[92dvh] w-[min(94vw,1040px)] overflow-hidden rounded-[var(--radius-card)] bg-surface p-0 text-ink shadow-[var(--shadow-elevated)] backdrop:bg-primary-deep/85 backdrop:backdrop-blur-sm"
      >
        {activePhoto ? (
          <div className="flex max-h-[92dvh] flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-rule px-5 py-4 sm:px-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
                  {getPhotoCategory(activePhoto)}
                </span>
                <span className="text-sm font-semibold text-muted">
                  {(activeIndex ?? 0) + 1} of {lightboxPhotos.length}
                </span>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photograph viewer"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-rule bg-paper text-ink transition-colors duration-[var(--dur-short)] hover:border-primary hover:bg-primary-soft hover:text-primary motion-reduce:transition-none"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative h-[52dvh] min-h-[260px] w-full bg-paper-2 sm:h-[62dvh]">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="(min-width: 1024px) 980px, 94vw"
                quality={92}
                placeholder="blur"
                className="object-contain p-2 sm:p-4"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-rule bg-surface px-5 py-4 sm:flex-row sm:items-center sm:px-6 sm:py-5">
              <div className="min-w-0">
                <p className="font-display text-lg font-bold text-primary sm:text-xl">
                  {activePhoto.caption}
                </p>
                <p className="mt-1 text-sm text-ink-2">{activePhoto.alt}</p>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photograph"
                  className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full border border-rule bg-paper px-4 py-2 text-sm font-semibold text-primary transition-colors duration-[var(--dur-short)] hover:border-primary hover:bg-primary-soft motion-reduce:transition-none"
                >
                  <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photograph"
                  className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full border border-rule bg-paper px-4 py-2 text-sm font-semibold text-primary transition-colors duration-[var(--dur-short)] hover:border-primary hover:bg-primary-soft motion-reduce:transition-none"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
