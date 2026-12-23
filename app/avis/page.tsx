import Navigation from "@/components/Navigation";
import { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { testimonials } from "@/lib/data";
import RelatedLinks from "@/components/RelatedLinks";

export const metadata: Metadata = {
  title: { absolute: "Avis biographe : témoignages sur Delphine de Lapeyrière" },
  description: "Ils m'ont confié leur histoire ou ont lu le livre d'un proche : découvrez les avis et témoignages sur mon travail de biographe familiale.",
  alternates: { canonical: "/avis" },
  openGraph: {
    title: "Avis clients : ils m'ont confié leur histoire",
    description: "Témoignages de personnes accompagnées et de leurs proches sur le livre de leur vie.",
    url: "/avis",
    type: "website",
    images: [{ url: "/delphine_first_page.jpg", width: 1280, height: 879, alt: "Delphine de Lapeyrière, biographe familiale" }],
  },
};

export default function Avis() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: "/" },
          { name: "Avis sur mon travail de biographe", url: "/avis" },
        ]}
      />
      <Navigation />

      <section className="py-24 bg-cream">
        <div className="container mx-auto px-6 max-w-4xl text-left">
          <h1 className="text-4xl md:text-6xl font-serif text-ink leading-tight mb-8 fade-in">
            Avis clients&nbsp;: ils m&apos;ont confié leur histoire
          </h1>
          <p className="text-lg text-navy-light leading-relaxed max-w-3xl">
            Les personnes que j&apos;ai accompagnées, et les proches qui ont lu leur livre, racontent ici ce que ce travail
            leur a apporté.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6 max-w-4xl space-y-10">
          {testimonials.map((t) => (
            <figure key={t.id} className="bg-cream-dark rounded-2xl p-8 md:p-10">
              <blockquote className="text-lg md:text-xl font-serif italic text-ink leading-relaxed">
                « {t.text} »
              </blockquote>
              <figcaption className="mt-6 text-navy-light">{t.author}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="py-20 bg-cream-dark text-navy-light text-left sm:text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-serif font-medium text-ink leading-tight mb-6">Et si c&apos;était votre histoire&nbsp;?</h2>
          <p className="text-lg mb-10">Le premier échange est gratuit et sans engagement.</p>
          <a
            href="/contact"
            className="btn-primary"
          >
            Me contacter
          </a>
        </div>
      </section>
          <RelatedLinks
        links={[
          { href: "/exemple-biographie-familiale", label: "Exemples de biographies familiales" },
          { href: "/qui-suis-je", label: "Le parcours de Delphine de Lapeyrière" },
          { href: "/conseils/choisir-son-biographe", label: "Comment choisir son biographe" },
          { href: "/tarif-biographe", label: "Le tarif d'un écrivain biographe" },
        ]}
      />
    </>
  );
}
