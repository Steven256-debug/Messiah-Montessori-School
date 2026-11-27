import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75dvh] items-center bg-paper py-28">
      <div className="mms-container max-w-2xl">
        <p className="num font-display text-3xl font-bold text-accent-text">
          404
        </p>
        <h1 className="mt-3 font-display font-bold text-primary">
          Page not found
        </h1>
        <p className="lead mt-4 text-ink-2">
          That page could not be found on our campus site.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full bg-accent px-7 py-3 text-base font-semibold text-accent-ink shadow-[var(--shadow-card)] transition-[background-color,transform] duration-[var(--dur-short)] ease-[var(--ease-out)] hover:-translate-y-0.5 hover:bg-accent-hover motion-reduce:transition-none"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center whitespace-nowrap rounded-full border border-rule bg-surface px-6 py-3 text-base font-semibold text-primary transition-colors duration-[var(--dur-short)] hover:border-primary hover:bg-primary-soft motion-reduce:transition-none"
          >
            Contact Administration
          </Link>
        </div>
      </div>
    </section>
  );
}
