import Hero from "@/components/Hero";
import { FadeIn } from "@/components/ui/FadeIn";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admissions | Messiah Montessori School",
  description: "Learn about the enrollment journey at Messiah Montessori School in Manso-Antoakrom, from scheduling a tour to submitting an application.",
};

export default function Admissions() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero 
        title="Admissions" 
        subtitle="A thoughtful process for welcoming families into our community."
        imageUrl="/gallery/school_classroom_3.jpg"
      />
      
      <main className="flex-grow py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto prose prose-stone lg:prose-xl prose-headings:font-serif prose-headings:text-primary">
        <FadeIn>
          <h2>The Enrollment Journey</h2>
          <p className="lead text-xl text-foreground/80 font-light">
            Choosing the right educational environment for your child is a profound decision. Our admissions process is designed not as a test, but as a mutual exploration to ensure Messiah Montessori aligns with your family&apos;s values and your child&apos;s needs.
          </p>
        </FadeIn>

        <ol className="mt-12 space-y-12 list-none pl-0">
          <FadeIn delay={0.1}>
            <li className="flex flex-col sm:flex-row gap-2 sm:gap-6 items-start">
              <span className="text-4xl font-serif text-accent font-bold opacity-30 shrink-0">01</span>
              <div>
                <h3 className="mt-0 text-2xl font-bold">Observation & Tour</h3>
                <p className="text-base text-foreground/80 mt-2">
                  The Montessori method must be seen to be understood. We require all prospective parents to visit the school, observe a working classroom through our specialized viewing areas, and meet with our Head of School.
                </p>
              </div>
            </li>
          </FadeIn>
          <FadeIn delay={0.2}>
            <li className="flex flex-col sm:flex-row gap-2 sm:gap-6 items-start">
              <span className="text-4xl font-serif text-accent font-bold opacity-30 shrink-0">02</span>
              <div>
                <h3 className="mt-0 text-2xl font-bold">Application Submission</h3>
                <p className="text-base text-foreground/80 mt-2">
                  Following your tour, if you feel a strong alignment with our philosophy, you may submit a formal application along with the required records and the non-refundable application fee.
                </p>
              </div>
            </li>
          </FadeIn>
          <FadeIn delay={0.3}>
            <li className="flex flex-col sm:flex-row gap-2 sm:gap-6 items-start">
              <span className="text-4xl font-serif text-accent font-bold opacity-30 shrink-0">03</span>
              <div>
                <h3 className="mt-0 text-2xl font-bold">Child Visit & Interview</h3>
                <p className="text-base text-foreground/80 mt-2">
                  For older children, we schedule a brief, low-pressure visit to the classroom. This allows the guide to assess readiness and ensures the child feels comfortable in the environment. Parents will concurrently have a final interview.
                </p>
              </div>
            </li>
          </FadeIn>
        </ol>

        <FadeIn delay={0.4} className="mt-20 text-center not-prose border-t border-stone-200 pt-16">
          <h3 className="font-serif text-3xl text-primary mb-6">Begin the Process</h3>
          <Link href="/contact#tour" className="inline-flex items-center bg-primary text-white px-8 py-4 rounded-full font-medium hover:bg-primary/90 hover:scale-105 active:scale-95 transition-all shadow-lg group">
            Schedule Your Observation <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </FadeIn>
      </main>
    </div>
  );
}
