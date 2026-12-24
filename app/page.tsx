import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Introduction from "@/components/Introduction";
import { Steps, Pricing, Reviews } from "@/components/HomeSections";
import Contact from "@/components/Contact";
import RelatedLinks from "@/components/RelatedLinks";
import FaqSection, { type FaqItem } from "@/components/FaqSection";

// Canonique posée page par page : une page qui l'oublierait ne doit pas désigner l'accueil.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Qu'est-ce qu'une biographe familiale ?",
    answer:
      "Une biographe familiale écrit le récit de vie d'une personne à partir d'entretiens : elle écoute ses souvenirs, les met en mots et en fait un livre imprimé, transmis à ses enfants et petits-enfants.",
  },
  {
    question: "Où se déroulent les entretiens ?",
    answer:
      "Je suis basée dans les Yvelines, près de Versailles. Les entretiens ont lieu chez vous à Versailles, dans les Yvelines, à Paris et dans les Hauts-de-Seine, ou en visio. Ailleurs en France, je me déplace sur demande.",
  },
  {
    question: "Récit ciblé ou biographie complète : quelle différence ?",
    answer:
      "Le récit ciblé raconte une période précise (l'enfance, la guerre, une rencontre, un événement marquant) en une dizaine de séances. La biographie complète retrace toute une vie, de la naissance à aujourd'hui, en 15 à 20 séances.",
  },
];

export default function Home() {
  return (
    <>
      <Navigation />
      <Hero />
      <Steps />
      <Introduction />
      <Pricing />
      <Reviews />
      <FaqSection title="Biographe familiale : vos questions" items={FAQ_ITEMS} />
      <Contact />
      <RelatedLinks
        links={[
          { href: "/pourquoi-ecrire-ses-memoires", label: "Pourquoi écrire ses mémoires" },
          { href: "/conseils/ecrire-sa-biographie", label: "Écrire sa biographie seul ou avec un biographe" },
          { href: "/conseils/ecrire-l-histoire-de-sa-famille", label: "Écrire l'histoire de sa famille" },
          { href: "/conseils", label: "Tous les conseils pour écrire son histoire" },
        ]}
      />
    </>
  );
}
