import Link from "next/link";
import Navigation from "@/components/Navigation";
import Image from "next/image";
import { Metadata } from "next";
import CallToAction from "@/components/CallToAction";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FaqSection, { type FaqItem } from "@/components/FaqSection";
import ArticleList from "@/components/ArticleList";
import RelatedLinks from "@/components/RelatedLinks";

export const metadata: Metadata = {
  title: { absolute: "Offrir une biographie à ses parents ou grands-parents" },
  description: "Offrir le livre de leur vie à ses parents ou grands-parents : des entretiens chez eux, un récit qu’ils relisent chapitre par chapitre, un livre pour toute la famille.",
  alternates: { canonical: "/offrir-une-biographie" },
  openGraph: {
    title: "Offrir une biographie à ses parents ou grands-parents",
    description: "Cadeau pour vos aînés, démarche personnelle ou simple envie de ne pas oublier : à qui s’adresse une biographie familiale.",
    url: "/offrir-une-biographie",
    type: "article",
    images: [{ url: "/partage/offrir-une-biographie.jpg", width: 1200, height: 630, alt: "Une femme aux cheveux gris et deux enfants se tiennent la main sur un chemin" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Offrir une biographie à ses parents ou grands-parents",
    description: "À qui s’adresse une biographie familiale ?",
    images: ["/partage/offrir-une-biographie.jpg"],
  },
};

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Comment offrir une biographie à ses parents ?",
    answer:
      "Contactez-moi pour un premier échange, gratuit et sans engagement. Je rencontre ensuite votre parent autour d’un café, ou en visio s’il habite loin de Paris, puis nous fixons des entretiens d’une heure, chez lui, à son rythme.",
  },
  {
    question: "Combien coûte une biographie offerte ?",
    answer:
      "Mon tarif est de 55 € de l’heure, réglé séance par séance : environ 4 400 € pour un récit ciblé, 6 600 € à 8 800 € pour une biographie complète, hors impression.",
  },
  {
    question: "Mon parent pourra-t-il relire son livre ?",
    answer:
      "Oui. Après chaque entretien, je lui soumets le texte : il valide, corrige, supprime ou ajoute ce qu’il souhaite. Je ne raconte que ce qu’il a bien voulu me confier.",
  },
  {
    question: "Est-il possible d’offrir un exemplaire à chaque membre de la famille ?",
    answer:
      "Oui. À la fin, vous commandez à l’imprimeur le nombre d’exemplaires que vous souhaitez, pour environ 17 € à 22 € par livre selon le nombre de pages.",
  },
];

const OCCASIONS = [
  {
    title: "Un cadeau à offrir",
    text: "Vous avez une grand-mère qui aime raconter ses souvenirs, ou un grand-père plutôt silencieux mais vous savez que sa vie a été riche. Vous aimez écouter les souvenirs des plus anciens, vous leur posez souvent des questions sur leur vie. Offrez-leur de raconter leurs souvenirs et d’en faire un livre. C’est un magnifique cadeau pour eux et pour vous !",
    image: "/present_to_offer.jpg",
    alt: "Une femme aux cheveux gris et deux enfants se tiennent la main sur un chemin",
  },
  {
    title: "Un cadeau à se faire",
    text: "Vous avez vécu une épreuve et vous avez besoin de mettre des mots dessus, une période de votre vie vous a particulièrement marqué et vous aimeriez en laisser une trace écrite…",
    image: "/Gift_to_make_yourself.jpg",
    alt: "Une vague se brise sur une jetée, par gros temps",
  },
  {
    title: "Pour ne pas oublier",
    text: "Vous avez retrouvé des lettres émouvantes, touchantes, importantes, photographie d’une époque révolue. Que diriez-vous d’en faire un livre en y ajoutant votre touche, des renseignements, des photos, votre témoignage ?",
    image: "/to_not_forget.jpg",
    alt: "Lettres et actes anciens écrits à la plume",
  },
];

