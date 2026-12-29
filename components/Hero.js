"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

/**
 * @typedef {Object} SlideContent
 * @property {string} [title]
 * @property {string} [description]
 * @property {string} [href]
 * @property {string} [date]
 * @property {string} [author]
 * @property {string} [category]
 * @property {boolean} [sponsored]
 */

/**
 * @typedef {Object} HeroProps
 * @property {string} [title]
 * @property {string} [description]
 * @property {string} [image]
 * @property {string[]} [images]
 * @property {SlideContent[]} [slideContent]
 */

/**
 * Format date string to "MON DD, YYYY"
 */
const formatDate = (dateString) => {
  if (!dateString) return "";
  try {
    const date = new Date(dateString);
    const months = [
      "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
      "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"
    ];
    const month = months[date.getMonth()];
    const day = date.getDate();
    const year = date.getFullYear();
    return `${month} ${day}, ${year}`;
  } catch {
    return dateString;
  }
};

/**
 * Hero component with 3-column grid layout.
 * Top row: 3 smaller article cards
 * Bottom row: 1 large featured article card spanning all columns
 * Maintains SEO optimization with proper h1 and semantic HTML.
 *
 * @param {HeroProps} props
 */
export default function Hero({
  title,
  description,
  image,
  images,
  slideContent = [],
}) {
  // Build slides from images and content
  const slides = useMemo(() => {
    const imageSources = images?.length ? images : image ? [image] : [];

    return imageSources.map((src, index) => ({
      src,
      title: slideContent[index]?.title ?? title ?? "",
      description: slideContent[index]?.description ?? description ?? "",
      href: slideContent[index]?.href ?? "#",
      date: slideContent[index]?.date ?? "",
      author: slideContent[index]?.author ?? "",
      category: slideContent[index]?.category ?? "",
      sponsored: slideContent[index]?.sponsored ?? false,
    }));
  }, [description, image, images, slideContent, title]);

  const [activeCardIndex, setActiveCardIndex] = useState(0);

  if (!slides.length) {
    return null;
  }

  // Get top 3 cards for the grid
  const topCards = slides.slice(0, 3);
  // Get featured card (first slide)
  const featuredCard = slides[0];

  return (
    <section className="mx-auto flex w-full max-w-[1440px] flex-col px-4 pt-2 pb-12 text-foreground sm:px-6 sm:pt-4 sm:pb-16 md:px-12 md:pt-6 md:pb-20 lg:px-16">
      <div className="mx-auto w-full max-w-7xl">
        {/* Mobile: Single Card with Dots | Desktop: 3-Column Grid Layout */}
        <div className="relative">
          {/* Mobile View: stacked slides that crossfade */}
          <div className="m-settle grid md:hidden">
            {topCards.map((card, index) => (
              <Link
                key={`top-card-mobile-${index}`}
                href={card.href}
                aria-hidden={index !== activeCardIndex}
                tabIndex={index !== activeCardIndex ? -1 : undefined}
                data-active={index === activeCardIndex}
                className="m-slide m-card grid grid-cols-[2.5fr_6.5fr] gap-3"
              >
                {/* Card Image with Rounded Corners - Left Side */}
                <div className="relative aspect-[13/9] w-full self-start overflow-hidden rounded-md bg-muted-surface">
                  <Image
                    src={card.src}
                    alt={card.title || "Article image"}
                    fill
                    priority={index === 0}
                    loading={index === 0 ? undefined : "lazy"}
                    className="m-zoom object-cover"
                    sizes="50vw"
                    quality={75}
                  />
                </div>

                {/* Card Content - Right Side */}
                <div className="flex flex-1 flex-col justify-center">
                  {/* Date and Author - Light Grey with Slash Separator - Top */}
                  {(card.date || card.author) && (
                    <div className="mb-2 text-[12px] font-medium uppercase tracking-normal text-muted">
                      {card.date && formatDate(card.date)}
                      {card.date && card.author && " / "}
                      {card.author && <span className="text-muted">{card.author}</span>}
                    </div>
                  )}

                  {/* Title - Bold Black, Truncated */}
                  {card.title && (
                    <h2 className="m-title line-clamp-3 text-lg font-bold leading-tight text-foreground sm:text-xl md:text-lg">
                      {card.title}
                    </h2>
                  )}
                </div>
              </Link>
            ))}
          </div>

          {/* Desktop View: Show all 3 cards in grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-6 md:gap-1 lg:gap-2">
            {topCards.map((card, index) => (
              <Link
                key={`top-card-desktop-${index}`}
                href={card.href}
                className={`m-settle m-card relative grid grid-cols-[4fr_5fr] gap-4 md:pr-6 lg:pr-8 ${
                  index < topCards.length - 1 ? "md:border-r-2 md:border-line" : ""
                }`}
                style={{ "--m-delay": `${index * 60}ms` }}
              >
                {/* Card Image with Rounded Corners - Left Side */}
                <div className="relative aspect-[13/9] w-full overflow-hidden rounded-md bg-muted-surface">
                  <Image
                    src={card.src}
                    alt={card.title || "Article image"}
                    fill
                    priority={index === 0}
                    loading={index === 0 ? undefined : "lazy"}
                    className="m-zoom object-cover"
                    sizes="(max-width: 1024px) 33vw, 25vw"
                    quality={75}
                  />
                </div>

                {/* Card Content - Right Side */}
                <div className="flex flex-1 flex-col justify-center">
                  {/* Date and Author - Light Grey with Slash Separator - Top */}
                  {(card.date || card.author) && (
                    <div className="mb-2 text-[12px] font-medium uppercase tracking-normal text-muted">
                      {card.date && formatDate(card.date)}
                      {card.date && card.author && " / "}
                      {card.author && <span className="text-muted">{card.author}</span>}
                    </div>
                  )}

                  {/* Title - Bold Black, Truncated */}
                  {card.title && (
                    <h2 className="m-title line-clamp-3 text-base font-bold leading-tight text-foreground sm:text-lg md:text-lg">
                      {card.title}
                    </h2>
                  )}
                </div>
              </Link>
            ))}
          </div>

          {/* Dot Navigation - Only visible on mobile */}
          <div className="mt-4 flex justify-center gap-2 md:hidden">
            {topCards.map((_, index) => (
              <button
                key={`dot-${index}`}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveCardIndex(index);
                }}
                className="m-dot"
                aria-current={index === activeCardIndex ? "true" : undefined}
                aria-label={`Go to card ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Bottom Row: Large Featured Article Card - Spans All Columns */}
        <div className="m-settle mt-4 md:mt-5 lg:mt-6" style={{ "--m-delay": "120ms" }}>
          <Link
            href={featuredCard.href}
            className="m-card relative block overflow-hidden rounded-md border border-line bg-card"
          >
            {/* Featured Card Image */}
            <div className="relative grid w-full overflow-hidden bg-muted-surface before:col-start-1 before:row-start-1 before:aspect-square before:w-full md:before:aspect-[22/9]">
              <Image
                src={featuredCard.src}
                alt={featuredCard.title || "Featured article image"}
                fill
                priority
                className="m-zoom object-cover"
                sizes="100vw"
                quality={75}
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-foreground/55" />

              {/* Category and Sponsored Tags */}
              <div className="absolute left-4 top-4 flex flex-wrap items-center gap-3 sm:left-6 sm:top-6">
                {featuredCard.category && (
                  <span className="rounded bg-accent px-3 py-1.5 text-[10px] font-bold uppercase tracking-normal text-accent-foreground sm:px-4 sm:py-2 sm:text-[10px] md:text-[11px]">
                    {featuredCard.category}
                  </span>
                )}
                {featuredCard.sponsored && (
                  <span className="flex items-center gap-1.5 rounded-sm bg-foreground px-3 py-1.5 text-[10px] font-medium text-white sm:px-4 sm:py-2 sm:text-[10px] md:text-[11px]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5 sm:h-3.5 sm:w-3.5"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                      <path d="M2 12h20" />
                    </svg>
                    Sponsored
                  </span>
                )}
              </div>

              {/* Featured Card Content Overlay */}
              <div className="relative col-start-1 row-start-1 mt-12 self-end justify-self-start pl-4 pt-4 pr-6 pb-6 text-white sm:pl-6 sm:pr-8 sm:pb-8 md:mt-16 md:pr-10 md:pb-8 lg:pr-12 lg:pb-12 max-w-[75%] sm:max-w-[65%] md:max-w-[70%] lg:max-w-[50%]">
                {/* Date and Author */}
                <div className="mb-1 flex flex-wrap items-center gap-2 text-[12px] font-medium uppercase tracking-normal text-white/90 sm:mb-2">
                  {featuredCard.date && (
                    <span>{formatDate(featuredCard.date)}</span>
                  )}
                  {featuredCard.author && (
                    <>
                      {featuredCard.date && <span className="text-white/60">•</span>}
                      <span>{featuredCard.author}</span>
                    </>
                  )}
                </div>

                {/* Featured Title - SEO optimized h1 */}
                {featuredCard.title && (
                  <h1 className="text-xl font-bold leading-tight text-white sm:text-2xl md:text-2xl lg:text-3xl">
                    {featuredCard.title}
                  </h1>
                )}

                {/* Featured Description */}
                {featuredCard.description && (
                  <p className="mt-1.5 line-clamp-3 text-base leading-relaxed text-white/95 sm:mt-2 sm:text-base md:text-base lg:line-clamp-3">
                    {featuredCard.description}
                  </p>
                )}
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
