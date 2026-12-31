import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Navigation from "@/components/Navigation";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import RelatedLinks from "@/components/RelatedLinks";
import ArticleList from "@/components/ArticleList";
import { ARTICLE_GROUPS, articles, getArticle, type Article } from "@/lib/articles";
import { withHeadingIds } from "@/lib/headings";
import { SITE_URL } from "@/lib/schema";

interface Props {
  params: Promise<{ slug: string }>;
}

const shareImageOf = ({ slug }: Article): string => `/partage/conseils/${slug}`;
const sectionOf = ({ group }: Article): string | undefined => ARTICLE_GROUPS.find(({ id }) => id === group)?.title;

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
    alternates: { canonical: url, types: { "application/rss+xml": "/conseils/flux.xml" } },
    openGraph: {
      title: article.title,
      description: article.description,
      url,
      type: "article",
      publishedTime: article.datePublished,
      modifiedTime: article.dateModified ?? article.datePublished,
      section: sectionOf(article),
      authors: ["Delphine de Lapeyrière"],
      images: [{ url: shareImageOf(article), width: 1200, height: 630, type: "image/png", alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: [shareImageOf(article)],
    },
  };
}

// Styles du corps d'article : le contenu vient de lib/articles.tsx en JSX brut.
const PROSE =
  "space-y-6 text-lg leading-[1.65] [&_h2]:pt-6 [&_h2]:font-serif [&_h2]:text-[1.7rem] [&_h2]:font-medium [&_h2]:leading-tight [&_h2]:text-ink [&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-6 [&_ol]:pl-6 [&_li]:mb-2 [&_strong]:text-ink [&_blockquote]:space-y-3 [&_blockquote]:rounded-card [&_blockquote]:bg-cream-dark [&_blockquote]:px-6 [&_blockquote]:py-5 [&_blockquote]:text-ink";

// Au-delà de ce nombre de H2, l'article affiche un sommaire.
const MAX_HEADINGS_WITHOUT_SUMMARY = 5;

const formatDate = (date: string) => new Date(date).toLocaleDateString("fr-FR", { dateStyle: "long", timeZone: "UTC" });

export default async function ArticlePage({ params }: Props) {
  const article = getArticle((await params).slug);
  if (!article) notFound();

  const { content, headings } = withHeadingIds(article.content);
  const updated = article.dateModified && article.dateModified !== article.datePublished ? article.dateModified : null;
  const url = `${SITE_URL}/conseils/${article.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: article.title,
    description: article.description,
    image: [...(article.image ? [article.image] : []), shareImageOf(article)].map((path) => `${SITE_URL}${path}`),
    articleSection: sectionOf(article),
    isPartOf: { "@id": `${SITE_URL}/conseils#collection` },
    datePublished: article.datePublished,
    dateModified: article.dateModified ?? article.datePublished,
    inLanguage: "fr-FR",
    mainEntityOfPage: url,
    author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Delphine de Lapeyrière", url: `${SITE_URL}/qui-suis-je` },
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

      <article className="section-intro">
        <div className="wrap-read">
          <h1 className="h1 mb-5">{article.title}</h1>
          <div className="max-w-[620px]">
            <p className="mb-6 text-ink">{article.intro}</p>
            <p className="mb-8 text-base">
              Par <Link href="/qui-suis-je" className="link">Delphine de Lapeyrière</Link>, biographe familiale ·{" "}
              {updated ? "mis à jour le" : "publié le"}{" "}
              <time dateTime={updated ?? article.datePublished}>{formatDate(updated ?? article.datePublished)}</time>{" "}
              · <Link href="/conseils" className="link whitespace-nowrap">Tous les conseils</Link>
            </p>
            {article.image && (
              <Image
                src={article.image}
                alt={article.imageAlt ?? ""}
                width={1280}
                height={720}
                sizes="(min-width: 768px) 620px, 100vw"
                className="mb-10 aspect-[16/9] w-full rounded-card object-cover"
                priority
              />
            )}
            {headings.length > MAX_HEADINGS_WITHOUT_SUMMARY && (
              <nav aria-labelledby="sommaire" className="mb-10">
                <h2 id="sommaire" className="h3 mb-3">Dans cet article</h2>
                <ul>
                  {headings.map((heading) => (
                    <li key={heading.id}>
                      <a href={`#${heading.id}`} className="link inline-flex min-h-[44px] items-center text-lg">{heading.label}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            <div className={PROSE}>{content}</div>

            <div className="mt-14 p-6 md:p-8 bg-cream-dark rounded-card">
              <p className="h3 mb-6">{article.callToAction}</p>
              <Link
                href="/contact"
                className="btn-primary px-6 sm:px-10"
              >
                Prendre rendez-vous
              </Link>
            </div>
          </div>
        </div>
      </article>

      <RelatedLinks links={article.related} />
      <ArticleList
        group={article.group}
        exclude={[article.slug, ...article.related.map(({ href }) => href.replace("/conseils/", ""))]}
      />
    </>
  );
}
