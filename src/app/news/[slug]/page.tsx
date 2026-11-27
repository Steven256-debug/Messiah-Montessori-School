import Hero from "@/components/Hero";
import {
  getArticleBySlug as getFallbackArticle,
  newsArticles as fallbackNews,
} from "@/lib/news";
import { fetchArticleBySlug, fetchNewsArticles } from "@/lib/contentful";
import { CAMPUS_MEDIA } from "@/lib/media";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { BLOCKS } from "@contentful/rich-text-types";

export const revalidate = 60; // Revalidate every minute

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

  const ogImage = article.image || "/media/school-mural.webp";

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
    <div className="flex flex-col">
      <Hero
        title={article.title}
        subtitle={article.excerpt}
        {...(article.image
          ? { imageUrl: article.image, imageAlt: article.title }
          : {
            image: CAMPUS_MEDIA.mural.src,
            imageAlt: CAMPUS_MEDIA.mural.alt,
            objectPosition: CAMPUS_MEDIA.mural.objectPosition,
          })}
      />

      <section className="border-b border-rule bg-paper py-16 md:py-24">
        <div className="mms-container">
          <div className="mx-auto max-w-3xl">
            <div className="mb-10">
              <Link
                href="/news"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-rule bg-surface px-4 py-2 text-sm font-semibold text-primary transition-colors duration-[var(--dur-short)] hover:border-primary hover:bg-primary-soft motion-reduce:transition-none"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Back to Journal &amp; Announcements</span>
              </Link>
            </div>

            <article className="rounded-[var(--radius-card)] bg-surface p-7 shadow-[var(--shadow-card)] sm:p-10 md:p-12">
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-6 text-sm">
                <span className="rounded-full bg-primary-soft px-3.5 py-1 font-semibold text-primary">
                  {article.category}
                </span>
                <time dateTime={article.date} className="font-semibold text-muted">
                  {formattedDate}
                </time>
              </div>

              {typeof article.content === "string" ? (
                <div className="space-y-6">
                  {article.content.split("\n\n").map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-lg leading-relaxed text-ink-2"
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
                        <p className="text-lg leading-relaxed text-ink-2">
                          {children}
                        </p>
                      ),
                      [BLOCKS.HEADING_2]: (_node, children) => (
                        <h2 className="mt-10 font-display text-2xl font-bold text-primary sm:text-3xl">
                          {children}
                        </h2>
                      ),
                      [BLOCKS.HEADING_3]: (_node, children) => (
                        <h3 className="mt-8 font-display text-xl font-bold text-primary sm:text-2xl">
                          {children}
                        </h3>
                      ),
                      [BLOCKS.UL_LIST]: (_node, children) => (
                        <ul className="list-disc space-y-2 pl-6 text-lg text-ink-2">
                          {children}
                        </ul>
                      ),
                      [BLOCKS.OL_LIST]: (_node, children) => (
                        <ol className="list-decimal space-y-2 pl-6 text-lg text-ink-2">
                          {children}
                        </ol>
                      ),
                      [BLOCKS.QUOTE]: (_node, children) => (
                        <blockquote className="border-l-4 border-accent pl-5 font-display text-xl italic text-primary">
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
                          <div className="relative my-8 aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-inner)] bg-paper-2">
                            <div
                              data-reveal="image"
                              className="relative h-full w-full"
                            >
                              <Image
                                src={src}
                                alt={alt}
                                fill
                                sizes="(min-width: 768px) 720px, 100vw"
                                quality={90}
                                className="object-cover"
                              />
                            </div>
                          </div>
                        );
                      },
                    },
                  })}
                </div>
              )}

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-8">
                <Link
                  href="/news"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline decoration-rule decoration-2 underline-offset-4 transition-colors duration-[var(--dur-short)] hover:decoration-accent hover:text-accent-text motion-reduce:transition-none"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>All announcements</span>
                </Link>

                <Link
                  href="/contact#tour"
                  className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-accent-ink shadow-[var(--shadow-card)] transition-[background-color,transform] duration-[var(--dur-short)] ease-[var(--ease-out)] hover:-translate-y-0.5 hover:bg-accent-hover motion-reduce:transition-none"
                >
                  <span>Book a Campus Tour</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {relatedArticles.length > 0 ? (
        <section className="bg-paper-2 py-16 md:py-24">
          <div className="mms-container">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2
                data-reveal="heading"
                className="font-display font-bold text-primary"
              >
                More from the Journal
              </h2>
              <Link
                href="/news"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline decoration-accent decoration-2 underline-offset-4 transition-colors duration-[var(--dur-short)] hover:text-accent-text motion-reduce:transition-none"
              >
                <span>View all updates</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {relatedArticles.map((item) => (
                <article
                  key={item.slug}
                  data-reveal="card"
                  className="flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-surface shadow-[var(--shadow-card)]"
                >
                  {item.image ? (
                    <Link
                      href={`/news/${item.slug}`}
                      aria-label={`Read ${item.title}`}
                      className="relative block aspect-[16/10] w-full overflow-hidden bg-paper-2"
                    >
                      <div data-reveal="image" className="relative h-full w-full">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(min-width: 768px) 46vw, 100vw"
                          quality={90}
                          className="object-cover"
                        />
                      </div>
                    </Link>
                  ) : null}

                  <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-sm">
                        <span className="rounded-full bg-primary-soft px-3 py-1 font-semibold text-primary">
                          {item.category}
                        </span>
                        <time
                          dateTime={item.date}
                          className="font-semibold text-muted"
                        >
                          {formatArticleDate(item.date)}
                        </time>
                      </div>

                      <h3 className="mt-4 font-display text-xl font-bold leading-snug text-primary sm:text-2xl">
                        <Link
                          href={`/news/${item.slug}`}
                          className="transition-colors duration-[var(--dur-short)] hover:text-accent-text motion-reduce:transition-none"
                        >
                          {item.title}
                        </Link>
                      </h3>

                      <p className="mt-2.5 line-clamp-2 text-base leading-relaxed text-ink-2">
                        {item.excerpt}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-rule/70 pt-4">
                      <Link
                        href={`/news/${item.slug}`}
                        className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors duration-[var(--dur-short)] hover:text-accent-text motion-reduce:transition-none"
                      >
                        <span>Read More</span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 transition-transform duration-[var(--dur-short)] group-hover:translate-x-1 motion-reduce:transition-none"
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
