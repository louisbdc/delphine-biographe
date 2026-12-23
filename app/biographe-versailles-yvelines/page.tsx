import Navigation from "@/components/Navigation";
import { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FaqSection, { type FaqItem } from "@/components/FaqSection";
import RelatedLinks from "@/components/RelatedLinks";

// Page locale : uniquement des faits déjà publiés sur le site (zone, déroulé, tarif).
export const metadata: Metadata = {
  title: { absolute: "Biographe à Versailles et dans les Yvelines | Delphine de Lapeyrière" },
  description:
    "Biographe familiale basée dans les Yvelines, près de Versailles : entretiens chez vous, relecture de chaque chapitre, livre imprimé. 55 € de l'heure.",
  alternates: { canonical: "/biographe-versailles-yvelines" },
  openGraph: {
    title: "Biographe à Versailles et dans les Yvelines",
    description: "Des entretiens chez vous, un livre écrit avec votre voix. Premier rendez-vous autour d'un café.",
    url: "/biographe-versailles-yvelines",
    type: "website",
    images: [{ url: "/first_contact2.jpg", width: 2000, height: 1333, alt: "Premier rendez-vous autour d'un café" }],
  },
};

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Vous déplacez-vous à domicile dans les Yvelines ?",
    answer:
      "Oui. Les entretiens ont lieu chez vous, à Versailles, dans les Yvelines, à Paris et dans les Hauts-de-Seine. C'est la formule que je privilégie.",
  },
  {
    question: "Et si mon parent habite loin de Versailles ?",
    answer:
      "Je me déplace ailleurs en France sur demande. Nous pouvons aussi alterner rencontres et séances en visio ; la première rencontre se fait alors en visio.",
  },
  {
    question: "Combien coûte une biographe à Versailles ?",
    answer:
      "Mon tarif est de 55 € de l'heure, soit 440 € la séance (1 heure d'entretien et 7 heures d'écriture). Chaque séance est réglée en avance. Comptez environ 4 400 € pour un récit ciblé et de 6 600 € à 8 800 € pour une biographie complète, impression en plus.",
  },
];

const H2 = "text-3xl md:text-4xl font-serif font-medium text-ink leading-tight mb-6";
const LINK = "text-navy-dark underline decoration-navy/40 underline-offset-4 hover:text-ink";

export default function BiographeVersaillesYvelines() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: "/" },
          { name: "Biographe à Versailles et dans les Yvelines", url: "/biographe-versailles-yvelines" },
        ]}
      />
      <Navigation />

      <section className="py-20 md:py-24 bg-cream">
        <div className="container mx-auto px-6 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-serif text-ink leading-tight mb-8 fade-in">
            Biographe à Versailles et dans les Yvelines
          </h1>
          <p className="text-lg md:text-xl text-ink leading-relaxed max-w-3xl">
            Je suis biographe familiale, installée dans les Yvelines, près de Versailles. Je viens chez vous, ou chez
            votre parent, recueillir ses souvenirs au fil d&apos;entretiens d&apos;une heure, puis j&apos;en fais un livre
            écrit avec sa voix.
          </p>
          <div className="mt-10">
            <a href="/contact" className="btn-primary">Prendre rendez-vous</a>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6 max-w-3xl space-y-14 text-lg text-navy-light leading-relaxed">
          <div>
            <h2 className={H2}>Où se passent les entretiens&nbsp;?</h2>
            <p>
              Chez vous, de préférence&nbsp;: à Versailles, au Chesnay-Rocquencourt, à Saint-Cyr-l&apos;École, à
              Saint-Germain-en-Laye et partout dans les Yvelines. Je suis aussi{" "}
              <a href="/biographe-paris" className={LINK}>biographe à Paris et dans les Hauts-de-Seine</a>. Si vous préférez, nous pouvons nous retrouver dans un café, ou travailler en visio.
            </p>
            <p className="mt-4">
              Ailleurs en France, je me déplace sur demande. Pour un parent qui habite loin, nous pouvons alterner les
              rencontres et les séances en visio.
            </p>
          </div>

          <div>
            <h2 className={H2}>Un premier rendez-vous autour d&apos;un café</h2>
            <p>
              Après un premier contact téléphonique, si vous habitez Paris ou sa proche banlieue, je vous propose une
              rencontre informelle autour d&apos;un café. Nous faisons connaissance, je réponds à vos questions et, si
              vous souhaitez vous lancer, nous prenons rendez-vous pour le premier entretien.
            </p>
          </div>

          <div>
            <h2 className={H2}>Comment se déroule la biographie</h2>
            <p>
              Un entretien dure une heure. Après chaque entretien, j&apos;ai sept heures de travail d&apos;écriture, puis
              je vous soumets le texte&nbsp;: vous validez, corrigez, supprimez ou ajoutez ce que vous voulez. Une
              biographie complète demande de quinze à vingt entretiens, un récit ciblé une dizaine.
            </p>
            <p className="mt-4">
              Le détail de chaque étape&nbsp;:{" "}
              <a href="/faire-ecrire-sa-biographie" className={LINK}>faire écrire sa biographie</a>.
            </p>
          </div>

          <div>
            <h2 className={H2}>Le tarif</h2>
            <p>
              Il faut compter 55 euros × 8 heures par séance. Chaque séance est réglée en avance. Un récit ciblé revient
              à environ 4 400 €, une biographie complète à 6 600 € – 8 800 €, impression en plus. Le détail&nbsp;:{" "}
              <a href="/tarif-biographe" className={LINK}>tarif d&apos;un écrivain biographe</a>.
            </p>
          </div>
        </div>
      </section>

      <FaqSection title="Questions fréquentes" items={FAQ_ITEMS} />

      <section className="py-20 bg-cream-dark">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className={H2}>Parlons de votre projet</h2>
          <p className="text-xl text-navy-light mb-8">
            Appelez-moi au{" "}
            <a href="tel:+33619426686" className="text-ink font-semibold underline underline-offset-4 hover:text-navy-dark whitespace-nowrap">
              06 19 42 66 86
            </a>{" "}
            ou écrivez-moi pour fixer un premier rendez-vous.
          </p>
          <a href="/contact" className="btn-primary">Prendre rendez-vous</a>
        </div>
      </section>

      <RelatedLinks
        links={[
          { href: "/offrir-une-biographie", label: "Offrir une biographie" },
          { href: "/qui-suis-je", label: "Le parcours de Delphine de Lapeyrière" },
          { href: "/avis", label: "Avis sur mon travail de biographe" },
          { href: "/exemple-biographie-familiale", label: "Exemples de biographies familiales" },
          { href: "/conseils/choisir-son-biographe", label: "Comment choisir son biographe" },
          { href: "/conseils/cadeau-noces-d-or-parents", label: "Cadeau de noces d'or pour ses parents" },
        ]}
      />
    </>
  );
}
