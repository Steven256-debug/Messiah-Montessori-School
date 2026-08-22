import Hero from "@/components/Hero";
import { FadeIn } from "@/components/ui/FadeIn";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Story | Messiah Montessori School",
  description: "Learn about our vision, mission, and commitment to empowering learners to discover their God-given talents.",
};

export default function OurStory() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero 
        title="Who We Are" 
        subtitle="Messiah Montessori School (MMS) - Nyame mma"
        imageUrl="/gallery/school_mural_2.jpg"
      />
      
      <main className="flex-grow py-24 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto prose prose-stone lg:prose-xl prose-headings:font-serif prose-headings:text-primary">
        <FadeIn>
          <h2>Our Vision</h2>
          <p className="lead text-2xl text-accent font-medium italic border-l-4 border-accent pl-6">
            &quot;To empower learners to discover their God-given talents and fulfill them.&quot;
          </p>
        </FadeIn>
        
        <FadeIn delay={0.2}>
          <h3 className="mt-16 text-3xl">Our Mission</h3>
          <p className="text-xl text-foreground/80 font-light leading-relaxed mb-16">
            To train and develop learners to gain knowledge, moral values and God fearing in order to discover and fulfill their purpose in the global world without perception of limit.
          </p>
        </FadeIn>

        <FadeIn delay={0.25} className="not-prose my-16">
          <div className="w-full aspect-[21/9] rounded-2xl overflow-hidden shadow-lg relative">
            <Image src="/gallery/school_fountain_new.jpg" alt="Students by the fountain" fill className="object-cover object-center" />
            <div className="absolute inset-0 bg-primary/10"></div>
          </div>
        </FadeIn>

        <FadeIn delay={0.3}>
          <h3 className="mt-16 text-3xl">Our Values</h3>
          <ul className="text-lg text-foreground/80 font-light space-y-3">
            <li><strong>Mutual respect:</strong> Valuing each individual in our community.</li>
            <li><strong>Team work & Collaboration:</strong> Working together to achieve common goals.</li>
            <li><strong>Creativity:</strong> Encouraging innovative thinking and expression.</li>
            <li><strong>Excellences:</strong> Striving for the highest standards in all endeavors.</li>
          </ul>
        </FadeIn>

        <FadeIn delay={0.4}>
          <h3 className="mt-16 text-3xl">Our Commitment</h3>
          <p className="text-lg font-light text-foreground/80">
            Located in the heart of Manso-Antoakrom, Messiah Montessori School is a Co-Educational institution offering both Day and Boarding options. We provide a highly conducive learning environment guided by highly qualified and experienced teachers.
          </p>
        </FadeIn>
      </main>
    </div>
  );
}
