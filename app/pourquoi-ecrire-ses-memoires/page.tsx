import Link from "next/link";
import Navigation from "@/components/Navigation";
import Image from "next/image";
import { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import RelatedLinks from "@/components/RelatedLinks";

export const metadata: Metadata = {
  title: { absolute: "Pourquoi écrire ses mémoires et transmettre son histoire" },
  description: "Écrire ses mémoires pour transmettre son histoire de famille, mettre des mots sur une épreuve ou ne pas oublier : le sens d'un récit de vie, et comment s'y prendre avec une biographe.",
  alternates: { canonical: "/pourquoi-ecrire-ses-memoires" },
  openGraph: {
    title: "Pourquoi écrire ses mémoires et transmettre son histoire",
    description: "Le sens profond d'écrire le récit de votre vie : transmettre son histoire, mettre des mots sur une épreuve, ne pas oublier.",
    url: "/pourquoi-ecrire-ses-memoires",
    type: "article",
    images: [{ url: "/sea.jpg", width: 1280, height: 853, alt: "Le mot « souvenirs » tracé dans le sable, au bord de l'eau" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pourquoi écrire ses mémoires ?",
    description: "Le sens d'un récit de vie : transmettre son histoire de famille.",
    images: ["/sea.jpg"],
  },
};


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
      <section className="section-intro">

        <div className="wrap-read">
          <div className="text-left">
            <h1 className="h1 mb-6">
              Pourquoi écrire ses mémoires&nbsp;?
            </h1>
            <p className="lead">
              Écrire ses mémoires, c&apos;est mettre en mots une vie pour qu&apos;elle ne se perde pas&nbsp;: raconter son
              histoire de famille à ses enfants et petits-enfants, laisser une trace d&apos;une époque, parfois aussi
              apaiser un souvenir. Que vous écriviez{" "}
              <Link href="/conseils/ecrire-sa-biographie" className="link">seul ou avec une biographe</Link>, ce récit de vie
              devient un livre que l&apos;on se transmet.
            </p>

            {/* Tocqueville, De la démocratie en Amérique, éd. Pagnerre 1848, t. 4, 4e partie, chap. VIII */}
            <figure className="mt-10">
              <blockquote className="font-serif text-[1.6rem] leading-snug text-ink">
                «&nbsp;Le passé n&apos;éclairant plus l&apos;avenir, l&apos;esprit marche dans les ténèbres.&nbsp;»
              </blockquote>
              <figcaption className="mt-3 text-lg text-navy-light">
                Alexis de Tocqueville, <cite>De la démocratie en Amérique</cite>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap-read space-y-8">
          <h2 className="h2">
            Quatre bonnes raisons d&apos;écrire ses mémoires
          </h2>
          <div>
            <h3 className="h3 mb-3">Répondre aux questions qu&apos;on ne vous a pas posées</h3>
            <p>
              À la mort de mes grands-parents, j&apos;ai voulu leur dédier un recueil. Mon seul regret est de ne pas les avoir
              questionnés davantage&nbsp;: ils n&apos;étaient plus là pour me répondre. Écrire ses mémoires, c&apos;est
              épargner ce regret à ses enfants. Pour lancer la conversation, voici{" "}
              <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className="link">40 questions à poser à ses grands-parents</Link>.
            </p>
          </div>
          <div>
            <h3 className="h3 mb-3">Dire d&apos;où l&apos;on vient</h3>
            <p>
              Un métier disparu, une maison vendue, un pays quitté&nbsp;: ce qui vous semble banal ne l&apos;est plus deux
              générations plus tard. Votre récit peut aussi être le premier chapitre d&apos;un livre plus large, si vous
              souhaitez <Link href="/conseils/ecrire-l-histoire-de-sa-famille" className="link">écrire l&apos;histoire de votre famille</Link>.
            </p>
          </div>
          <div>
            <h3 className="h3 mb-3">Mettre des mots sur une épreuve</h3>
            <p>
              Une période vous a marqué et vous aimeriez en laisser une trace&nbsp;? Rien n&apos;oblige à raconter toute sa
              vie. Un <Link href="/exemple-biographie-familiale#nouvelle-vie" className="link">récit peut s&apos;ouvrir sur le jour où tout a basculé</Link>,
              et s&apos;arrêter là où vous le décidez.
            </p>
          </div>
          <div>
            <h3 className="h3 mb-3">Laisser sa voix, pas seulement des dates</h3>
            <p>
              Un arbre généalogique donne des noms et des années. Des mémoires donnent une façon de parler, un humour, des
              colères, des admirations. C&apos;est ce qui distingue des mémoires d&apos;une simple chronologie, comme
              l&apos;explique cet article&nbsp;:{" "}
              <Link href="/conseils/biographie-autobiographie-memoires" className="link">biographie, autobiographie, mémoires</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-cream-dark">
        <div className="wrap grid items-center gap-8 md:grid-cols-[1fr_1.4fr] md:gap-[72px]">
          <Image
            src="/sea.jpg"
            alt="Le mot « souvenirs » tracé dans le sable, au bord de l'eau"
            width={1280}
            height={853}
            sizes="(min-width: 768px) 40vw, 100vw"
            className="aspect-[3/2] w-full rounded-card object-cover"
          />
          <div className="space-y-5">
            <h2 className="h2">Faire renaître des souvenirs</h2>
            <p>
              J&apos;ai la conviction que pour bien avancer dans la vie, il faut savoir d&apos;où l&apos;on vient. J&apos;aime
              mettre en mots une vie, voir s&apos;animer votre regard à l&apos;évocation de certaines anecdotes, sentir votre
              émotion et en écrire avec vous la partition.
            </p>
            <p>
              À l&apos;heure où recevoir une lettre devient une rareté, coucher sur le papier quelques bribes de sa vie, ou
              sa vie entière, est un magnifique cadeau à faire aux générations futures.
            </p>
            <Link href="/contact" className="btn-primary">Prendre rendez-vous</Link>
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