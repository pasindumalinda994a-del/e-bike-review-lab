/* eslint-disable react/prop-types */
"use client";

import Image from "next/image";
import Link from "next/link";

// Get card image for post cards.
function getCardImage(post) {
  return post?.cardImage ?? post?.heroImage ?? "/default-og.png";
}

/**
 * Format date string to "MON DD, YYYY / POST BY AUTHOR" format
 * Reused pattern from other home components for visual consistency.
 */
function formatDateAndAuthor(dateString, post) {
  const author = post?.author || post?.authorName || "";
  if (!dateString) return author ? `POST BY ${author.toUpperCase()}` : "";
  try {
    const date = new Date(dateString);
    const months = [
      "JAN",
      "FEB",
      "MAR",
      "APR",
      "MAY",
      "JUN",
      "JUL",
      "AUG",
      "SEP",
      "OCT",
      "NOV",
      "DEC",
    ];
    const month = months[date.getMonth()];
    const day = date.getDate();
    const year = date.getFullYear();
    const dateStr = `${month} ${day}, ${year}`;
    const authorStr = author ? ` / POST BY ${author.toUpperCase()}` : "";
    return `${dateStr}${authorStr}`;
  } catch {
    return author ? `POST BY ${author.toUpperCase()}` : "";
  }
}

/**
 * LatestPosts
 *
 * Highly customizable 3‑column latest posts grid.
 * The component is intentionally class‑driven so you can easily
 * override spacing, typography, colors, and layout from the parent.
 *
 * @param {Object} props
 * @param {Array<Object>} props.posts - Array of post objects.
 * @param {string} [props.heading='Latest posts'] - Section heading text.
 * @param {number} [props.maxPosts=6] - Maximum number of posts to render.
 * @param {string} [props.containerClassName] - Extra classes for the outer container.
 * @param {string} [props.gridClassName] - Extra classes for the grid wrapper.
 * @param {string} [props.cardClassName] - Extra classes applied to each card.
 */
export default function LatestPosts({
  posts = [],
  heading = "Latest posts",
  maxPosts = 6,
  containerClassName = "",
  gridClassName = "",
  cardClassName = "",
}) {
  const items = Array.isArray(posts) ? posts.slice(0, maxPosts) : [];

  if (!items.length) return null;

  return (
    <section
      aria-labelledby="latest-posts-heading"
      className={`mx-auto flex w-full max-w-[1440px] flex-col px-4 py-12 text-foreground sm:px-6 sm:py-16 md:px-12 md:py-20 lg:px-16 ${containerClassName}`}
    >
      <div className="mx-auto w-full max-w-7xl">
      <header className="mb-6 sm:mb-8">
        <h2
          id="latest-posts-heading"
          className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl"
        >
          {heading}
        </h2>
      </header>

      {/* 3‑column responsive grid */}
      <div
        className={`grid grid-cols-1 gap-2 sm:gap-4 md:grid-cols-2 lg:grid-cols-3 ${gridClassName}`}
      >
        {items.map((post, index) => {
          const href =
            post?.href ??
            (post?.categorySlug && post?.slug
              ? `/${post.categorySlug}/${post.slug}`
              : "#");

          const description =
            post?.metaDescription ?? post?.introduction ?? post?.excerpt ?? "";

          return (
            <article
              key={post?.slug ?? post?.id ?? index}
              className={`flex h-full flex-col rounded-md ${cardClassName}`}
            >
              <Link href={href} className="m-card m-card-bordered rounded-md border border-line bg-card flex h-full flex-col">
                {/* Image: 16:9 ratio with fully rounded corners */}
                <div className="relative w-full overflow-hidden rounded-md bg-foreground/5">
                  <div className="relative aspect-video w-full">
                    <Image
                  fill
                      src={getCardImage(post)}
                      alt={post?.title ?? "Latest post"}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="m-zoom object-cover"
                      priority={index < 3}
                      quality={70}
                    />
                  </div>

                  {/* Category pill – white background, black text, rounded corners */}
                  {post?.category ? (
                    <div className="pointer-events-none absolute left-3 top-3 sm:left-4 sm:top-4">
                      <span className="rounded bg-card px-3 py-1.5 text-[8px] font-bold uppercase tracking-normal text-foreground sm:px-4 sm:py-2 sm:text-[10px]">
                        {post.category}
                      </span>
                    </div>
                  ) : null}
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col gap-2 px-4 pb-5 pt-4 sm:px-5 sm:pb-6 sm:pt-5">
                  <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted sm:text-xs">
                    {formatDateAndAuthor(post?.publishedAt, post)}
                  </p>

                  <h3 className="m-title line-clamp-2 text-lg font-bold leading-tight text-foreground sm:text-base md:text-lg lg:text-lg xl:text-xl">
                    {post?.title}
                  </h3>

                  {description ? (
                    <p className="mt-1 line-clamp-3 text-base leading-normal text-foreground sm:text-base">
                      {description}
                    </p>
                  ) : null}

                 
                </div>
              </Link>
            </article>
          );
        })}
      </div>
      </div>
    </section>
  );
}


