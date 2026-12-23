import Link from "next/link";
import Navigation from "@/components/Navigation";
import Image from "next/image";
import { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import RelatedLinks from "@/components/RelatedLinks";

export const metadata: Metadata = {
  title: { absolute: "Pourquoi écrire ses mémoires et transmettre son histoire" },
  description: "Écrire ses mémoires pour transmettre son histoire de famille, guérir une blessure ou ne pas oublier : le sens d'un récit de vie, et comment s'y prendre avec une biographe.",
  alternates: { canonical: "/pourquoi-ecrire-ses-memoires" },
  openGraph: {
    title: "Pourquoi écrire ses mémoires et transmettre son histoire",
    description: "Le sens profond d'écrire le récit de votre vie : transmettre un trésor, guérir une blessure, éclairer le passé.",
    url: "/pourquoi-ecrire-ses-memoires",
    type: "article",
    images: [{ url: "/sea.jpg", width: 1280, height: 853, alt: "Phare éclairant la mer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pourquoi écrire ses mémoires ?",
    description: "Le sens d'un récit de vie : transmettre son histoire de famille.",
    images: ["/sea.jpg"],
  },
};

const LINK = "text-navy-dark underline decoration-navy/40 underline-offset-4 hover:text-ink";

export default function PourQuoi() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: "/" },
          { name: "Pourquoi écrire ses mémoires", url: "/pourquoi-ecrire-ses-memoires" },
        ]}
      />
      <Navigation />

      {/* Hero Section : Sobre et élégant */}
      <section className="relative py-24 bg-cream overflow-hidden">

        <div className="container mx-auto px-6 max-w-4xl relative z-10">
          <div className="text-left">
            <h1 className="text-4xl md:text-6xl font-serif text-ink leading-tight mb-10 fade-in">
              Pourquoi écrire ses mémoires&nbsp;?
            </h1>
            <p className="text-lg md:text-xl text-navy-light leading-relaxed max-w-3xl mb-12">
              Écrire ses mémoires, c&apos;est mettre en mots une vie pour qu&apos;elle ne se perde pas&nbsp;: raconter son
              histoire de famille à ses enfants et petits-enfants, laisser une trace d&apos;une époque, parfois aussi
              apaiser un souvenir. Que vous écriviez{" "}
              <Link href="/conseils/ecrire-sa-biographie" className={LINK}>seul ou avec une biographe</Link>, ce récit de vie
              devient un livre que l&apos;on se transmet.
            </p>

            {/* Citation encadrée proprement */}
            <div className="bg-white p-8 md:p-12 rounded-xl shadow-sm relative max-w-3xl">
              <span className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-cream px-4 text-navy-light text-4xl font-serif">
                “
              </span>
              <p className="text-2xl md:text-3xl font-serif text-ink mb-6 font-medium italic leading-relaxed">
                Lorsque le passé n&apos;éclaire plus l&apos;avenir, l&apos;esprit marche dans les ténèbres
              </p>
              <p className="text-lg text-navy-light">
                Alexis de Tocqueville
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section Mots-Clés : Cartes lisibles */}
      <section className="py-20">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-serif font-medium text-ink leading-tight mb-4">
              Des mots qui résonnent
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {[
              "Souvenirs", "Transmission", "Passé", "Racines", "Mémoire",
              "Traumatisme", "Biographie", "Histoire", "Plume", "Oreille",
              "Présent", "Style", "Récit", "Écoute", "Écrivain",
              "Vie", "Partage", "Héritage"
            ].map((word, index) => (
              <span key={index} className="px-5 py-3 bg-cream rounded-lg text-navy-light font-serif text-lg text-center hover:border-navy hover:text-navy transition-colors duration-300 cursor-default shadow-sm">
                {word}
              </span>
            ))}
          </div>

          <p className="text-2xl font-serif text-ink italic">
            Ces mots vous évoquent-ils quelque chose ? <br />
            <span className="text-navy-light not-italic text-lg mt-2 block">Vous êtes au bon endroit.</span>
          </p>
        </div>
      </section>

      {/* Section "Conviction" : L'image "de travers" style album photo */}
      <section className="py-24 bg-cream border-t border-b border-line overflow-hidden">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-12 gap-16 items-center">

            {/* Image avec effet "Polaroid / Tirage papier" penché */}
            <div className="md:col-span-5 relative">
              {/* Ombre portée décorative au sol pour l'ancrage */}

              {/* Le cadre photo blanc penché */}
              <div className="relative z-10 bg-white p-4 pb-12 shadow-2xl transform -rotate-2 rounded-sm transition-transform duration-700 hover:rotate-0 hover:scale-[1.02] cursor-pointer">
                <div className="relative h-[450px] w-full overflow-hidden bg-cream-dark shadow-inner">
                  <Image
                    src="/sea.jpg"
                    alt="Phare éclairant la mer"
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
                {/* Légende manuscrite simulée (optionnel, ajoute du charme) */}
                <div className="absolute bottom-4 left-0 w-full text-center">
                  <span className="font-serif italic text-navy-light text-sm">Éclairer le passé...</span>
                </div>
              </div>
            </div>

            {/* Texte Principal : Très lisible */}
            <div className="md:col-span-7 md:pl-8 space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-serif font-medium text-ink leading-tight mb-6">Un éclairage pour l&apos;avenir</h2>
              </div>

              <div className="text-lg md:text-xl text-navy-light leading-relaxed space-y-6 md:text-left">
                <p>
                  C<span className="text-ink">haque vie mérite d&apos;être racontée et j&apos;ai la conviction que pour bien avancer dans la vie, il faut savoir d&apos;où l&apos;on vient.</span>
                </p>
                <p>
                  Qui mieux que vous peut raconter votre vie, vos joies, vos souffrances, vos doutes, vos réussites ?
                </p>
              </div>


            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 max-w-3xl space-y-12 text-lg md:text-xl text-navy-light leading-relaxed">
          <h2 className="text-3xl md:text-4xl font-serif font-medium text-ink leading-tight">
            Quatre bonnes raisons d&apos;écrire ses mémoires
          </h2>
          <div>
            <h3 className="mb-3 font-serif text-2xl font-medium text-ink">Répondre aux questions qu&apos;on ne vous a pas posées</h3>
            <p>
              À la mort de mes grands-parents, j&apos;ai voulu leur dédier un recueil. Mon seul regret est de ne pas les avoir
              questionnés davantage&nbsp;: ils n&apos;étaient plus là pour me répondre. Écrire ses mémoires, c&apos;est
              épargner ce regret à ses enfants. Pour lancer la conversation, voici{" "}
              <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className={LINK}>40 questions à poser à ses grands-parents</Link>.
            </p>
          </div>
          <div>
            <h3 className="mb-3 font-serif text-2xl font-medium text-ink">Dire d&apos;où l&apos;on vient</h3>
            <p>
              Un métier disparu, une maison vendue, un pays quitté&nbsp;: ce qui vous semble banal ne l&apos;est plus deux
              générations plus tard. Votre récit peut aussi être le premier chapitre d&apos;un livre plus large, si vous
              souhaitez <Link href="/conseils/ecrire-l-histoire-de-sa-famille" className={LINK}>écrire l&apos;histoire de votre famille</Link>.
            </p>
          </div>
          <div>
            <h3 className="mb-3 font-serif text-2xl font-medium text-ink">Mettre des mots sur une épreuve</h3>
            <p>
              Une période vous a marqué et vous aimeriez en laisser une trace&nbsp;? Rien n&apos;oblige à raconter toute sa
              vie. Un <Link href="/exemple-biographie-familiale#nouvelle-vie" className={LINK}>récit peut s&apos;ouvrir sur le jour où tout a basculé</Link>,
              et s&apos;arrêter là où vous le décidez.
            </p>
          </div>
          <div>
            <h3 className="mb-3 font-serif text-2xl font-medium text-ink">Laisser sa voix, pas seulement des dates</h3>
            <p>
              Un arbre généalogique donne des noms et des années. Des mémoires donnent une façon de parler, un humour, des
              colères, des admirations. C&apos;est ce qui distingue des mémoires d&apos;une simple chronologie, comme
              l&apos;explique cet article&nbsp;:{" "}
              <Link href="/conseils/biographie-autobiographie-memoires" className={LINK}>biographie, autobiographie, mémoires</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Section "Passion & Émotion" */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-serif font-medium text-ink leading-tight mb-8">Passion & Émotion</h2>


          <p className="text-xl md:text-2xl text-navy-light leading-relaxed">
            J&apos;aime l&apos;idée de faire renaître des souvenirs, de mettre en mots une vie, votre vie.
            De voir s&apos;animer votre regard à l&apos;évocation de certaines anecdotes, de sentir votre
            émotion palpable et d&apos;en écrire avec vous la partition.
          </p>
        </div>
      </section>

      {/* Section Finale : Le Cadeau */}
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="bg-cream-dark rounded-3xl p-10 md:p-16 relative overflow-hidden">
            {/* Arrière-plan subtil */}
            {/* <div className="absolute top-0 right-0 w-full h-full opacity-5 bg-[url('/background.png')] bg-cover"></div> */}

            <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl md:text-4xl font-serif font-medium text-ink mb-6">
                  Un trésor inestimable
                </h3>
                <p className="text-lg leading-relaxed">
                  À l’heure où l’écrit tend à disparaître, où recevoir une lettre devient une rareté, où l’on se contente de taper un SMS rapide ou même d’enregistrer un vocal pour dire des choses aussi bien banales qu’essentielles...
                </p>
              </div>

              <div className="bg-white p-8 rounded-xl">
                <p className="text-xl font-serif italic leading-relaxed mb-8">
                  «&nbsp;Coucher sur le papier quelques bribes de sa vie, un événement important ou sa vie entière est un magnifique cadeau à faire aux générations futures.&nbsp;»
                </p>
                <div className="text-center md:text-left">
                  <Link
                    href="/offrir-une-biographie"
                    className="btn-primary"
                  >
                    Offrir une biographie
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
          <RelatedLinks
        links={[
          { href: "/offrir-une-biographie", label: "Offrir une biographie à ses parents" },
          { href: "/faire-ecrire-sa-biographie", label: "Faire écrire sa biographie, étape par étape" },
          { href: "/tarif-biographe", label: "Le tarif d'un écrivain biographe" },
          { href: "/conseils/comment-ecrire-ses-memoires", label: "Comment écrire ses mémoires" },
        ]}
      />
    </>
  );
}