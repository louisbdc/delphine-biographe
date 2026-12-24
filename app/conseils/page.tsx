import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { articles } from "@/lib/articles";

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

      <section className="section">
        <div className="wrap-read">
          <h1 className="h1 mb-6">Conseils pour écrire et transmettre</h1>
          <p className="lead">
            Recueillir les souvenirs d&apos;un proche, écrire sa propre histoire, la transmettre : quelques repères tirés de
            mon métier de biographe familiale.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap-read">
          <ul className="grid gap-8">
            {articles.map((article) => (
              <li key={article.slug} className="bg-cream-dark p-8 rounded-card shadow-card">
                <h2 className="h3 mb-3">
                  <a href={`/conseils/${article.slug}`} className="hover:text-navy">
                    {article.title}
                  </a>
                </h2>
                <p className="text-lg text-navy-light leading-relaxed">{article.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
