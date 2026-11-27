import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  title: string;
  subtitle?: string;
  image?: StaticImageData;
  imageUrl?: string;
  imageAlt?: string;
  objectPosition?: string;
  variant?: "stage" | "banner";
  primaryAction?: { href: string; label: string };
  secondaryAction?: { href: string; label: string };
}

export default function Hero({
  title,
  subtitle,
  image,
  imageUrl,
  imageAlt = "Messiah Montessori School Campus",
  objectPosition = "50% 45%",
  variant = "banner",
  primaryAction,
  secondaryAction,
}: HeroProps) {
  const mediaSrc = image ?? imageUrl;
  const isStatic = Boolean(image);

  if (variant === "stage" && mediaSrc) {
    return (
      <section
        data-surface="dark"
        className="relative flex items-center overflow-hidden bg-primary-deep pt-24 pb-10 text-primary-ink lg:min-h-dvh lg:pt-24 lg:pb-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-primary-ink/15"
        />

        <div className="mms-container relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-5">
            <h1 className="mms-hero-reveal font-display font-bold text-primary-ink">
              {title}
            </h1>

            {subtitle ? (
              <p className="mms-hero-reveal-2 lead mt-5 text-primary-ink/85">
                {subtitle}
              </p>
            ) : null}

            {(primaryAction || secondaryAction) && (
              <div className="mms-hero-reveal-3 mt-7 flex flex-wrap items-center gap-4">
                {primaryAction ? (
                  <Link
                    href={primaryAction.href}
                    className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-7 py-3 text-base font-semibold text-accent-ink shadow-[var(--shadow-card)] transition-[background-color,transform] duration-[var(--dur-short)] ease-[var(--ease-out)] hover:bg-accent-hover active:translate-y-px motion-reduce:transition-none"
                  >
                    <span>{primaryAction.label}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                ) : null}
                {secondaryAction ? (
                  <Link
                    href={secondaryAction.href}
                    className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full border border-primary-ink/40 px-6 py-3 text-base font-semibold text-primary-ink transition-colors duration-[var(--dur-short)] hover:border-primary-ink hover:bg-primary-ink/15 motion-reduce:transition-none"
                  >
                    {secondaryAction.label}
                  </Link>
                ) : null}
              </div>
            )}
          </div>

          <div className="min-w-0 lg:col-span-7 lg:flex lg:justify-end">
            <div className="mms-hero-reveal-2 relative aspect-square w-full max-w-[640px] overflow-hidden rounded-[var(--radius-card)] bg-primary shadow-[var(--shadow-elevated)] outline-1 -outline-offset-1 outline-primary-ink/15 lg:max-h-[72dvh]">
              <Image
                src={mediaSrc}
                alt={imageAlt}
                fill
                fetchPriority="high"
                loading="eager"
                quality={92}
                placeholder={isStatic ? "blur" : "empty"}
                sizes="(min-width: 1024px) 640px, 100vw"
                className="object-cover"
                style={{ objectPosition }}
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      data-surface="dark"
      className="relative overflow-hidden bg-primary-deep pt-28 pb-14 text-primary-ink md:pt-36 md:pb-20"
    >
      <div className="mms-container relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className={`min-w-0 ${mediaSrc ? "lg:col-span-7" : "lg:col-span-9"}`}>
          <h1 className="mms-hero-reveal font-display text-[var(--text-display-s)] font-bold leading-[1.08] text-primary-ink">
            {title}
          </h1>
          {subtitle ? (
            <p className="mms-hero-reveal-2 lead mt-4 text-primary-ink/85">
              {subtitle}
            </p>
          ) : null}
        </div>

        {mediaSrc ? (
          <div className="min-w-0 lg:col-span-5">
            <div className="mms-hero-reveal-2 relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-card)] bg-primary shadow-[var(--shadow-elevated)] outline-1 -outline-offset-1 outline-primary-ink/15">
              <Image
                src={mediaSrc}
                alt={imageAlt}
                fill
                fetchPriority="high"
                loading="eager"
                quality={90}
                placeholder={isStatic ? "blur" : "empty"}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
                style={{ objectPosition }}
              />
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
