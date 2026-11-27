import Hero from "@/components/Hero";
import { CampusGalleryClient } from "@/components/gallery/CampusGalleryClient";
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
    <div className="flex flex-col min-h-screen">
      <Hero
        eyebrow="Campus Photo Archive"
        title="Inside the Classroom"
        subtitle="A visual exploration of the prepared environment, sunlit courtyard, and the joy of self-directed work."
        imageUrl="/gallery/school_fountain_1.jpg"
        imageAlt="Students gathered by the campus courtyard fountain"
      />

      <CampusGalleryClient />

      <section className="bg-white border-t border-stone-200/80 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="font-serif text-3xl font-bold text-primary sm:text-4xl">
              Observe our campus in person
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-foreground/75 font-light sm:text-lg">
              Photographs show the spaces, yet nothing replaces watching a calm
              Montessori work cycle firsthand in Manso-Antoakrom.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 lg:col-span-4 lg:justify-self-end">
            <Link
              href="/contact#tour"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-semibold text-primary shadow-md hover:bg-primary hover:text-white transition-all"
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
