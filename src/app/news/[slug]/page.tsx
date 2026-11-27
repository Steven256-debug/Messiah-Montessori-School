import Hero from "@/components/Hero";
import {
  getArticleBySlug as getFallbackArticle,
  newsArticles as fallbackNews,
} from "@/lib/news";
import { fetchArticleBySlug, fetchNewsArticles } from "@/lib/contentful";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { BLOCKS } from "@contentful/rich-text-types";

export const revalidate = 60;

function formatArticleDate(dateString: string): string {
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateString.trim());
  const parsed = isoMatch
    ? new Date(
      Date.UTC(
        Number(isoMatch[1]),
        Number(isoMatch[2]) - 1,
        Number(isoMatch[3])
      )
    )
    : new Date(dateString);

  if (Number.isNaN(parsed.getTime())) {
    return dateString;
  }

  return parsed.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    ...(isoMatch ? { timeZone: "UTC" } : {}),
  });
}

export async function generateStaticParams() {
  let articles = await fetchNewsArticles();
  if (articles.length === 0) articles = fallbackNews;

  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  let article = await fetchArticleBySlug(resolvedParams.slug);
  if (!article) article = getFallbackArticle(resolvedParams.slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  const ogImage = article.image || "/gallery/school_mural_2.jpg";

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.date,
      authors: ["Messiah Montessori School"],
      images: [
        {
          url: ogImage,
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
      images: [ogImage],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  let article = await fetchArticleBySlug(resolvedParams.slug);
  if (!article) article = getFallbackArticle(resolvedParams.slug);

  if (!article) {
    notFound();
  }

  let allArticles = await fetchNewsArticles();
  if (allArticles.length === 0) {
    allArticles = fallbackNews;
  }
  const relatedArticles = allArticles
    .filter((item) => item.slug !== article.slug)
    .slice(0, 2);

  const formattedDate = formatArticleDate(article.date);

  return (
    <div className="flex flex-col min-h-screen">
      <Hero
        eyebrow={article.category}
        title={article.title}
        subtitle={article.excerpt}
        imageUrl={article.image || "/gallery/school_mural_2.jpg"}
        imageAlt={article.title}
      />

      <section className="border-b border-stone-200/80 py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <div className="mb-8">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-primary hover:border-primary hover:bg-primary/5 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Back to Journal &amp; Announcements</span>
          </Link>
        </div>

        <article className="rounded-3xl border border-stone-200/80 bg-white p-7 shadow-[0_8px_30px_rgba(44,94,67,0.05)] sm:p-10 md:p-12">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-6 text-sm">
            <span className="rounded-full bg-primary/10 px-3.5 py-1 font-semibold text-primary">
              {article.category}
            </span>
            <time dateTime={article.date} className="font-medium text-stone-500">
              {formattedDate}
            </time>
          </div>

          {typeof article.content === "string" ? (
            <div className="space-y-6">
              {article.content.split("\n\n").map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-lg leading-relaxed text-foreground/80 font-light"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              {documentToReactComponents(article.content as any, {
                renderNode: {
                  [BLOCKS.PARAGRAPH]: (_node, children) => (
                    <p className="text-lg leading-relaxed text-foreground/80 font-light">
                      {children}
                    </p>
                  ),
                  [BLOCKS.HEADING_2]: (_node, children) => (
                    <h2 className="mt-10 font-serif text-2xl font-bold text-primary sm:text-3xl">
                      {children}
                    </h2>
                  ),
                  [BLOCKS.HEADING_3]: (_node, children) => (
                    <h3 className="mt-8 font-serif text-xl font-bold text-primary sm:text-2xl">
                      {children}
                    </h3>
                  ),
                  [BLOCKS.UL_LIST]: (_node, children) => (
                    <ul className="list-disc space-y-2 pl-6 text-lg text-foreground/80 font-light">
                      {children}
                    </ul>
                  ),
                  [BLOCKS.OL_LIST]: (_node, children) => (
                    <ol className="list-decimal space-y-2 pl-6 text-lg text-foreground/80 font-light">
                      {children}
                    </ol>
                  ),
                  [BLOCKS.QUOTE]: (_node, children) => (
                    <blockquote className="border-l-4 border-accent pl-5 font-serif text-xl italic text-primary">
                      {children}
                    </blockquote>
                  ),
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  [BLOCKS.EMBEDDED_ASSET]: (node: any) => {
                    const fileUrl = node?.data?.target?.fields?.file?.url;
                    if (!fileUrl) return null;
                    const src = fileUrl.startsWith("//")
                      ? `https:${fileUrl}`
                      : fileUrl;
                    const alt =
                      node?.data?.target?.fields?.title || article.title;
                    return (
                      <div className="relative my-8 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-stone-100">
                        <Image
                          src={src}
                          alt={alt}
                          fill
                          sizes="(min-width: 768px) 720px, 100vw"
                          className="object-cover"
                        />
                      </div>
                    );
                  },
                },
              })}
            </div>
          )}

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-8">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>All announcements</span>
            </Link>

            <Link
              href="/contact#tour"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-primary shadow-sm hover:bg-primary hover:text-white transition-all"
            >
              <span>Book a Campus Tour</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </article>
      </section>

      {relatedArticles.length > 0 ? (
        <section className="bg-white py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2 className="font-serif text-2xl font-bold text-primary sm:text-3xl">
                More from the Journal
              </h2>
              <Link
                href="/news"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors"
              >
                <span>View all updates</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {relatedArticles.map((item) => (
                <article
                  key={item.slug}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-stone-200/80 bg-[#fafaf7] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-md"
                >
                  {item.image ? (
                    <Link
                      href={`/news/${item.slug}`}
                      aria-label={`Read ${item.title}`}
                      className="relative block aspect-[16/10] w-full overflow-hidden bg-stone-100"
                    >
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(min-width: 768px) 46vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>
                  ) : null}

                  <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-sm">
                        <span className="rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary">
                          {item.category}
                        </span>
                        <time
                          dateTime={item.date}
                          className="font-medium text-stone-500"
                        >
                          {formatArticleDate(item.date)}
                        </time>
                      </div>

                      <h3 className="mt-4 font-serif text-xl font-bold leading-snug text-primary transition-colors group-hover:text-accent sm:text-2xl">
                        <Link href={`/news/${item.slug}`}>{item.title}</Link>
                      </h3>

                      <p className="mt-2.5 line-clamp-2 text-base leading-relaxed text-foreground/75 font-light">
                        {item.excerpt}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-stone-200 pt-4">
                      <Link
                        href={`/news/${item.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors"
                      >
                        <span>Read More</span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
