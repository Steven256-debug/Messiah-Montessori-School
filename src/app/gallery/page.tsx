import Hero from "@/components/Hero";
import { CampusGalleryClient } from "@/components/gallery/CampusGalleryClient";
import { CAMPUS_MEDIA } from "@/lib/media";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Campus Gallery",
  description:
    "A visual exploration of the prepared environments, sunlit courtyard, swimming pool, and daily campus life at Messiah Montessori School.",
};

export default function Gallery() {
  return (
    <div className="flex flex-col">
      <Hero
        title="Inside the Classroom"
        subtitle="A visual exploration of the prepared environment, sunlit courtyard, and the joy of self-directed work."
        image={CAMPUS_MEDIA.fountainStudents.src}
        imageAlt={CAMPUS_MEDIA.fountainStudents.alt}
        objectPosition={CAMPUS_MEDIA.fountainStudents.objectPosition}
      />

      <CampusGalleryClient />

      <section className="border-t border-rule bg-paper-2 py-20 md:py-24">
        <div className="mms-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8" data-reveal="heading">
            <h2 className="font-display font-bold text-primary">
              Observe our campus in person
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-2 sm:text-lg">
              Photographs show the spaces, yet nothing replaces watching a calm
              Montessori work cycle firsthand in Manso-Antoakrom.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-4 lg:col-span-4 lg:justify-self-end"
            data-reveal="button"
          >
            <Link
              href="/contact#tour"
              className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-7 py-3 text-base font-semibold text-accent-ink shadow-[var(--shadow-card)] transition-[background-color,transform] duration-[var(--dur-short)] ease-[var(--ease-out)] hover:-translate-y-0.5 hover:bg-accent-hover motion-reduce:transition-none"
            >
              <span>Book a Campus Tour</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
