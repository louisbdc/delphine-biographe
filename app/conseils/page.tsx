import type { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import CallToAction from "@/components/CallToAction";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { ARTICLE_GROUPS, articles } from "@/lib/articles";
import { SITE_URL } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: "Conseils pour écrire et transmettre son histoire" },
  description:
    "Conseils d’une biographe familiale pour recueillir les souvenirs de ses proches, écrire sa biographie et transmettre son histoire.",
  alternates: { canonical: "/conseils", types: { "application/rss+xml": "/conseils/flux.xml" } },
  openGraph: {
    title: "Conseils pour écrire et transmettre son histoire",
    description: "Recueillir les souvenirs de ses proches, écrire sa biographie, transmettre son histoire.",
    url: "/conseils",
    type: "website",
    images: [{ url: "/partage/conseils.jpg", width: 1200, height: 630, alt: "Lettres et actes anciens écrits à la plume" }],
  },
};

const collection = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE_URL}/conseils#collection`,
  url: `${SITE_URL}/conseils`,
  name: "Conseils pour écrire et transmettre son histoire",
  inLanguage: "fr-FR",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  author: { "@id": `${SITE_URL}/#person` },
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: articles.length,
    itemListElement: articles.map(({ slug, title }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: title,
      url: `${SITE_URL}/conseils/${slug}`,
    })),
  },
};

export default function Conseils() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collection) }} />
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: "/" },
          { name: "Conseils", url: "/conseils" },
        ]}
      />
      <Navigation />

      <section className="section-intro">
        <div className="wrap-read">
          <h1 className="h1 mb-6">Conseils pour écrire et transmettre</h1>
          <p className="lead">
            Recueillir les souvenirs d’un proche, écrire sa propre histoire, la transmettre : quelques repères tirés de
            mon métier de biographe familiale.
          </p>
          <nav aria-label="Rubriques" className="mt-8">
            <ul className="flex flex-wrap gap-x-8 gap-y-1">
              {ARTICLE_GROUPS.map(({ id, title }) => (
                <li key={id}>
                  <a href={`#${id}`} className="link inline-flex min-h-[44px] items-center text-lg">{title}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {ARTICLE_GROUPS.map((group) => {
        const inGroup = articles.filter((article) => article.group === group.id);
        const featured = inGroup.find((article) => article.featured);
        const others = inGroup.filter((article) => !article.featured);
        return (
          <section key={group.id} id={group.id} className="section">
            <div className="wrap">
              <h2 className="h2 mb-6">{group.title}</h2>
              {featured && (
                <div className="mb-8 max-w-[760px] rounded-card bg-white p-7 shadow-card md:p-9">
                  <h3 className="h3 mb-3">
                    <Link href={`/conseils/${featured.slug}`} className="link">{featured.title}</Link>
                  </h3>
                  <p>{featured.description}</p>
                </div>
              )}
              <ul className="grid gap-x-[72px] md:grid-cols-2">
                {others.map((article) => (
                  <li key={article.slug} className="border-b border-line">
                    <Link href={`/conseils/${article.slug}`} className="link block py-4 text-xl leading-snug">{article.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <CallToAction title="Une question que ces pages n’abordent pas&nbsp;?">
        Posez-la-moi au téléphone ou par écrit, même si votre projet n’est encore qu’une idée. Nous verrons ensemble par où commencer.
      </CallToAction>
    </>
  );
}
