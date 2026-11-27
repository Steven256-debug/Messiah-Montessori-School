import Image, { type StaticImageData } from "next/image";

interface ScrollImageProps {
  src: StaticImageData | string;
  alt: string;
  sizes: string;
  aspectClassName?: string;
  className?: string;
  imageClassName?: string;
  objectPosition?: string;
  caption?: string;
  preload?: boolean;
  quality?: number;
  width?: number;
  height?: number;
}

/**
 * Framed school photography component with Arc Optical Club scroll settle
 * (`scale(1.045) -> 1` on scroll enter inside an overflow-clipped container),
 * crisp Next.js Image optimization, and automatic blur-up on static imports.
 */
export function ScrollImage({
  src,
  alt,
  sizes,
  aspectClassName = "aspect-[4/3]",
  className = "",
  imageClassName = "",
  objectPosition = "50% 35%",
  caption,
  preload = false,
  quality = 90,
  width,
  height,
}: ScrollImageProps) {
  const isStatic = typeof src !== "string";

  return (
    <figure className={`m-0 flex flex-col ${className}`}>
      <div
        data-reveal="card"
        className={`relative w-full overflow-hidden rounded-[var(--radius-card)] bg-paper-2 shadow-[var(--shadow-card)] ${aspectClassName}`}
      >
        <div data-reveal="image" className="relative h-full w-full">
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            quality={quality}
            preload={preload}
            placeholder={isStatic ? "blur" : "empty"}
            width={!isStatic ? width : undefined}
            height={!isStatic ? height : undefined}
            className={`object-cover ${imageClassName}`}
            style={{ objectPosition }}
          />
        </div>
      </div>
      {caption ? (
        <figcaption className="mt-3 text-sm leading-relaxed text-ink-2">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
