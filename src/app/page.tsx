import Hero from "@/components/Hero";
import Card from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import Link from "next/link";
import {
  ArrowRight,
  Users,
  BookOpen,
  GraduationCap,
  Trophy,
  Compass,
  Sparkles,
  ShieldCheck,
  Music,
  Calculator,
  Waves,
  Bus,
} from "lucide-react";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "School",
    name: "Messiah Montessori School",
    url: "https://www.messiahmontessorigh.com",
    logo: "https://www.messiahmontessorigh.com/logo.png",
    image: "https://www.messiahmontessorigh.com/gallery/school_group_4.jpg",
    description:
      "A minimalist, trust-first web presence for a growing Montessori community in Manso-Antoakrom",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Manso-Antoakrom",
      addressCountry: "GH",
    },
  };

  const pillars = [
    {
      icon: Compass,
      title: "Authentic Montessori Method",
      description:
        "Prepared environments and tactile materials that nurture curiosity, self-discipline, and independent inquiry.",
      href: "/method",
      cta: "Explore the Method",
    },
    {
      icon: Sparkles,
      title: "Dedicated Classroom Guides",
      description:
        "Qualified educators who observe each child closely and guide them at their natural developmental pace.",
      href: "/staff",
      cta: "Meet Our Guides",
    },
    {
      icon: ShieldCheck,
      title: "Day & Boarding Care",
      description:
        "Co-educational campus offering flexible Day and Boarding enrollment with safe school bus transport.",
      href: "/admissions",
      cta: "View Admissions",
    },
  ];

  const enrichmentHighlights = [
    { icon: Music, label: "Music Lessons" },
    { icon: Calculator, label: "Abacus Mental Math" },
    { icon: Waves, label: "Supervised Swimming" },
    { icon: Bus, label: "Reliable Bus Fleet" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Hero
        size="home"
        eyebrow="Manso-Antoakrom • Day & Boarding • Creche to JHS"
        title="Welcome to Messiah Montessori School"
        subtitle="Empowering learners to discover their God-given talents and fulfill their purpose in the global world."
        imageUrl="/gallery/school_group_4.jpg"
        imageAlt="Messiah Montessori School students gathered on campus"
        actions={
          <>
            <Link
              href="/contact#tour"
              className="inline-flex items-center gap-2 bg-accent text-primary px-7 py-3.5 rounded-full font-semibold text-base hover:bg-white hover:text-primary shadow-lg shadow-black/15 hover:-translate-y-0.5 transition-all duration-300"
            >
              <span>Book a Campus Tour</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/programs"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 backdrop-blur-md text-white px-7 py-3.5 font-medium text-base hover:bg-white/20 transition-all duration-300"
            >
              <span>Explore Programs</span>
            </Link>
          </>
        }
      />

      {/* Mission & Vision Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16 md:mb-20">
          <FadeIn className="lg:col-span-7">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent mb-3">
              Our Purpose &amp; Calling
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-primary mb-6 leading-tight">
              A nurturing community rooted in excellence and faith.
            </h2>
            <p className="text-lg sm:text-xl text-foreground/80 font-light leading-relaxed">
              To train and develop learners to gain knowledge, moral values and
              God fearing in order to discover and fulfill their purpose in the
              global world without perception of limit.
            </p>
          </FadeIn>

          <FadeIn delay={0.15} className="lg:col-span-5">
            <div className="rounded-3xl bg-white border border-stone-200/80 p-8 sm:p-10 shadow-[0_12px_36px_rgba(44,94,67,0.06)] relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-bl-full pointer-events-none"
              />
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary/70">
                Our Vision — &ldquo;Nyame mma&rdquo;
              </span>
              <blockquote className="mt-4 font-serif text-2xl sm:text-[1.65rem] text-primary italic leading-snug">
                &ldquo;To empower learners to discover their God-given talents
                and fulfill them.&rdquo;
              </blockquote>
              <div className="mt-6 pt-5 border-t border-stone-100 flex items-center justify-between">
                <Link
                  href="/our-story"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-primary transition-colors"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <span className="text-xs text-stone-400 font-medium">
                  Manso-Antoakrom
                </span>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Stats Strip */}
        <div className="rounded-3xl bg-white border border-stone-200/80 shadow-[0_8px_30px_rgba(44,94,67,0.05)] p-8 sm:p-10 mb-16 md:mb-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 md:divide-x md:divide-stone-200/80">
            <FadeIn delay={0.05} className="text-center px-2">
              <div className="mx-auto w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold font-serif text-primary mb-1.5">
                <AnimatedCounter to={200} suffix="+" />
              </h3>
              <p className="text-stone-500 font-medium text-sm sm:text-base">
                Happy Students
              </p>
            </FadeIn>
            <FadeIn delay={0.12} className="text-center px-2">
              <div className="mx-auto w-12 h-12 bg-accent/15 text-accent rounded-2xl flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold font-serif text-accent mb-1.5">
                <AnimatedCounter to={4} />
              </h3>
              <p className="text-stone-500 font-medium text-sm sm:text-base">
                Academic Levels
              </p>
            </FadeIn>
            <FadeIn delay={0.18} className="text-center px-2">
              <div className="mx-auto w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-4">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold font-serif text-primary mb-1.5">
                <AnimatedCounter to={25} suffix="+" />
              </h3>
              <p className="text-stone-500 font-medium text-sm sm:text-base">
                Expert Guides
              </p>
            </FadeIn>
            <FadeIn delay={0.24} className="text-center px-2">
              <div className="mx-auto w-12 h-12 bg-accent/15 text-accent rounded-2xl flex items-center justify-center mb-4">
                <Trophy className="w-6 h-6" />
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold font-serif text-accent mb-1.5">
                <AnimatedCounter to={100} suffix="%" />
              </h3>
              <p className="text-stone-500 font-medium text-sm sm:text-base">
                Commitment
              </p>
            </FadeIn>
          </div>
        </div>

        {/* Core Program & Facility Cards */}
        <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent mb-2">
              Campus Overview
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary">
              Designed for Holistic Growth
            </h2>
          </div>
          <p className="text-foreground/70 max-w-md font-light">
            From early sensory exploration to Junior High leadership, every space
            is prepared with intention.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card
            delay={0.08}
            badge="Creche to JHS"
            title="Comprehensive Programs"
            description="We offer highly conducive learning environments across Creche, Nursery, Primary, and JHS, with both Day and Boarding options."
            image="/gallery/school_fountain_side_5.jpg"
            className="h-full"
          >
            <Link
              href="/programs"
              className="group inline-flex items-center text-accent font-semibold hover:text-primary transition-colors"
            >
              <span>Explore Programs</span>
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Card>

          <Card
            delay={0.16}
            badge="Modern Campus"
            title="Facilities & Transport"
            description="Well-equipped classrooms, a modern computer lab, a spacious play field, an on-campus swimming pool, and a reliable school bus fleet."
            image="/gallery/school_pool_edited.jpg"
            className="h-full"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {["School Bus", "Swimming Pool", "Computer Lab", "Play Field"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 bg-stone-100 rounded-full text-xs text-primary font-medium"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
              <Link
                href="/gallery"
                className="group inline-flex items-center text-accent font-semibold hover:text-primary transition-colors"
              >
                <span>View Campus Gallery</span>
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Card>

          <Card
            delay={0.24}
            badge="Enrollment Open"
            title="Admissions in Progress"
            description="Join our Co-Educational community. Bus services are available. Let us help your child discover their boundless potential."
            image="/gallery/school_mural_2.jpg"
            className="h-full"
          >
            <Link
              href="/admissions"
              className="group inline-flex items-center text-accent font-semibold hover:text-primary transition-colors"
            >
              <span>Admissions Process</span>
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Card>
        </div>
      </section>

      {/* Why MMS / Pillars Band */}
      <section className="py-16 md:py-24 bg-white border-y border-stone-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <FadeIn key={pillar.title} delay={idx * 0.08}>
                  <div className="h-full rounded-3xl bg-[#fafaf7] border border-stone-200/80 p-8 flex flex-col justify-between hover:border-primary/30 transition-colors">
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-2xl font-serif font-bold text-primary mb-3">
                        {pillar.title}
                      </h3>
                      <p className="text-foreground/75 font-light leading-relaxed mb-6">
                        {pillar.description}
                      </p>
                    </div>
                    <Link
                      href={pillar.href}
                      className="group inline-flex items-center text-sm font-semibold text-primary hover:text-accent transition-colors"
                    >
                      <span>{pillar.cta}</span>
                      <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </FadeIn>
              );
            })}
          </div>

          <FadeIn>
            <div className="rounded-2xl bg-primary/5 border border-primary/10 px-6 py-5 flex flex-wrap items-center justify-between gap-4">
              <span className="text-sm font-semibold text-primary">
                Specialized Campus Enrichment:
              </span>
              <div className="flex flex-wrap items-center gap-4 sm:gap-7">
                {enrichmentHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="inline-flex items-center gap-2 text-sm text-foreground/80 font-medium"
                    >
                      <Icon className="w-4 h-4 text-accent" aria-hidden="true" />
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Photo Mosaic Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent mb-2">
              Campus Life
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary">
              Inside Our Prepared Environments
            </h2>
          </div>
          <Link
            href="/gallery"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors"
          >
            <span>Open Full Gallery</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 auto-rows-[300px] md:auto-rows-[420px]">
          <FadeIn delay={0.08} className="relative rounded-3xl overflow-hidden group shadow-md">
            <img
              src="/gallery/school_classroom_3.jpg"
              alt="Engaging Montessori Classroom"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex items-end p-8">
              <div>
                <p className="text-amber-300 text-xs uppercase tracking-widest font-semibold mb-1">
                  Prepared Environments
                </p>
                <span className="text-white font-serif text-2xl font-bold drop-shadow-md">
                  Engaging Classrooms
                </span>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.16} className="relative rounded-3xl overflow-hidden group shadow-md">
            <img
              src="/gallery/school_group_4.jpg"
              alt="Vibrant MMS Student Community"
              className="w-full h-full object-cover object-[center_30%] transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex items-end p-8">
              <div>
                <p className="text-amber-300 text-xs uppercase tracking-widest font-semibold mb-1">
                  Nyame mma
                </p>
                <span className="text-white font-serif text-2xl font-bold drop-shadow-md">
                  Vibrant Community
                </span>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative bg-primary py-20 md:py-28 px-4 sm:px-6 lg:px-8 text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-accent via-transparent to-transparent pointer-events-none"
        />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <FadeIn>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-amber-300 mb-4">
              Visit Manso-Antoakrom
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-6">
              Ready to experience MMS?
            </h2>
            <p className="text-lg sm:text-xl text-stone-200/90 mb-10 font-light max-w-2xl mx-auto leading-relaxed">
              We invite you to visit our campus in Manso-Antoakrom to observe
              our highly qualified and experienced teachers in action.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact#tour"
                className="bg-accent text-primary px-8 py-4 rounded-full font-semibold text-base sm:text-lg hover:bg-white hover:text-primary hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 inline-flex items-center gap-2"
              >
                <span>Contact Us Today</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/admissions"
                className="rounded-full border border-white/35 px-8 py-4 font-medium text-base sm:text-lg text-white hover:border-accent hover:text-accent transition-colors duration-300"
              >
                Admissions Process
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
