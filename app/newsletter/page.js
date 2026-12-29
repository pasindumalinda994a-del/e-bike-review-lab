import JsonLdSchema from '@/components/JsonLdSchema';
import { createPageMetadata } from '@/lib/metadata';
import { SITE_NAME } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'EBikeReviewLab Insider Brief',
  description:
    'Subscribe to the EBikeReviewLab Insider Brief for weekly electric bike testing notes, launch alerts, and field data.',
  path: '/newsletter',
});

const STATUS_MESSAGES = {
  success:
    'You are on the list! Check your inbox (and spam folder) for a confirmation email within a few minutes.',
  'invalid-email':
    'That email address does not look valid. Please double-check and try again.',
  'missing-email': 'Please provide an email address before submitting the form.',
};

export default function NewsletterPage({ searchParams }) {
  const status = searchParams?.success ? 'success' : searchParams?.error ?? null;
  const statusMessage = status ? STATUS_MESSAGES[status] ?? '' : '';

  const subscribeSchema = {
    '@context': 'https://schema.org',
    '@type': 'SubscribeAction',
    name: 'Join the EBikeReviewLab Insider Brief',
    description:
      'Weekly email briefing with electric bike performance data, price alerts, and field-tested buying advice.',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: 'https://www.ebikereviewlab.com/newsletter',
      actionPlatform: ['https://schema.org/DesktopWebPlatform'],
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
    },
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16 text-foreground md:px-0">
      <JsonLdSchema data={subscribeSchema} />
      <header className="space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.08em] text-link">
          Insider Brief
        </p>
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          Stay in the Loop Between Reviews
        </h1>
        <p className="text-base leading-relaxed text-foreground/75 md:text-lg">
          One thoughtful email each week with the data that did not make it into
          our long-form guides—pricing intel, upgrade alerts, and real-world
          reliability notes from ongoing tests.
        </p>
      </header>

      <section className="mt-10 space-y-6 rounded-md border border-line bg-card p-8 sm:p-10">
        <form action="/newsletter/subscribe" method="post" className="space-y-4">
          <label htmlFor="insider-email" className="sr-only">
            Email address
          </label>
          <input
            id="insider-email"
            name="email"
            type="email"
            required
            placeholder="you@outdoorhq.com"
            className="w-full rounded-sm border border-line bg-background px-5 py-4 text-base text-foreground placeholder:text-muted transition-colors focus:border-focus focus:outline-none"
          />
          <button
            type="submit"
            className="btn-primary inline-flex w-full items-center justify-center px-6 py-3 text-sm"
          >
            Subscribe
          </button>
        </form>

        <div className="space-y-2 text-sm leading-relaxed text-foreground/75">
          <p>What to expect:</p>
          <ul className="list-inside list-disc space-y-1">
            <li>Early looks at the electric bikes we are currently testing.</li>
            <li>Weekly price drops, rebates, and stackable promo codes.</li>
            <li>No fluff. No daily blasts. Unsubscribe anytime with one click.</li>
          </ul>
        </div>

        {statusMessage ? (
          <p
            role="status"
            className={`m-fade rounded-md px-4 py-3 text-sm font-medium ${
              status === 'success'
                ? 'bg-accent-tint text-link'
                : 'border border-error/30 bg-card text-error'
            }`}
          >
            {statusMessage}
          </p>
        ) : null}
      </section>
    </div>
  );
}

