import Hero from "@/components/Hero";
import { FadeIn } from "@/components/ui/FadeIn";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { fetchNewsArticles } from "@/lib/contentful";
import { newsArticles as fallbackNews } from "@/lib/news";

export const metadata: Metadata = {
  title: "Journal & News | Messiah Montessori School",
  description: "Insights into the Montessori philosophy and updates from the Messiah Montessori School community.",
};

export const revalidate = 60; // Revalidate every minute

export default async function News() {
  let articles = await fetchNewsArticles();
  
  // Fallback to local data if Contentful is not yet configured
  if (articles.length === 0) {
    articles = fallbackNews;
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Hero 
        title="Journal & Announcements" 
        subtitle="Insights into the Montessori philosophy and updates from our community."
        imageUrl="/gallery/school_classroom_3.jpg"
      />
      
      <main className="flex-grow py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="space-y-12">
          {articles.map((article, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <article className="group bg-white rounded-2xl shadow-[0_2px_20px_-10px_rgba(0,0,0,0.05)] border border-stone-100 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 overflow-hidden flex flex-col md:flex-row">
                {article.image && (
                  <div className="md:w-1/3 aspect-video md:aspect-auto relative overflow-hidden bg-stone-100 shrink-0">
                    <img 
                      src={article.image} 
                      alt={article.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    />
                  </div>
                )}
                <div className="p-8 md:p-10 flex-1 flex flex-col justify-center">
                  <div className="flex items-center gap-4 text-sm font-medium text-accent mb-4">
                    <span>{article.category}</span>
                    <span className="w-1 h-1 rounded-full bg-stone-300"></span>
                    <span className="text-stone-400 font-light">{article.date}</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-serif text-primary mb-4 group-hover:text-accent transition-colors">
                    <Link href={`/news/${article.slug}`}>{article.title}</Link>
                  </h2>
                  <p className="text-foreground/70 text-lg font-light leading-relaxed mb-6 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <Link href={`/news/${article.slug}`} className="inline-flex items-center text-primary font-medium hover:text-accent transition-colors mt-auto w-fit">
                    Read More <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </main>
    </div>
  );
}
