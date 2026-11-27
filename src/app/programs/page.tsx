import Hero from "@/components/Hero";
import { ProgramStages } from "@/components/programs/ProgramStages";
import { FadeIn } from "@/components/ui/FadeIn";
import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2, Music, Waves } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Programs & Facilities | Messiah Montessori School",
  },
  description:
    "Explore our Montessori programs spanning Creche, Nursery, Primary, and JHS, along with specialized lessons and campus facilities in Manso-Antoakrom.",
};

const SPECIALIZED_LESSONS = [
  {
    title: "Music Lessons",
    description:
      "Fostering creativity and rhythm through guided vocal practice, percussion, and collaborative listening.",
    icon: Music,
  },
  {
    title: "Abacus Lessons",
    description:
      "Enhancing mental mathematics and focus through structured bead manipulation and speed calculation.",
    icon: Calculator,
  },
  {
    title: "Swimming Lessons",
    description:
      "Physical fitness and water safety practiced under attentive supervision in our on-campus pool.",
    icon: Waves,
  },
] as const;

const CAMPUS_FEATURES = [
  "Day and Boarding available",
  "Co-Educational environment",
  "Highly qualified and experienced teachers",
  "Conducive learning environments",
  "Well-equipped classrooms",
  "Well-equipped computer lab",
  "Spacious play field",
  "Bus service available",
] as const;

export default function Programs() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero
        eyebrow="Creche • Nursery • Primary • JHS"
        title="Our Programs & Facilities"
        subtitle="Admissions are currently in progress for all levels, with Day and Boarding options in Manso-Antoakrom."
        imageUrl="/gallery/school_classroom_3.jpg"
        imageAlt="Messiah Montessori School prepared classroom"
      />

      {/* Academic Levels */}
      <section className="border-b border-stone-200/80 py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="mb-12 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
          <FadeIn className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Prepared Stages
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-primary sm:text-4xl">
              Academic Levels
            </h2>
          </FadeIn>
          <FadeIn delay={0.1} className="lg:col-span-6 lg:justify-self-end">
            <p className="max-w-xl text-base leading-relaxed text-foreground/75 font-light sm:text-lg">
              We offer comprehensive education across four prepared developmental
              stages from early infancy through Junior High School.
            </p>
          </FadeIn>
        </div>

        <ProgramStages />
      </section>

      {/* Specialized Lessons */}
      <section className="bg-white border-b border-stone-200/80 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
            <FadeIn className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                Co-Curricular Enrichment
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-primary sm:text-4xl">
                Specialized Lessons
              </h2>
            </FadeIn>
            <FadeIn delay={0.1} className="lg:col-span-6 lg:justify-self-end">
              <p className="max-w-xl text-base leading-relaxed text-foreground/75 font-light sm:text-lg">
                Practical weekly enrichment woven into campus life to build rhythm,
                mental agility, and water confidence.
              </p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {SPECIALIZED_LESSONS.map((lesson, idx) => {
              const Icon = lesson.icon;
              return (
                <FadeIn key={lesson.title} delay={idx * 0.08}>
                  <article className="h-full flex flex-col rounded-3xl border border-stone-200/80 bg-[#fafaf7] p-7 sm:p-8 shadow-sm hover:border-primary/30 transition-colors">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-accent/15 text-accent">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-2xl font-bold text-primary">
                      {lesson.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-foreground/75 font-light">
                      {lesson.description}
                    </p>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Campus Facilities & Features */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <FadeIn className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Campus Amenities
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-primary sm:text-4xl">
              Our Facilities &amp; Features
            </h2>
            <p className="mt-4 text-base leading-relaxed text-foreground/75 font-light sm:text-lg">
              Purpose-built classrooms, recreation grounds, and school transport
              supporting families across Manso-Antoakrom and surrounding towns.
            </p>

            <ul className="mt-8 divide-y divide-stone-200 border-y border-stone-200">
              {CAMPUS_FEATURES.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-3.5 py-3.5 text-base text-foreground/80 font-light"
                >
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </FadeIn>

          <div className="space-y-8 lg:col-span-7">
            <FadeIn delay={0.1}>
              <figure className="overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-md">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src="/gallery/swimming_pool.jpg"
                    alt="On-campus swimming pool facility"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-6 py-4 text-sm text-stone-600 font-medium">
                  Supervised swimming facility supporting physical fitness and water safety
                </figcaption>
              </figure>
            </FadeIn>
            <FadeIn delay={0.18}>
              <figure className="overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-md">
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src="/gallery/school_bus_new.jpg"
                    alt="Messiah Montessori School bus fleet"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-6 py-4 text-sm text-stone-600 font-medium">
                  Dedicated school bus service connecting families across surrounding communities
                </figcaption>
              </figure>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Visit CTA Band */}
      <section className="bg-primary py-16 md:py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl font-bold sm:text-4xl">
              Visit our prepared classrooms in person
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-stone-200/90 font-light sm:text-lg">
              Meet our guides in Manso-Antoakrom, observe a classroom in session,
              and learn how each stage supports your child.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
            <Link
              href="/contact#tour"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-semibold text-primary shadow-md hover:bg-white transition-all"
            >
              <span>Book a Campus Tour</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
            <Link
              href="/admissions"
              className="inline-flex items-center justify-center rounded-full border border-white/35 px-6 py-3.5 text-base font-medium text-white hover:border-accent hover:text-accent transition-colors"
            >
              Admissions Process
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
