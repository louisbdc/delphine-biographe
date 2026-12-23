import Navigation from "@/components/Navigation";
import { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { featuredTestimonial, otherTestimonials } from "@/lib/data";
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

      <section className="section">
        <div className="wrap-read">
          <h1 className="h1 mb-6">
            Avis clients&nbsp;: ils m&apos;ont confié leur histoire
          </h1>
          <p className="lead">
            Les personnes que j&apos;ai accompagnées, et les proches qui ont lu leur livre, racontent ici ce que ce travail
            leur a apporté.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <figure className="max-w-[900px]">
            <blockquote className="font-serif text-[1.5rem] leading-snug text-ink md:text-[1.9rem]">
              «&nbsp;{featuredTestimonial.text}&nbsp;»
            </blockquote>
            <figcaption className="mt-4 text-lg text-navy-light">{featuredTestimonial.author}</figcaption>
          </figure>
          <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-x-[72px]">
            {otherTestimonials.map((testimonial) => (
              <figure key={testimonial.id}>
                <blockquote className="text-lg leading-relaxed text-ink">«&nbsp;{testimonial.text}&nbsp;»</blockquote>
                <figcaption className="mt-3 text-navy-light">{testimonial.author}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream-dark text-navy-light">
        <div className="wrap-read">
          <h2 className="h2 mb-6">Et si c&apos;était votre histoire&nbsp;?</h2>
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