export default function PourQui() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: "/" },
          { name: "Offrir une biographie", url: "/offrir-une-biographie" },
        ]}
      />
      <Navigation />

      {/* Hero Section : Portrait Élégant */}
      <section className="section-intro">

        <div className="wrap-read">
          <div className="text-left">
            <h1 className="h1 mb-6">
              Offrir une biographie à ses parents ou grands-parents
            </h1>
            <p className="lead">
              Offrir une biographie, c’est offrir à un parent des entretiens chez lui et le livre de sa vie,
              qu’il relit chapitre par chapitre.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap-read space-y-8">
          <h2 className="h2">Comment préparer ce cadeau</h2>
          <div>
            <h3 className="h3 mb-2">En parler avant, plutôt que faire la surprise</h3>
            <p>
              Votre parent sera le narrateur&nbsp;: encore faut-il qu’il en ait le désir. Dites-lui simplement ce que
              vous aimeriez garder de lui&nbsp;: une époque, une histoire que vous lui avez toujours entendu raconter. S’il hésite,
              proposez-lui une première rencontre, sans rien décider.
            </p>
          </div>
          <div>
            <h3 className="h3 mb-2">Choisir entre toute une vie et une période</h3>
            <p>
              Une dizaine d’entretiens suffisent pour raconter l’enfance, une guerre ou une rencontre&nbsp;; une vie
              entière en demande quinze à vingt. Lisez ensemble ces{" "}
              <Link href="/exemple-biographie-familiale" className="link">exemples de biographies familiales</Link> pour vous faire une idée.
            </p>
          </div>
          <div>
            <h3 className="h3 mb-2">S’y prendre plusieurs mois à l’avance</h3>
            <p>
              Pour un anniversaire ou une fête de famille, prévoyez une marge confortable&nbsp;: voici{" "}
              <Link href="/conseils/combien-de-temps-ecrire-une-biographie" className="link">combien de temps il faut pour écrire une biographie</Link>.
              Un anniversaire de mariage approche&nbsp;? Voyez les{" "}
              <Link href="/conseils/cadeau-noces-d-or-parents" className="link">idées de cadeau pour les noces d’or de ses parents</Link>.
            </p>
          </div>
          <div>
            <h3 className="h3 mb-2">Trouver l’occasion qui convient</h3>
            <p className="mb-4">Certains choisissent un <Link href="/conseils/cadeau-depart-retraite" className="link">départ à la retraite</Link>, les <Link href="/conseils/cadeau-80-ans" className="link">80 ans d’un parent</Link>, des <Link href="/conseils/cadeau-noces-de-diamant" className="link">noces de diamant</Link> ou <Link href="/conseils/cadeau-noel-grands-parents" className="link">Noël avec les grands-parents</Link>. D’autres préfèrent la <Link href="/conseils/cadeau-fete-des-meres" className="link">fête des mères</Link>, la <Link href="/conseils/cadeau-fete-des-peres" className="link">fête des pères</Link> ou la <Link href="/conseils/cadeau-fete-des-grands-meres" className="link">fête des grands-mères</Link>.</p>
            <p>Vous hésitez encore&nbsp;? Ces articles comparent d’autres idées de cadeaux&nbsp;: pour ses <Link href="/conseils/cadeau-grands-parents" className="link">grands-parents</Link>, pour une <Link href="/conseils/cadeau-grand-mere" className="link">grand-mère</Link>, pour un <Link href="/conseils/cadeau-grand-pere" className="link">grand-père</Link>, pour une <Link href="/conseils/cadeau-personne-agee" className="link">personne âgée</Link> et pour des <Link href="/conseils/cadeau-parents-qui-ont-tout" className="link">parents qui ont tout</Link>.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="h2 mb-8">À offrir, à se faire, ou pour ne pas oublier</h2>
          <div className="grid gap-10 md:grid-cols-3">
            {OCCASIONS.map((occasion) => (
              <div key={occasion.title}>
                <Image
                  src={occasion.image}
                  alt={occasion.alt}
                  width={640}
                  height={427}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="mb-5 aspect-[2/1] w-full rounded-card object-cover md:aspect-[3/2]"
                />
                <h3 className="h3 mb-2">{occasion.title}</h3>
                <p>{occasion.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection title="Offrir une biographie : vos questions" items={FAQ_ITEMS} />

      <CallToAction title="Parlons de la personne à qui vous pensez">
        Racontez-moi qui elle est et ce que vous aimeriez garder d’elle. Je fais ensuite sa connaissance avant de commencer les entretiens.
      </CallToAction>

      <RelatedLinks
        links={[
          { href: "/tarif-biographe", label: "Le tarif d’un écrivain biographe" },
          { href: "/conseils/cadeau-grands-parents", label: "Idées de cadeaux pour ses grands-parents" },
          { href: "/pourquoi-ecrire-ses-memoires", label: "Pourquoi écrire ses mémoires" },
          { href: "/avis", label: "Avis des familles sur les livres" },
          { href: "/conseils/questions-a-poser-a-ses-grands-parents", label: "Questions à poser à ses grands-parents" },
        ]}
      />
      <ArticleList group="offrir" />
    </>
  );
}