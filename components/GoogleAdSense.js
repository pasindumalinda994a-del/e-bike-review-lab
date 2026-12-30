import Script from 'next/script';
import AnchoredAdSense from '@/components/ads/AnchoredAdSense';
import { categories } from '@/content/categories';
import { allPosts } from '@/content/posts';
import { ADSENSE_SCRIPT_SRC, MOBILE_ANCHOR_ENABLED } from '@/lib/ads';

export default function GoogleAdSense() {
  if (process.env.NODE_ENV === 'development') {
    return null;
  }

  if (MOBILE_ANCHOR_ENABLED) {
    // Mirror the generated routes: home, non-empty categories, and articles.
    const withPosts = new Set(
      allPosts.flatMap((post) => [post.categorySlug, post.brandCategorySlug]),
    );
    const categorySlugs = [
      ...allPosts.map((post) => post.categorySlug),
      ...categories.map((category) => category.slug),
    ].filter((slug) => slug && withPosts.has(slug));
    const eligiblePaths = new Set([
      '/',
      ...categorySlugs.map((slug) => `/${slug}`.toLowerCase()),
      ...allPosts.map((post) => `/${post.categorySlug}/${post.slug}`.toLowerCase()),
    ]);
    return <AnchoredAdSense eligiblePaths={[...eligiblePaths]} />;
  }

  return (
    <Script
      id="google-adsense"
      strategy="afterInteractive"
      src={ADSENSE_SCRIPT_SRC}
      crossOrigin="anonymous"
    />
  );
}
