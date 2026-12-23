import type { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import RelatedLinks from "@/components/RelatedLinks";
import { EXCERPTS } from "@/lib/excerpts";

export const metadata: Metadata = {
  title: { absolute: "Exemple de biographie familiale : 3 extraits à lire" },
  description:
    "À quoi ressemble une biographie familiale ? Trois extraits de livres écrits à partir d'entretiens : une enfance, un chemin de Compostelle, une nouvelle vie.",
  alternates: { canonical: "/exemple-biographie-familiale" },
  openGraph: {
    title: "Exemple de biographie familiale : 3 extraits à lire",
    description: "Une enfance, un chemin de Compostelle, une nouvelle vie : trois extraits de biographies.",
    url: "/exemple-biographie-familiale",
    type: "article",
    images: [{ url: "/hero.jpg", alt: "Main qui écrit au stylo plume" }],
  },
};

// Commentaires tirés uniquement du texte des extraits.
const NOTES: Record<string, string> = {
  enfance:
    "Un souvenir d'enfance tient souvent à des détails : une brouette en bois, un surnom, des brocs d'eau mis à chauffer sur le poêle. Ce sont eux qui font revivre une maison et une époque que les petits-enfants n'ont pas connues.",
  pelerinage:
    "Une biographie peut suivre un voyage. Ici, le chemin de Compostelle fait avancer le récit, avec ses rencontres, ses dialogues et un peu d'humour entre mari et femme.",
  "nouvelle-vie":
    "Rien n'oblige à commencer par la naissance. Ce récit s'ouvre sur le jour où tout bascule, puis revient à la mère adoptive qui a élevé le narrateur.",
};

// Paragraphes remplacés par […] sur cette page indexable : santé de tiers, identité et naissance du narrateur.
const OMITTED_PARAGRAPH: Record<string, number> = { pelerinage: 1, "nouvelle-vie": 1 };

const H2 = "text-3xl md:text-4xl font-serif font-medium text-ink leading-tight mb-6";
const LINK = "text-navy-dark underline decoration-navy/40 underline-offset-4 hover:text-ink";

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

      <section className="py-20 md:py-24 bg-cream">
        <div className="container mx-auto px-6 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-serif text-ink leading-tight mb-8 fade-in">
            Exemples de biographies familiales&nbsp;: trois extraits
          </h1>
          <p className="text-lg md:text-xl text-ink leading-relaxed max-w-3xl">
            Une biographie familiale raconte la vie d&apos;une personne avec ses propres mots, le plus souvent à la
            première personne. Voici trois passages écrits à partir d&apos;entretiens&nbsp;: une enfance, un chemin de
            Compostelle, un nouveau départ.
          </p>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-lg">
            {EXCERPTS.map((excerpt) => (
              <li key={excerpt.id}>
                <a href={`#${excerpt.id}`} className={LINK}>{excerpt.title}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="container mx-auto px-6 max-w-3xl py-20 space-y-20">
        {EXCERPTS.map((excerpt) => (
          <section key={excerpt.id} id={excerpt.id} className="scroll-mt-28">
            <h2 className={H2}>{excerpt.title}</h2>
            <p className="mb-8 text-lg text-navy-light leading-relaxed">{NOTES[excerpt.id]}</p>
            <blockquote className="space-y-5 rounded-2xl bg-white p-6 font-serif text-xl leading-relaxed text-ink shadow-lg md:p-10">
              {excerpt.paragraphs.map((paragraph, index) => (
                <p key={index}>{index === OMITTED_PARAGRAPH[excerpt.id] ? "[…]" : paragraph}</p>
              ))}
            </blockquote>
          </section>
        ))}
      </div>

      <section className="bg-cream py-20">
        <div className="container mx-auto px-6 max-w-3xl space-y-14 text-lg text-navy-light leading-relaxed">
          <div>
            <h2 className={H2}>Ce que ces extraits ont en commun</h2>
            <p>
              On y entend quelqu&apos;un parler. Pendant les entretiens, je prends tout en note, puis je construis un récit
              vivant en gardant le style et le ton de la personne. Elle relit le texte après chaque entretien&nbsp;: elle
              valide, corrige, supprime ou ajoute. Je ne raconte que ce qu&apos;elle a bien voulu me confier.
            </p>
          </div>

          <div>
            <h2 className={H2}>Comment s&apos;organise le livre</h2>
            <p>
              Un récit ciblé se concentre sur une période&nbsp;: l&apos;enfance, une guerre, une rencontre. Il demande une
              dizaine d&apos;entretiens. Une biographie complète va de la naissance à aujourd&apos;hui, en quinze à vingt
              entretiens. À la fin, vous choisissez les photos et le titre, puis vient le moment
              d&apos;<Link href="/conseils/imprimer-sa-biographie" className={LINK}>imprimer la biographie</Link>.
            </p>
            <p className="mt-4">
              Le déroulement complet est expliqué dans{" "}
              <Link href="/faire-ecrire-sa-biographie" className={LINK}>faire écrire sa biographie, étape par étape</Link>, et le
              budget dans <Link href="/tarif-biographe" className={LINK}>le tarif d&apos;un écrivain biographe</Link>.
            </p>
          </div>

          <div>
            <h2 className={H2}>Et si vous écriviez la vôtre&nbsp;?</h2>
            <p>
              Pour vous lancer seul, partez d&apos;un souvenir précis, comme dans ces extraits&nbsp;: la méthode est dans{" "}
              <Link href="/conseils/comment-ecrire-ses-memoires" className={LINK}>comment écrire ses mémoires</Link>. Si vous préférez
              raconter et me laisser écrire, parlons-en.
            </p>
            <Link href="/contact" className="btn-primary mt-8">Prendre rendez-vous</Link>
          </div>
        </div>
      </section>

      <RelatedLinks
        links={[
          { href: "/avis", label: "Avis de celles et ceux que j'ai accompagnés" },
          { href: "/qui-suis-je", label: "Le parcours de Delphine de Lapeyrière" },
          { href: "/offrir-une-biographie", label: "Offrir une biographie à ses parents" },
          { href: "/conseils/ecrire-l-histoire-de-sa-famille", label: "Écrire l'histoire de sa famille" },
          { href: "/conseils/biographie-autobiographie-memoires", label: "Biographie, autobiographie, mémoires : la différence" },
          { href: "/conseils/choisir-son-biographe", label: "Comment choisir son biographe" },
        ]}
      />
    </>
  );
}
