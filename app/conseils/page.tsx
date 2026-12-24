import type { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import CallToAction from "@/components/CallToAction";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { articles, type ArticleGroup } from "@/lib/articles";

export const metadata: Metadata = {
  title: { absolute: "Conseils pour écrire et transmettre son histoire" },
  description:
    "Conseils d'une biographe familiale pour recueillir les souvenirs de ses proches, écrire sa biographie et transmettre son histoire.",
  alternates: { canonical: "/conseils" },
  openGraph: {
    title: "Conseils pour écrire et transmettre son histoire",
    description: "Recueillir les souvenirs de ses proches, écrire sa biographie, transmettre son histoire.",
    url: "/conseils",
    type: "website",
    images: [{ url: "/delphine_first_page.jpg", width: 1280, height: 879, alt: "Delphine de Lapeyrière, biographe familiale" }],
  },
};

const GROUPS: { id: ArticleGroup; title: string }[] = [
  { id: "ecrire", title: "Écrire soi-même" },
  { id: "biographe", title: "Choisir un biographe et préparer le livre" },
  { id: "offrir", title: "Offrir et transmettre" },
];

export default function Conseils() {
  return (
    <>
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
            Recueillir les souvenirs d&apos;un proche, écrire sa propre histoire, la transmettre : quelques repères tirés de
            mon métier de biographe familiale.
          </p>
        </div>
      </section>

      {GROUPS.map((group) => {
        const inGroup = articles.filter((article) => article.group === group.id);
        const featured = inGroup.filter((article) => article.featured);
        const others = inGroup.filter((article) => !article.featured);
        return (
          <section key={group.id} className="section">
            <div className="wrap">
              <h2 className="h2 mb-6">{group.title}</h2>
              <div className="grid gap-8 md:grid-cols-2 md:gap-[72px]">
                {featured.map((article) => (
                  <div key={article.slug} className="self-start rounded-card bg-white p-7 shadow-card md:p-9">
                    <h3 className="h3 mb-3">
                      <Link href={`/conseils/${article.slug}`} className="link">{article.title}</Link>
                    </h3>
                    <p>{article.description}</p>
                  </div>
                ))}
                <ul className="divide-y divide-line self-start">
                  {others.map((article) => (
                    <li key={article.slug}>
                      <Link href={`/conseils/${article.slug}`} className="link block py-4 text-xl leading-snug">{article.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        );
      })}

      <CallToAction title="Une question que ces pages n'abordent pas&nbsp;?">
        Posez-la-moi au téléphone ou par écrit, même si votre projet n&apos;est encore qu&apos;une idée. Nous regardons ensuite ensemble par où commencer.
      </CallToAction>
    </>
  );
}
