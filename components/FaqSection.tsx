export type FaqItem = {
  question: string;
  answer: string;
  link?: { href: string; label: string };
};

type Props = {
  title: string;
  items: FaqItem[];
};

// FAQ visible + balisage FAQPage générés depuis la même source : le texte balisé est
// toujours identique au texte affiché (exigence Google) et lisible par les moteurs IA.
export default function FaqSection({ title, items }: Props) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <section className="py-[72px] md:py-[104px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-serif font-medium text-ink leading-tight mb-8">{title}</h2>
        {/* <details> natif : accessible au clavier, réponses présentes dans le HTML pour Google et les IA */}
        <div className="border-t border-line">
          {items.map((item) => (
            <details key={item.question} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg md:text-xl font-semibold text-ink hover:text-navy-dark [&::-webkit-details-marker]:hidden">
                {item.question}
                <span
                  aria-hidden="true"
                  className="shrink-0 text-2xl font-light leading-none text-navy transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pb-6 pr-10 text-lg text-navy-light leading-relaxed">
                {item.answer}
                {item.link && (
                  <a href={item.link.href} className="mt-3 block text-navy-dark underline underline-offset-4 hover:text-ink">
                    {item.link.label}
                  </a>
                )}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
