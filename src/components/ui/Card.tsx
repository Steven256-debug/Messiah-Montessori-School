import type { ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";

interface CardProps {
  title: string;
  description: string;
  image?: StaticImageData | string;
  imageAlt?: string;
  objectPosition?: string;
  children?: ReactNode;
  className?: string;
}

export default function Card({
  title,
  description,
  image,
  imageAlt,
  objectPosition = "50% 35%",
  children,
  className = "",
}: CardProps) {
  const isStatic = image !== undefined && typeof image !== "string";

  return (
    <article
      data-reveal="card"
      className={`flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-surface shadow-[var(--shadow-card)] ${className}`}
    >
      {image ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-paper-2">
          <div data-reveal="image" className="relative h-full w-full">
            <Image
              src={image}
              alt={imageAlt || title}
              fill
              sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
              quality={90}
              placeholder={isStatic ? "blur" : "empty"}
              className="object-cover"
              style={{ objectPosition }}
            />
          </div>
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-7 sm:p-8">
        <h3 className="font-display text-2xl font-bold text-primary">{title}</h3>
        <p className="mt-3 flex-1 text-base leading-relaxed text-ink-2">
          {description}
        </p>
        {children ? (
          <div className="mt-6 border-t border-rule/70 pt-5">{children}</div>
        ) : null}
      </div>
    </article>
  );
}
