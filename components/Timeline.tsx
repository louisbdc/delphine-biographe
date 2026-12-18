import Image from "next/image";

export type TimelineItem = {
  title: string;
  headline?: string;
  body?: string;
  reverse?: boolean;
  image?: string;
  alt?: string;
  width?: number;
  height?: number;
};

type TimelineProps = {
  items: TimelineItem[];
};

const SENTENCES_PER_PARAGRAPH = 3;

// Découpe un long texte en paragraphes de quelques phrases, plus faciles à lire.
function toParagraphs(text: string): string[] {
  const sentences = text.match(/[^.!?]+[.!?]+(?:\s|$)/g) ?? [text];
  const paragraphs: string[] = [];
  for (let i = 0; i < sentences.length; i += SENTENCES_PER_PARAGRAPH) {
    paragraphs.push(sentences.slice(i, i + SENTENCES_PER_PARAGRAPH).join("").trim());
  }
  return paragraphs;
}

export default function Timeline({ items }: TimelineProps) {
  return (
    <ol className="mx-auto mt-10 max-w-3xl space-y-16">
      {items.map((step, index) => (
        <li key={step.title} className="border-l-2 border-line pl-6 md:pl-10">
          <p className="text-lg font-semibold text-navy-light">
            Étape {index + 1}&nbsp;: {step.title}
          </p>
          {step.headline ? (
            <h3 className="mt-2 text-2xl md:text-3xl font-serif font-medium text-ink leading-tight">{step.headline}</h3>
          ) : null}
          {step.body ? (
            <div className="mt-4 space-y-4 text-lg text-navy-light leading-relaxed">
              {toParagraphs(step.body).map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          ) : null}
          {step.image ? (
            <Image
              src={step.image}
              alt={step.alt || step.title}
              width={step.width || 800}
              height={step.height || 600}
              sizes="(min-width: 768px) 720px, 100vw"
              className="mt-6 h-64 md:h-80 w-full rounded-2xl object-cover shadow-md"
            />
          ) : null}
        </li>
      ))}
    </ol>
  );
}
