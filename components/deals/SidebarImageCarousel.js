"use client";

import Image from "next/image";
import Link from "next/link";

export default function SidebarImageCarousel({
  images = [],
  href,
  activeIndex = 0,
  onSelect,
  onLinkClick,
}) {
  if (!images.length || !href) {
    return null;
  }

  return (
    <div className="flex w-full flex-col gap-2">
      <Link
        href={href}
        onClick={onLinkClick}
        className="group relative block w-full overflow-hidden rounded-md ring-1 ring-accent/40 transition-shadow hover:ring-accent/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        aria-label="View current deal promotion"
      >
        <div className="relative aspect-square w-full bg-foreground">
          {images.map((image, index) => (
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              fill
              priority={index === 0}
              sizes="(min-width: 1024px) 300px, 100vw"
              className={`object-cover transition-opacity duration-[400ms] ease-out ${
                index === activeIndex
                  ? "opacity-100"
                  : "pointer-events-none opacity-0"
              }`}
            />
          ))}
        </div>
      </Link>

      {images.length > 1 ? (
        <div
          className="flex items-center justify-center gap-1.5 rounded-full bg-card/5 px-2.5 py-1.5"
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
                  ? "h-1.5 w-4 bg-accent "
                  : "h-1.5 w-1.5 bg-card/30 hover:bg-card/55"
              }`}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
