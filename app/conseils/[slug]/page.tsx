import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Navigation from "@/components/Navigation";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import RelatedLinks from "@/components/RelatedLinks";
import { articles, getArticle } from "@/lib/articles";
import { SITE_URL } from "@/lib/schema";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  const url = `/conseils/${article.slug}`;
  return {
    title: { absolute: article.title },
    description: article.description,
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description: article.description,
      url,
      type: "article",
      publishedTime: article.datePublished,
      authors: ["Delphine de Lapeyrière"],
      images: [{ url: article.image, alt: article.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: [article.image],
    },
  };
}

// Styles du corps d'article : le contenu vient de lib/articles.tsx en JSX brut.
const PROSE =
  "space-y-6 text-lg text-navy-light leading-relaxed [&_h2]:text-3xl [&_h2]:font-serif [&_h2]:font-bold [&_h2]:text-navy [&_h2]:pt-6 [&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-6 [&_ol]:pl-6 [&_li]:mb-2 [&_strong]:text-navy";

export default async function ArticlePage({ params }: Props) {
  const article = getArticle((await params).slug);
  if (!article) notFound();

  const url = `${SITE_URL}/conseils/${article.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: article.title,
    description: article.description,
    image: `${SITE_URL}${article.image}`,
    datePublished: article.datePublished,
    dateModified: article.datePublished,
    inLanguage: "fr-FR",
    mainEntityOfPage: url,
    author: { "@id": `${SITE_URL}/#person` },
    publisher: { "@id": `${SITE_URL}/#business` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: "/" },
          { name: "Conseils", url: "/conseils" },
          { name: article.title, url: `/conseils/${article.slug}` },
        ]}
      />
      <Navigation />

      <article>
        <header className="py-20 bg-cream">
          <div className="container mx-auto px-6 max-w-3xl text-center">
            <p className="text-gold font-semibold mb-4">
              <Link href="/conseils" className="hover:underline">Conseils</Link>
            </p>
            <h1 className="text-4xl md:text-6xl font-serif text-navy mb-6 leading-tight">{article.title}</h1>
            <p className="text-navy-light">
              Par <a href="/qui-suis-je" className="underline decoration-gold underline-offset-4">Delphine de Lapeyrière</a>, biographe familiale ·{" "}
              <time dateTime={article.datePublished}>
                {new Date(article.datePublished).toLocaleDateString("fr-FR", { dateStyle: "long" })}
              </time>
            </p>
          </div>
        </header>

        <div className="py-16 bg-white">
          <div className="container mx-auto px-6 max-w-3xl">
            <Image
              src={article.image}
              alt={article.imageAlt}
              width={1280}
              height={684}
              sizes="(min-width: 768px) 768px, 100vw"
              className="rounded-2xl shadow-xl w-full h-auto mb-12"
              priority
            />
            <p className="text-xl text-navy leading-relaxed font-semibold mb-8">{article.intro}</p>
            <div className={PROSE}>{article.content}</div>

            <div className="mt-16 p-8 bg-cream-dark rounded-2xl text-center">
              <p className="text-2xl font-serif text-navy mb-6">Envie de transmettre votre histoire ?</p>
              <a
                href="/contact"
                className="inline-block bg-gold text-black text-lg font-bold py-3 px-8 rounded-full hover:bg-navy hover:text-white transition-all duration-300"
              >
                Me contacter, sans engagement
              </a>
            </div>
          </div>
        </div>
      </article>

      <RelatedLinks links={article.related} />
    </>
  );
}
