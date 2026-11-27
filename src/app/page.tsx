import Hero from "@/components/Hero";
import Card from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";
import Link from "next/link";
import { ArrowRight, Users, BookOpen, GraduationCap, Trophy } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "School",
    name: "Messiah Montessori School",
    url: "https://www.messiahmontessorigh.com",
    logo: "https://www.messiahmontessorigh.com/gallery/school_group_4.jpg",
    description: "A minimalist, trust-first web presence for a growing Montessori community in Manso-Antoakrom",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Manso-Antoakrom",
      addressCountry: "GH"
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero 
        title="Welcome to Messiah Montessori School" 
        subtitle="Empowering learners to discover their God-given talents and fulfill their purpose in the global world."
        imageUrl="/gallery/school_group_4.jpg"
      />
      
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        <FadeIn className="text-center mb-12 md:mb-20 max-w-4xl mx-auto">
          <h2 className="text-4xl font-serif text-primary mb-6">Our Mission</h2>
          <p className="text-xl text-foreground/80 font-light leading-loose">
            To train and develop learners to gain knowledge, moral values and God fearing in order to discover and fulfill their purpose in the global world without perception of limit.
          </p>
        </FadeIn>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 md:mb-24 border-y border-stone-200 py-8 md:py-12">
          <FadeIn delay={0.1} className="text-center">
            <div className="mx-auto w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-4xl font-bold font-serif text-primary mb-2"><AnimatedCounter to={200} suffix="+" /></h3>
            <p className="text-stone-500 font-medium">Happy Students</p>
          </FadeIn>
          <FadeIn delay={0.2} className="text-center">
            <div className="mx-auto w-12 h-12 bg-accent/10 text-accent rounded-full flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-4xl font-bold font-serif text-accent mb-2"><AnimatedCounter to={4} /></h3>
            <p className="text-stone-500 font-medium">Academic Levels</p>
          </FadeIn>
          <FadeIn delay={0.3} className="text-center">
            <div className="mx-auto w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="text-4xl font-bold font-serif text-primary mb-2"><AnimatedCounter to={25} suffix="+" /></h3>
            <p className="text-stone-500 font-medium">Expert Guides</p>
          </FadeIn>
          <FadeIn delay={0.4} className="text-center">
            <div className="mx-auto w-12 h-12 bg-accent/10 text-accent rounded-full flex items-center justify-center mb-4">
              <Trophy className="w-6 h-6" />
            </div>
            <h3 className="text-4xl font-bold font-serif text-accent mb-2"><AnimatedCounter to={100} suffix="%" /></h3>
            <p className="text-stone-500 font-medium">Commitment</p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FadeIn delay={0.1} className="h-full">
            <Card 
              title="Comprehensive Programs" 
              description="We offer highly conducive learning environments across Creche, Nursery, Primary, and JHS, with both Day and Boarding options."
              image="/gallery/school_fountain_side_5.jpg"
              className="h-full"
            >
              <Link href="/programs" className="group flex items-center text-accent font-medium mt-4">
                Explore Programs <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Card>
          </FadeIn>
          <FadeIn delay={0.2} className="h-full">
            <Card 
              title="State-of-the-Art Facilities & Transport" 
              description="Our campus features well-equipped classrooms, a modern computer lab, a spacious play field, a swimming pool, and a reliable school bus fleet ensuring safe transportation for our students across the community."
              image="/gallery/school_pool_edited.jpg"
              className="h-full"
            >
              <div className="mt-4 flex flex-col h-full justify-between">
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-stone-100 rounded-full text-xs text-primary font-medium">School Bus</span>
                  <span className="px-3 py-1 bg-stone-100 rounded-full text-xs text-primary font-medium">Swimming Pool</span>
                  <span className="px-3 py-1 bg-stone-100 rounded-full text-xs text-primary font-medium">Computer Lab</span>
                  <span className="px-3 py-1 bg-stone-100 rounded-full text-xs text-primary font-medium">Play Field</span>
                </div>
                <Link href="/gallery" className="group flex items-center text-accent font-medium">
                  View Gallery <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Card>
          </FadeIn>
          <FadeIn delay={0.3} className="h-full">
            <Card 
              title="Admissions in Progress" 
              description="Join our Co-Educational community. Bus services are available. Let us help your child discover their boundless potential."
              image="/gallery/school_mural_2.jpg"
              className="h-full"
            >
              <Link href="/admissions" className="group flex items-center text-accent font-medium mt-4">
                Admissions Process <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Card>
          </FadeIn>
        </div>
      </section>

      {/* Photo Mosaic Section */}
      <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-8 md:mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 auto-rows-[300px] md:auto-rows-[450px]">
          <div className="relative rounded-3xl overflow-hidden group shadow-sm">
            <img src="/gallery/school_classroom_3.jpg" alt="Classroom" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
              <span className="text-white font-serif text-2xl drop-shadow-md">Engaging Classrooms</span>
            </div>
          </div>
          <div className="relative rounded-3xl overflow-hidden group shadow-sm">
            <img src="/gallery/school_group_4.jpg" alt="Students" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 object-[center_30%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
              <span className="text-white font-serif text-2xl drop-shadow-md">Vibrant Community</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary py-16 md:py-24 px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-4xl font-serif mb-8">Ready to experience MMS?</h2>
            <p className="text-xl text-stone-300 mb-10 font-light max-w-2xl mx-auto leading-loose">
              We invite you to visit our campus in Manso-Antoakrom to observe our highly qualified and experienced teachers in action.
            </p>
            <Link href="/contact" className="bg-accent text-primary px-10 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-accent hover:shadow-xl hover:-translate-y-1 transition-all duration-300 inline-flex items-center">
              Contact Us Today
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
