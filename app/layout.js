import { Manrope } from 'next/font/google';
import './globals.css';
import DealPopup from '@/components/DealPopup';
import DealsBanner from '@/components/DealsBanner';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import GoogleAdSense from '@/components/GoogleAdSense';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import { getActiveDealPosts } from '@/lib/active-deals';
import {
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  DEFAULT_TWITTER_IMAGE,
} from '@/lib/seo';

const manrope = Manrope({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-manrope',
});

// Default metadata shared across the entire application.
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    'electric bike reviews',
    'e-bike buying guide',
    'field tested e-bikes',
    'electric bike comparisons',
    'e-bike accessories',
    'ebike reviews',
  ],
  openGraph: {
    title: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: 'website',
    images: [
      {
        url: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} default open graph image`,
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    images: [`${SITE_URL}${DEFAULT_TWITTER_IMAGE}`],
  },
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [
      { url: '/icon.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  other: {
    'google-adsense-account': 'ca-pub-7694034398037540',
  },
};

// Viewport configuration for mobile optimization
export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

// Wrap the app with header/footer, fonts, and analytics scripts.
export default function RootLayout({ children }) {
  const activeDeals = getActiveDealPosts();

  return (
    <html lang="en" className={manrope.variable}>
      <body className={`${manrope.className} flex min-h-screen flex-col bg-background text-foreground`} suppressHydrationWarning>
        <>
          <DealsBanner activeDeals={activeDeals} />
          <SiteHeader />
          <main className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <DealPopup activeDeals={activeDeals} />
          <GoogleAnalytics />
          <GoogleAdSense />
        </>
      </body>
    </html>
  );
}

