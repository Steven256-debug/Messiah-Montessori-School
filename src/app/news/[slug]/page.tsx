import Hero from "@/components/Hero";
import { FadeIn } from "@/components/ui/FadeIn";
import { getArticleBySlug, newsArticles } from "@/lib/news";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return newsArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const article = getArticleBySlug(resolvedParams.slug);
  
  if (!article) {
    return {
      title: "Article Not Found | Messiah Montessori School",
    };
  }

  return {
    title: `${article.title} | Messiah Montessori School`,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const article = getArticleBySlug(resolvedParams.slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Hero 
        title={article.title} 
        subtitle={article.category}
        imageUrl={article.image || "/gallery/school_mural_2.jpg"}
      />
      
      <main className="flex-grow py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <FadeIn>
          <div className="mb-12">
            <Link href="/news" className="inline-flex items-center text-sm font-medium text-stone-500 hover:text-accent transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Journal & Announcements
            </Link>
          </div>

          <article className="prose prose-stone lg:prose-xl prose-headings:font-serif prose-headings:text-primary max-w-none">
            <div className="flex items-center gap-4 text-sm font-medium text-accent mb-8 not-prose">
              <span>{article.category}</span>
              <span className="w-1 h-1 rounded-full bg-stone-300"></span>
              <span className="text-stone-400 font-light">{article.date}</span>
            </div>
            
            {article.content.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="text-foreground/80 font-light leading-relaxed">
                {paragraph}
              </p>
            ))}
          </article>
        </FadeIn>
      </main>
    </div>
  );
}
