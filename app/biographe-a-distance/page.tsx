import type { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import CallToAction from "@/components/CallToAction";
import FaqSection, { type FaqItem } from "@/components/FaqSection";
import RelatedLinks from "@/components/RelatedLinks";

// Uniquement des faits déjà publiés sur le site (visio, déplacements, tarif). Pas de page par ville : celle-ci couvre toute la France.
export const metadata: Metadata = {
  title: { absolute: "Biographe à distance : votre livre en visio, partout en France" },
  description:
    "Vous habitez loin de Paris ? Faites écrire votre biographie en visio, ou en alternant avec des rencontres. 55 € de l’heure, premier échange gratuit.",
  alternates: { canonical: "/biographe-a-distance" },
  openGraph: {
    title: "Biographe à distance, en visio, partout en France",
    description: "Des entretiens d’une heure en visio, un texte relu au fil de l’écriture, un livre pour votre famille.",
    url: "/biographe-a-distance",
    type: "website",
    images: [{ url: "/partage/faire-ecrire-sa-biographie.jpg", width: 1200, height: 630, alt: "Entretien de biographie près d’une cheminée" }],
  },
};

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Le tarif est-il le même en visio ?",
    answer:
      "Oui : 55 € de l’heure, soit 440 € la séance, avec une heure d’entretien et sept heures d’écriture. En visio, aucun frais de transport ni d’hébergement ne s’ajoute.",
    link: { href: "/tarif-biographe", label: "Le tarif d’un écrivain biographe en détail" },
  },
  {
    question: "Pouvez-vous venir chez moi, même loin de Paris ?",
    answer:
      "Oui, sur demande. Le transport et, si besoin, l’hébergement sont alors à votre charge. Alterner quelques rencontres et des séances en visio réduit ces frais.",
  },
  {
    question: "Mon parent n’a pas l’habitude de la visio : est-ce un obstacle ?",
    answer:
      "Le plus simple est qu’un proche soit présent pour lancer le premier appel. Parlez-m’en dès notre échange : si la visio ne lui convient pas, nous chercherons ensemble une autre façon de faire.",
  },
];

export default function BiographeADistance() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: "/" },
          { name: "Biographe à distance", url: "/biographe-a-distance" },
        ]}
      />
      <Navigation />

      <section className="section-intro">
        <div className="wrap-read">
          <h1 className="h1 mb-6">Biographe à distance, partout en France</h1>
          <p className="lead">
            Nîmes, Lyon, Brest ou un village sans gare&nbsp;: votre histoire mérite d’être écrite où que vous viviez.
            Nous nous parlons en visio, une heure à la fois, et j’en fais un livre pour votre famille.
          </p>
          <Link href="/contact" className="btn-primary mt-10">Prendre rendez-vous</Link>
        </div>
      </section>

      <section className="section">
        <div className="wrap-read space-y-14">
          <div>
            <h2 className="h2 mb-6">Comment se passe une biographie à distance&nbsp;?</h2>
            <ol className="list-decimal space-y-3 pl-6 text-lg">
              <li><strong className="text-ink">Un premier appel.</strong> Vous me parlez de votre projet, gratuitement et sans engagement.</li>
              <li><strong className="text-ink">Une rencontre en visio.</strong> Nous faisons connaissance et choisissons la suite.</li>
              <li><strong className="text-ink">Des entretiens d’une heure.</strong> Vous racontez, je prends des notes.</li>
              <li><strong className="text-ink">L’écriture et la relecture.</strong> Vous recevez le texte après chaque entretien. Vous corrigez, vous retirez, vous ajoutez.</li>
              <li><strong className="text-ink">Le livre.</strong> Vous choisissez le titre et les photos, puis l’imprimeur réalise vos exemplaires.</li>
            </ol>
            <p className="mt-6">
              Ce sont les mêmes étapes que chez vous, décrites en détail dans{" "}
              <Link href="/faire-ecrire-sa-biographie" className="link">faire écrire sa biographie</Link>.
            </p>
          </div>

          <div>
            <h2 className="h2 mb-6">En visio, ou un peu des deux&nbsp;?</h2>
            <p>
              Je préfère toujours une vraie rencontre, et je le dis volontiers. Mais la distance n’empêche pas la
              confiance. Vous restez dans votre fauteuil, vos photos à portée de main. Si vous le souhaitez, je peux
              aussi me déplacer pour quelques séances et poursuivre en visio.
            </p>
            <p className="mt-4">
              En région parisienne, je viens chez vous&nbsp;: je suis{" "}
              <Link href="/biographe-versailles-yvelines" className="link">biographe à Versailles et dans les Yvelines</Link>, et{" "}
              <Link href="/biographe-paris" className="link">à Paris et dans les Hauts-de-Seine</Link>.
            </p>
          </div>

          <div>
            <h2 className="h2 mb-6">Bien préparer un entretien en visio</h2>
            <ul className="list-disc space-y-3 pl-6 text-lg">
              <li>Choisissez une pièce calme et un siège confortable.</li>
              <li>Installez l’écran à hauteur des yeux, avec la lumière devant vous.</li>
              <li>Gardez près de vous quelques photos ou une lettre ancienne.</li>
              <li>Prévoyez une heure sans téléphone ni visite.</li>
            </ul>
            <p className="mt-6">
              Pour faire revenir les souvenirs, parcourez ces{" "}
              <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className="link">questions à poser à ses grands-parents</Link>.
            </p>
          </div>

          <div>
            <h2 className="h2 mb-6">Offrir ce livre à un parent qui vit loin</h2>
            <p>
              Vos parents habitent une région, vous une autre&nbsp;? Appelez-moi d’abord pour me parler d’eux. Voici comment{" "}
              <Link href="/offrir-une-biographie" className="link">offrir une biographie à ses parents</Link>, et des{" "}
              <Link href="/exemple-biographie-familiale" className="link">exemples de biographies familiales</Link> à leur faire lire.
            </p>
          </div>
        </div>
      </section>

      <FaqSection title="Vos questions sur la visio" items={FAQ_ITEMS} />

      <CallToAction title="Où que vous soyez, parlons-en">
        Dites-moi où vous habitez et ce que vous aimeriez raconter. Nous verrons ensemble comment organiser les entretiens.
      </CallToAction>

      <RelatedLinks
        links={[
          { href: "/tarif-biographe", label: "Le tarif d’un écrivain biographe" },
          { href: "/avis", label: "Avis sur mon travail de biographe" },
          { href: "/conseils/ecrivain-prive", label: "Écrivain privé : son métier et ses projets" },
          { href: "/conseils/choisir-son-biographe", label: "Trouver et choisir son biographe" },
        ]}
      />
    </>
  );
}
