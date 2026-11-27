import Hero from "@/components/Hero";
import { FadeIn } from "@/components/ui/FadeIn";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { fetchNewsArticles } from "@/lib/contentful";
import { newsArticles as fallbackNews } from "@/lib/news";

export const metadata: Metadata = {
  title: "Journal & News",
  description:
    "Insights into the Montessori philosophy and community updates from Messiah Montessori School.",
};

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

export default async function News() {
  let articles = await fetchNewsArticles();

  if (articles.length === 0) {
    articles = fallbackNews;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Hero
        eyebrow="School Dispatches"
        title="Journal & Announcements"
        subtitle="Insights into the Montessori philosophy and updates from our community in Manso-Antoakrom."
        imageUrl="/gallery/school_classroom_3.jpg"
        imageAlt="Messiah Montessori School classroom"
      />

      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-stone-200 pb-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Updates
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-primary sm:text-4xl">
              Latest Community Dispatches
            </h2>
          </div>
          <p className="text-sm font-medium text-stone-500">
            {articles.length}{" "}
            {articles.length === 1 ? "published update" : "published updates"}
          </p>
        </div>

        <div className="space-y-8">
          {articles.map((article, idx) => {
            const formattedDate = formatArticleDate(article.date);
            return (
              <FadeIn key={article.slug} delay={idx * 0.06}>
                <article className="group flex flex-col overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-[0_8px_30px_rgba(44,94,67,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_16px_40px_rgba(44,94,67,0.1)] md:flex-row">
                  {article.image ? (
                    <Link
                      href={`/news/${article.slug}`}
                      aria-label={`Read ${article.title}`}
                      className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden bg-stone-100 md:aspect-auto md:min-h-[260px] md:w-2/5"
                    >
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        sizes="(min-width: 1024px) 440px, (min-width: 768px) 40vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>
                  ) : null}

                  <div className="flex flex-1 flex-col justify-between p-7 sm:p-9 lg:p-10">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-sm">
                        <span className="rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary">
                          {article.category}
                        </span>
                        <time
                          dateTime={article.date}
                          className="font-medium text-stone-500"
                        >
                          {formattedDate}
                        </time>
                      </div>

                      <h3 className="mt-4 font-serif text-2xl font-bold leading-snug text-primary transition-colors group-hover:text-accent sm:text-3xl">
                        <Link href={`/news/${article.slug}`}>
                          {article.title}
                        </Link>
                      </h3>

                      <p className="mt-3 line-clamp-3 text-base leading-relaxed text-foreground/75 font-light sm:text-lg">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-stone-100 pt-5">
                      <Link
                        href={`/news/${article.slug}`}
                        className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors"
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
              </FadeIn>
            );
          })}
        </div>
      </section>

      <section className="bg-white border-t border-stone-200/80 py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="font-serif text-3xl font-bold text-primary sm:text-4xl">
              Have an admissions or campus question?
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-foreground/75 font-light sm:text-lg">
              Reach our administration office directly for term dates, Day and
              Boarding options, or campus tour scheduling.
            </p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-semibold text-primary shadow-md hover:bg-primary hover:text-white transition-all"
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
