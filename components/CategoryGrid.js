"use client";

import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";

// Get card image for category cards.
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

// Category grid used on category landing pages with LatestPosts style.
export default function CategoryGrid({ posts = [], adSlot = null }) {
  if (!posts.length) {
    return null;
  }

  return (
    <section aria-label="Category guides" className="mx-auto flex w-full max-w-[1440px] flex-col px-4 pt-8 pb-12 text-foreground sm:px-6 sm:pt-10 sm:pb-16 md:px-12 md:pt-12 md:pb-20 lg:px-16">
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid grid-cols-1 gap-2 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, index) => {
          const description =
            post?.metaDescription ?? post?.introduction ?? post?.excerpt ?? "";

          return (
            <Fragment key={post.slug}>
            <article
              className="flex h-full flex-col rounded-md"
            >
              <Link
                href={`/${post.categorySlug}/${post.slug}`}
                className="m-card m-card-bordered rounded-md border border-line bg-card flex h-full flex-col"
              >
                {/* Image: 16:9 ratio with fully rounded corners */}
                <div className="relative w-full overflow-hidden rounded-md bg-foreground/5">
                  <div className="relative aspect-video w-full">
                    <Image
                  fill
                      src={getCardImage(post)}
                      alt={post.title ?? "Category guide"}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="m-zoom object-cover"
                      priority={index < 3}
                      quality={70}
                      loading={index < 3 ? undefined : "lazy"}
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
                    {post.title}
                  </h3>

                  {description ? (
                    <p className="mt-1 line-clamp-3 text-base leading-normal text-foreground sm:text-base">
                      {description}
                    </p>
                  ) : null}
                </div>
              </Link>
            </article>
            {/* Six cards fill complete rows at every grid width. */}
            {index === 5 && adSlot ? <div className="ad-slot-grid">{adSlot}</div> : null}
            </Fragment>
          );
        })}
        </div>
      </div>
    </section>
  );
}

