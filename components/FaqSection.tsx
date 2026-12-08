export type FaqItem = {
  question: string;
  answer: string;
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
    <section className="py-20 bg-cream-dark">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-bold text-navy mb-4">{title}</h2>
          <div className="w-16 h-0.5 bg-gold/50 mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {items.map((item) => (
            <div key={item.question} className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl md:text-2xl font-serif font-bold text-navy mb-3">{item.question}</h3>
              <p className="text-lg text-navy-light leading-relaxed">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
