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

      <section className="py-20 bg-cream">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-serif text-navy mb-6">Conseils pour écrire et transmettre</h1>
          <div className="w-24 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-lg text-navy-light max-w-2xl mx-auto">
            Recueillir les souvenirs d&apos;un proche, écrire sa propre histoire, la transmettre : quelques repères tirés de
            mon métier de biographe familiale.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <ul className="grid gap-8">
            {articles.map((article) => (
              <li key={article.slug} className="bg-cream-dark p-8 rounded-2xl shadow-lg">
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-navy mb-3">
                  <a href={`/conseils/${article.slug}`} className="hover:text-gold">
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
