"use client";

import Image from "next/image";
import Link from "next/link";

export default function BannerImageCarousel({
  images = [],
  href,
  activeIndex = 0,
  onSelect,
  className = "",
}) {
  if (!images.length || !href) {
    return null;
  }

  return (
    <div className={`flex items-center gap-2.5 sm:gap-3 ${className}`}>
      <Link
        href={href}
        className="group relative min-w-0 flex-1 overflow-hidden rounded-md ring-1 ring-accent/40 transition-shadow hover:ring-accent/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        aria-label="View current deal promotion"
      >
        <div className="relative aspect-[468/60] w-full bg-foreground md:aspect-[728/90]">
          {images.map((image, index) => (
            <div
              key={image.src}
              className={`absolute inset-0 transition-opacity duration-[400ms] ease-out ${
                index === activeIndex
                  ? "opacity-100"
                  : "pointer-events-none opacity-0"
              }`}
            >
              {image.srcCompact ? (
                <Image
                  src={image.srcCompact}
                  alt={image.alt}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  className="object-contain md:hidden"
                />
              ) : null}
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={index === 0}
                sizes="(min-width: 768px) 540px, 100vw"
                className={`object-contain ${
                  image.srcCompact ? "hidden md:block" : ""
                }`}
              />
            </div>
          ))}
        </div>
      </Link>

      {images.length > 1 ? (
        <div
          className="flex shrink-0 flex-col items-center justify-center gap-1.5 rounded-full bg-card/5 px-1 py-2"
          aria-label="Promo banner slides"
        >
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              aria-label={`Show promo slide ${index + 1} of ${images.length}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => onSelect?.(index)}
              className={`rounded-full transition-all duration-[220ms] ${
                index === activeIndex
                  ? "h-5 w-1.5 bg-accent "
                  : "h-1.5 w-1.5 bg-card/30 hover:bg-card/55"
              }`}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
