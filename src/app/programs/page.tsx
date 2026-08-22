import Hero from "@/components/Hero";
import { FadeIn } from "@/components/ui/FadeIn";
import { CheckCircle2, Music, Calculator } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Programs & Facilities | Messiah Montessori School",
  description: "Explore our comprehensive programs spanning Creche, Nursery, Primary, and JHS, along with our specialized lessons and facilities.",
};

export default function Programs() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero 
        title="Our Programs & Facilities" 
        subtitle="Admissions are currently in progress for all levels."
        imageUrl="/gallery/school_classroom_3.jpg"
      />
      
      <main className="flex-grow py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <FadeIn className="text-center mb-16">
          <h2 className="text-4xl font-serif text-primary mb-4">Academic Levels</h2>
          <p className="text-xl text-foreground/70 font-light">We offer comprehensive education for the following stages:</p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          <FadeIn delay={0.1} className="h-full">
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-shadow border border-stone-100 border-b-4 border-b-primary h-full flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-primary mb-2">Creche</h3>
              <p className="text-sm font-medium text-stone-500 mb-4">Ages 6 months - 3 years</p>
              <p className="text-foreground/70 font-light text-sm">A nurturing and safe environment focused on sensory exploration, motor skills, and early language development.</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.2} className="h-full">
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-shadow border border-stone-100 border-b-4 border-b-primary h-full flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-primary mb-2">Nursery</h3>
              <p className="text-sm font-medium text-stone-500 mb-4">Ages 3 - 5 years</p>
              <p className="text-foreground/70 font-light text-sm">Fostering independence and foundational skills in practical life, sensorial, language, and mathematics.</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.3} className="h-full">
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-shadow border border-stone-100 border-b-4 border-b-accent h-full flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-accent mb-2">Primary</h3>
              <p className="text-sm font-medium text-stone-500 mb-4">Ages 6 - 11 years</p>
              <p className="text-foreground/70 font-light text-sm">Empowering students through project-based learning, critical thinking, and a robust core curriculum.</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.4} className="h-full">
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-shadow border border-stone-100 border-b-4 border-b-accent h-full flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-accent mb-2">JHS</h3>
              <p className="text-sm font-medium text-stone-500 mb-4">Ages 12 - 15 years</p>
              <p className="text-foreground/70 font-light text-sm">Preparing adolescents for the future with advanced studies, leadership opportunities, and character development.</p>
            </div>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <FadeIn direction="left">
            <h3 className="text-3xl font-serif text-primary mb-8">Specialized Lessons</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-6 bg-white rounded-xl shadow-sm border border-stone-100">
                <div className="bg-accent/10 p-4 rounded-full text-accent"><Music className="w-8 h-8" /></div>
                <div>
                  <h4 className="text-xl font-bold text-primary">Music Lessons</h4>
                  <p className="text-foreground/70 font-light mt-1">Fostering creativity and rhythm.</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-6 bg-white rounded-xl shadow-sm border border-stone-100">
                <div className="bg-accent/10 p-4 rounded-full text-accent"><Calculator className="w-8 h-8" /></div>
                <div>
                  <h4 className="text-xl font-bold text-primary">Abacus Lessons</h4>
                  <p className="text-foreground/70 font-light mt-1">Enhancing mental mathematics and focus.</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-6 bg-white rounded-xl shadow-sm border border-stone-100">
                <div className="bg-accent/10 p-4 rounded-full text-accent">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12h20"/><path d="M4 12v-2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2"/><path d="M4 12v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/><path d="M12 17v2"/><path d="M10 19h4"/></svg>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-primary">Swimming Lessons</h4>
                  <p className="text-foreground/70 font-light mt-1">Physical fitness and water safety.</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={0.2}>
            <h3 className="text-3xl font-serif text-primary mb-8">Our Facilities & Features</h3>
            <div className="space-y-8">
              <div className="relative h-64 overflow-hidden rounded-xl shadow-md mb-8">
                <Image src="/gallery/swimming_pool.jpg" alt="Swimming Pool Facility" fill className="object-cover" />
              </div>
              <ul className="grid sm:grid-cols-2 gap-4">
                {[
                  "Day and Boarding available",
                  "Co-Educational environment",
                  "Highly qualified and experienced teachers",
                  "Conducive learning environments",
                  "Well-equipped classrooms",
                  "Well-equipped computer lab",
                  "Spacious play field",
                  "Bus service available"
                ].map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-foreground/80 font-light">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </main>
    </div>
  );
}
