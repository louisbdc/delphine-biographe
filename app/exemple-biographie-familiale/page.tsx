import type { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import ArticleList from "@/components/ArticleList";
import RelatedLinks from "@/components/RelatedLinks";
import { EXCERPTS } from "@/lib/excerpts";

export const metadata: Metadata = {
  title: { absolute: "Exemple de biographie familiale : 3 extraits à lire" },
  description:
    "À quoi ressemble une biographie familiale ? Trois extraits de livres écrits à partir d’entretiens : une enfance, un chemin de Compostelle, une nouvelle vie.",
  alternates: { canonical: "/exemple-biographie-familiale" },
  openGraph: {
    title: "Exemple de biographie familiale : 3 extraits à lire",
    description: "Une enfance, un chemin de Compostelle, une nouvelle vie : trois extraits de biographies.",
    url: "/exemple-biographie-familiale",
    type: "article",
    images: [{ url: "/partage/exemple-biographie-familiale.jpg", width: 1200, height: 630, alt: "Une main écrit au stylo plume" }],
  },
};

// Commentaires tirés uniquement du texte des extraits.
const NOTES: Record<string, string> = {
  enfance:
    "Un souvenir d’enfance tient souvent à des détails : une brouette en bois, un surnom, des brocs d’eau mis à chauffer sur le poêle. Ce sont eux qui font revivre une maison et une époque que les petits-enfants n’ont pas connues.",
  pelerinage:
    "Une biographie peut suivre un voyage. Ici, le chemin de Compostelle fait avancer le récit, avec ses rencontres, ses dialogues et un peu d’humour entre mari et femme.",
  "nouvelle-vie":
    "Rien n’oblige à commencer par la naissance. Ce récit s’ouvre sur le jour où tout bascule, puis revient à la mère adoptive qui a élevé le narrateur.",
};

// Paragraphes remplacés par […] sur cette page indexable : santé de tiers, identité et naissance du narrateur.
const OMITTED_PARAGRAPH: Record<string, number> = { pelerinage: 1, "nouvelle-vie": 1 };


export default function ExempleBiographieFamiliale() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: "/" },
          { name: "Exemples de biographies familiales", url: "/exemple-biographie-familiale" },
        ]}
      />
      <Navigation />

      <section className="section-intro">
        <div className="wrap-read">
          <h1 className="h1 mb-6">
            Exemples de biographies familiales&nbsp;: trois extraits
          </h1>
          <p className="lead">
            Une biographie familiale raconte la vie d’une personne avec ses propres mots, le plus souvent à la
            première personne. Voici trois passages écrits à partir d’entretiens&nbsp;: une enfance, un chemin de
            Compostelle, un nouveau départ.
          </p>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-lg">
            {EXCERPTS.map((excerpt) => (
              <li key={excerpt.id}>
                <a href={`#${excerpt.id}`} className="link">{excerpt.title}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="wrap-read section space-y-20">
        {EXCERPTS.map((excerpt) => (
          <section key={excerpt.id} id={excerpt.id} className="scroll-mt-28">
            <h2 className="h2 mb-6">{excerpt.title}</h2>
            <p className="mb-8 text-lg text-navy-light leading-relaxed">{NOTES[excerpt.id]}</p>
            <blockquote className="space-y-5 rounded-card bg-white p-6 font-serif text-xl leading-relaxed text-ink shadow-card md:p-10">
              {excerpt.paragraphs.map((paragraph, index) => (
                <p key={index}>{index === OMITTED_PARAGRAPH[excerpt.id] ? "[…]" : paragraph}</p>
              ))}
            </blockquote>
          </section>
        ))}
      </div>

      <section className="section">
        <div className="wrap-read space-y-14 text-lg text-navy-light leading-relaxed">
          <div>
            <h2 className="h2 mb-6">Ce que ces extraits ont en commun</h2>
            <p>
              Chacun laisse entendre une voix. Pendant les entretiens, je prends tout en note, puis je construis un récit
              vivant en gardant le style et le ton de la personne. Elle relit le texte après chaque entretien&nbsp;: elle
              valide, corrige, supprime ou ajoute. Je ne raconte que ce qu’elle a bien voulu me confier.
            </p>
          </div>

          <div>
            <h2 className="h2 mb-6">Comment s’organise le livre</h2>
            <p>
              Un récit ciblé se concentre sur une période&nbsp;: l’enfance, une guerre, une rencontre. Il demande une
              dizaine d’entretiens. Une biographie complète va de la naissance à aujourd’hui, en quinze à vingt
              entretiens. À la fin, vous choisissez les photos et le titre, puis vient le moment
              d’<Link href="/conseils/imprimer-sa-biographie" className="link">imprimer la biographie</Link>.
            </p>
            <p className="mt-4">
              Le déroulement complet est expliqué dans{" "}
              <Link href="/faire-ecrire-sa-biographie" className="link">faire écrire sa biographie, étape par étape</Link>, et le
              budget dans <Link href="/tarif-biographe" className="link">le tarif d’un écrivain biographe</Link>.
            </p>
          </div>

          <div>
            <h2 className="h2 mb-6">Et si vous écriviez la vôtre&nbsp;?</h2>
            <p>
              Pour écrire seul, partez d’un souvenir précis, comme dans ces extraits&nbsp;: la méthode est dans{" "}
              <Link href="/conseils/comment-ecrire-ses-memoires" className="link">comment écrire ses mémoires</Link>. Si vous préférez
              raconter et me laisser écrire, parlons-en.
            </p>
            <Link href="/contact" className="btn-primary mt-8">Prendre rendez-vous</Link>
          </div>
        </div>
      </section>

      <RelatedLinks
        links={[
          { href: "/avis", label: "Avis de celles et ceux que j’ai accompagnés" },
          { href: "/qui-suis-je", label: "Le parcours de Delphine de Lapeyrière" },
          { href: "/offrir-une-biographie", label: "Offrir une biographie à ses parents" },
          { href: "/conseils/ecrire-l-histoire-de-sa-famille", label: "Écrire l’histoire de sa famille" },
          { href: "/conseils/biographie-autobiographie-memoires", label: "Biographie, autobiographie, mémoires : la différence" },
          { href: "/conseils/choisir-son-biographe", label: "Comment choisir son biographe" },
        ]}
      />
      <ArticleList group="ecrire" />
    </>
  );
}
