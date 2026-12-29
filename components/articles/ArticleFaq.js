export default function ArticleFaq({ title, items, renderAnswer }) {
  if (!Array.isArray(items) || items.length === 0 || !title) {
    return null;
  }

  return (
    <section className="space-y-8 py-12" aria-labelledby="faq-heading">
      <header className="max-w-4xl space-y-3">
        <h2
          id="faq-heading"
          className="text-left text-2xl font-bold leading-[1.25] tracking-[-0.01em] text-foreground sm:text-3xl"
        >
          {title}
        </h2>
      </header>
      <div className="max-w-4xl space-y-3">
        {items.map((item, index) => {
          const question = item.question ?? `FAQ ${index + 1}`;
          const answer = item.answer ?? "";
          const summaryId = `faq-summary-${index}`;
          const contentId = `faq-panel-${index}`;

          return (
            <details
              key={index}
              className="faq group rounded-md border border-line bg-card p-5 sm:p-6"
            >
              <summary
                id={summaryId}
                className="flex cursor-pointer items-center justify-between gap-4 text-left text-base font-semibold text-foreground sm:text-lg"
              >
                <span>{question}</span>
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-sm border border-line text-muted transition-colors group-open:border-graphite group-open:bg-accent group-open:text-accent-foreground">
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
              {answer ? (
                <div
                  id={contentId}
                  role="region"
                  aria-labelledby={summaryId}
                  className="faq-panel mt-4 space-y-4 border-t border-line pt-4"
                >
                  {renderAnswer
                    ? renderAnswer(answer)
                    : Array.isArray(answer)
                      ? answer.map((paragraph, pIndex) => (
                          <p key={pIndex} className="text-left text-[1.125rem] leading-[1.7] text-foreground">
                            {paragraph}
                          </p>
                        ))
                      : (
                          <p className="text-left text-[1.125rem] leading-[1.7] text-foreground">{answer}</p>
                        )}
                </div>
              ) : null}
            </details>
          );
        })}
      </div>
    </section>
  );
}
