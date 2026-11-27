import Hero from "@/components/Hero";
import { CAMPUS_MEDIA } from "@/lib/media";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Guides",
  description:
    "Meet the dedicated leadership and trained Montessori guides observing and serving students at Messiah Montessori School.",
};

interface GuideProfile {
  monogram: string;
  name: string;
  role: string;
  credentials: string;
  bio: string;
  badgeTone: "deep" | "primary" | "soft";
}

const GUIDE_PROFILES: GuideProfile[] = [
  {
    monogram: "MM",
    name: "Mr. Maxwell",
    role: "Principal",
    credentials: "B.Ed, Montessori Diploma",
    bio: "Mr. Maxwell brings years of dedicated experience in early childhood education. He is passionate about upholding the authentic Montessori method and ensuring a nurturing environment for every child.",
    badgeTone: "deep",
  },
  {
    monogram: "AA",
    name: "Mrs. Anna Amoafo",
    role: "Principal",
    credentials: "AMI Primary Diploma",
    bio: "With a calm demeanor and deep respect for the child’s natural pace, Mrs. Amoafo ensures the classroom is a haven for deep concentration and joyful learning.",
    badgeTone: "primary",
  },
  {
    monogram: "EC",
    name: "Early Childhood Lead Guide",
    role: "Creche & Nursery",
    credentials: "Early Childhood Diploma",
    bio: "Specializing in language acquisition and motor development, our Early Childhood Guide is deeply passionate about partnering with parents to lay a strong educational foundation.",
    badgeTone: "soft",
  },
];

const BADGE_CLASSES: Record<GuideProfile["badgeTone"], string> = {
  deep: "bg-primary-deep text-accent",
  primary: "bg-primary text-primary-ink",
  soft: "bg-primary-soft text-primary",
};

export default function Staff() {
  return (
    <div className="flex flex-col">
      <Hero
        title="Our Guides"
        subtitle="Highly trained professionals dedicated to observing and serving your child."
        image={CAMPUS_MEDIA.campusWalk.src}
        imageAlt={CAMPUS_MEDIA.campusWalk.alt}
        objectPosition={CAMPUS_MEDIA.campusWalk.objectPosition}
      />

      {/* Philosophy of the Guide */}
      <section className="border-b border-rule bg-paper py-20 md:py-28">
        <div className="mms-container grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-5" data-reveal="heading">
            <h2 className="font-display font-bold text-primary">
              Prepared to observe, guide, and encourage
            </h2>
          </div>

          <div className="min-w-0 lg:col-span-7" data-reveal="text">
            <p className="lead text-ink-2">
              In a Montessori environment, the teacher is known as a
              “Guide”. Their role is not to impart knowledge from the front of
              the room, but rather to meticulously prepare the environment,
              keenly observe each child, and connect them with the right
              materials at the exact right moment in their development.
            </p>
            <div className="mt-6 flex flex-wrap gap-6 text-sm font-semibold text-primary">
              <Link
                href="/method"
                className="inline-flex items-center gap-2 underline decoration-accent decoration-2 underline-offset-4 transition-colors duration-[var(--dur-short)] hover:text-accent-text motion-reduce:transition-none"
              >
                <span>Explore the Montessori Method</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                href="/programs"
                className="inline-flex items-center gap-2 underline decoration-rule decoration-2 underline-offset-4 transition-colors duration-[var(--dur-short)] hover:decoration-accent hover:text-accent-text motion-reduce:transition-none"
              >
                <span>View academic levels</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Lead Guides */}
      <section className="border-b border-rule bg-paper-2 py-20 md:py-28">
        <div className="mms-container">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2
              data-reveal="heading"
              className="font-display font-bold text-primary"
            >
              Leadership &amp; Classroom Guides
            </h2>
            <p data-reveal="text" className="max-w-md text-base text-ink-2">
              Supported by more than 25 educators across Creche, Nursery,
              Primary, and Junior High School.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {GUIDE_PROFILES.map((member) => (
              <article
                key={member.name}
                data-reveal="card"
                className="flex flex-col rounded-[var(--radius-card)] bg-surface p-8 shadow-[var(--shadow-card)]"
              >
                <div className="flex items-center gap-4">
                  <div
                    aria-hidden="true"
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl font-display text-xl font-bold ${BADGE_CLASSES[member.badgeTone]}`}
                  >
                    {member.monogram}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-accent-text">
                      {member.role}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-primary">
                      {member.name}
                    </h3>
                  </div>
                </div>

                <div className="mt-6 border-t border-rule/80 pt-5">
                  <p className="text-sm font-semibold text-muted">
                    {member.credentials}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-ink-2">
                    {member.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Visit CTA */}
      <section className="bg-paper py-20 md:py-24">
        <div className="mms-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8" data-reveal="heading">
            <h2 className="font-display font-bold text-primary">
              Meet our guides during a campus visit
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-2 sm:text-lg">
              Schedule an observation in Manso-Antoakrom to speak with our
              principals and see our guides working alongside students.
            </p>
          </div>
          <div
            className="lg:col-span-4 lg:justify-self-end"
            data-reveal="button"
          >
            <Link
              href="/contact#tour"
              className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-7 py-3 text-base font-semibold text-accent-ink shadow-[var(--shadow-card)] transition-[background-color,transform] duration-[var(--dur-short)] ease-[var(--ease-out)] hover:-translate-y-0.5 hover:bg-accent-hover motion-reduce:transition-none"
            >
              <span>Schedule a Visit</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
