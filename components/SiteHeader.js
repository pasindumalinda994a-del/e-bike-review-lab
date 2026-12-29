"use client";

import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, X, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { categories } from '@/content/categories';
import { brandArticles } from '@/content/posts/brand-articles';
import AnimatedButton from '@/components/AnimatedButton';

const brandPageSlugs = brandArticles.map(
  (article) => article.brandCategorySlug ?? article.categorySlug,
);
const brandCategorySlugs = new Set(brandPageSlugs);

// Build Reviews > Brand links to brand category pages.
const BRAND_REVIEW_LINKS = Array.from(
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

// Build Reviews > Categories links from category pages (Guides is top-level nav).
const CATEGORY_REVIEW_LINKS = categories
  .filter(
    (category) =>
      !brandCategorySlugs.has(category.slug) && category.slug !== "guides",
  )
  .map((category) => ({
  href: `/${category.slug}`,
  label: category.name,
}));

const TOP_LINKS = [
  { href: "/guides", label: "Guides" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

const NAV_LINK_CLASS =
  "nav-link inline-flex items-center px-3 py-1.5 text-sm font-semibold text-foreground";

function DropdownLink({ href, label }) {
  return (
    <Link
      href={href}
      // The header persists across navigation, so release focus to close the menu.
      onClick={(event) => event.currentTarget.blur()}
      className="menu-link -mx-2 block rounded-sm px-2 py-1.5 text-sm font-semibold leading-5 text-foreground"
    >
      {label}
    </Link>
  );
}

// Top navigation with logo, dynamic category links, and a CTA button.
export default function SiteHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isReviewsOpen, setIsReviewsOpen] = useState(false);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    // Only run on client side after hydration
    if (typeof window === 'undefined') return;

    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-card py-2 shadow-[inset_0_3px_0_var(--graphite)]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col px-4 sm:px-6 md:px-12 lg:px-16">
        <div className="mx-auto w-full max-w-7xl">
          <div className="flex items-center justify-between py-3">
          <div className="flex items-center gap-8">
            {/* Logo */}
            <Link href="/" className="flex items-center z-50">
              <Image
                src="/EBRLLogo.png"
                alt="EBRL"
                width={120}
                height={40}
                priority
                className="h-auto w-auto"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-2">
            <div className="nav-menu-trigger relative flex items-center">
              <button
                type="button"
                className={NAV_LINK_CLASS}
                aria-haspopup="true"
              >
                Reviews
              </button>
              <div className="nav-menu">
                <div className="flex min-w-[520px] rounded-md border border-line bg-card">
                  <div className="min-w-[260px] space-y-0.5 border-r border-line px-4 py-4">
                    <div className="pb-2 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                      Categories
                    </div>
                    {CATEGORY_REVIEW_LINKS.map((link) => (
                      <DropdownLink key={link.href} href={link.href} label={link.label} />
                    ))}
                  </div>
                  <div className="min-w-[220px] space-y-0.5 px-4 py-4">
                    <div className="pb-2 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                      Brand
                    </div>
                    {BRAND_REVIEW_LINKS.map((link) => (
                      <DropdownLink key={link.href} href={link.href} label={link.label} />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {TOP_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className={NAV_LINK_CLASS}>
                {link.label}
              </Link>
            ))}
            </nav>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <AnimatedButton
              href="/contact"
              className="items-center gap-2"
            >
              Let's Talk
              <ArrowRight className="h-4 w-4" />
            </AnimatedButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-sm text-foreground focus:outline-none md:hidden z-50"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2 8h20M2 16h20"
                />
              </svg>
            )}
          </button>
        </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="m-drop absolute left-0 right-0 top-full z-40 h-auto max-h-[calc(100vh-88px)] overflow-y-auto border-b border-line bg-card md:hidden">
          <nav className="mx-auto max-w-6xl px-4 py-6 space-y-4">
            {/* Mobile Reviews Dropdown */}
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setIsReviewsOpen(!isReviewsOpen)}
                aria-expanded={isReviewsOpen}
                className="flex w-full items-center justify-between rounded-md px-4 py-3 text-base font-semibold text-foreground"
              >
                Reviews
                <ChevronDown
                  className={`h-5 w-5 transition-transform duration-200 ${isReviewsOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isReviewsOpen && (
                <div className="m-drop ml-4 space-y-1 border-l-2 border-line pl-4">
                  <p className="px-4 py-1 text-xs font-semibold uppercase tracking-normal text-muted">
                    Brand
                  </p>
                  {BRAND_REVIEW_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block rounded-md px-4 py-2 text-sm font-semibold text-foreground"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <p className="mt-2 px-4 py-1 text-xs font-semibold uppercase tracking-normal text-muted">
                    Categories
                  </p>
                  {CATEGORY_REVIEW_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block rounded-md px-4 py-2 text-sm font-semibold text-foreground"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Links */}
            {TOP_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block rounded-md px-4 py-3 text-base font-semibold text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <AnimatedButton
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-4 items-center justify-start gap-2 px-6 py-3"
            >
              Let's Talk
              <ArrowRight className="h-4 w-4" />
            </AnimatedButton>
          </nav>
        </div>
      )}
    </header>
  );
}
