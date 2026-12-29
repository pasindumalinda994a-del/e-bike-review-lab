"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

/**
 * Format date string to "MON DD, YYYY" format (matching Hero.js pattern)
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
 * Featured Posts Carousel Component
 * Displays 5 featured posts in a carousel format with pagination dots
 * Matches the style from Hero.js but adapted for sidebar
 */
export default function FeaturedPostsCarousel({ posts = [] }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  if (!posts || posts.length === 0) {
    return null;
  }

  // Get card image for post (following CategoryGrid pattern)
  const getCardImage = (post) => {
    return post?.cardImage ?? post?.heroImage ?? "/default-og.png";
  };


  // Format date and author similar to Hero.js
  const formatDateAndAuthor = (post) => {
    if (!post) return "";
    const dateStr = post.publishedAt ? formatDate(post.publishedAt) : "";
    const author = post.author || post.authorName || "";
    const authorStr = author ? ` / ${author.toUpperCase()}` : "";
    return dateStr ? `${dateStr}${authorStr}` : authorStr || "";
  };

  return (
    <div className="flex flex-col">
      {/* Featured Post Cards, stacked so slides crossfade */}
      <div className="mb-4 grid">
      {posts.map((currentPost, index) => currentPost && (
      <article
        key={`${currentPost.slug}-${index}`}
        className="m-slide"
        data-active={index === currentSlide}
        aria-hidden={index !== currentSlide}
      >
        <Link
          href={`/${currentPost.categorySlug}/${currentPost.slug}`}
          tabIndex={index !== currentSlide ? -1 : undefined}
          className="m-card block rounded-md"
        >
          {/* Image Container */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-md">
            <Image
              src={getCardImage(currentPost)}
              alt={currentPost.title || currentPost.h1 || "Featured post"}
              fill
              sizes="(min-width: 1024px) 300px, 100vw"
              className="m-zoom object-cover"
              quality={75}
            />

            {/* Category Tag */}
            {currentPost.category && (
              <div className="absolute left-3 top-3 rounded-md bg-card px-2.5 py-1">
                <span className="text-[10px] font-bold uppercase tracking-normal text-foreground">
                  {currentPost.category}
                </span>
              </div>
            )}

            {/* Sponsored Tag */}
            {currentPost.sponsored && (
              <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-md bg-accent px-2.5 py-1">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-accent-foreground"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                  />
                  <path
                    d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>
                <span className="text-[10px] font-semibold text-accent-foreground">
                  Sponsored
                </span>
              </div>
            )}
          </div>

          {/* Content Section */}
          <div className="pt-4">
            {/* Date and Author */}
            {formatDateAndAuthor(currentPost) && (
              <div className="mb-2 text-xs font-medium text-muted">
                {formatDateAndAuthor(currentPost)}
              </div>
            )}

            {/* Title */}
            {(currentPost.title || currentPost.h1) && (
              <h4 className="m-title text-base font-bold leading-tight text-foreground line-clamp-2">
                {currentPost.title || currentPost.h1}
              </h4>
            )}
          </div>
        </Link>
      </article>
      ))}
      </div>

      {/* Pagination Dots */}
      {posts.length > 1 && (
        <div className="flex items-center justify-center gap-2">
          {posts.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentSlide(index)}
              className="m-dot"
              aria-current={index === currentSlide ? "true" : undefined}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
