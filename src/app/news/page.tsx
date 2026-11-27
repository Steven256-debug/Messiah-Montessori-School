import Hero from "@/components/Hero";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { fetchNewsArticles } from "@/lib/contentful";
import { newsArticles as fallbackNews } from "@/lib/news";
import { CAMPUS_MEDIA } from "@/lib/media";

export const metadata: Metadata = {
  title: "Journal & News",
  description:
    "Insights into the Montessori philosophy and community updates from Messiah Montessori School.",
};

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

export default async function News() {
  let articles = await fetchNewsArticles();

  // Fallback to local data if Contentful is not yet configured
  if (articles.length === 0) {
    articles = fallbackNews;
  }

  return (
    <div className="flex flex-col">
      <Hero
        title="Journal & Announcements"
        subtitle="Insights into the Montessori philosophy and updates from our community in Manso-Antoakrom."
        image={CAMPUS_MEDIA.classroom.src}
        imageAlt={CAMPUS_MEDIA.classroom.alt}
        objectPosition={CAMPUS_MEDIA.classroom.objectPosition}
      />

      <section className="border-b border-rule bg-paper py-20 md:py-28">
        <div className="mms-container">
          <div className="mb-12 flex flex-col justify-between gap-4 border-b border-rule pb-8 md:flex-row md:items-end">
            <h2
              data-reveal="heading"
              className="font-display font-bold text-primary"
            >
              Latest community dispatches
            </h2>
            <p data-reveal="text" className="text-sm font-semibold text-muted">
              {articles.length}{" "}
              {articles.length === 1 ? "published update" : "published updates"}
            </p>
          </div>

          <div className="space-y-8">
            {articles.map((article) => {
              const formattedDate = formatArticleDate(article.date);
              return (
                <article
                  key={article.slug}
                  data-reveal="card"
                  className="flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-surface shadow-[var(--shadow-card)] md:flex-row"
                >
                  {article.image ? (
                    <Link
                      href={`/news/${article.slug}`}
                      aria-label={`Read ${article.title}`}
                      className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden bg-paper-2 md:aspect-auto md:min-h-[260px] md:w-2/5"
                    >
                      <div data-reveal="image" className="relative h-full w-full">
                        <Image
                          src={article.image}
                          alt={article.title}
                          fill
                          sizes="(min-width: 1024px) 440px, (min-width: 768px) 40vw, 100vw"
                          quality={90}
                          className="object-cover"
                        />
                      </div>
                    </Link>
                  ) : null}

                  <div className="flex flex-1 flex-col justify-between p-7 sm:p-9 lg:p-10">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-sm">
                        <span className="rounded-full bg-primary-soft px-3 py-1 font-semibold text-primary">
                          {article.category}
                        </span>
                        <time
                          dateTime={article.date}
                          className="font-semibold text-muted"
                        >
                          {formattedDate}
                        </time>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-primary sm:text-3xl">
                        <Link
                          href={`/news/${article.slug}`}
                          className="transition-colors duration-[var(--dur-short)] hover:text-accent-text motion-reduce:transition-none"
                        >
                          {article.title}
                        </Link>
                      </h3>

                      <p className="mt-3 line-clamp-3 text-base leading-relaxed text-ink-2 sm:text-lg">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-rule/70 pt-5">
                      <Link
                        href={`/news/${article.slug}`}
                        className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary transition-colors duration-[var(--dur-short)] hover:text-accent-text motion-reduce:transition-none"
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
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-paper-2 py-20 md:py-24">
        <div className="mms-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8" data-reveal="heading">
            <h2 className="font-display font-bold text-primary">
              Have an admissions or campus question?
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-2 sm:text-lg">
              Reach our administration office directly for term dates, Day and
              Boarding options, or campus tour scheduling.
            </p>
          </div>
          <div
            className="lg:col-span-4 lg:justify-self-end"
            data-reveal="button"
          >
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-7 py-3 text-base font-semibold text-accent-ink shadow-[var(--shadow-card)] transition-[background-color,transform] duration-[var(--dur-short)] ease-[var(--ease-out)] hover:-translate-y-0.5 hover:bg-accent-hover motion-reduce:transition-none"
            >
              <span>Contact Admissions</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
