import type { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FaqSection, { type FaqItem } from "@/components/FaqSection";
import RelatedLinks from "@/components/RelatedLinks";

// Uniquement des faits déjà publiés sur le site. Versailles et les Yvelines restent sur /biographe-versailles-yvelines.
export const metadata: Metadata = {
  title: { absolute: "Biographe à Paris et dans les Hauts-de-Seine, chez vous" },
  description:
    "Biographe familiale à Paris et dans les Hauts-de-Seine : une première rencontre autour d’un café, des entretiens chez vous, un livre écrit avec votre voix.",
  alternates: { canonical: "/biographe-paris" },
  openGraph: {
    title: "Biographe à Paris et dans les Hauts-de-Seine",
    description: "Une première rencontre autour d’un café, des entretiens chez vous, un livre écrit avec votre voix.",
    url: "/biographe-paris",
    type: "website",
    images: [{ url: "/partage/biographe-paris.jpg", width: 1200, height: 630, alt: "Delphine de Lapeyrière, assise près d’une fenêtre, un carnet à la main" }],
  },
};

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Le tarif est-il différent à Paris ?",
    answer:
      "Non. Il est de 55 € de l’heure, comme ailleurs. Les frais de transport ne s’ajoutent qu’en dehors de la région parisienne.",
    link: { href: "/tarif-biographe", label: "Le tarif d’un écrivain biographe en détail" },
  },
  {
    question: "Pouvons-nous nous rencontrer ailleurs que chez moi ?",
    answer:
      "Oui, dans un café si vous préférez, ou en visio. Je privilégie les entretiens à domicile.",
  },
  {
    question: "Mon parent vit à Paris et moi non : comment procéder ?",
    answer:
      "Je le rencontre chez lui, à son rythme, une heure à chaque fois. Il relit le texte après chaque entretien. Vous pouvez m’appeler avant de vous décider, pour me parler de lui et de ce que vous aimeriez garder.",
    link: { href: "/offrir-une-biographie", label: "Offrir une biographie à ses parents ou grands-parents" },
  },
];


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

      <section className="section-intro">
        <div className="wrap-read">
          <h1 className="h1 mb-6">
            Biographe à Paris et dans les Hauts-de-Seine
          </h1>
          <p className="lead">
            Vous habitez Paris ou sa proche banlieue&nbsp;? Rencontrons-nous d’abord autour d’un café. Si la confiance
            s’installe, je viens ensuite chez vous, une heure à chaque fois, écouter vos souvenirs pour en faire un
            livre.
          </p>
          <Link href="/contact" className="btn-primary mt-10">Prendre rendez-vous</Link>
        </div>
      </section>

      <section className="section">
        <div className="wrap-read space-y-14 text-lg text-navy-light leading-relaxed">
          <div>
            <h2 className="h2 mb-6">Tout commence par une rencontre</h2>
            <p>
              Confier sa vie à quelqu’un demande de la confiance. Après un premier appel, nous faisons connaissance dans
              un café. Vous me posez vos questions, je vous explique ma façon de travailler, et vous décidez ensuite, sans
              engagement. Pour préparer cet échange, voici{" "}
              <Link href="/conseils/choisir-son-biographe" className="link">les questions à poser pour choisir son biographe</Link>.
            </p>
          </div>

          <div>
            <h2 className="h2 mb-6">Des entretiens chez vous, à Paris ou dans le 92</h2>
            <p>
              Je me déplace dans Paris et dans les Hauts-de-Seine. J’arrive avec un cahier, un stylo et un dictaphone.
              Vous racontez, je note. Vous n’avez rien à préparer, sinon quelques photos si vous en avez envie.
            </p>
            <p className="mt-4">
              Vous habitez plus à l’ouest&nbsp;? Je suis installée près de Versailles et je travaille aussi comme{" "}
              <Link href="/biographe-versailles-yvelines" className="link">biographe à Versailles et dans les Yvelines</Link>.
            </p>
          </div>

          <div>
            <h2 className="h2 mb-6">Une biographe qui a beaucoup déménagé</h2>
            <p>
              J’ai été tour à tour toulonnaise, parisienne, crozonnaise et havraise, et j’ai vécu à Tahiti, en
              Belgique, en Russie et en Afrique du Sud. Les départs, les nouvelles villes, les adieux et les
              retrouvailles, je les connais. C’est souvent de cela que parle une vie. Voici{" "}
              <Link href="/qui-suis-je" className="link">mon parcours de biographe familiale</Link>.
            </p>
          </div>

          <div>
            <h2 className="h2 mb-6">De vos mots à un livre</h2>
            <p>
              Chaque heure d’entretien est suivie de sept heures d’écriture. Vous relisez le texte au fil de
              l’écriture, et vous corrigez ce que vous souhaitez. Pour voir le résultat, lisez ces{" "}
              <Link href="/exemple-biographie-familiale" className="link">exemples de biographies familiales</Link>. Toutes les étapes
              sont décrites dans <Link href="/faire-ecrire-sa-biographie" className="link">faire écrire sa biographie</Link>.
            </p>
          </div>
        </div>
      </section>

      <FaqSection title="Vos questions" items={FAQ_ITEMS} />

      <RelatedLinks
        links={[
          { href: "/avis", label: "Avis sur mon travail de biographe" },
          { href: "/biographe-a-distance", label: "Biographe à distance, en visio" },
          { href: "/conseils/combien-de-temps-ecrire-une-biographie", label: "Combien de temps pour écrire une biographie" },
          { href: "/conseils/biographe-prete-plume-ecrivain-public", label: "Biographe, prête-plume ou écrivain public" },
          { href: "/pourquoi-ecrire-ses-memoires", label: "Pourquoi écrire ses mémoires" },
        ]}
      />
    </>
  );
}
