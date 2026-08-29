import Hero from "@/components/Hero";
import { FadeIn } from "@/components/ui/FadeIn";
import { getArticleBySlug as getFallbackArticle, newsArticles as fallbackNews } from "@/lib/news";
import { fetchArticleBySlug, fetchNewsArticles } from "@/lib/contentful";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { documentToReactComponents } from '@contentful/rich-text-react-renderer';
import { BLOCKS } from '@contentful/rich-text-types';

export const revalidate = 60; // Revalidate every minute

export async function generateStaticParams() {
  let articles = await fetchNewsArticles();
  if (articles.length === 0) articles = fallbackNews;
  
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  let article = await fetchArticleBySlug(resolvedParams.slug);
  if (!article) article = getFallbackArticle(resolvedParams.slug);
  
  if (!article) {
    return {
      title: "Article Not Found | Messiah Montessori School",
    };
  }

  return {
    title: `${article.title} | Messiah Montessori School`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.date,
      authors: ["Messiah Montessori School"],
      images: [
        {
          url: article.image || "/gallery/school_mural_2.jpg",
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [article.image || "/gallery/school_mural_2.jpg"],
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  let article = await fetchArticleBySlug(resolvedParams.slug);
  if (!article) article = getFallbackArticle(resolvedParams.slug);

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
              <span className="text-stone-400 font-light">
                {new Date(article.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
            </div>
            
            {typeof article.content === 'string' ? (
              article.content.split('\n\n').map((paragraph, idx) => (
                <p key={idx} className="text-foreground/80 font-light leading-relaxed mb-6">
                  {paragraph}
                </p>
              ))
            ) : (
              <div className="contentful-rich-text">
                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                {documentToReactComponents(article.content as any, {
                  renderNode: {
                    [BLOCKS.PARAGRAPH]: (node, children) => (
                      <p className="text-foreground/80 font-light leading-relaxed mb-6">{children}</p>
                    ),
                    [BLOCKS.HEADING_2]: (node, children) => (
                      <h2 className="text-2xl md:text-3xl font-serif text-primary mt-12 mb-6">{children}</h2>
                    ),
                  }
                })}
              </div>
            )}
          </article>
        </FadeIn>
      </main>
    </div>
  );
}
