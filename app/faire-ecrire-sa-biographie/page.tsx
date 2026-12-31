import Link from "next/link";
import Navigation from "@/components/Navigation";
import ProcessDiagram from "@/components/ProcessDiagram";
import Timeline, { type TimelineItem } from "@/components/Timeline";
import { Metadata } from "next";
import CallToAction from "@/components/CallToAction";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FaqSection, { type FaqItem } from "@/components/FaqSection";
import ArticleList from "@/components/ArticleList";
import RelatedLinks from "@/components/RelatedLinks";

export const metadata: Metadata = {
  title: { absolute: "Faire écrire sa biographie : les étapes avec une biographe" },
  description: "Faire écrire sa biographie par une biographe : premier contact, entretiens, écriture, validation et impression de votre livre, étape par étape.",
  alternates: { canonical: "/faire-ecrire-sa-biographie" },
  openGraph: {
    title: "Faire écrire sa biographie : les étapes",
    description: "Premier contact, entretiens, écriture, validation, impression : ma méthode pas à pas pour écrire votre biographie.",
    url: "/faire-ecrire-sa-biographie",
    type: "article",
    images: [{ url: "/partage/faire-ecrire-sa-biographie.jpg", width: 1200, height: 630, alt: "Entretien de biographie près d’une cheminée" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Faire écrire sa biographie : les étapes",
    description: "Premier contact, entretiens, écriture, validation, impression.",
    images: ["/partage/faire-ecrire-sa-biographie.jpg"],
  },
};

const timelineSteps: TimelineItem[] = [
  {
    title: "Nous faisons connaissance",
    summary: "Un premier appel, puis une rencontre autour d’un café, ou en visio.",
    paragraphs: [
      "Après un premier contact téléphonique, si vous habitez Paris ou sa proche banlieue, je vous propose une rencontre informelle autour d’un café. Nous faisons connaissance, je réponds à vos éventuelles questions et si vous souhaitez vous lancer dans cette aventure, nous prenons rendez-vous pour le premier entretien.",
      "Si vous habitez en dehors de Paris et de sa proche banlieue, la première rencontre pour faire connaissance se passera en visio. Nous aviserons ensemble pour la suite.",
    ],
    image: "/first_contact2.jpg",
    alt: "Deux tasses de café et des biscuits sur une table",
  },
  {
    title: "Les entretiens",
    summary: "Je vous écoute avec attention pendant une heure.",
    paragraphs: [
      "Un entretien dure une heure. Il se passe généralement chez vous, dans un café si vous préférez ou même en visio. Je privilégie la première option. J’arrive avec mes oreilles ouvertes et attentives, un cahier, un stylo et un dictaphone. Je prends tout en note, l’enregistrement me sert de support éventuel pour vérifier un nom, une date.",
      "Au cours de ces entretiens vous allez me parler de vous, de vos souvenirs d’enfance, de votre vie de famille, professionnelle, de vos réflexions sur la vie. Je ne vous poserai pas ou peu de questions, c’est vous qui mènerez les entretiens sauf si je sens qu’il faut creuser un peu plus.",
      "Vous pourrez agrémenter vos propos de photos que vous aurez choisies en avance et qui vous aideront peut-être à retrouver des souvenirs bien enfouis. Une biographie complète demande de quinze à vingt entretiens.",
    ],
    image: "/entretien.jpg",
    alt: "Delphine, carnet sur les genoux, écoute un homme près d’une cheminée",
  },
  {
    title: "L’écriture",
    summary: "Je transforme vos mots en récit littéraire.",
    paragraphs: [
      "Après chaque entretien, j’ai sept heures de travail d’écriture. Je retranscris de façon plus littéraire, je construis un récit vivant tout en gardant votre style, votre ton. C’est votre histoire, elle doit être à votre image, je ne raconterai que ce que vous avez bien voulu me confier.",
      "Je vous soumets mes écrits après chaque entretien afin que vous validiez, que vous corrigiez, que vous supprimiez ou rajoutiez des éléments. Nous sommes alors prêts pour l’entretien suivant.",
    ],
    image: "/writing_job.jpg",
    alt: "Mains sur le clavier d’un ordinateur portable, un texte à l’écran",
  },
  {
    title: "Le livre",
    summary: "Vous choisissez les photos et le titre, puis l’imprimeur réalise vos exemplaires.",
    paragraphs: [
      "Une fois votre récit validé, les photos choisies et le titre trouvé, j’envoie le fichier à un imprimeur qui imprime d’abord un bon à tirer. Après relecture et corrections éventuelles, vous commandez le nombre d’exemplaires que vous souhaitez.",
    ],
    image: "/hero.jpg",
    alt: "Main qui écrit au stylo plume",
    link: { href: "/conseils/imprimer-sa-biographie", label: "Imprimer sa biographie : format, papier et exemplaires" },
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Biographe, prête-plume ou écrivain public : quelle différence ?",
    answer:
      "Le biographe écrit le récit de votre vie à partir d’entretiens, pour votre famille. Le prête-plume et l’écrivain public répondent à d’autres besoins.",
    link: { href: "/conseils/biographe-prete-plume-ecrivain-public", label: "Biographe, prête-plume ou écrivain public : les différences" },
  },
  {
    question: "Combien d’entretiens faut-il pour écrire une biographie ?",
    answer:
      "Tout dépend de ce que vous souhaitez raconter : comptez quinze à vingt entretiens d’une heure pour une biographie complète, et une dizaine pour un récit ciblé sur une période de votre vie.",
  },
  {
    question: "À quel rythme se déroulent les entretiens ?",
    answer:
      "Je suggère un entretien tous les quinze jours maximum pour éviter de perdre le fil de vos souvenirs. À ce rythme, dix entretiens prennent environ cinq mois et vingt entretiens environ neuf mois. À un entretien par semaine, comptez moitié moins.",
    link: { href: "/conseils/combien-de-temps-ecrire-une-biographie", label: "Combien de temps faut-il pour écrire une biographie ?" },
  },
  {
    question: "Les entretiens peuvent-ils se faire en visio ?",
    answer:
      "Oui. Un entretien se passe généralement chez vous, dans un café si vous préférez, ou en visio. Je privilégie la rencontre chez vous ; si vous habitez loin de Paris, nous pouvons alterner avec des séances en visio.",
    link: { href: "/biographe-a-distance", label: "Travailler avec une biographe à distance" },
  },
  {
    question: "Ce que je raconte reste-t-il confidentiel ?",
    answer:
      "Je ne raconte que ce que vous avez bien voulu me confier. Après chaque entretien, vous relisez le texte et vous corrigez, supprimez ou ajoutez ce que vous souhaitez. L’enregistrement me sert seulement à vérifier un nom ou une date.",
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
      <section className="section-intro">

        <div className="wrap-read">
          <div className="text-left">
            <h1 className="h1 mb-6">
              Comment faire écrire sa biographie&nbsp;?
            </h1>
            <p className="lead">
              Vous me racontez votre vie, une heure à la fois. Je l’écris, vous relisez, et nous recommençons jusqu’au livre imprimé.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-cream-dark">
        <div className="wrap">
          <h2 className="sr-only">Les étapes en un coup d’œil</h2>
          <ProcessDiagram />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Timeline items={timelineSteps} />
        </div>
      </section>

      <section className="section">
        <div className="wrap-read">
          <h2 className="h2 mb-6">Bien préparer son projet</h2>
          <p>Avant de vous engager, prenez le temps de <Link href="/conseils/choisir-son-biographe" className="link">choisir votre biographe</Link>&nbsp;: l’écoute et la confiance comptent autant que la plume. Une fois le récit terminé, viendront la <Link href="/conseils/mise-en-page-livre" className="link">mise en page du livre</Link>, le choix de la <Link href="/conseils/relier-un-livre" className="link">reliure</Link>, puis la question de ses lecteurs, entre <Link href="/conseils/autoedition-ou-tirage-prive" className="link">tirage privé et autoédition</Link>.</p>
        </div>
      </section>

      <FaqSection title="Questions fréquentes" items={FAQ_ITEMS} />

      <CallToAction title="Commençons par un appel">
        Vous me parlez de votre projet, je réponds à vos questions. Si le projet vous convient, nous fixons la date du premier entretien.
      </CallToAction>

      <RelatedLinks
        links={[
          { href: "/tarif-biographe", label: "Le tarif d’un écrivain biographe" },
          { href: "/avis", label: "Les avis de celles et ceux que j’ai accompagnés" },
          { href: "/conseils/ecrire-sa-biographie", label: "Écrire sa biographie : seul ou accompagné" },
          { href: "/exemple-biographie-familiale", label: "Exemples de biographies familiales" },
          { href: "/biographe-versailles-yvelines", label: "Biographe à Versailles et dans les Yvelines" },
          { href: "/biographe-paris", label: "Biographe à Paris et dans les Hauts-de-Seine" },
          { href: "/biographe-a-distance", label: "Biographe à distance, partout en France" },
        ]}
      />
      <ArticleList group="biographe" />
    </>
  );
}

