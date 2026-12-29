"use client";

import Link from "next/link";
import Image from "next/image";
import { categories } from "@/content/categories";
import { brandArticles } from "@/content/posts/brand-articles";

// Icon-based grid to quickly jump into the main categories.
export default function HomeCategories() {
  const brandPageSlugs = brandArticles.map(
    (article) => article.brandCategorySlug ?? article.categorySlug,
  );
  const brandCategorySlugs = new Set(
    brandPageSlugs,
  );
  const categoryOnlyItems = categories.filter(
    (category) => !brandCategorySlugs.has(category.slug)
  );

  return (
    <section
      aria-labelledby="top-categories"
      className="mx-auto flex w-full max-w-[1440px] flex-col px-4 py-12 text-foreground sm:px-6 sm:py-16 md:px-12 md:py-20 lg:px-16 bg-background"
    >
      <div className="mx-auto w-full max-w-7xl space-y-10 sm:space-y-12">
        <header className="mb-6 sm:mb-8">
          <h2
            id="top-categories"
            className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl"
          >
            Top Categories
          </h2>
        </header>

        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {categoryOnlyItems.map((category) => {
            const href = `/${category.slug}`;
            return (
              <li key={href} className="w-full">
                <Link
                  href={href}
                  data-reveal={category.heroImage ? "" : undefined}
                  className="cat-card m-card relative isolate flex h-full flex-col items-center justify-center rounded-md border border-line bg-card p-5 text-center lg:p-6"
                >
                  {/* Photo layer, revealed on hover and keyboard focus */}
                  {category.heroImage && (
                    <div
                      className="cat-media pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[7px]"
                      aria-hidden="true"
                    >
                      <Image
                        src={category.heroImage}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                      <div className="absolute inset-0 bg-graphite/75" />
                    </div>
                  )}

                  <div className="relative z-10 flex w-full flex-1 flex-col items-center gap-3 text-center">
                    <div className="cat-thumb relative aspect-square w-20 shrink-0 overflow-hidden rounded-md bg-foreground/5">
                      {category.heroImage && (
                        <Image
                          src={category.heroImage}
                          alt={category.name}
                          fill
                          className="object-cover rounded-md"
                          sizes="80px"
                        />
                      )}
                    </div>
                    <h3 className="cat-title text-lg font-bold leading-tight tracking-tight text-foreground sm:text-xl">
                      {category.name}
                    </h3>
                    <p className="cat-desc line-clamp-2 text-base leading-normal text-muted">
                      {category.description}
                    </p>
                    <span className="cat-cta mt-auto inline-flex items-center justify-center gap-2 pt-1 text-sm font-semibold text-foreground">
                      Explore category
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-accent text-accent-foreground">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.25"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="m-arrow h-4 w-4"
                          aria-hidden="true"
                        >
                          <path d="M5 12h14" />
                          <path d="M12 5l7 7-7 7" />
                        </svg>
                      </span>
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* <div className="mx-auto max-w-7xl">
        <div className="mt-16 rounded-md border border-foreground/10 bg-gradient-to-br from-accent/5 to-accent/10 px-6 py-10  sm:mt-20 sm:px-10 sm:py-14 md:px-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1.5fr)_minmax(0,2fr)] md:items-center md:gap-12">
          <div className="space-y-4 text-left sm:space-y-5">
            <h3 className="text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl md:text-4xl">
              Welcome to EBikeReviewLab
            </h3>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-link transition-colors duration-300 hover:text-link-hover sm:text-base"
            >
              Learn more about us
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="space-y-4 text-left sm:space-y-5">
            <p className="text-base leading-relaxed text-foreground/90 sm:text-lg">
              We help you find the best electric bikes through comprehensive testing, unbiased reviews, and up-to-date industry insights. Our mission is to guide you toward confident purchase decisions with detailed guides and real-world testing.
            </p>
            <p className="text-sm italic text-foreground/70 sm:text-base">
              Years of industry experience. Always current. Your trusted e-bike guide.
            </p>
          </div>
        </div>
      </div>
      </div> */}
    </section>
  );
}
