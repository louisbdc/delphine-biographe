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

const LINK = "text-navy-dark underline decoration-navy/40 underline-offset-4 hover:text-ink";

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
      <section className="relative py-24 bg-cream overflow-hidden">

        <div className="container mx-auto px-6 max-w-4xl relative z-10">
          <div className="text-left">
            <h1 className="text-4xl md:text-6xl font-serif text-ink leading-tight mb-8 fade-in">
              Offrir une biographie à ses parents ou grands-parents
            </h1>
            <p className="text-lg text-navy-light leading-relaxed max-w-3xl">
              Offrir une biographie, c&apos;est offrir à un parent des entretiens chez lui et le livre de sa vie,
              qu&apos;il relit chapitre par chapitre. La biographie familiale s&apos;adresse à tous ceux qui souhaitent préserver et transmettre leurs souvenirs,
              qu&apos;il s&apos;agisse d&apos;un cadeau à offrir, d&apos;un cadeau à se faire, ou d&apos;une manière de ne pas oublier.
            </p>
          </div>
        </div>
      </section>

      {/* Section 1 : Un cadeau à offrir (Layout Image à Droite) */}
      <section className="py-24 border-b border-line">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-12 gap-12 items-center">

            {/* Colonne Texte (7 cols) */}
            <div className="md:col-span-7 md:pr-12 order-2 md:order-1">
              <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-serif font-medium text-ink leading-tight mb-4">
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
                <div className="relative bg-cream p-8 rounded-xl mt-8">
                  <p className="text-ink font-serif text-xl italic">
                    Offrez-leur de raconter leurs souvenirs et d&apos;en faire un livre. C&apos;est un magnifique cadeau
                    pour eux et pour vous !
                  </p>
                </div>
              </div>
            </div>

            {/* Colonne Image (5 cols) */}
            <div className="md:col-span-5 relative order-1 md:order-2">
              <div className="relative z-10 h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/present_to_offer.jpg"
                  alt="Paquet cadeau posé sur une table"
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
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-12 gap-12 items-center">

            {/* Colonne Image (5 cols) */}
            <div className="md:col-span-5 relative">
              <div className="relative z-10 h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/Gift_to_make_yourself.jpg"
                  alt="Un cadeau à se faire"
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Colonne Texte (7 cols) */}
            <div className="md:col-span-7 md:pl-12">
              <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-serif font-medium text-ink leading-tight mb-4">
                  Un cadeau à se faire
                </h2>
              </div>

              <div className="text-lg text-navy-light space-y-6 leading-relaxed">
                <p>
                  Vous avez vécu une épreuve et vous avez besoin de mettre des mots dessus, une période de votre vie vous a
                  particulièrement marqué et vous aimeriez en laisser une trace écrite...
                </p>

                {/* Encart "Highlight" */}
                <div className="bg-white p-8 rounded-xl shadow-sm mt-8 flex gap-4">
                  <p className="text-ink font-medium">
                    Écrire votre histoire, c&apos;est aussi un chemin vers la guérison et la transmission de votre
                    expérience unique.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 : Pour ne pas oublier (Layout Centré / Éditorial) */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-medium text-ink leading-tight mb-4">
              Pour ne pas oublier
            </h2>
          </div>

          <div className="bg-cream-dark rounded-3xl p-8 md:p-12 shadow-xl relative">
            {/* Image décorative fondue ou petite illustration */}
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div className="space-y-6 text-lg text-navy-light leading-relaxed">
                <p>
                  Vous avez retrouvé des lettres émouvantes, touchantes, importantes, photographie d&apos;une époque
                  révolue. Que diriez-vous d&apos;en faire un livre en y ajoutant votre touche, des renseignements,
                  des photos, votre témoignage ?
                </p>
                <p className="font-serif text-xl text-ink italic border-l-4 border-line pl-6">
                  «&nbsp;Transformez vos archives en un récit vivant qui préservera ces précieux souvenirs pour les
                  générations futures.&nbsp;»
                </p>
              </div>

              <div className="relative h-64 md:h-full min-h-[250px] w-full rounded-2xl overflow-hidden border-4 border-white shadow-lg rotate-2 hover:rotate-0 transition-transform duration-500">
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

      <section className="bg-cream py-24">
        <div className="container mx-auto px-6 max-w-3xl space-y-12 text-lg text-navy-light leading-relaxed">
          <h2 className="text-3xl md:text-4xl font-serif font-medium text-ink leading-tight">Comment préparer ce cadeau</h2>
          <div>
            <h3 className="mb-3 font-serif text-2xl font-medium text-ink">En parler avant, plutôt que faire la surprise</h3>
            <p>
              C&apos;est votre parent qui va raconter&nbsp;: il faut qu&apos;il en ait envie. Dites-lui simplement ce que vous
              aimeriez garder de lui, une époque, une histoire que vous lui avez toujours entendu raconter. S&apos;il hésite,
              proposez-lui une première rencontre, sans rien décider.
            </p>
          </div>
          <div>
            <h3 className="mb-3 font-serif text-2xl font-medium text-ink">Choisir entre toute une vie et une période</h3>
            <p>
              Une dizaine d&apos;entretiens suffisent pour raconter l&apos;enfance, une guerre ou une rencontre&nbsp;; une vie
              entière en demande quinze à vingt. Lisez ensemble ces{" "}
              <Link href="/exemple-biographie-familiale" className={LINK}>exemples de biographies familiales</Link> pour vous faire une idée.
            </p>
          </div>
          <div>
            <h3 className="mb-3 font-serif text-2xl font-medium text-ink">S&apos;y prendre plusieurs mois à l&apos;avance</h3>
            <p>
              Pour un anniversaire ou une fête de famille, comptez large&nbsp;: voici{" "}
              <Link href="/conseils/combien-de-temps-ecrire-une-biographie" className={LINK}>combien de temps il faut pour écrire une biographie</Link>.
              Un anniversaire de mariage approche&nbsp;? Voyez les{" "}
              <Link href="/conseils/cadeau-noces-d-or-parents" className={LINK}>idées de cadeau pour les noces d&apos;or de ses parents</Link>.
            </p>
          </div>
        </div>
      </section>

      <FaqSection title="Offrir une biographie : vos questions" items={FAQ_ITEMS} />

      {/* CTA Final */}
      <section className="py-24 bg-cream-dark text-navy-light text-left sm:text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-serif font-medium text-ink leading-tight mb-8">
            Envie de commencer votre histoire&nbsp;?
          </h2>
          <p className="text-xl mb-10">
            Que vous souhaitiez offrir ce cadeau précieux ou l&apos;offrir à vous-même,
            je suis là pour vous accompagner dans cette belle aventure.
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