import Hero from "@/components/Hero";
import { FadeIn } from "@/components/ui/FadeIn";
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
    bio: "With a calm demeanor and deep respect for the child's natural pace, Mrs. Amoafo ensures the classroom is a haven for deep concentration and joyful learning.",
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
  deep: "border-primary bg-primary text-accent",
  primary: "border-primary bg-primary text-white",
  soft: "border-primary/25 bg-primary/10 text-primary",
};

export default function Staff() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero
        eyebrow="Educators & Leadership"
        title="Our Guides"
        subtitle="Highly trained professionals dedicated to observing and serving your child."
        imageUrl="/gallery/school_group_4.jpg"
        imageAlt="Messiah Montessori School community"
      />

      {/* Philosophy of the Guide */}
      <section className="border-b border-stone-200/80 py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <FadeIn className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Our Approach
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-primary sm:text-4xl">
              Prepared to observe, guide, and encourage
            </h2>
          </FadeIn>

          <FadeIn delay={0.12} className="lg:col-span-7">
            <p className="text-lg sm:text-xl leading-relaxed text-foreground/80 font-light">
              In a Montessori environment, the teacher is known as a
              &ldquo;Guide&rdquo;. Their role is not to impart knowledge from the
              front of the room, but rather to meticulously prepare the
              environment, keenly observe each child, and connect them with the
              right materials at the exact right moment in their development.
            </p>
            <div className="mt-6 flex flex-wrap gap-6 text-sm font-semibold text-primary">
              <Link
                href="/method"
                className="inline-flex items-center gap-2 hover:text-accent transition-colors"
              >
                <span>Explore the Montessori Method</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                href="/programs"
                className="inline-flex items-center gap-2 hover:text-accent transition-colors"
              >
                <span>View academic levels</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Leadership & Lead Guides */}
      <section className="bg-white border-b border-stone-200/80 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <FadeIn>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                Faculty
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-primary sm:text-4xl">
                Leadership &amp; Classroom Guides
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="max-w-md text-base text-foreground/75 font-light">
                Supported by more than 25 educators across Creche, Nursery,
                Primary, and Junior High School.
              </p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {GUIDE_PROFILES.map((member, idx) => (
              <FadeIn key={member.name} delay={idx * 0.08}>
                <article className="h-full flex flex-col rounded-3xl border border-stone-200/80 bg-[#fafaf7] p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-lg">
                  <div className="flex items-center gap-4">
                    <div
                      aria-hidden="true"
                      className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border font-serif text-xl font-bold shadow-xs ${BADGE_CLASSES[member.badgeTone]}`}
                    >
                      {member.monogram}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wider text-accent">
                        {member.role}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-bold text-primary">
                        {member.name}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-stone-200 pt-5 flex-1">
                    <p className="text-sm font-semibold text-stone-500">
                      {member.credentials}
                    </p>
                    <p className="mt-3 text-base leading-relaxed text-foreground/75 font-light">
                      {member.bio}
                    </p>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Visit CTA */}
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 rounded-3xl bg-primary p-8 sm:p-12 text-white shadow-lg">
          <div className="lg:col-span-8">
            <h2 className="font-serif text-3xl font-bold sm:text-4xl">
              Meet our guides during a campus visit
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-stone-200/90 font-light sm:text-lg">
              Schedule an observation in Manso-Antoakrom to speak with our
              principals and see our guides working alongside students.
            </p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <Link
              href="/contact#tour"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-semibold text-primary shadow-md hover:bg-white transition-all"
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
