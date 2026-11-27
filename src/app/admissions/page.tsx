import Hero from "@/components/Hero";
import { ScrollImage } from "@/components/ui/ScrollImage";
import { CAMPUS_MEDIA } from "@/lib/media";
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
    <div className="flex flex-col">
      <Hero
        title="Admissions"
        subtitle="A thoughtful process for welcoming families into our community."
        image={CAMPUS_MEDIA.fountainStudents.src}
        imageAlt={CAMPUS_MEDIA.fountainStudents.alt}
        objectPosition={CAMPUS_MEDIA.fountainStudents.objectPosition}
      />

      {/* Enrollment Journey Split */}
      <section className="bg-paper py-20 md:py-28">
        <div className="mms-container grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div data-reveal="heading">
              <h2 className="font-display font-bold text-primary">
                Three Steps into Manso-Antoakrom
              </h2>
            </div>
            <div data-reveal="text">
              <p className="mt-4 text-base leading-relaxed text-ink-2 sm:text-lg">
                Choosing the right educational environment for your child is a
                profound decision. Our admissions process is designed not as a
                test, but as a mutual exploration to ensure Messiah Montessori
                aligns with your family’s values and your child’s needs.
              </p>
            </div>

            <div className="mt-8">
              <ScrollImage
                src={CAMPUS_MEDIA.mural.src}
                alt={CAMPUS_MEDIA.mural.alt}
                caption={CAMPUS_MEDIA.mural.caption}
                objectPosition={CAMPUS_MEDIA.mural.objectPosition}
                aspectClassName="aspect-square"
                sizes="(min-width: 1024px) 38vw, 100vw"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="divide-y divide-rule border-y border-rule">
              {ENROLLMENT_STEPS.map((step) => (
                <li
                  key={step.number}
                  data-reveal="card"
                  className="grid grid-cols-1 gap-4 py-9 sm:grid-cols-[4.5rem_1fr] sm:gap-6"
                >
                  <span className="num font-display text-3xl font-bold text-accent-text sm:text-4xl">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-primary">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-ink-2">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Begin the Process CTA Band */}
      <section className="border-t border-rule bg-paper-2 py-20 md:py-24">
        <div className="mms-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8" data-reveal="heading">
            <h2 className="font-display font-bold text-primary">
              Schedule a Classroom Observation
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-2 sm:text-lg">
              Admissions are open for Creche, Nursery, Primary, and Junior High
              with Day and Boarding options in Manso-Antoakrom.
            </p>
          </div>

          <div className="lg:col-span-4 lg:justify-self-end" data-reveal="button">
            <Link
              href="/contact#tour"
              className="group inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-8 py-3.5 text-base font-semibold text-accent-ink shadow-[var(--shadow-card)] transition-[background-color,transform] duration-[var(--dur-short)] ease-[var(--ease-out)] hover:-translate-y-0.5 hover:bg-accent-hover active:translate-y-px motion-reduce:transition-none"
            >
              <span>Schedule Your Observation</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform duration-[var(--dur-short)] group-hover:translate-x-1 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
