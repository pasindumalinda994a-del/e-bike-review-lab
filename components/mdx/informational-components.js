import Link from "next/link";
import Image from "next/image";

/**
 * MDX component map — H2 / body typography matched to MoneyArticle.
 */

const BLUR_DATA_URL =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//9k=";

const H2_CLASS =
  "text-2xl font-bold leading-[1.25] tracking-[-0.01em] text-foreground sm:text-3xl text-left";
const H3_CLASS =
  "text-xl font-semibold leading-[1.3] tracking-[-0.01em] text-foreground sm:text-2xl text-left";
const P_CLASS =
  "text-[1.125rem] leading-[1.7] text-foreground text-left";

export function H2({ children }) {
  return (
    <h2 className={`${H2_CLASS} pt-6`}>
      {children}
    </h2>
  );
}

export function H3({ children }) {
  return (
    <h3 className={`${H3_CLASS} pt-2`}>
      {children}
    </h3>
  );
}

export function Paragraph({ children }) {
  return <p className={P_CLASS}>{children}</p>;
}

export function UnorderedList({ children }) {
  return (
    <ul className="space-y-3 text-left [&>li]:relative [&>li]:pl-6 [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:top-[0.6em] [&>li]:before:h-1.5 [&>li]:before:w-1.5 [&>li]:before:rounded-full [&>li]:before:bg-foreground [&>li]:before:content-['']">
      {children}
    </ul>
  );
}

export function OrderedList({ children }) {
  return (
    <ol className="list-decimal space-y-3 pl-6 text-left marker:font-semibold marker:text-foreground">
      {children}
    </ol>
  );
}

export function ListItem({ children }) {
  return (
    <li className="text-[1.125rem] leading-[1.7] text-foreground">
      {children}
    </li>
  );
}

export function Strong({ children }) {
  return <strong className="font-semibold text-foreground">{children}</strong>;
}

export function Blockquote({ children }) {
  return (
    <blockquote className="border-l-4 border-foreground bg-muted-surface pl-6 pr-4 py-4 sm:pl-8">
      <div className={`${P_CLASS} font-medium`}>{children}</div>
    </blockquote>
  );
}

export function Anchor({ href, children }) {
  const className =
    "font-medium text-link underline decoration-1 underline-offset-4 transition-colors hover:text-link-hover";

  if (href?.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={className} rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function Table({ children }) {
  return (
    <div className="overflow-hidden rounded-md border border-line bg-card ">
      <div className="overflow-x-auto">
        <table className="w-full">{children}</table>
      </div>
    </div>
  );
}

export function TableHead({ children }) {
  return <thead className="bg-muted-surface">{children}</thead>;
}

export function TableBody({ children }) {
  return <tbody>{children}</tbody>;
}

export function TableRow({ children }) {
  return (
    <tr className="border-t border-line transition-colors hover:bg-muted-surface first:border-t-0">
      {children}
    </tr>
  );
}

export function TableHeader({ children }) {
  return (
    <th className="px-4 py-3 text-left text-sm font-semibold text-foreground first:pl-6">
      {children}
    </th>
  );
}

export function TableCell({ children }) {
  return (
    <td className={`px-4 py-3 first:pl-6 ${P_CLASS}`}>
      {children}
    </td>
  );
}

/**
 * FAQ accordion — matches MoneyArticle FAQ toggle design.
 */
export function FAQ({ children, heading = "Frequently Asked Questions" }) {
  return (
    <section className="space-y-8 py-12" aria-labelledby="faq-heading">
      <header className="max-w-4xl space-y-3">
        <h2 id="faq-heading" className={H2_CLASS}>
          {heading}
        </h2>
      </header>
      <div className="max-w-4xl space-y-3">{children}</div>
    </section>
  );
}

export function FAQItem({ question, children }) {
  const summaryId = `faq-${String(question).slice(0, 24).replace(/\W+/g, "-").toLowerCase()}`;

  return (
    <details className="faq group rounded-md border border-line bg-card p-5 sm:p-6">
      <summary
        id={summaryId}
        className="flex cursor-pointer items-center justify-between gap-4 text-left text-base font-semibold text-foreground sm:text-lg"
      >
        <span>{question}</span>
        <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md border border-line text-muted transition-colors group-open:border-graphite group-open:bg-accent group-open:text-accent-foreground">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5 transition-transform group-open:rotate-45"
            aria-hidden="true"
          >
            <path d="M12 5v14" />
            <path d="M5 12h14" />
          </svg>
        </span>
      </summary>
      <div
        id={`${summaryId}-panel`}
        role="region"
        aria-labelledby={summaryId}
        className="faq-panel mt-4 space-y-4 border-t border-line pt-4 [&_p]:text-[1.125rem] [&_p]:leading-[1.7] [&_p]:text-foreground"
      >
        {children}
      </div>
    </details>
  );
}

/**
 * Inline article image — use inside MDX bodies only.
 * Matches MoneyArticle buyers-guide image proportions (16/9, rounded).
 */
export function ArticleImage({ src, alt = "", caption }) {
  if (!src) return null;

  return (
    <figure className="my-8 max-w-4xl">
      <div className="relative aspect-video w-full overflow-hidden rounded-md">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 768px, (min-width: 768px) 90vw, 100vw"
          className="object-cover"
          quality={75}
          placeholder="blur"
          blurDataURL={BLUR_DATA_URL}
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 text-sm leading-normal tracking-normal text-muted">
          {caption}
        </figcaption>
      ) : alt ? (
        <figcaption className="sr-only">{alt}</figcaption>
      ) : null}
    </figure>
  );
}

export function RelatedGuides({ guides = [], heading = "Further Reading & Resources" }) {
  if (!guides.length) return null;

  return (
    <section className="space-y-6 py-4">
      <h2 className={H2_CLASS}>{heading}</h2>
      <ul className="space-y-3">
        {guides.map((guide) => {
          const title = guide?.title;
          const url = guide?.url;
          if (!title || !url) return null;
          return (
            <li key={url}>
              <Link
                href={url}
                className="m-link group inline-flex items-center gap-2 text-base font-medium text-link transition-colors hover:text-foreground"
              >
                <span className="border-b border-transparent group-hover:border-current">
                  {title}
                </span>
                <span className="m-arrow inline-block" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Default MDX element → component map for MDXRemote */
export const informationalMdxComponents = {
  h2: H2,
  h3: H3,
  p: Paragraph,
  ul: UnorderedList,
  ol: OrderedList,
  li: ListItem,
  strong: Strong,
  a: Anchor,
  blockquote: Blockquote,
  table: Table,
  thead: TableHead,
  tbody: TableBody,
  tr: TableRow,
  th: TableHeader,
  td: TableCell,
  FAQ,
  FAQItem,
  ArticleImage,
  RelatedGuides,
};
