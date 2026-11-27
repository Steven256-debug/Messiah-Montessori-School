import Hero from "@/components/Hero";
import { FadeIn } from "@/components/ui/FadeIn";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Admissions | Messiah Montessori School",
  },
  description:
    "Learn about the enrollment journey at Messiah Montessori School in Manso-Antoakrom, from scheduling a tour to submitting an application.",
};

const ENROLLMENT_STEPS = [
  {
    number: "01",
    title: "Observation & Tour",
    description:
      "The Montessori method must be seen to be understood. We require all prospective parents to visit the school, observe a working classroom through our specialized viewing areas, and meet with our Head of School.",
  },
  {
    number: "02",
    title: "Application Submission",
    description:
      "Following your tour, if you feel a strong alignment with our philosophy, you may submit a formal application along with the required records and the non-refundable application fee.",
  },
  {
    number: "03",
    title: "Child Visit & Interview",
    description:
      "For older children, we schedule a brief, low-pressure visit to the classroom. This allows the guide to assess readiness and ensures the child feels comfortable in the environment. Parents will concurrently have a final interview.",
  },
] as const;

export default function Admissions() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero
        eyebrow="Admissions Open • Day & Boarding"
        title="Admissions"
        subtitle="A thoughtful process for welcoming families into our community."
        imageUrl="/gallery/school_fountain_1.jpg"
        imageAlt="Students by the campus fountain at Messiah Montessori School"
      />

      {/* Enrollment Journey Split */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <FadeIn className="lg:sticky lg:top-28 lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Step by Step
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-primary sm:text-4xl">
              The Enrollment Journey
            </h2>
            <p className="mt-4 text-base leading-relaxed text-foreground/75 font-light sm:text-lg">
              Choosing the right educational environment for your child is a
              profound decision. Our admissions process is designed not as a
              test, but as a mutual exploration to ensure Messiah Montessori
              aligns with your family&apos;s values and your child&apos;s needs.
            </p>

            <div className="mt-8 aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-md">
              <img
                src="/gallery/school_mural_2.jpg"
                alt="Students gathered beside the school mural"
                className="w-full h-full object-cover"
              />
            </div>
          </FadeIn>

          <div className="lg:col-span-7">
            <ol className="space-y-6">
              {ENROLLMENT_STEPS.map((step, idx) => (
                <FadeIn key={step.number} delay={idx * 0.08}>
                  <li className="glass-surface grid grid-cols-1 gap-4 rounded-3xl p-7 sm:grid-cols-[4.5rem_1fr] sm:gap-6 sm:p-9 hover:-translate-y-0.5 transition-transform duration-300">
                    <span className="font-serif text-3xl font-bold text-accent sm:text-4xl">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-primary">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-foreground/75 font-light">
                        {step.description}
                      </p>
                    </div>
                  </li>
                </FadeIn>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Begin the Process CTA Band */}
      <section className="bg-white border-t border-stone-200/80 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="font-serif text-3xl font-bold text-primary sm:text-4xl">
              Begin the Process
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-foreground/75 font-light sm:text-lg">
              Admissions are open for Creche, Nursery, Primary, and Junior High
              with Day and Boarding options in Manso-Antoakrom.
            </p>
          </div>

          <div className="lg:col-span-4 lg:justify-self-end">
            <Link
              href="/contact#tour"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-white shadow-md hover:bg-primary/90 hover:-translate-y-0.5 transition-all"
            >
              <span>Schedule Your Observation</span>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
