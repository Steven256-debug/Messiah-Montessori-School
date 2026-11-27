import Hero from "@/components/Hero";
import { FadeIn } from "@/components/ui/FadeIn";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Learn about our vision, mission, and commitment to empowering learners to discover their God-given talents.",
};

const CORE_VALUES = [
  {
    number: "01",
    title: "Mutual Respect",
    description: "Valuing each individual in our community.",
  },
  {
    number: "02",
    title: "Teamwork & Collaboration",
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
    <div className="flex flex-col min-h-screen">
      <Hero
        eyebrow="Messiah Montessori School • Nyame mma"
        title="Who We Are"
        subtitle="Building a calm, faith-grounded Montessori community in Manso-Antoakrom."
        imageUrl="/gallery/school_mural_2.jpg"
        imageAlt="Students standing beside the campus mural"
      />

      {/* Vision & Mission Editorial Split */}
      <section className="border-b border-stone-200/80 py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <FadeIn className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Guiding Purpose
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-primary sm:text-4xl">
              Our Vision
            </h2>
            <blockquote className="mt-6 border-l-4 border-accent pl-6">
              <p className="font-serif text-2xl leading-snug font-medium italic text-primary sm:text-[1.7rem]">
                &ldquo;To empower learners to discover their God-given talents
                and fulfill them.&rdquo;
              </p>
            </blockquote>
            <p className="mt-5 text-sm font-medium text-stone-500">
              Guiding philosophy across every classroom at Messiah Montessori
              School
            </p>
          </FadeIn>

          <FadeIn
            delay={0.12}
            className="border-t border-stone-200 pt-10 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-14"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Daily Mandate
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-primary sm:text-4xl">
              Our Mission
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-foreground/80 font-light sm:text-xl">
              To train and develop learners to gain knowledge, moral values and
              God fearing in order to discover and fulfill their purpose in the
              global world without perception of limit.
            </p>

            <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-stone-200 pt-8 sm:grid-cols-3">
              {SCHOOL_FACTS.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 font-serif text-lg font-bold text-primary">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </div>
      </section>

      {/* Courtyard Feature */}
      <section className="bg-white border-b border-stone-200/80 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <FadeIn className="lg:col-span-8">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-3xl shadow-md">
              <img
                src="/gallery/school_fountain_new.jpg"
                alt="Sunlit campus courtyard fountain at Messiah Montessori School"
                className="w-full h-full object-cover"
              />
            </div>
          </FadeIn>
          <FadeIn delay={0.12} className="lg:col-span-4">
            <div className="rounded-3xl border border-stone-200/80 bg-[#fafaf7] p-7 sm:p-8 shadow-sm">
              <h2 className="font-serif text-2xl font-bold text-primary sm:text-[1.75rem]">
                A community called &ldquo;Nyame mma&rdquo;
              </h2>
              <p className="mt-3 text-base leading-relaxed text-foreground/75 font-light">
                Rooted in Manso-Antoakrom, our campus brings together children
                from nearby communities in a calm, orderly setting where
                character and curiosity grow side by side.
              </p>
              <div className="mt-6 border-t border-stone-200 pt-5">
                <Link
                  href="/programs"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors"
                >
                  <span>Explore our academic programs</span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="mb-12 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <FadeIn className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              What Shapes Us
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-primary sm:text-4xl">
              Our Core Values
            </h2>
          </FadeIn>
          <FadeIn delay={0.1} className="lg:col-span-6">
            <p className="text-base leading-relaxed text-foreground/75 font-light sm:text-lg">
              Four core values guide how students, guides, and families work
              together inside every classroom and across our grounds.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {CORE_VALUES.map((value, idx) => (
            <FadeIn key={value.title} delay={idx * 0.08}>
              <div className="h-full rounded-3xl border border-stone-200/80 bg-white p-8 shadow-sm hover:border-primary/30 transition-colors">
                <span className="font-serif text-2xl font-bold text-accent">
                  {value.number}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-bold text-primary">
                  {value.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-foreground/75 font-light">
                  {value.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Our Commitment */}
      <section className="bg-white border-t border-stone-200/80 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <FadeIn className="lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-md">
              <img
                src="/gallery/school_group_4.jpg"
                alt="Messiah Montessori School students on campus"
                className="w-full h-full object-cover object-[center_25%]"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.12} className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Manso-Antoakrom Campus
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-primary sm:text-4xl">
              Our Commitment
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-foreground/80 font-light">
              Located in the heart of Manso-Antoakrom, Messiah Montessori School
              is a Co-Educational institution offering both Day and Boarding
              options. We provide a highly conducive learning environment guided
              by highly qualified and experienced teachers.
            </p>
            <p className="mt-4 text-base leading-relaxed text-foreground/75 font-light">
              Across Creche, Nursery, Primary, and JHS, students learn in
              well-equipped classrooms with access to a computer lab, a swimming
              pool, a spacious play field, and reliable school bus transport.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-semibold text-primary">
              <Link
                href="/method"
                className="inline-flex items-center gap-2 hover:text-accent transition-colors"
              >
                <span>Discover the Montessori method</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 hover:text-accent transition-colors"
              >
                <span>Review admissions steps</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Visit Campus CTA Band */}
      <section className="bg-primary py-16 md:py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl font-bold sm:text-4xl">
              Walk our campus in Manso-Antoakrom
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-stone-200/90 font-light sm:text-lg">
              Meet our teachers, observe our prepared classrooms in session, and
              find the right stage for your child.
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
              href="/programs"
              className="inline-flex items-center justify-center rounded-full border border-white/35 px-6 py-3.5 text-base font-medium text-white hover:border-accent hover:text-accent transition-colors"
            >
              Explore Programs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
