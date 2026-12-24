import Navigation from "@/components/Navigation";
import Image from "next/image";
import { Metadata } from "next";
import BiographyExcerpts from "@/components/BiographyExcerpts";
import CallToAction from "@/components/CallToAction";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import RelatedLinks from "@/components/RelatedLinks";

export const metadata: Metadata = {
  title: { absolute: "Delphine de Lapeyrière : parcours d’une biographe familiale" },
  description: "Découvrez mon parcours de femme de marin à biographe familiale. Une passion pour l’écoute et l’écriture au service de votre histoire.",
  alternates: { canonical: "/qui-suis-je" },
  openGraph: {
    title: "Qui suis-je ? Le parcours de Delphine, biographe familiale",
    description: "Femme de marin devenue biographe familiale après une formation chez Anne-Sylvie Pinel. Mon parcours, ma passion pour l’écoute et l’écriture.",
    url: "/qui-suis-je",
    type: "article",
    images: [{ url: "/partage/qui-suis-je.jpg", width: 1200, height: 630, alt: "Portrait de Delphine de Lapeyrière" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Qui suis-je ? Le parcours de Delphine, biographe",
    description: "Femme de marin devenue biographe familiale. Mon parcours, ma passion pour l’écoute et l’écriture.",
    images: ["/partage/qui-suis-je.jpg"],
  },
};

// Point de la frise, centré sur le filet de gauche.
function Marker() {
  return <span aria-hidden="true" className="absolute -left-[37px] top-1.5 h-4 w-4 rounded-full bg-navy md:-left-[53px]" />;
}

export default function QuiSuisJe() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            url: "https://www.biographedelphinedelapeyriere.fr/qui-suis-je",
            inLanguage: "fr-FR",
            isPartOf: { "@id": "https://www.biographedelphinedelapeyriere.fr/#website" },
            mainEntity: { "@id": "https://www.biographedelphinedelapeyriere.fr/#person" },
          }),
        }}
      />
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: "/" },
          { name: "Delphine de Lapeyrière", url: "/qui-suis-je" },
        ]}
      />
      <Navigation />

      {/* Hero Section : Portrait Élégant */}
      <section className="section-intro">

        <div className="wrap">
          <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-center">
            {/* Colonne Texte (7 cols) */}
            <div className="md:col-span-7 order-2 md:order-1">
              <h1 className="h1 mb-6">
                Qui suis-je&nbsp;? Le parcours de Delphine de Lapeyrière
              </h1>
              <p className="lead">
                Écrivain{" "}
                <a href="/biographe-versailles-yvelines" className="link">biographe dans les Yvelines, près de Versailles</a>, formée à la Plume Académie. Passionnée des mots
                et des histoires de vie, je suis prête à écouter la vôtre avec bienveillance et sensibilité.
              </p>
            </div>

            {/* Colonne Image (5 cols) - Style Album photo unifié */}
            <div className="md:col-span-5 order-1 md:order-2 relative">
              <div className="relative z-10 h-[300px] w-full max-md:max-h-[45vh] md:h-[500px] rounded-card overflow-hidden shadow-card">
                <Image
                  src="/Delphine.jpg"
                  alt="Delphine de Lapeyrière - Biographe familiale"
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover object-left"
                  style={{ objectPosition: 'right 25%' }}
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap-read">
          <h2 className="h2 mb-10">Des livres, des escales et des souvenirs à écrire</h2>
          <ol className="space-y-12 border-l-2 border-line pl-7 md:pl-10">
            <li className="relative space-y-4">
              <Marker />
              <h3 className="h3">Dévoreuse de livres</h3>
              <p>
                Dès que j’ai su lire, j’ai dévoré tout ce qui me tombait sous la main, à une vitesse folle paraît-il. Mes parents avaient du mal à suivre et moi je suivais le bibliobus dans tous ses déplacements dans mon quartier.
              </p>
              <p>
                En même temps que la lecture, j’ai commencé à écrire, mon journal secret. Je me revois dans notre maison familiale, j’avais aménagé un petit coin tranquille dans lequel j’avais installé mon bureau. Tous les soirs, consciencieusement j’y consignais ma journée, mes joies, mes états d’âme et aussi le menu de la cantine&nbsp;!
              </p>
              <p>
                Plus tard, j’ai écrit des lettres, des poèmes exprimant mon mal-être, racontant mes chagrins d’amour ou mes révoltes, des nouvelles, un roman même&nbsp;! Au fil de la vie, mes écrits se sont plus tournés vers les autres. En plus des lettres, à mon mari, mes enfants et ceux que j’aime, je me suis mise à écrire des biographies.
              </p>
            </li>
            <li className="relative space-y-4">
              <Marker />
              <h3 className="h3">Femme de marin</h3>
              <p>
                Après des études d’histoire et de communication, j’ai eu une vie de femme de marin remplie de déménagements, d’enfants, de voyages, de destinations exotiques, de rencontres, d’adieux et de retrouvailles.
              </p>
              <p>
                J’ai le grand bonheur d’avoir un mari merveilleux, six enfants et une belle-fille en or et depuis quelque temps, un trésor de petite-fille.
              </p>
              <p>
                Ma vie ne ressemble pas à un grand lac aux eaux calmes. Je n’ai pas suivi mon mari sur toutes les mers du globe mais j’ai vécu quelques tempêtes, de belles accalmies et de magnifiques escales. Nous avons eu la chance d’habiter à Tahiti, en Belgique, en Russie et en Afrique du Sud. J’ai été aussi tour à tour toulonnaise, parisienne, crozonnaise et havraise.
              </p>
              <p>
                Une vie trépidante au cours de laquelle il faut sans cesse se réadapter et qui laisse peu de place à la routine, encore moins à l’écriture d’un grand roman&nbsp;! Cependant l’écriture ne m’a finalement jamais complètement abandonnée, j’ai toujours éprouvé le besoin de coucher des mots sur le papier et sans écrire de grands romans, ma plume m’a souvent démangée.
              </p>
            </li>
            <li className="relative space-y-4">
              <Marker />
              <h3 className="h3">Plume d’un recueil unique pour des personnes uniques</h3>
              <p>
                Quand j’y repense, cette aventure a même démarré lorsque j’avais une dizaine d’années, à la mort de mon arrière-grand-mère. Mon arrière-grand-père nous avait demandé d’écrire les souvenirs que nous avions d’elle. J’avais aimé cet exercice et il m’avait marquée.
              </p>
              <p>
                Quelques années après, à la mort de mes grands-parents cette fois-ci, j’ai voulu leur dédier un recueil, pour garder une trace de leur vie si riche, pour transmettre à mes enfants ce passé qui nous avait construits et qui nous permettait de regarder l’avenir en étant fiers de nos racines.
              </p>
              <p>
                Mon seul regret est de ne pas les avoir questionnés plus sur certains événements, certaines décisions qu’ils avaient pu prendre. Ils n’étaient plus là pour me répondre…
              </p>
            </li>
            <li className="relative space-y-4">
              <Marker />
              <h3 className="h3">Une formation reconnue</h3>
              <p>
                Avant de me lancer et de proposer mes services à un cercle plus élargi que la famille, j’ai suivi la formation{" "}
                <a href="https://plume-academie.com/" target="_blank" rel="noopener noreferrer" className="link">Plume Académie</a>{" "}
                d’Anne-Sylvie Pinel. Biographe renommée depuis de nombreuses années, sa formation est de grande qualité. J’y ai appris une méthodologie, les différentes manières de conduire un entretien, toutes les facettes de ce métier si passionnant&nbsp;!
              </p>
            </li>
          </ol>
        </div>
      </section>

      <BiographyExcerpts />

      <CallToAction title="Et vous, qu’aimeriez-vous raconter ?">
        Quelques mots au téléphone suffisent pour commencer. Nous nous retrouvons ensuite autour d’un café ou en visio, et vous décidez en toute liberté.
      </CallToAction>

      <RelatedLinks
        links={[
          { href: "/faire-ecrire-sa-biographie", label: "Comment faire écrire sa biographie" },
          { href: "/avis", label: "Les avis sur mon travail de biographe" },
          { href: "/exemple-biographie-familiale", label: "Exemples de biographies familiales" },
          { href: "/biographe-paris", label: "Biographe à Paris et dans les Hauts-de-Seine" },
          { href: "/pourquoi-ecrire-ses-memoires", label: "Pourquoi écrire ses mémoires" },
          { href: "/tarif-biographe", label: "Le tarif d’un écrivain biographe" },
        ]}
      />
    </>
  );
}