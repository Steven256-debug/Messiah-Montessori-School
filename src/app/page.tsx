import Hero from "@/components/Hero";
import Card from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero 
        title="Welcome to Messiah Montessori School" 
        subtitle="Empowering learners to discover their God-given talents and fulfill their purpose in the global world."
        imageUrl="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2000&auto=format&fit=crop"
      />
      
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        <FadeIn className="text-center mb-20 max-w-4xl mx-auto">
          <h2 className="text-4xl font-serif text-primary mb-6">Our Mission</h2>
          <p className="text-xl text-foreground/80 font-light leading-relaxed">
            To train and develop learners to gain knowledge, moral values and God fearing in order to discover and fulfill their purpose in the global world without perception of limit.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FadeIn delay={0.1}>
            <Card 
              title="Comprehensive Programs" 
              description="We offer highly conducive learning environments across Creche, Nursery, Primary, and JHS, with both Day and Boarding options."
              image="https://images.unsplash.com/photo-1576669801775-ff43c5bc079a?q=80&w=800&auto=format&fit=crop"
            >
              <Link href="/programs" className="group flex items-center text-accent font-medium mt-4">
                Explore Programs <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Card>
          </FadeIn>
          <FadeIn delay={0.2}>
            <Card 
              title="State-of-the-Art Facilities" 
              description="Our campus features well-equipped classrooms, a modern computer lab, a comprehensive library, a spacious play field, and a swimming pool."
              image="/school-pool.jpg.jpeg"
            >
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-stone-100 rounded-full text-xs text-primary font-medium">Swimming Pool</span>
                <span className="px-3 py-1 bg-stone-100 rounded-full text-xs text-primary font-medium">Computer Lab</span>
                <span className="px-3 py-1 bg-stone-100 rounded-full text-xs text-primary font-medium">Library</span>
              </div>
            </Card>
          </FadeIn>
          <FadeIn delay={0.3}>
            <Card 
              title="Admissions in Progress" 
              description="Join our Co-Educational community. Bus services are available. Let us help your child discover their boundless potential."
              image="https://images.unsplash.com/photo-1588075592446-265fd1e6e76f?q=80&w=800&auto=format&fit=crop"
            >
              <Link href="/admissions" className="group flex items-center text-accent font-medium mt-4">
                Admissions Process <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Card>
          </FadeIn>
        </div>
      </section>

      <section className="bg-primary py-24 px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-4xl font-serif mb-8">Ready to experience MMS?</h2>
            <p className="text-xl text-stone-300 mb-10 font-light max-w-2xl mx-auto leading-relaxed">
              We invite you to visit our campus in Manso-Antoakrom to observe our highly qualified and experienced teachers in action.
            </p>
            <Link href="/contact" className="bg-accent text-white px-10 py-4 rounded-full font-medium text-lg hover:bg-white hover:text-accent hover:shadow-xl hover:-translate-y-1 transition-all duration-300 inline-flex items-center">
              Contact Us Today
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
