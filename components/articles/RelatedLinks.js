import Link from "next/link";

export default function RelatedLinks({ title, links }) {
  if (!Array.isArray(links) || links.length === 0 || !title) {
    return null;
  }

  return (
    <section className="space-y-4" aria-labelledby="related-content">
      <div className="max-w-4xl">
        <h2
          id="related-content"
          className="text-left text-2xl font-bold leading-[1.25] tracking-[-0.01em] text-foreground sm:text-3xl"
        >
          {title}
        </h2>
        <nav aria-label="Related articles">
          <ul className="mt-4 space-y-3">
            {links.map((link, index) => (
              <li key={index}>
                <Link
                  href={link.url}
                  className="group flex items-start gap-3 border-t border-line pt-4 transition-colors hover:text-link"
                >
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-link" />
                  <div>
                    <span className="text-base font-semibold text-foreground group-hover:underline">
                      {link.text || link.title || link.label}
                    </span>
                    {link.description ? (
                      <p className="mt-1 text-sm leading-relaxed text-muted">{link.description}</p>
                    ) : null}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
