"use client";

import Image from "next/image";
import Link from "next/link";
import { categories } from "@/content/categories";
import { brandArticles } from "@/content/posts/brand-articles";
import AnimatedButton from "@/components/AnimatedButton";

// Global footer with navigation, resources, and contact details.
export default function SiteFooter() {
  const currentYear = new Date().getFullYear();
  const brandPageSlugs = brandArticles.map(
    (article) => article.brandCategorySlug ?? article.categorySlug,
  );
  const brandCategorySlugs = new Set(brandPageSlugs);
  const featuredBrands = Array.from(
    new Map(
      brandArticles.map((article) => [
        article.brandCategorySlug ?? article.categorySlug,
        {
          href: `/${article.brandCategorySlug ?? article.categorySlug}`,
          label: article.brandCategory ?? article.category,
        },
      ]),
    ).values(),
  );
  const featuredCategories = categories.filter(
    (category) => !brandCategorySlugs.has(category.slug),
  );

  return (
    <footer className="surface-dark border-t border-line bg-background">
      {/* Top section */}
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-4 py-10 sm:px-6 sm:py-12 md:flex-row md:items-start md:justify-between md:px-12 lg:px-16">
        {/* Brand + description + CTA */}
        <div className="max-w-xl space-y-5 md:max-w-2xl">
          <Link href="/" className="inline-flex items-center">
            <Image
              src="/EBRLLogo.png"
              alt="EBikeReviewLab"
              width={190}
              height={60}
              className="h-12 w-auto brightness-0 invert sm:h-14 md:h-16"
            />
          </Link>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            EBikeReviewLab is a participant in various affiliate partner programs
            with e-bike manufacturers and retailers, including Aventon, Ride1Up,
            Rad Power Bikes, Blix, and others. These affiliate programs are designed
            to provide a means for sites to earn advertising fees by advertising and
            linking to partner websites. When you make a purchase through our affiliate
            links, we may earn a commission at no additional cost to you. These
            commissions help fund our product testing and editorial coverage.
          </p>
          <AnimatedButton
            href="/newsletter"
            className="mt-2"
          >
            Get the Insider Brief
          </AnimatedButton>
        </div>
        {/* Link columns */}
        <div className="flex w-full flex-col gap-8 text-sm text-foreground sm:flex-row sm:justify-end md:w-auto md:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted sm:text-sm">
              Reviews by Brand
            </p>
            <ul className="mt-3 space-y-2.5 sm:mt-4">
              {featuredBrands.map((brand) => (
                <li key={brand.href}>
                  <Link href={brand.href} className="transition-colors hover:text-link hover:underline">
                    {brand.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted sm:text-sm">
              Reviews by Categories
            </p>
            <ul className="mt-3 space-y-2.5 sm:mt-4">
              {featuredCategories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/${category.slug}`}
                    className="transition-colors hover:text-link hover:underline"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted sm:text-sm">
              Company
            </p>
            <ul className="mt-3 space-y-2.5 sm:mt-4 text-foreground">
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-link hover:underline"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-link hover:underline"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="transition-colors hover:text-link hover:underline"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="transition-colors hover:text-link hover:underline"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-muted sm:flex-row sm:px-6 sm:py-6 sm:text-sm md:px-12 lg:px-16">
          <p className="order-2 text-center sm:order-1 sm:text-left">
            © {currentYear} EBikeReviewLab. All rights reserved.
          </p>
          <p className="order-1 text-[10px] text-muted sm:order-2 sm:text-xs">
            Curated with care to keep riders informed and ready for the next
            charge.
          </p>
        </div>
      </div>
    </footer>
  );
}
