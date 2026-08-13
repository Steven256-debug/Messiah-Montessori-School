import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-primary/40 z-10" /> {/* Overlay */}
        <Image 
          src="https://images.unsplash.com/photo-1576495199011-eb94736d05d6?auto=format&fit=crop&q=80&w=2000" 
          alt="Montessori classroom" 
          fill
          priority
          className="object-cover"
        />
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto mt-16">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 drop-shadow-lg">
            Discover and fulfil your child's boundless potential.
          </h1>
          <p className="text-xl md:text-2xl font-medium drop-shadow-md">
            A growing Montessori community in Manso-Antoakrom.
          </p>
        </div>
      </section>

      {/* Three-path Navigation */}
      <section className="bg-primary text-white py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/20">
            <Link href="/contact" className="p-6 hover:bg-white/5 transition-colors group rounded-xl">
              <h2 className="font-serif text-2xl font-bold mb-3 group-hover:text-accent transition-colors">Visit Us</h2>
              <p className="text-white/80">Book a tour and experience our nurturing environment firsthand.</p>
            </Link>
            <Link href="/our-story" className="p-6 hover:bg-white/5 transition-colors group rounded-xl">
              <h2 className="font-serif text-2xl font-bold mb-3 group-hover:text-accent transition-colors">Our Approach</h2>
              <p className="text-white/80">Learn how the Montessori method builds independence and joy.</p>
            </Link>
            <Link href="/admissions" className="p-6 hover:bg-white/5 transition-colors group rounded-xl">
              <h2 className="font-serif text-2xl font-bold mb-3 group-hover:text-accent transition-colors">Apply</h2>
              <p className="text-white/80">Begin the educational journey for your child today.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Credibility Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8 text-center max-w-5xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="text-4xl md:text-5xl font-serif font-bold text-primary mb-2">2018</div>
              <div className="text-sm font-bold uppercase tracking-wider text-foreground/60">Founded</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-serif font-bold text-primary mb-2">475+</div>
              <div className="text-sm font-bold uppercase tracking-wider text-foreground/60">Pupils</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-serif font-bold text-primary mb-2">21</div>
              <div className="text-sm font-bold uppercase tracking-wider text-foreground/60">Trained Staff</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-serif font-bold text-primary mb-2">4</div>
              <div className="text-sm font-bold uppercase tracking-wider text-foreground/60">School Levels</div>
            </div>
          </div>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Partnered with <span className="font-semibold text-primary">Opportunity EduFinance</span> for continued excellence, and proudly enrolled in the <span className="font-semibold text-primary">EduQuality Program</span>.
          </p>
        </div>
      </section>

      {/* Founder Quote Block */}
      <section className="py-24 bg-[#F2EDE4]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto">
            <div className="w-full md:w-1/3 aspect-[4/5] relative rounded-2xl overflow-hidden shadow-xl">
              <Image 
                src="https://images.unsplash.com/photo-1531123897727-8f129e1bf98c?auto=format&fit=crop&q=80&w=800"
                alt="Mrs. Annah Adu Baffoe"
                fill
                className="object-cover"
              />
            </div>
            <div className="w-full md:w-2/3">
              <blockquote className="font-serif text-3xl md:text-4xl leading-tight text-primary mb-6">
                "Our mission is to develop learners in knowledge, moral values, and faith, so they discover and fulfil their purpose without a perceived limit."
              </blockquote>
              <div className="font-bold text-lg text-foreground">Mrs. Annah Adu Baffoe</div>
              <div className="text-accent font-medium">Founder</div>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Strip Teaser */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <h2 className="font-serif text-4xl font-bold text-primary">Life at Messiah</h2>
            <Link href="/gallery" className="text-accent font-bold hover:underline hidden md:block">
              View full gallery &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&q=80&w=600",
              "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600",
              "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=600",
              "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600"
            ].map((src, i) => (
              <div key={i} className={`relative aspect-[4/5] rounded-xl overflow-hidden ${i % 2 !== 0 ? 'md:mt-8' : ''}`}>
                <Image src={src} alt="School life" fill className="object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link href="/gallery" className="text-accent font-bold hover:underline">
              View full gallery &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
