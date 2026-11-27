import Hero from "@/components/Hero";
import { FadeIn } from "@/components/ui/FadeIn";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Montessori Method",
  description:
    "Discover the scientifically grounded approach that values the human spirit and the development of the whole child.",
};

const PRINCIPLES = [
  {
    number: "01",
    title: "The Prepared Environment",
    desc: "Classrooms are carefully organized to encourage exploration, order, and independent learning. Everything is child-sized and accessible.",
  },
  {
    number: "02",
    title: "Self-Directed Activity",
    desc: "Children choose their work from a range of developmentally appropriate activities, fostering intrinsic motivation rather than relying on rewards.",
  },
  {
    number: "03",
    title: "Hands-on Learning",
    desc: "Specially designed materials help children learn complex concepts, from mathematics to grammar, through concrete, tactile experience.",
  },
  {
    number: "04",
    title: "Mixed Age Classrooms",
    desc: "Children learn from each other. Older children develop leadership skills, while younger ones observe and emulate their peers.",
  },
  {
    number: "05",
    title: "The Role of the Guide",
    desc: "Teachers observe each child and provide individualized lessons based on their readiness and interests, intervening only when necessary.",
  },
];

const OUTCOME_HIGHLIGHTS = [
  {
    title: "Deep Independence",
    summary:
      "Taking initiative in daily work, choosing purposeful tasks, and caring for the classroom environment.",
  },
  {
    title: "Self-Discipline",
    summary:
      "Building calm internal order and the patience to concentrate on a chosen activity for extended periods.",
  },
  {
    title: "Executive Function",
    summary:
      "Planning multi-step work, correcting mistakes directly with concrete materials, and thinking independently.",
  },
  {
    title: "Social Grace",
    summary:
      "Practicing courtesy, mutual respect, and thoughtful compassion within a mixed-age community.",
  },
];

export default function MontessoriMethod() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero
        eyebrow="Educational Philosophy"
        title="The Montessori Method"
        subtitle="A scientifically grounded approach that values the human spirit and the development of the whole child."
        imageUrl="/gallery/school_classroom_3.jpg"
        imageAlt="Montessori prepared classroom"
      />

      {/* Beyond Rote Memorization */}
      <section className="border-b border-stone-200/80 py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <FadeIn className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Respecting the Child
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-primary sm:text-4xl">
              Beyond Rote Memorization
            </h2>
            <p className="mt-6 text-lg sm:text-xl leading-relaxed text-foreground/85 font-light">
              Developed by Dr. Maria Montessori over a century ago, this method
              is based on profound scientific observations of children from birth
              to adulthood. It is an approach that respects the child&apos;s
              natural psychological and physical development.
            </p>
            <p className="mt-5 text-base leading-relaxed text-foreground/75 font-light sm:text-lg">
              In a traditional model, the teacher is the active giver of
              information, and the child is the passive receiver. In Montessori,
              the child is the active learner, and the guide facilitates that
              learning by preparing the environment.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-stone-200 pt-8 sm:grid-cols-2">
              <div className="glass-surface-subtle rounded-2xl p-6">
                <h3 className="font-serif text-xl font-bold text-stone-600">
                  Traditional Model
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-foreground/70 font-light">
                  Information flows from the front of the room, asking every
                  student to absorb the same lesson at the same pace.
                </p>
              </div>
              <div className="glass-surface rounded-2xl bg-primary/5 p-6">
                <h3 className="font-serif text-xl font-bold text-primary">
                  Montessori Classroom
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-foreground/80 font-light">
                  The child engages directly with prepared materials while
                  attentive guides observe readiness and introduce timely lessons.
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.12} className="lg:col-span-5">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-md">
              <img
                src="/gallery/school_fountain_side_5.jpg"
                alt="Students walking across the Messiah Montessori campus"
                className="w-full h-full object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Core Principles */}
      <section className="bg-white border-b border-stone-200/80 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <FadeIn className="lg:sticky lg:top-28 lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Foundations
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-primary sm:text-4xl">
              Core Principles
            </h2>
            <p className="mt-4 text-base leading-relaxed text-foreground/75 font-light sm:text-lg">
              Five foundational principles shape daily work across Creche,
              Nursery, Primary, and Junior High classrooms in Manso-Antoakrom.
            </p>
            <div className="mt-8 aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-md">
              <img
                src="/gallery/school_group_4.jpg"
                alt="Mixed-age student community at Messiah Montessori School"
                className="w-full h-full object-cover object-[center_25%]"
              />
            </div>
          </FadeIn>

          <div className="lg:col-span-7">
            <ol className="space-y-5">
              {PRINCIPLES.map((item, idx) => (
                <FadeIn key={item.number} delay={idx * 0.06}>
                  <li className="glass-surface flex items-start gap-5 rounded-3xl p-6 sm:p-7 hover:-translate-y-0.5 transition-all duration-300">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-stone-200 bg-white font-serif text-lg font-bold text-accent shadow-xs">
                      {item.number}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-base leading-relaxed text-foreground/75 font-light">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                </FadeIn>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* The Outcomes */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <FadeIn className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Lasting Growth
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-primary sm:text-4xl">
              The Outcomes
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-foreground/80 font-light">
              Montessori education fosters deep independence, profound
              self-discipline, and a genuine love of learning. Students develop
              strong executive function skills, social grace, and the ability to
              focus and concentrate on tasks for extended periods. They are
              prepared to become proactive, compassionate members of their
              communities.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-semibold text-primary">
              <Link
                href="/programs"
                className="inline-flex items-center gap-2 hover:text-accent transition-colors"
              >
                <span>Explore academic levels</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
              <Link
                href="/our-story"
                className="inline-flex items-center gap-2 hover:text-accent transition-colors"
              >
                <span>Read our story</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
            {OUTCOME_HIGHLIGHTS.map((item, idx) => (
              <FadeIn key={item.title} delay={idx * 0.07}>
                <div className="glass-surface h-full rounded-3xl p-6 hover:-translate-y-0.5 transition-transform duration-300">
                  <h3 className="font-serif text-xl font-bold text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-foreground/75 font-light">
                    {item.summary}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Observe CTA */}
      <section className="bg-primary py-16 md:py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl font-bold sm:text-4xl">
              See the Montessori Method in action
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-stone-200/90 font-light sm:text-lg">
              Visit our Manso-Antoakrom campus to observe our prepared
              classrooms, meet our guides, and learn how enrollment works.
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
