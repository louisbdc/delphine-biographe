import Navigation from "@/components/Navigation";
import Image from "next/image";
import { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FaqSection, { type FaqItem } from "@/components/FaqSection";
import RelatedLinks from "@/components/RelatedLinks";

export const metadata: Metadata = {
  title: { absolute: "Offrir une biographie à ses parents ou grands-parents" },
  description: "Offrir une biographie à ses parents ou grands-parents, ou l'écrire pour soi-même : la biographie s'adresse à toute personne souhaitant transmettre son histoire.",
  alternates: { canonical: "/pour-qui" },
  openGraph: {
    title: "Offrir une biographie à ses parents ou grands-parents",
    description: "Cadeau pour vos aînés, démarche personnelle ou simple envie de ne pas oublier : pour qui s'adresse une biographie familiale.",
    url: "/pour-qui",
    type: "article",
    images: [{ url: "/delphine_first_page.jpg", width: 1280, height: 879, alt: "Delphine de Lapeyrière, biographe familiale" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Offrir une biographie à ses parents ou grands-parents",
    description: "Pour qui s'adresse une biographie familiale ?",
    images: ["/delphine_first_page.jpg"],
  },
};

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Comment offrir une biographie à ses parents ?",
    answer:
      "Contactez-moi pour un premier échange, gratuit et sans engagement. Je rencontre ensuite votre parent autour d'un café, ou en visio s'il habite loin de Paris, puis nous fixons des entretiens d'une heure, chez lui, à son rythme.",
  },
  {
    question: "Combien coûte une biographie offerte ?",
    answer:
      "Mon tarif est de 55 € de l'heure, réglé séance par séance : environ 4 400 € pour un récit ciblé, 6 600 € à 8 800 € pour une biographie complète, hors impression.",
  },
  {
    question: "Mon parent pourra-t-il relire son livre ?",
    answer:
      "Oui. Après chaque entretien, je lui soumets le texte : il valide, corrige, supprime ou ajoute ce qu'il souhaite. Je ne raconte que ce qu'il a bien voulu me confier.",
  },
  {
    question: "Peut-on offrir un exemplaire à chaque membre de la famille ?",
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
          { name: "Offrir une biographie", url: "/pour-qui" },
        ]}
      />
      <Navigation />

      {/* Hero Section : Portrait Élégant */}
      <section className="relative py-24 bg-cream overflow-hidden">
        {/* Décoration d'arrière-plan */}
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute right-[-10%] top-[-10%] w-[50vw] h-[50vw] bg-gold/20 rounded-full blur-[100px]"></div>
        </div>

        <div className="container mx-auto px-6 max-w-4xl relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-serif text-navy mb-8 leading-tight fade-in">
              Offrir une biographie, pour qui&nbsp;?
            </h1>
            <div className="w-24 h-1 bg-gold mx-auto mb-8"></div>
            <p className="text-lg text-navy-light leading-relaxed max-w-3xl mx-auto">
              La biographie familiale s&apos;adresse à tous ceux qui souhaitent préserver et transmettre leurs souvenirs,
              qu&apos;il s&apos;agisse d&apos;un cadeau à offrir, d&apos;un cadeau à se faire, ou d&apos;une manière de ne pas oublier.
            </p>
          </div>
        </div>
      </section>

      {/* Section 1 : Un cadeau à offrir (Layout Image à Droite) */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-12 gap-12 items-center">

            {/* Colonne Texte (7 cols) */}
            <div className="md:col-span-7 md:pr-12 order-2 md:order-1">
              <div className="mb-8">
                <h2 className="text-4xl font-serif text-navy mb-4">
                  Offrir une biographie à ses parents ou grands-parents
                </h2>
                {/* Séparateur signature */}
                <div className="w-16 h-0.5 bg-gold/50"></div>
              </div>

              <div className="text-lg text-navy-light space-y-6 leading-relaxed">
                <p>
                  <span className="text-5xl float-left mr-3 mt-[-8px] font-serif text-gold">V</span>
                  ous avez une grand-mère qui aime raconter ses souvenirs, ou un grand-père plutôt silencieux
                  mais vous savez que sa vie a été riche. Vous aimez écouter les souvenirs des plus anciens,
                  vous leur posez souvent des questions sur leur vie.
                </p>

                {/* Encart "Highlight" style citation */}
                <div className="relative bg-cream p-8 rounded-xl mt-8">
                  <span className="absolute -top-4 -right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md text-gold">
                    <span className="material-symbols-outlined text-2xl">card_giftcard</span>
                  </span>
                  <p className="text-navy font-serif text-xl italic">
                    Offrez-leur de raconter leurs souvenirs et d&apos;en faire un livre. C&apos;est un magnifique cadeau
                    pour eux et pour vous !
                  </p>
                </div>
              </div>
            </div>

            {/* Colonne Image (5 cols) */}
            <div className="md:col-span-5 relative order-1 md:order-2">
              <div className="absolute inset-0 bg-gold/10 transform translate-x-4 translate-y-4 rounded-2xl z-0"></div>
              <div className="relative z-10 h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/present_to_offer.jpg"
                  alt="Un cadeau à offrir"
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
              <div className="absolute inset-0 bg-sage/10 transform -translate-x-4 translate-y-4 rounded-2xl z-0"></div>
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
                <h2 className="text-4xl font-serif text-navy mb-4">
                  Un cadeau à se faire
                </h2>
                {/* Séparateur signature */}
                <div className="w-16 h-0.5 bg-sage/50"></div>
              </div>

              <div className="text-lg text-navy-light space-y-6 leading-relaxed">
                <p>
                  Vous avez vécu une épreuve et vous avez besoin de mettre des mots dessus, une période de votre vie vous a
                  particulièrement marqué et vous aimeriez en laisser une trace écrite...
                </p>

                {/* Encart "Highlight" */}
                <div className="bg-white p-8 rounded-xl shadow-sm mt-8 flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <span className="material-symbols-outlined text-3xl text-gold">healing</span>
                  </div>
                  <p className="text-navy font-medium">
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
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif text-navy mb-4">
              Pour ne pas oublier
            </h2>
            {/* Séparateur signature */}
            <div className="w-16 h-0.5 bg-gold/50 mx-auto mb-8"></div>
          </div>

          <div className="bg-cream-dark rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100 relative">
            {/* Image décorative fondue ou petite illustration */}
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div className="space-y-6 text-lg text-navy-light leading-relaxed">
                <p>
                  Vous avez retrouvé des lettres émouvantes, touchantes, importantes, photographie d&apos;une époque
                  révolue. Que diriez-vous d&apos;en faire un livre en y ajoutant votre touche, des renseignements,
                  des photos, votre témoignage ?
                </p>
                <p className="font-serif text-xl text-navy italic border-l-4 border-gold pl-6">
                  &quot;Transformez vos archives en un récit vivant qui préservera ces précieux souvenirs pour les
                  générations futures.&quot;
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

      <FaqSection title="Offrir une biographie : vos questions" items={FAQ_ITEMS} />

      {/* CTA Final */}
      <section className="py-24 bg-navy text-white text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-4xl font-serif font-bold mb-8">
            Prêt à commencer votre histoire ?
          </h2>
          <p className="text-xl text-cream/90 mb-10 font-light">
            Que vous souhaitiez offrir ce cadeau précieux ou l&apos;offrir à vous-même,
            je suis là pour vous accompagner dans cette belle aventure.
          </p>
          <a
            href="/contact"
            className="inline-block bg-gold text-black text-xl font-bold py-4 px-10 rounded-full hover:bg-white transition-all duration-300 shadow-lg hover:shadow-gold/20"
          >
            Me contacter
          </a>
        </div>
      </section>
          <RelatedLinks
        links={[
          { href: "/combien", label: "Le tarif d'un écrivain biographe" },
          { href: "/pour-quoi-faire", label: "Pourquoi écrire sa biographie" },
          { href: "/conseils/questions-a-poser-a-ses-grands-parents", label: "Questions à poser à ses grands-parents" },
        ]}
      />
    </>
  );
}