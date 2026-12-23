import Image from "next/image";

export type TimelineItem = {
  title: string;
  summary: string;
  paragraphs: string[];
  image: string;
  alt: string;
  link?: { href: string; label: string };
};

type TimelineProps = {
  items: TimelineItem[];
};

export default function Timeline({ items }: TimelineProps) {
  return (
    <ol className="space-y-14">
      {items.map((step, index) => (
        <li key={step.title} className="grid items-start gap-5 md:grid-cols-[1.7fr_1fr] md:gap-[72px]">
          <div>
            <h2 className="h2">
              {index + 1}. {step.title}
            </h2>
            <p className="lead mt-3">{step.summary}</p>
            <div className="mt-4 space-y-4">
              {step.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {step.link && (
                <p>
                  <a href={step.link.href} className="link">{step.link.label}</a>
                </p>
              )}
            </div>
          </div>
          <Image
            src={step.image}
            alt={step.alt}
            width={800}
            height={600}
            sizes="(min-width: 768px) 380px, 100vw"
            className="aspect-[2/1] w-full rounded-card object-cover md:aspect-[4/3]"
          />
        </li>
      ))}
    </ol>
  );
}
