"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

type GalleryCategory =
  | "All"
  | "Campus & Courtyard"
  | "Classrooms"
  | "Facilities & Transport";

interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategory, "All">;
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "group-4",
    src: "/gallery/school_group_4.jpg",
    alt: "Students gathered together at Messiah Montessori School",
    caption: "Vibrant Student Community",
    category: "Campus & Courtyard",
  },
  {
    id: "classroom-3",
    src: "/gallery/school_classroom_3.jpg",
    alt: "Learners working inside a prepared Montessori classroom",
    caption: "Prepared Classroom Environment",
    category: "Classrooms",
  },
  {
    id: "mural-2",
    src: "/gallery/school_mural_2.jpg",
    alt: "Students standing beside the campus mural",
    caption: "Creative Campus Mural",
    category: "Classrooms",
  },
  {
    id: "fountain-1",
    src: "/gallery/school_fountain_1.jpg",
    alt: "Students gathered by the campus courtyard fountain",
    caption: "Courtyard Fountain Gathering",
    category: "Campus & Courtyard",
  },
  {
    id: "fountain-new",
    src: "/gallery/school_fountain_new.jpg",
    alt: "Sunlit view of the campus fountain and walkway",
    caption: "Sunlit Courtyard Grounds",
    category: "Campus & Courtyard",
  },
  {
    id: "fountain-side-5",
    src: "/gallery/school_fountain_side_5.jpg",
    alt: "Students walking near the campus fountain",
    caption: "Campus Courtyard Walk",
    category: "Campus & Courtyard",
  },
  {
    id: "pool-edited",
    src: "/gallery/school_pool_edited.jpg",
    alt: "On-campus swimming pool facility",
    caption: "On-Campus Swimming Pool",
    category: "Facilities & Transport",
  },
  {
    id: "swimming-pool",
    src: "/gallery/swimming_pool.jpg",
    alt: "Swimming facility prepared for supervised student lessons",
    caption: "Supervised Swim Sessions",
    category: "Facilities & Transport",
  },
  {
    id: "bus-new",
    src: "/gallery/school_bus_new.jpg",
    alt: "Messiah Montessori School bus fleet",
    caption: "Safe School Bus Transport",
    category: "Facilities & Transport",
  },
];

const CATEGORIES: GalleryCategory[] = [
  "All",
  "Campus & Courtyard",
  "Classrooms",
  "Facilities & Transport",
];

export function CampusGalleryClient() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === "All") return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  const activePhoto =
    activeIndex !== null ? filteredPhotos[activeIndex] ?? null : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  const openLightbox = (index: number) => setActiveIndex(index);
  const closeLightbox = () => setActiveIndex(null);

  const showPrev = () => {
    setActiveIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return prev;
      return (prev - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  };

  const showNext = () => {
    setActiveIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return prev;
      return (prev + 1) % filteredPhotos.length;
    });
  };

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <div className="flex flex-col justify-between gap-6 border-b border-stone-200/80 pb-8 lg:flex-row lg:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
            Campus Archive
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold text-primary sm:text-4xl">
            Life Across Our Campus
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-foreground/75 font-light">
            Filter by campus area and select any photograph to inspect it in full
            detail.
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
                onClick={() => {
                  setActiveCategory(category);
                  setActiveIndex(null);
                }}
                className={`inline-flex min-h-10 items-center rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-primary text-white shadow-md"
                    : "glass-surface-subtle text-foreground/75 hover:text-primary"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-6 text-sm font-medium text-stone-500" aria-live="polite">
        Showing {filteredPhotos.length} of {GALLERY_PHOTOS.length} campus
        photographs
      </p>

      <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filteredPhotos.map((photo, index) => (
          <motion.button
            key={photo.id}
            type="button"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
            onClick={() => openLightbox(index)}
            aria-label={`View larger photograph: ${photo.caption}`}
            className="glass-surface group flex h-full w-full flex-col overflow-hidden rounded-3xl text-left transition-shadow duration-300 hover:shadow-[0_20px_48px_rgba(44,94,67,0.12)]"
          >
            <span className="relative block aspect-[4/3] w-full overflow-hidden bg-stone-100">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </span>

            <span className="flex flex-1 flex-col justify-between gap-4 p-6">
              <span className="block">
                <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  {photo.category}
                </span>
                <span className="mt-3 block font-serif text-xl font-bold leading-snug text-primary transition-colors group-hover:text-accent">
                  {photo.caption}
                </span>
              </span>

              <span className="inline-flex items-center gap-2 border-t border-stone-200/60 pt-4 text-sm font-semibold text-primary">
                <Expand className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Open full view</span>
              </span>
            </span>
          </motion.button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-modal="true"
        aria-label={activePhoto ? activePhoto.caption : "Campus photograph viewer"}
        onClose={() => setActiveIndex(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeLightbox();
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
        className="m-auto max-h-[92dvh] w-[min(94vw,1000px)] overflow-hidden rounded-3xl border border-white/60 bg-white/85 backdrop-blur-2xl backdrop-saturate-150 p-0 text-foreground shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-md"
      >
        {activePhoto ? (
          <div className="flex max-h-[92dvh] flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-stone-200/70 px-5 py-4 sm:px-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  {activePhoto.category}
                </span>
                <span className="text-sm font-medium text-stone-500">
                  {(activeIndex ?? 0) + 1} of {filteredPhotos.length}
                </span>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photograph viewer"
                className="glass-surface-subtle grid h-10 w-10 shrink-0 place-items-center rounded-full text-foreground transition-colors hover:bg-primary hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative h-[52dvh] min-h-[260px] w-full bg-stone-900/5 sm:h-[62dvh]">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="(min-width: 1024px) 960px, 94vw"
                className="object-contain p-2 sm:p-4"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-stone-200/70 px-5 py-4 sm:flex-row sm:items-center sm:px-6 sm:py-5">
              <div className="min-w-0">
                <p className="font-serif text-lg font-bold text-primary sm:text-xl">
                  {activePhoto.caption}
                </p>
                <p className="mt-1 text-sm text-foreground/70">{activePhoto.alt}</p>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photograph"
                  className="glass-surface-subtle inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photograph"
                  className="glass-surface-subtle inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
