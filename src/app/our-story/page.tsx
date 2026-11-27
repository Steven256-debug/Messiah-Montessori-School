import Hero from "@/components/Hero";
import { ScrollImage } from "@/components/ui/ScrollImage";
import { CAMPUS_MEDIA } from "@/lib/media";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Learn about our vision, mission, and commitment to guiding learners in Manso-Antoakrom to discover their God-given talents.",
};

const CORE_VALUES = [
  {
    number: "01",
    title: "Mutual respect",
    description: "Valuing each individual in our community.",
  },
  {
    number: "02",
    title: "Team work & Collaboration",
    description: "Working together to achieve common goals.",
  },
  {
    number: "03",
    title: "Creativity",
    description: "Encouraging innovative thinking and expression.",
  },
  {
    number: "04",
    title: "Excellence",
    description: "Striving for the highest standards in all endeavors.",
  },
];

const SCHOOL_FACTS = [
  { label: "Location", value: "Manso-Antoakrom, Ashanti Region" },
  { label: "Care Options", value: "Day and Boarding" },
  { label: "Levels", value: "Creche, Nursery, Primary, and JHS" },
];

export default function OurStory() {
  return (
    <div className="flex flex-col">
      <Hero
        title="Who We Are"
        subtitle="Messiah Montessori School, Nyame mma, serving Manso-Antoakrom."
        image={CAMPUS_MEDIA.mural.src}
        imageAlt={CAMPUS_MEDIA.mural.alt}
        objectPosition={CAMPUS_MEDIA.mural.objectPosition}
      />

      {/* Vision & Mission Editorial Split */}
      <section className="border-b border-rule bg-paper py-20 md:py-28">
        <div className="mms-container">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="min-w-0 lg:col-span-5">
              <h2
                data-reveal="heading"
                className="font-display font-bold text-primary"
              >
                Vision of Messiah Montessori
              </h2>
              <blockquote
                data-reveal="text"
                className="mt-6 border-l-4 border-accent pl-6"
              >
                <p className="font-display text-2xl font-semibold italic leading-snug text-primary sm:text-[1.75rem]">
                  “To empower learners to discover their God-given talents and
                  fulfill them.”
                </p>
              </blockquote>
              <p
                data-reveal="text"
                className="mt-5 text-sm font-semibold text-muted"
              >
                Guiding philosophy across every classroom at Messiah Montessori
                School
              </p>
            </div>

            <div className="min-w-0 border-t border-rule pt-10 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-14">
              <h2
                data-reveal="heading"
                className="font-display font-bold text-primary"
              >
                Mission in Manso-Antoakrom
              </h2>
              <p
                data-reveal="text"
                className="mt-5 text-lg leading-relaxed text-ink-2 sm:text-xl"
              >
                To train and develop learners to gain knowledge, moral values
                and God fearing in order to discover and fulfill their purpose
                in the global world without perception of limit.
              </p>

              <dl
                data-reveal="card"
                className="mt-10 grid grid-cols-1 gap-6 border-t border-rule pt-8 sm:grid-cols-3"
              >
                {SCHOOL_FACTS.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-sm font-semibold text-muted">
                      {fact.label}
                    </dt>
                    <dd className="mt-1.5 font-display text-lg font-semibold text-primary">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Courtyard Panorama & School Identity */}
      <section className="border-b border-rule bg-paper-2 py-16 md:py-24">
        <div className="mms-container">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-8">
              <ScrollImage
                src={CAMPUS_MEDIA.fountainStudents.src}
                alt={CAMPUS_MEDIA.fountainStudents.alt}
                caption={CAMPUS_MEDIA.fountainStudents.caption}
                objectPosition={CAMPUS_MEDIA.fountainStudents.objectPosition}
                aspectClassName="aspect-[16/10]"
                sizes="(min-width: 1024px) 62vw, 100vw"
              />
            </div>
            <div className="min-w-0 lg:col-span-4">
              <div
                data-reveal="card"
                className="rounded-[var(--radius-card)] bg-surface p-7 shadow-[var(--shadow-card)] sm:p-8"
              >
                <h2 className="font-display font-bold text-primary">
                  A community called “Nyame mma”
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-2">
                  Rooted in Manso-Antoakrom, our campus brings together
                  children from nearby communities in a calm, orderly setting
                  where character and curiosity grow side by side.
                </p>
                <div className="mt-6 border-t border-rule pt-5">
                  <Link
                    href="/programs"
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-primary underline decoration-accent decoration-2 underline-offset-4 transition-colors duration-[var(--dur-short)] hover:text-accent-text motion-reduce:transition-none"
                  >
                    <span>Explore our academic programs</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 transition-transform duration-[var(--dur-short)] group-hover:translate-x-1 motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values - Hairline-Divided Editorial Grid */}
      <section className="border-b border-rule bg-paper py-20 md:py-28">
        <div className="mms-container">
          <div className="mb-12 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <h2
                data-reveal="heading"
                className="font-display font-bold text-primary"
              >
                Four Habits of Community
              </h2>
            </div>
            <div className="min-w-0 lg:col-span-6">
              <p
                data-reveal="text"
                className="text-base leading-relaxed text-ink-2 sm:text-lg"
              >
                Four core values guide how students, guides, and families work
                together inside every classroom and across our grounds.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 border-y border-rule md:grid-cols-2">
            {CORE_VALUES.map((value, idx) => (
              <div
                key={value.title}
                data-reveal="card"
                className={`py-8 md:py-10 ${idx < 2 ? "border-b border-rule" : ""
                  } ${idx === 2 ? "border-b border-rule md:border-b-0" : ""} ${idx % 2 === 0
                    ? "md:border-r md:border-rule md:pr-10"
                    : "md:pl-10"
                  }`}
              >
                <span className="num font-display text-2xl font-bold text-accent-text">
                  {value.number}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-primary">
                  {value.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-ink-2 sm:text-lg">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Commitment - Asymmetric Campus Split */}
      <section className="bg-paper-2 py-20 md:py-28">
        <div className="mms-container">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="min-w-0 lg:col-span-6">
              <ScrollImage
                src={CAMPUS_MEDIA.studentsCampus.src}
                alt={CAMPUS_MEDIA.studentsCampus.alt}
                caption={CAMPUS_MEDIA.studentsCampus.caption}
                objectPosition={CAMPUS_MEDIA.studentsCampus.objectPosition}
                aspectClassName="aspect-square"
                sizes="(min-width: 1024px) 46vw, 100vw"
              />
            </div>

            <div className="min-w-0 lg:col-span-6">
              <h2
                data-reveal="heading"
                className="font-display font-bold text-primary"
              >
                Day and Boarding Commitment
              </h2>
              <p
                data-reveal="text"
                className="mt-5 text-lg leading-relaxed text-ink-2"
              >
                Located in the heart of Manso-Antoakrom, Messiah Montessori
                School is a Co-Educational institution offering both Day and
                Boarding options. We provide a highly conducive learning
                environment guided by highly qualified and experienced teachers.
              </p>
              <p
                data-reveal="text"
                className="mt-4 text-base leading-relaxed text-ink-2"
              >
                Across Creche, Nursery, Primary, and JHS, students learn in
                well-equipped classrooms with access to a computer lab, a
                swimming pool, a spacious play field, and reliable school bus
                transport.
              </p>

              <div
                data-reveal="button"
                className="mt-8 flex flex-wrap items-center gap-6 text-sm font-semibold text-primary"
              >
                <Link
                  href="/method"
                  className="inline-flex items-center gap-2 underline decoration-accent decoration-2 underline-offset-4 transition-colors duration-[var(--dur-short)] hover:text-accent-text motion-reduce:transition-none"
                >
                  <span>Discover the Montessori method</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 underline decoration-rule decoration-2 underline-offset-4 transition-colors duration-[var(--dur-short)] hover:decoration-accent hover:text-accent-text motion-reduce:transition-none"
                >
                  <span>Review admissions steps</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visit Campus CTA Band */}
      <section
        data-surface="dark"
        className="border-t border-rule bg-primary py-20 text-primary-ink md:py-24"
      >
        <div className="mms-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7" data-reveal="heading">
            <h2 className="font-display font-bold text-primary-ink">
              Walk our campus in Manso-Antoakrom
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-ink/85 sm:text-lg">
              Meet our teachers, observe our prepared classrooms in session, and
              find the right stage for your child.
            </p>
          </div>
          <div
            className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end"
            data-reveal="button"
          >
            <Link
              href="/contact#tour"
              className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-7 py-3.5 text-base font-semibold text-accent-ink shadow-[var(--shadow-card)] transition-[background-color,transform] duration-[var(--dur-short)] ease-[var(--ease-out)] hover:-translate-y-0.5 hover:bg-accent-hover motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <span>Book a Campus Tour</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
            <Link
              href="/programs"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full border border-primary-ink/40 px-6 py-3.5 text-base font-semibold text-primary-ink transition-colors duration-[var(--dur-short)] hover:border-primary-ink hover:bg-primary-ink/15 motion-reduce:transition-none"
            >
              Explore Programs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
