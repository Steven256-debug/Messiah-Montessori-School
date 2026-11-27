import Hero from "@/components/Hero";
import Card from "@/components/ui/Card";
import { ScrollImage } from "@/components/ui/ScrollImage";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { CAMPUS_MEDIA } from "@/lib/media";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const ACADEMIC_OVERVIEW = [
  {
    stage: "Creche",
    ages: "6 months to 3 years",
    focus: "Sensory exploration, motor coordination, and early spoken language",
    care: "Day care",
  },
  {
    stage: "Nursery",
    ages: "3 to 5 years",
    focus: "Practical life, sensorial materials, numeracy, and phonics",
    care: "Day and Boarding",
  },
  {
    stage: "Primary",
    ages: "6 to 11 years",
    focus: "Project-based inquiry, mental mathematics, and structured core study",
    care: "Day and Boarding",
  },
  {
    stage: "JHS",
    ages: "12 to 15 years",
    focus: "Advanced academics, leadership habits, and computer laboratory skills",
    care: "Day and Boarding",
  },
];

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "School",
    name: "Messiah Montessori School",
    url: "https://www.messiahmontessorigh.com",
    logo: "https://www.messiahmontessorigh.com/media/school-students-campus.webp",
    description:
      "A nurturing Montessori community in Manso-Antoakrom offering Creche, Nursery, Primary, and JHS with Day and Boarding options.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Manso-Antoakrom",
      addressCountry: "GH",
    },
  };

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Hero
        variant="stage"
        title="Montessori Learning in Manso-Antoakrom"
        subtitle="Day and boarding Montessori education from Creche through Junior High."
        image={CAMPUS_MEDIA.studentsCampus.src}
        imageAlt={CAMPUS_MEDIA.studentsCampus.alt}
        objectPosition={CAMPUS_MEDIA.studentsCampus.objectPosition}
        primaryAction={{ href: "/contact#tour", label: "Book a Campus Tour" }}
        secondaryAction={{ href: "/programs", label: "Explore Programs" }}
      />

      {/* Mission & Community Figures */}
      <section className="border-b border-rule bg-paper py-20 md:py-28">
        <div className="mms-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-5" data-reveal="heading">
              <h2 className="font-display font-bold text-primary">
                Training Purpose in Manso-Antoakrom
              </h2>
            </div>
            <div className="min-w-0 lg:col-span-7" data-reveal="text">
              <p className="lead text-ink-2">
                To train and develop learners to gain knowledge, moral values
                and God fearing in order to discover and fulfill their purpose
                in the global world without perception of limit.
              </p>
              <div className="mt-6 flex flex-wrap gap-6 text-sm font-semibold text-primary">
                <Link
                  href="/our-story"
                  className="inline-flex items-center gap-2 underline decoration-accent decoration-2 underline-offset-4 transition-colors duration-[var(--dur-short)] hover:text-accent-text motion-reduce:transition-none"
                >
                  <span>Read our story</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="/method"
                  className="inline-flex items-center gap-2 underline decoration-rule decoration-2 underline-offset-4 transition-colors duration-[var(--dur-short)] hover:decoration-accent hover:text-accent-text motion-reduce:transition-none"
                >
                  <span>The Montessori method</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div
            data-reveal="card"
            className="mt-16 grid grid-cols-2 border-y border-rule md:grid-cols-4"
          >
            <div className="border-b border-r border-rule py-7 pr-4 md:border-b-0 md:px-6 md:first:pl-0">
              <p className="font-display text-3xl font-bold text-primary">
                <AnimatedCounter to={200} suffix="+" />
              </p>
              <p className="mt-1.5 text-sm font-semibold text-muted">
                Happy Students
              </p>
            </div>
            <div className="border-b border-rule py-7 pl-6 md:border-b-0 md:border-r md:px-6">
              <p className="font-display text-3xl font-bold text-accent-text">
                <AnimatedCounter to={4} />
              </p>
              <p className="mt-1.5 text-sm font-semibold text-muted">
                Academic Levels
              </p>
            </div>
            <div className="border-r border-rule py-7 pr-4 md:px-6">
              <p className="font-display text-3xl font-bold text-primary">
                <AnimatedCounter to={25} suffix="+" />
              </p>
              <p className="mt-1.5 text-sm font-semibold text-muted">
                Expert Guides
              </p>
            </div>
            <div className="py-7 pl-6 md:pr-0">
              <p className="font-display text-3xl font-bold text-accent-text">
                <AnimatedCounter to={100} suffix="%" />
              </p>
              <p className="mt-1.5 text-sm font-semibold text-muted">
                Commitment
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Offerings Grid */}
      <section className="bg-paper-2 py-20 md:py-28">
        <div className="mms-container">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2
              data-reveal="heading"
              className="font-display font-bold text-primary"
            >
              Creche through Junior High in one campus
            </h2>
            <p
              data-reveal="text"
              className="max-w-md text-base text-ink-2"
            >
              Co-educational Day and Boarding education guided by trained Montessori educators.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <Card
              title="Comprehensive Programs"
              description="Highly conducive learning environments across Creche, Nursery, Primary, and JHS, with both Day and Boarding options."
              image={CAMPUS_MEDIA.fountainStudents.src}
              imageAlt={CAMPUS_MEDIA.fountainStudents.alt}
              objectPosition={CAMPUS_MEDIA.fountainStudents.objectPosition}
            >
              <Link
                href="/programs"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors duration-[var(--dur-short)] hover:text-accent-text motion-reduce:transition-none"
              >
                <span>Explore Programs</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-[var(--dur-short)] group-hover:translate-x-1 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </Link>
            </Card>

            <Card
              title="Campus Facilities & Transport"
              description="Well-equipped classrooms, a modern computer lab, a spacious play field, a swimming pool, and a reliable school bus fleet across the community."
              image={CAMPUS_MEDIA.pool.src}
              imageAlt={CAMPUS_MEDIA.pool.alt}
              objectPosition={CAMPUS_MEDIA.pool.objectPosition}
            >
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-paper-2 px-3 py-1 text-xs font-semibold text-primary">
                    School Bus
                  </span>
                  <span className="rounded-full bg-paper-2 px-3 py-1 text-xs font-semibold text-primary">
                    Swimming Pool
                  </span>
                  <span className="rounded-full bg-paper-2 px-3 py-1 text-xs font-semibold text-primary">
                    Computer Lab
                  </span>
                  <span className="rounded-full bg-paper-2 px-3 py-1 text-xs font-semibold text-primary">
                    Play Field
                  </span>
                </div>
                <Link
                  href="/gallery"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors duration-[var(--dur-short)] hover:text-accent-text motion-reduce:transition-none"
                >
                  <span>View Gallery</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-[var(--dur-short)] group-hover:translate-x-1 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Card>

            <Card
              title="Admissions in Progress"
              description="Join our Co-Educational community in Manso-Antoakrom. Bus services are available for families across nearby communities."
              image={CAMPUS_MEDIA.mural.src}
              imageAlt={CAMPUS_MEDIA.mural.alt}
              objectPosition={CAMPUS_MEDIA.mural.objectPosition}
            >
              <Link
                href="/admissions"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors duration-[var(--dur-short)] hover:text-accent-text motion-reduce:transition-none"
              >
                <span>Admissions Process</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-[var(--dur-short)] group-hover:translate-x-1 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* Non-photo Editorial Break: Academic Pathway Table (separates photo bands) */}
      <section className="border-y border-rule bg-paper py-20 md:py-24">
        <div className="mms-container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4" data-reveal="heading">
            <h2 className="font-display font-bold text-primary">
              Four Stages of Study
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-2">
              Each stage builds steady independence, arithmetic fluency, and
              moral character at a natural developmental pace.
            </p>
          </div>

          <div className="lg:col-span-8" data-reveal="card">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-rule text-sm font-semibold text-muted">
                    <th className="py-3.5 pr-4">Stage</th>
                    <th className="py-3.5 pr-4">Age group</th>
                    <th className="py-3.5 pr-4">Primary focus</th>
                    <th className="py-3.5">Care option</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule text-base text-ink-2">
                  {ACADEMIC_OVERVIEW.map((row) => (
                    <tr key={row.stage}>
                      <td className="py-4 pr-4 font-display font-bold text-primary">
                        {row.stage}
                      </td>
                      <td className="num whitespace-nowrap py-4 pr-4 text-sm font-semibold text-ink">
                        {row.ages}
                      </td>
                      <td className="py-4 pr-4">{row.focus}</td>
                      <td className="whitespace-nowrap py-4 text-sm font-semibold text-primary">
                        {row.care}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Campus Showcase (Asymmetric Split + Scroll Image Settle) */}
      <section className="bg-paper-2 py-20 md:py-28">
        <div className="mms-container">
          <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7" data-reveal="heading">
              <h2 className="font-display font-bold text-primary">
                Classrooms and school transport
              </h2>
            </div>
            <div className="lg:col-span-5 lg:justify-self-end" data-reveal="button">
              <Link
                href="/gallery"
                className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border border-rule bg-surface px-5 py-2.5 text-sm font-semibold text-primary transition-colors duration-[var(--dur-short)] hover:border-primary hover:bg-primary-soft motion-reduce:transition-none"
              >
                <span>Explore all campus photos</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <ScrollImage
                src={CAMPUS_MEDIA.classroom.src}
                alt={CAMPUS_MEDIA.classroom.alt}
                caption={CAMPUS_MEDIA.classroom.caption}
                objectPosition={CAMPUS_MEDIA.classroom.objectPosition}
                aspectClassName="aspect-[16/10]"
                sizes="(min-width: 768px) 58vw, 100vw"
              />
            </div>
            <div className="md:col-span-5">
              <ScrollImage
                src={CAMPUS_MEDIA.bus.src}
                alt={CAMPUS_MEDIA.bus.alt}
                caption={CAMPUS_MEDIA.bus.caption}
                objectPosition={CAMPUS_MEDIA.bus.objectPosition}
                aspectClassName="aspect-[4/3]"
                sizes="(min-width: 768px) 40vw, 100vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Visit CTA Band */}
      <section
        data-surface="dark"
        className="border-t border-rule bg-primary py-20 text-primary-ink md:py-24"
      >
        <div className="mms-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8" data-reveal="heading">
            <h2 className="font-display font-bold text-primary-ink">
              Ready to experience MMS in person?
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-ink/85 sm:text-lg">
              We invite families to visit our campus in Manso-Antoakrom, meet
              our experienced guides, and observe our classrooms firsthand.
            </p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end" data-reveal="button">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-8 py-3.5 text-base font-semibold text-accent-ink shadow-[var(--shadow-card)] transition-[background-color,transform] duration-[var(--dur-short)] ease-[var(--ease-out)] hover:-translate-y-0.5 hover:bg-accent-hover motion-reduce:transition-none"
            >
              <span>Contact Us Today</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
