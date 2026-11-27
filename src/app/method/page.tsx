import Hero from "@/components/Hero";
import { ScrollImage } from "@/components/ui/ScrollImage";
import { CAMPUS_MEDIA } from "@/lib/media";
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
    <div className="flex flex-col">
      <Hero
        title="The Montessori Method"
        subtitle="A scientifically grounded approach that values the human spirit and the development of the whole child."
        image={CAMPUS_MEDIA.classroom.src}
        imageAlt={CAMPUS_MEDIA.classroom.alt}
        objectPosition={CAMPUS_MEDIA.classroom.objectPosition}
      />

      {/* Beyond Rote Memorization - Asymmetric Split */}
      <section className="border-b border-rule bg-paper py-20 md:py-28">
        <div className="mms-container">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="min-w-0 lg:col-span-7">
              <h2
                data-reveal="heading"
                className="font-display font-bold text-primary"
              >
                Beyond Rote Memorization
              </h2>
              <p
                data-reveal="text"
                className="lead mt-6 text-ink"
              >
                Developed by Dr. Maria Montessori over a century ago, this
                method is based on profound scientific observations of children
                from birth to adulthood. It is an approach that respects the
                child’s natural psychological and physical development.
              </p>
              <p
                data-reveal="text"
                className="mt-5 text-base leading-relaxed text-ink-2 sm:text-lg"
              >
                In a traditional model, the teacher is the active giver of
                information, and the child is the passive receiver. In
                Montessori, the child is the active learner, and the guide
                facilitates that learning by preparing the environment.
              </p>

              <div
                data-reveal="card"
                className="mt-10 grid grid-cols-1 gap-6 border-t border-rule pt-8 sm:grid-cols-2"
              >
                <div>
                  <h3 className="font-display text-xl font-bold text-ink-2">
                    Traditional Model
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-ink-2">
                    Information flows from the front of the room, asking every
                    student to absorb the same lesson at the same pace.
                  </p>
                </div>
                <div className="border-t border-rule pt-6 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
                  <h3 className="font-display text-xl font-bold text-primary">
                    Montessori Classroom
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-ink-2">
                    The child engages directly with prepared materials while
                    attentive guides observe readiness and introduce timely
                    lessons.
                  </p>
                </div>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <ScrollImage
                src={CAMPUS_MEDIA.campusWalk.src}
                alt={CAMPUS_MEDIA.campusWalk.alt}
                caption={CAMPUS_MEDIA.campusWalk.caption}
                objectPosition={CAMPUS_MEDIA.campusWalk.objectPosition}
                aspectClassName="aspect-[4/3]"
                sizes="(min-width: 1024px) 38vw, 100vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Principles - Sticky Spine + Hairline-Divided Ledger */}
      <section className="border-b border-rule bg-paper-2 py-20 md:py-28">
        <div className="mms-container">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="min-w-0 lg:sticky lg:top-28 lg:col-span-5">
              <h2
                data-reveal="heading"
                className="font-display font-bold text-primary"
              >
                Five Montessori Classroom Principles
              </h2>
              <p
                data-reveal="text"
                className="mt-4 text-base leading-relaxed text-ink-2 sm:text-lg"
              >
                Five foundational principles shape daily work across Creche,
                Nursery, Primary, and Junior High classrooms at Manso-Antoakrom.
              </p>
              <div className="mt-8">
                <ScrollImage
                  src={CAMPUS_MEDIA.studentsCampus.src}
                  alt={CAMPUS_MEDIA.studentsCampus.alt}
                  caption="Older and younger students learning together across our mixed-age community"
                  objectPosition={CAMPUS_MEDIA.studentsCampus.objectPosition}
                  aspectClassName="aspect-square"
                  sizes="(min-width: 1024px) 36vw, 100vw"
                />
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <ol className="divide-y divide-rule border-y border-rule">
                {PRINCIPLES.map((item) => (
                  <li
                    key={item.number}
                    data-reveal="card"
                    className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:gap-6"
                  >
                    <div className="sm:col-span-2">
                      <span className="num inline-flex h-11 w-11 items-center justify-center rounded-full border border-rule bg-surface font-display text-lg font-bold text-accent-text">
                        {item.number}
                      </span>
                    </div>
                    <div className="sm:col-span-10">
                      <h3 className="font-display text-2xl font-bold text-primary">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-base leading-relaxed text-ink-2 sm:text-lg">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* The Outcomes */}
      <section className="bg-paper py-20 md:py-28">
        <div className="mms-container">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <h2
                data-reveal="heading"
                className="font-display font-bold text-primary"
              >
                Graduates Prepared for Community
              </h2>
              <p
                data-reveal="text"
                className="mt-5 text-lg leading-relaxed text-ink-2"
              >
                Montessori education fosters deep independence, profound
                self-discipline, and a genuine love of learning. Students
                develop strong executive function skills, social grace, and the
                ability to focus and concentrate on tasks for extended periods.
                They are prepared to become proactive, compassionate members of
                their communities.
              </p>

              <div
                data-reveal="button"
                className="mt-8 flex flex-wrap items-center gap-6 text-sm font-semibold text-primary"
              >
                <Link
                  href="/programs"
                  className="inline-flex items-center gap-2 underline decoration-accent decoration-2 underline-offset-4 transition-colors duration-[var(--dur-short)] hover:text-accent-text motion-reduce:transition-none"
                >
                  <span>Explore academic levels</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="/our-story"
                  className="inline-flex items-center gap-2 underline decoration-rule decoration-2 underline-offset-4 transition-colors duration-[var(--dur-short)] hover:decoration-accent hover:text-accent-text motion-reduce:transition-none"
                >
                  <span>Read our story</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="min-w-0 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
              {OUTCOME_HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  data-reveal="card"
                  className="rounded-[var(--radius-card)] bg-paper-2 p-6"
                >
                  <h3 className="font-display text-xl font-bold text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-ink-2">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Observe a Classroom CTA Band */}
      <section
        data-surface="dark"
        className="border-t border-rule bg-primary py-20 text-primary-ink md:py-24"
      >
        <div className="mms-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7" data-reveal="heading">
            <h2 className="font-display font-bold text-primary-ink">
              See the Montessori Method in action
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-ink/85 sm:text-lg">
              Visit our Manso-Antoakrom campus to observe our prepared
              classrooms, meet our guides, and learn how enrollment works.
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
              href="/admissions"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full border border-primary-ink/40 px-6 py-3.5 text-base font-semibold text-primary-ink transition-colors duration-[var(--dur-short)] hover:border-primary-ink hover:bg-primary-ink/15 motion-reduce:transition-none"
            >
              Admissions Process
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
