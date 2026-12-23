import Navigation from "@/components/Navigation";
import Timeline from "@/components/Timeline";
import { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FaqSection, { type FaqItem } from "@/components/FaqSection";
import RelatedLinks from "@/components/RelatedLinks";

export const metadata: Metadata = {
  title: { absolute: "Faire écrire sa biographie : les étapes avec une biographe" },
  description: "Faire écrire sa biographie par une biographe : premier contact, entretiens, écriture, validation et impression de votre livre, étape par étape.",
  alternates: { canonical: "/faire-ecrire-sa-biographie" },
  openGraph: {
    title: "Faire écrire sa biographie : comment ça se passe ?",
    description: "Premier contact, entretiens, écriture, validation, impression : ma méthode pas à pas pour écrire votre biographie.",
    url: "/faire-ecrire-sa-biographie",
    type: "article",
    images: [{ url: "/entretien.jpg", width: 1280, height: 684, alt: "Entretien de biographie" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Faire écrire sa biographie : comment ça se passe ?",
    description: "Premier contact, entretiens, écriture, validation, impression.",
    images: ["/entretien.jpg"],
  },
};

const timelineSteps = [
  {
    title: "Premier contact",
    headline: "Nous nous rencontrons pour faire connaissance",
    body: "Après un premier contact téléphonique, si vous habitez Paris ou sa proche banlieue, je vous propose une rencontre informelle autour d'un café. Nous faisons connaissance, je réponds à vos éventuelles questions et si vous souhaitez vous lancer dans cette aventure, nous prenons rendez-vous pour le premier entretien. Si vous habitez en dehors de Paris et de sa proche banlieue, la première rencontre pour faire connaissance se passera en visio. Nous aviserons ensemble pour la suite.",
    image: "/first_contact2.jpg",
    alt: "Rencontre autour d'un café pour discuter du projet de biographie",
    width: 2000,
    height: 1333,
  },
  {
    title: "Les entretiens",
    headline: "Je vous écoute avec attention pendant une heure",
    body: "Un entretien dure une heure. Il se passe généralement chez vous, dans un café si vous préférez ou même en visio. Je privilégie la première option. J'arrive avec mes oreilles ouvertes et attentives, un cahier, un stylo et un dictaphone. Je prends tout en note, l'enregistrement me sert de support éventuel pour vérifier un nom, une date. Au cours de ces entretiens vous allez me parler de vous, de vos souvenirs d'enfance, de votre vie de famille, professionnelle, de vos réflexions sur la vie. Je ne vous poserai pas ou peu de questions, c'est vous qui mènerez les entretiens sauf si je sens qu'il faut creuser un peu plus. Vous pourrez agrémenter vos propos de photos que vous aurez choisies en avance et qui vous aideront peut-être à retrouver des souvenirs bien enfouis. Une biographie complète demande de quinze à vingt entretiens.",
    reverse: true,
    image: "/entretien.jpg",
    alt: "Prise de notes lors d'un entretien biographique",
    width: 1280,
    height: 684,
  },
  {
    title: "Mon travail d'écriture",
    headline: "Je transforme vos mots en récit littéraire",
    body: "Après chaque entretien, j'ai sept heures de travail d'écriture. Je retranscris de façon plus littéraire, je construis un récit vivant tout en gardant votre style, votre ton. C'est votre histoire, elle doit être à votre image, je ne raconterai que ce que vous avez bien voulu me confier. Je vous soumets mes écrits après chaque entretien afin que vous validiez, que vous corrigiez, que vous supprimiez ou rajoutiez des éléments. Nous sommes alors prêts pour l'entretien suivant.",
    image: "/writing_job.jpg",
    alt: "Travail d'écriture et de rédaction de récit de vie",
    width: 1280,
    height: 853,
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Biographe, prête-plume ou écrivain public : quelle différence ?",
    answer:
      "Le biographe écrit le récit de votre vie à partir d'entretiens, pour votre famille. Le prête-plume et l'écrivain public répondent à d'autres besoins.",
    link: { href: "/conseils/biographe-prete-plume-ecrivain-public", label: "Biographe, prête-plume ou écrivain public : qui fait quoi ?" },
  },
  {
    question: "Combien d'entretiens faut-il pour écrire une biographie ?",
    answer:
      "Tout dépend de ce que vous souhaitez raconter : comptez quinze à vingt entretiens d'une heure pour une biographie complète, et une dizaine pour un récit ciblé sur une période de votre vie.",
  },
  {
    question: "À quel rythme se déroulent les entretiens ?",
    answer:
      "Je suggère un entretien tous les quinze jours maximum pour éviter de perdre le fil de vos souvenirs.",
    link: { href: "/conseils/combien-de-temps-ecrire-une-biographie", label: "Combien de temps faut-il pour écrire une biographie ?" },
  },
  {
    question: "Les entretiens peuvent-ils se faire en visio ?",
    answer:
      "Oui. Un entretien se passe généralement chez vous, dans un café si vous préférez, ou en visio. Je privilégie la rencontre chez vous ; si vous habitez loin de Paris, nous pouvons alterner avec des séances en visio.",
  },
  {
    question: "Ce que je raconte reste-t-il confidentiel ?",
    answer:
      "Je ne raconte que ce que vous avez bien voulu me confier. Après chaque entretien, vous relisez le texte et vous corrigez, supprimez ou ajoutez ce que vous voulez. L'enregistrement me sert seulement à vérifier un nom ou une date.",
  },
  {
    question: "Comment se passe l'impression du livre ?",
    answer:
      "Une fois votre récit validé, les photos choisies et le titre trouvé, j'envoie le fichier à un imprimeur qui imprime d'abord un bon à tirer. Après relecture et corrections éventuelles, vous commandez le nombre d'exemplaires que vous souhaitez.",
    link: { href: "/conseils/imprimer-sa-biographie", label: "Imprimer sa biographie : prix, format et exemplaires" },
  },
];

export default function Comment() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: "/" },
          { name: "Faire écrire sa biographie", url: "/faire-ecrire-sa-biographie" },
        ]}
      />
      <Navigation />

      {/* Hero Section : Portrait Élégant */}
      <section className="relative py-24 bg-cream overflow-hidden">

        <div className="container mx-auto px-6 max-w-4xl relative z-10">
          <div className="text-left">
            <h1 className="text-4xl md:text-6xl font-serif text-ink leading-tight mb-8 fade-in">
              Comment faire écrire sa biographie&nbsp;?
            </h1>
            <p className="text-lg md:text-xl text-ink leading-relaxed max-w-3xl mt-8 text-left">
              Faire écrire sa biographie avec moi se fait en quelques étapes simples : un premier échange gratuit, des entretiens d&apos;une heure chez vous ou en visio, sept heures d&apos;écriture après chaque entretien, votre relecture au fil du récit, puis l&apos;impression de votre livre.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 max-w-5xl">
          <Timeline items={timelineSteps} />
        </div>
      </section>

      <FaqSection title="Questions fréquentes" items={FAQ_ITEMS} />

      {/* Call to Action */}
      <section className="py-20 bg-cream-dark text-navy-light">
        <div className="container mx-auto px-6 max-w-4xl text-left sm:text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-medium text-ink leading-tight mb-6">
            Envie de commencer cette belle aventure&nbsp;?
          </h2>
          <p className="text-xl mb-8">
            Contactez-moi pour une première discussion sans engagement et découvrons ensemble
            comment écrire votre histoire.
          </p>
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
          { href: "/tarif-biographe", label: "Le tarif d'un écrivain biographe" },
          { href: "/avis", label: "Les avis de celles et ceux que j'ai accompagnés" },
          { href: "/conseils/ecrire-sa-biographie", label: "Écrire sa biographie : seul ou accompagné" },
          { href: "/exemple-biographie-familiale", label: "Exemples de biographies familiales" },
          { href: "/biographe-versailles-yvelines", label: "Biographe à Versailles et dans les Yvelines" },
          { href: "/biographe-paris", label: "Biographe à Paris et dans les Hauts-de-Seine" },
        ]}
      />
    </>
  );
}

