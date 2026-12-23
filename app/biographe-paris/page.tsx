import type { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FaqSection, { type FaqItem } from "@/components/FaqSection";
import RelatedLinks from "@/components/RelatedLinks";

// Uniquement des faits déjà publiés sur le site. Versailles et les Yvelines restent sur /biographe-versailles-yvelines.
export const metadata: Metadata = {
  title: { absolute: "Biographe à Paris et dans les Hauts-de-Seine | Delphine de Lapeyrière" },
  description:
    "Biographe familiale à Paris et dans les Hauts-de-Seine : une première rencontre autour d'un café, des entretiens chez vous, un livre écrit avec votre voix.",
  alternates: { canonical: "/biographe-paris" },
  openGraph: {
    title: "Biographe à Paris et dans les Hauts-de-Seine",
    description: "Une première rencontre autour d'un café, des entretiens chez vous, un livre écrit avec votre voix.",
    url: "/biographe-paris",
    type: "website",
    images: [{ url: "/first_contact2.jpg", width: 2000, height: 1333, alt: "Premier rendez-vous autour d'un café" }],
  },
};

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Le tarif est-il différent à Paris ?",
    answer:
      "Non. Il est de 55 € de l'heure, comme ailleurs. Les frais de transport ne s'ajoutent qu'en dehors de la région parisienne.",
    link: { href: "/tarif-biographe", label: "Le tarif d'un écrivain biographe en détail" },
  },
  {
    question: "Peut-on se voir ailleurs que chez moi ?",
    answer:
      "Oui, dans un café si vous préférez, ou en visio. Je privilégie les entretiens à domicile.",
  },
  {
    question: "Mon parent vit à Paris et moi non : comment faire ?",
    answer:
      "Je le rencontre chez lui, à son rythme, une heure à chaque fois. Il relit le texte après chaque entretien. Vous pouvez m'appeler avant de vous décider, pour me parler de lui et de ce que vous aimeriez garder.",
    link: { href: "/offrir-une-biographie", label: "Offrir une biographie à ses parents ou grands-parents" },
  },
];

const H2 = "text-3xl md:text-4xl font-serif font-medium text-ink leading-tight mb-6";
const LINK = "text-navy-dark underline decoration-navy/40 underline-offset-4 hover:text-ink";

export default function BiographeParis() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: "/" },
          { name: "Biographe à Paris et dans les Hauts-de-Seine", url: "/biographe-paris" },
        ]}
      />
      <Navigation />

      <section className="py-20 md:py-24 bg-cream">
        <div className="container mx-auto px-6 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-serif text-ink leading-tight mb-8 fade-in">
            Biographe à Paris et dans les Hauts-de-Seine
          </h1>
          <p className="text-lg md:text-xl text-ink leading-relaxed max-w-3xl">
            Vous habitez Paris ou sa proche banlieue&nbsp;? Rencontrons-nous d&apos;abord autour d&apos;un café. Si le
            courant passe, je viens ensuite chez vous, une heure à chaque fois, écouter vos souvenirs et en faire un livre.
          </p>
          <Link href="/contact" className="btn-primary mt-10">Prendre rendez-vous</Link>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6 max-w-3xl space-y-14 text-lg text-navy-light leading-relaxed">
          <div>
            <h2 className={H2}>Tout commence par une rencontre</h2>
            <p>
              Confier sa vie à quelqu&apos;un demande de la confiance. Après un premier appel, nous faisons connaissance dans
              un café. Vous me posez vos questions, je vous explique ma façon de travailler, et vous décidez ensuite, sans
              engagement. Pour préparer cet échange, voici{" "}
              <Link href="/conseils/choisir-son-biographe" className={LINK}>les questions à poser pour choisir son biographe</Link>.
            </p>
          </div>

          <div>
            <h2 className={H2}>Des entretiens chez vous, à Paris ou dans le 92</h2>
            <p>
              Je me déplace dans Paris et dans les Hauts-de-Seine. J&apos;arrive avec un cahier, un stylo et un dictaphone.
              Vous racontez, je note. Vous n&apos;avez rien à préparer, sinon quelques photos si vous en avez envie.
            </p>
            <p className="mt-4">
              Vous habitez plus à l&apos;ouest&nbsp;? Je suis installée près de Versailles et je travaille aussi comme{" "}
              <Link href="/biographe-versailles-yvelines" className={LINK}>biographe à Versailles et dans les Yvelines</Link>.
            </p>
          </div>

          <div>
            <h2 className={H2}>Une biographe qui a beaucoup déménagé</h2>
            <p>
              J&apos;ai été tour à tour toulonnaise, parisienne, crozonnaise et havraise, et j&apos;ai vécu à Tahiti, en
              Belgique, en Russie et en Afrique du Sud. Les départs, les nouvelles villes, les adieux et les
              retrouvailles, je les connais. C&apos;est souvent de cela que parle une vie. Voici{" "}
              <Link href="/qui-suis-je" className={LINK}>mon parcours de biographe familiale</Link>.
            </p>
          </div>

          <div>
            <h2 className={H2}>De vos mots à un livre</h2>
            <p>
              Chaque heure d&apos;entretien est suivie de sept heures d&apos;écriture. Vous relisez le texte au fur et à
              mesure, et vous corrigez ce que vous voulez. Pour voir le résultat, lisez ces{" "}
              <Link href="/exemple-biographie-familiale" className={LINK}>exemples de biographies familiales</Link>. Toutes les étapes
              sont décrites dans <Link href="/faire-ecrire-sa-biographie" className={LINK}>faire écrire sa biographie</Link>.
            </p>
          </div>
        </div>
      </section>

      <FaqSection title="Vos questions" items={FAQ_ITEMS} />

      <RelatedLinks
        links={[
          { href: "/avis", label: "Avis sur mon travail de biographe" },
          { href: "/conseils/combien-de-temps-ecrire-une-biographie", label: "Combien de temps pour écrire une biographie" },
          { href: "/conseils/biographe-prete-plume-ecrivain-public", label: "Biographe, prête-plume ou écrivain public" },
          { href: "/pourquoi-ecrire-ses-memoires", label: "Pourquoi écrire ses mémoires" },
        ]}
      />
    </>
  );
}
