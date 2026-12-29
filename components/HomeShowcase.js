"use client";

import Image from "next/image";
import Link from "next/link";

// Get card image for post cards.
function getCardImage(post) {
  return post?.cardImage ?? "/default-og.png";
}

/**
 * Format date string to "MON DD, YYYY / POST BY AUTHOR" format
 */
function formatDateAndAuthor(dateString, post) {
  const author = post?.author || post?.authorName || "";
  if (!dateString) return author ? `POST BY ${author.toUpperCase()}` : "";
  try {
    const date = new Date(dateString);
    const months = [
      "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
      "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"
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
 * Today's highlight section with one large featured article and three smaller articles.
 */
export default function HomeShowcase({ highlight = null, sidebar = [] }) {
  const sidebarPosts = sidebar.slice(0, 3);

  if (!highlight && !sidebarPosts.length) {
    return null;
  }

  return (
    <section aria-labelledby="home-showcase" className="mx-auto flex w-full max-w-[1440px] flex-col px-4 py-12 text-foreground sm:px-6 sm:py-16 md:px-12 md:py-20 lg:px-16">
      <div className="mx-auto w-full max-w-7xl space-y-2">
        <header className="mb-6 sm:mb-8">
          <h2
            id="todays-highlight"
            className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl"
          >
            Today's highlight
          </h2>
        </header>
      
      <div className="grid w-full gap-4 md:grid-cols-2 md:gap-6">
        {/* Left Column: Today's Highlight */}
        <section className="space-y-2">
          {highlight ? (
          <article className="flex h-full flex-col">
            <Link
              href={`/${highlight.categorySlug}/${highlight.slug}`}
              className="m-card flex h-full flex-col"
            >
              <div className="relative aspect-video overflow-hidden rounded-md bg-foreground/5">
                <Image
                  fill
                  src={getCardImage(highlight)}
                  alt={highlight.title}
                  sizes="(min-width: 768px) 66vw, 100vw"
                  className="m-zoom object-cover"
                  priority
                  quality={75}
                />
                {/* Category and Sponsored Tags */}
                <div className="absolute left-4 top-4 flex flex-wrap items-center gap-3 sm:left-6 sm:top-6">
                  {highlight.category && (
                    <span className="rounded bg-card px-3 py-1.5 text-[8px] font-bold uppercase tracking-normal text-foreground sm:px-4 sm:py-2 sm:text-[10px]">
                      {highlight.category}
                    </span>
                  )}
                  {highlight.sponsored && (
                    <span className="flex items-center gap-1.5 rounded-sm bg-foreground px-3 py-1.5 text-[9px] font-medium text-white sm:px-4 sm:py-2 sm:text-[10px]">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-3 w-3 sm:h-3.5 sm:w-3.5"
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
              </div>
              <div className="flex flex-1 flex-col gap-2 py-3 sm:py-4">
                <div className="text-xs font-medium uppercase text-foreground/60">
                  {formatDateAndAuthor(highlight.publishedAt, highlight)}
                </div>
                <h3 className="m-title text-lg font-bold leading-tight text-foreground sm:text-base md:text-lg lg:text-xl xl:text-2xl">
                  {highlight.title}
                </h3>
                {highlight.metaDescription ? (
                  <p className="text-base leading-normal text-foreground sm:text-base">
                    {highlight.metaDescription}
                  </p>
                ) : null}
                <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                  Read More
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="m-arrow h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="M12 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
          </article>
          ) : null}
        </section>

        {/* Right Column: Three Smaller Articles */}
        <aside className="flex flex-col space-y-4">
          {sidebarPosts.map((post, index) => (
            <article
              key={post.slug}
              className="flex h-full flex-col rounded-md"
            >
              <Link
                href={`/${post.categorySlug}/${post.slug}`}
                className="m-card m-card-bordered rounded-md border border-line bg-card flex h-full w-full flex-col md:flex-row md:items-stretch"
              >
                {/* Image Container - Vertical on mobile (aspect-video), horizontal on desktop (4:3) */}
                <div className="relative aspect-video overflow-hidden rounded-md bg-foreground/5 md:aspect-[4/3] md:h-full md:w-auto md:flex-shrink-0">
                  <Image
                    src={getCardImage(post)}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (min-width: 768px) 213px, 160px"
                    className="m-zoom object-cover"
                    loading={index === 0 ? "eager" : "lazy"}
                    quality={75}
                  />
                  {/* Category Tag - Top Left on Image */}
                  <div className="absolute left-4 top-4 flex flex-wrap items-center gap-3 sm:left-6 sm:top-6 md:left-1.5 md:top-1.5 md:gap-0">
                    {post.category && (
                      <span className="rounded bg-card px-3 py-1.5 text-[8px] font-bold uppercase tracking-normal text-foreground sm:px-4 sm:py-2 sm:text-[10px]">
                        {post.category}
                      </span>
                    )}
                  </div>
                </div>
                
                {/* Content Section - Full width on mobile, narrower on desktop */}
                <div className="flex flex-1 flex-col gap-2 px-4 py-3 sm:py-4 md:min-w-0 md:justify-center md:gap-1.5 md:px-4">
                  <div className="text-xs font-medium uppercase text-foreground/60">
                    {formatDateAndAuthor(post.publishedAt, post)}
                  </div>
                  <h3 className="m-title text-lg font-bold leading-tight text-foreground sm:text-base md:text-lg lg:text-lg xl:text-xl md:line-clamp-2">
                    {post.title}
                  </h3>
                  {post.metaDescription ? (
                    <p className="text-base leading-normal text-foreground sm:text-base md:line-clamp-2 md:leading-relaxed">
                      {post.metaDescription}
                    </p>
                  ) : null}
                </div>
              </Link>
            </article>
          ))}
        </aside>
      </div>
      </div>
    </section>
  );
}


