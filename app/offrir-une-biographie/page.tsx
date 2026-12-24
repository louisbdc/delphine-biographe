import Link from "next/link";
import Navigation from "@/components/Navigation";
import Image from "next/image";
import { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FaqSection, { type FaqItem } from "@/components/FaqSection";
import RelatedLinks from "@/components/RelatedLinks";

export const metadata: Metadata = {
  title: { absolute: "Offrir une biographie à ses parents ou grands-parents" },
  description: "Offrir le livre de leur vie à ses parents ou grands-parents : des entretiens chez eux, un récit qu'ils relisent chapitre par chapitre, un livre pour toute la famille.",
  alternates: { canonical: "/offrir-une-biographie" },
  openGraph: {
    title: "Offrir une biographie à ses parents ou grands-parents",
    description: "Cadeau pour vos aînés, démarche personnelle ou simple envie de ne pas oublier : à qui s'adresse une biographie familiale.",
    url: "/offrir-une-biographie",
    type: "article",
    images: [{ url: "/delphine_first_page.jpg", width: 1280, height: 879, alt: "Delphine de Lapeyrière, biographe familiale" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Offrir une biographie à ses parents ou grands-parents",
    description: "À qui s'adresse une biographie familiale ?",
    images: ["/delphine_first_page.jpg"],
  },
};

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Comment offrir une biographie à ses parents ?",
    answer:
      "Contactez-moi pour un premier échange, gratuit et sans engagement. Je rencontre ensuite votre parent autour d'un café, ou en visio s'il habite loin de Paris, puis nous fixons des entretiens d'une heure, chez lui, à son rythme.",
  },
  {
    question: "Combien coûte une biographie offerte ?",
    answer:
      "Mon tarif est de 55 € de l'heure, réglé séance par séance : environ 4 400 € pour un récit ciblé, 6 600 € à 8 800 € pour une biographie complète, hors impression.",
  },
  {
    question: "Mon parent pourra-t-il relire son livre ?",
    answer:
      "Oui. Après chaque entretien, je lui soumets le texte : il valide, corrige, supprime ou ajoute ce qu'il souhaite. Je ne raconte que ce qu'il a bien voulu me confier.",
  },
  {
    question: "Peut-on offrir un exemplaire à chaque membre de la famille ?",
    answer:
      "Oui. À la fin, vous commandez à l'imprimeur le nombre d'exemplaires que vous souhaitez, pour environ 17 € à 22 € par livre selon le nombre de pages.",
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
              Offrir une biographie, c&apos;est offrir à un parent des entretiens chez lui et le livre de sa vie,
              qu&apos;il relit chapitre par chapitre. La biographie familiale s&apos;adresse à tous ceux qui souhaitent préserver et transmettre leurs souvenirs,
              qu&apos;il s&apos;agisse d&apos;un cadeau à offrir, d&apos;un cadeau à se faire, ou d&apos;une manière de ne pas oublier.
            </p>
          </div>
        </div>
      </section>

      {/* Section 1 : Un cadeau à offrir (Layout Image à Droite) */}
      <section className="section">
        <div className="wrap">
          <div className="grid md:grid-cols-12 gap-12 items-center">

            {/* Colonne Texte (7 cols) */}
            <div className="md:col-span-7 md:pr-12 order-2 md:order-1">
              <div className="mb-8">
                <h2 className="h2 mb-6">
                  Un cadeau à offrir
                </h2>
              </div>

              <div className="text-lg text-navy-light space-y-6 leading-relaxed">
                <p>
                  Vous avez une grand-mère qui aime raconter ses souvenirs, ou un grand-père plutôt silencieux
                  mais vous savez que sa vie a été riche. Vous aimez écouter les souvenirs des plus anciens,
                  vous leur posez souvent des questions sur leur vie.
                </p>

                {/* Encart "Highlight" style citation */}
                <div className="mt-8">
                  <p className="text-ink font-serif text-xl">
                    Offrez-leur de raconter leurs souvenirs et d&apos;en faire un livre. C&apos;est un magnifique cadeau
                    pour eux et pour vous !
                  </p>
                </div>
              </div>
            </div>

            {/* Colonne Image (5 cols) */}
            <div className="md:col-span-5 relative order-1 md:order-2">
              <div className="relative z-10 h-[500px] w-full rounded-card overflow-hidden shadow-card">
                <Image
                  src="/present_to_offer.jpg"
                  alt="Une femme aux cheveux gris et deux enfants se tiennent la main sur un chemin"
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 : Un cadeau à se faire (Layout Image à Gauche) */}
      <section className="section">
        <div className="wrap">
          <div className="grid md:grid-cols-12 gap-12 items-center">

            {/* Colonne Image (5 cols) */}
            <div className="md:col-span-5 relative">
              <div className="relative z-10 h-[500px] w-full rounded-card overflow-hidden shadow-card">
                <Image
                  src="/Gift_to_make_yourself.jpg"
                  alt="Une vague se brise sur une jetée, par gros temps"
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Colonne Texte (7 cols) */}
            <div className="md:col-span-7 md:pl-12">
              <div className="mb-8">
                <h2 className="h2 mb-6">
                  Un cadeau à se faire
                </h2>
              </div>

              <div className="text-lg text-navy-light space-y-6 leading-relaxed">
                <p>
                  Vous avez vécu une épreuve et vous avez besoin de mettre des mots dessus, une période de votre vie vous a
                  particulièrement marqué et vous aimeriez en laisser une trace écrite...
                </p>

                {/* Encart "Highlight" */}
                <div className="bg-white p-8 rounded-card shadow-card mt-8 flex gap-4">
                  <p className="text-ink font-medium">
                    Rien n&apos;oblige à raconter toute sa vie&nbsp;: le récit peut s&apos;en tenir à cette période.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 : Pour ne pas oublier (Layout Centré / Éditorial) */}
      <section className="section">
        <div className="wrap-read">
          <div className="mb-12">
            <h2 className="h2 mb-6">
              Pour ne pas oublier
            </h2>
          </div>

          <div className="bg-cream-dark rounded-card p-8 md:p-12 shadow-card relative">
            {/* Image décorative fondue ou petite illustration */}
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div className="space-y-6 text-lg text-navy-light leading-relaxed">
                <p>
                  Vous avez retrouvé des lettres émouvantes, touchantes, importantes, photographie d&apos;une époque
                  révolue. Que diriez-vous d&apos;en faire un livre en y ajoutant votre touche, des renseignements,
                  des photos, votre témoignage ?
                </p>
                              </div>

              <div className="relative h-64 md:h-full min-h-[250px] w-full rounded-card overflow-hidden">
                <Image
                  src="/to_not_forget.jpg"
                  alt="Lettres et souvenirs"
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap-read space-y-12 text-lg text-navy-light leading-relaxed">
          <h2 className="h2 mb-6">Comment préparer ce cadeau</h2>
          <div>
            <h3 className="h3 mb-3">En parler avant, plutôt que faire la surprise</h3>
            <p>
              C&apos;est votre parent qui va raconter&nbsp;: il faut qu&apos;il en ait envie. Dites-lui simplement ce que vous
              aimeriez garder de lui, une époque, une histoire que vous lui avez toujours entendu raconter. S&apos;il hésite,
              proposez-lui une première rencontre, sans rien décider.
            </p>
          </div>
          <div>
            <h3 className="h3 mb-3">Choisir entre toute une vie et une période</h3>
            <p>
              Une dizaine d&apos;entretiens suffisent pour raconter l&apos;enfance, une guerre ou une rencontre&nbsp;; une vie
              entière en demande quinze à vingt. Lisez ensemble ces{" "}
              <Link href="/exemple-biographie-familiale" className="link">exemples de biographies familiales</Link> pour vous faire une idée.
            </p>
          </div>
          <div>
            <h3 className="h3 mb-3">S&apos;y prendre plusieurs mois à l&apos;avance</h3>
            <p>
              Pour un anniversaire ou une fête de famille, comptez large&nbsp;: voici{" "}
              <Link href="/conseils/combien-de-temps-ecrire-une-biographie" className="link">combien de temps il faut pour écrire une biographie</Link>.
              Un anniversaire de mariage approche&nbsp;? Voyez les{" "}
              <Link href="/conseils/cadeau-noces-d-or-parents" className="link">idées de cadeau pour les noces d&apos;or de ses parents</Link>.
            </p>
          </div>
        </div>
      </section>

      <FaqSection title="Offrir une biographie : vos questions" items={FAQ_ITEMS} />

      {/* CTA Final */}
      <section className="section bg-cream-dark text-navy-light">
        <div className="wrap-read">
          <h2 className="h2 mb-6">
            Parlons de la personne à qui vous pensez
          </h2>
          <p className="text-xl mb-10">
            Parlez-moi de votre parent, ou de vous. Le premier échange est gratuit et sans engagement.
          </p>
          <Link
            href="/contact"
            className="btn-primary"
          >
            Me contacter
          </Link>
        </div>
      </section>
          <RelatedLinks
        links={[
          { href: "/tarif-biographe", label: "Le tarif d'un écrivain biographe" },
          { href: "/conseils/cadeau-grands-parents", label: "Idées de cadeaux pour ses grands-parents" },
          { href: "/pourquoi-ecrire-ses-memoires", label: "Pourquoi écrire ses mémoires" },
          { href: "/avis", label: "Avis des familles sur les livres" },
          { href: "/conseils/questions-a-poser-a-ses-grands-parents", label: "Questions à poser à ses grands-parents" },
        ]}
      />
    </>
  );
}