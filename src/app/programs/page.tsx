import Hero from "@/components/Hero";
import { ProgramStages } from "@/components/programs/ProgramStages";
import { ScrollImage } from "@/components/ui/ScrollImage";
import { CAMPUS_MEDIA } from "@/lib/media";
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
    <div className="flex flex-col">
      <Hero
        title="Our Programs & Facilities"
        subtitle="Admissions are currently in progress for all levels, with Day and Boarding options in Manso-Antoakrom."
        image={CAMPUS_MEDIA.classroom.src}
        imageAlt={CAMPUS_MEDIA.classroom.alt}
        objectPosition={CAMPUS_MEDIA.classroom.objectPosition}
      />

      {/* Academic Levels */}
      <section className="border-b border-rule bg-paper py-20 md:py-28">
        <div className="mms-container">
          <div className="mb-12 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6" data-reveal="heading">
              <h2 className="font-display font-bold text-primary">
                Academic Levels
              </h2>
            </div>
            <div className="lg:col-span-6 lg:justify-self-end" data-reveal="text">
              <p className="max-w-xl text-base leading-relaxed text-ink-2 sm:text-lg">
                We offer comprehensive education across four prepared developmental
                stages from early infancy through Junior High School.
              </p>
            </div>
          </div>

          <ProgramStages />
        </div>
      </section>

      {/* Specialized Lessons - Hairline-Divided Editorial Ledger */}
      <section className="border-b border-rule bg-paper-2 py-20 md:py-28">
        <div className="mms-container grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2
              data-reveal="heading"
              className="font-display font-bold text-primary"
            >
              Specialized Lessons
            </h2>
            <p
              data-reveal="text"
              className="mt-4 max-w-md text-base leading-relaxed text-ink-2 sm:text-lg"
            >
              Practical weekly enrichment woven into campus life to build rhythm,
              mental agility, and water confidence.
            </p>
          </div>

          <div className="lg:col-span-7">
            <ul className="divide-y divide-rule border-y border-rule">
              {SPECIALIZED_LESSONS.map((lesson) => {
                const Icon = lesson.icon;
                return (
                  <li
                    key={lesson.title}
                    data-reveal="card"
                    className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                  >
                    <div className="flex items-center gap-3 sm:col-span-5">
                      <Icon
                        className="h-5 w-5 shrink-0 text-accent-text"
                        aria-hidden="true"
                      />
                      <h3 className="font-display text-2xl font-bold text-primary">
                        {lesson.title}
                      </h3>
                    </div>
                    <p className="text-base leading-relaxed text-ink-2 sm:col-span-7">
                      {lesson.description}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Campus Facilities & Features */}
      <section className="bg-paper py-20 md:py-28">
        <div className="mms-container grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div data-reveal="heading">
              <h2 className="font-display font-bold text-primary">
                Our Facilities &amp; Features
              </h2>
            </div>
            <div data-reveal="text">
              <p className="mt-4 text-base leading-relaxed text-ink-2 sm:text-lg">
                Purpose-built classrooms, recreation grounds, and school transport
                supporting families across Manso-Antoakrom and surrounding towns.
              </p>
            </div>

            <ul className="mt-8 divide-y divide-rule border-y border-rule">
              {CAMPUS_FEATURES.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-3.5 py-3.5 text-base text-ink-2"
                >
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8 lg:col-span-7">
            <ScrollImage
              src={CAMPUS_MEDIA.pool.src}
              alt={CAMPUS_MEDIA.pool.alt}
              caption={CAMPUS_MEDIA.pool.caption}
              objectPosition={CAMPUS_MEDIA.pool.objectPosition}
              aspectClassName="aspect-[16/10]"
              sizes="(min-width: 1024px) 54vw, 100vw"
            />
            <ScrollImage
              src={CAMPUS_MEDIA.bus.src}
              alt={CAMPUS_MEDIA.bus.alt}
              caption={CAMPUS_MEDIA.bus.caption}
              objectPosition={CAMPUS_MEDIA.bus.objectPosition}
              aspectClassName="aspect-[4/3]"
              sizes="(min-width: 1024px) 54vw, 100vw"
            />
          </div>
        </div>
      </section>

      {/* Visit CTA Band */}
      <section
        data-surface="dark"
        className="border-t border-rule bg-primary py-20 text-primary-ink md:py-24"
      >
        <div className="mms-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8" data-reveal="heading">
            <h2 className="font-display font-bold text-primary-ink">
              Visit our prepared classrooms in person
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-ink/85 sm:text-lg">
              Meet our guides in Manso-Antoakrom, observe a classroom in session,
              and learn how each stage supports your child.
            </p>
          </div>
          <div
            className="flex flex-wrap items-center gap-4 lg:col-span-4 lg:justify-end"
            data-reveal="button"
          >
            <Link
              href="/contact#tour"
              className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-8 py-3.5 text-base font-semibold text-accent-ink shadow-[var(--shadow-card)] transition-[background-color,transform] duration-[var(--dur-short)] ease-[var(--ease-out)] hover:-translate-y-0.5 hover:bg-accent-hover motion-reduce:transition-none"
            >
              <span>Book a Campus Tour</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
            <Link
              href="/admissions"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full border border-primary-ink/40 px-6 py-3 text-base font-semibold text-primary-ink transition-colors duration-[var(--dur-short)] hover:border-primary-ink hover:bg-primary-ink/15 motion-reduce:transition-none"
            >
              Admissions Process
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
