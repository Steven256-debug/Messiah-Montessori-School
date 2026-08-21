import Hero from "@/components/Hero";
import { FadeIn } from "@/components/ui/FadeIn";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Journal & News | Messiah Montessori School",
  description: "Insights into the Montessori philosophy and updates from the Messiah Montessori School community.",
};

export default function News() {
  const articles = [
    {
      title: "The Absorbent Mind: Understanding Your Toddler",
      date: "October 12, 2026",
      category: "Montessori Education",
      excerpt: "Dr. Montessori observed that children from birth to age six possess an 'absorbent mind'. Learn how to support this critical phase at home.",
      slug: "#"
    },
    {
      title: "Fall Semester Enrollment Now Open",
      date: "September 1, 2026",
      category: "Admissions",
      excerpt: "We are currently accepting applications for the upcoming academic year for both our Toddler and Primary environments.",
      slug: "#"
    },
    {
      title: "Building Independence in the Primary Years",
      date: "August 15, 2026",
      category: "Child Development",
      excerpt: "Practical life exercises are more than just chores. Discover how sweeping, pouring, and polishing build executive function and self-esteem.",
      slug: "#"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Hero 
        title="Journal & Announcements" 
        subtitle="Insights into the Montessori philosophy and updates from our community."
      />
      
      <main className="flex-grow py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="space-y-12">
          {articles.map((article, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <article className="group bg-white p-8 md:p-12 rounded-2xl shadow-[0_2px_20px_-10px_rgba(0,0,0,0.05)] border border-stone-100 hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                <div className="flex items-center gap-4 text-sm font-medium text-accent mb-4">
                  <span>{article.category}</span>
                  <span className="w-1 h-1 rounded-full bg-stone-300"></span>
                  <span className="text-stone-400 font-light">{article.date}</span>
                </div>
                <h2 className="text-3xl font-serif text-primary mb-4 group-hover:text-accent transition-colors">
                  <Link href={article.slug}>{article.title}</Link>
                </h2>
                <p className="text-foreground/70 text-lg font-light leading-relaxed mb-6">
                  {article.excerpt}
                </p>
                <Link href={article.slug} className="inline-flex items-center text-primary font-medium hover:text-accent transition-colors">
                  Read Article <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            </FadeIn>
          ))}
        </div>
      </main>
    </div>
  );
}
