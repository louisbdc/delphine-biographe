import Navigation from "@/components/Navigation";
import Image from "next/image";
import { Metadata } from "next";
import BiographyExcerpts from "@/components/BiographyExcerpts";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import RelatedLinks from "@/components/RelatedLinks";

export const metadata: Metadata = {
  title: { absolute: "Qui suis-je ? Le parcours de Delphine de Lapeyrière" },
  description: "Découvrez mon parcours de femme de marin à biographe familiale. Une passion pour l'écoute et l'écriture au service de votre histoire.",
  alternates: { canonical: "/qui-suis-je" },
  openGraph: {
    title: "Qui suis-je ? Le parcours de Delphine, biographe familiale",
    description: "Femme de marin devenue biographe familiale après une formation chez Anne-Sylvie Pinel. Mon parcours, ma passion pour l'écoute et l'écriture.",
    url: "/qui-suis-je",
    type: "article",
    images: [{ url: "/Delphine.jpg", width: 1280, height: 1085, alt: "Portrait de Delphine de Lapeyrière" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Qui suis-je ? Le parcours de Delphine, biographe",
    description: "Femme de marin devenue biographe familiale. Mon parcours, ma passion pour l'écoute et l'écriture.",
    images: ["/Delphine.jpg"],
  },
};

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
      <section className="relative py-24 bg-cream overflow-hidden">
        {/* Décoration d'arrière-plan */}
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute right-[-10%] top-[-10%] w-[50vw] h-[50vw] bg-gold/20 rounded-full blur-[100px]"></div>
        </div>

        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            {/* Colonne Texte (7 cols) */}
            <div className="md:col-span-7 order-2 md:order-1">
              <span className="text-gold font-bold tracking-widest uppercase text-sm mb-6 block fade-in">
                Votre Biographe
              </span>
              <h1 className="text-5xl md:text-7xl font-serif text-navy mb-8 leading-tight fade-in">
                Qui suis-je ?
              </h1>
              <div className="w-24 h-1 bg-gold mb-8"></div>
              <p className="text-2xl md:text-3xl font-serif text-navy mb-6 font-light">
                Je m&apos;appelle <span className="font-bold italic text-gold">Delphine de Lapeyrière</span>.
              </p>
              <p className="text-lg text-navy-light leading-relaxed max-w-2xl">
                Une passionnée des mots et des histoires de vie, prête à écouter la vôtre avec bienveillance et sensibilité.
              </p>
            </div>

            {/* Colonne Image (5 cols) - Style Album photo unifié */}
            <div className="md:col-span-5 order-1 md:order-2 relative">
              <div className="absolute inset-0 bg-gold/10 transform translate-x-4 translate-y-4 rounded-xl z-0"></div>
              <div className="relative z-10 h-[500px] w-full rounded-xl overflow-hidden shadow-xl">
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

      {/* Chapitre 1 : Dévoreuse de livres (Fond Blanc) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="flex flex-col md:flex-row gap-16 items-start">

            {/* Colonne Visuelle "Chapitre" */}
            <div className="md:w-1/3 flex flex-col items-center text-center md:sticky md:top-32">
              <div className="w-20 h-20 bg-sage/10 rounded-full flex items-center justify-center mb-6 text-sage">
                <span className="material-symbols-outlined text-4xl">menu_book</span>
              </div>
              <h2 className="text-3xl font-serif font-bold text-navy mb-4">Dévoreuse de livres</h2>
              {/* Séparateur signature */}
              <div className="w-16 h-0.5 bg-sage/50 my-4"></div>
            </div>

            {/* Colonne Récit */}
            <div className="md:w-2/3 space-y-8 text-lg text-navy-light leading-relaxed">
              <p>
                <span className="text-5xl float-left mr-3 mt-[-8px] font-serif text-gold">D</span>
                ès que j&apos;ai su lire, j&apos;ai dévoré tout ce qui me tombait sous la main, à une vitesse folle paraît-il. Mes parents avaient du mal à suivre et moi je suivais le bibliobus dans tous ses déplacements dans mon quartier.
              </p>

              <div className="pl-6 border-l-4 border-sage/30 italic text-navy/80 my-8">
                <p className="mb-4">
                  En même temps que la lecture, j&apos;ai commencé à écrire, mon journal secret. Je me revois dans notre maison familiale, j&apos;avais aménagé un petit coin tranquille dans lequel j&apos;avais installé mon bureau. Tous les soirs, consciencieusement j&apos;y consignais ma journée, mes joies, mes états d&apos;âmes et aussi le menu de la cantine !
                </p>
              </div>

              <div className="bg-cream p-8 rounded-xl border border-sage/10 relative">
                <span className="material-symbols-outlined text-sage absolute top-6 right-6 text-2xl opacity-20">edit_note</span>
                <p>
                  Plus tard, j&apos;ai écrit des lettres, des poèmes exprimant mon mal-être, racontant mes chagrins d&apos;amour ou mes révoltes, des nouvelles, un roman même ! Au fil de la vie, mes écrits se sont plus tournés vers les autres. En plus des lettres, à mon mari, mes enfants et ceux que j&apos;aime, je me suis mise à écrire des biographies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapitre 2 : Femme de marin (Fond Navy Inversé pour le contraste ou Crème foncé) */}
      <section className="py-24 bg-navy text-cream relative">
        {/* <div className="absolute inset-0 opacity-5 bg-[url('/background.png')] bg-cover bg-center mix-blend-overlay overflow-hidden"></div> */}

        <div className="container mx-auto px-6 max-w-5xl relative z-10">
          <div className="flex flex-col md:flex-row-reverse gap-16 items-start">

            {/* Colonne Visuelle "Chapitre" */}
            <div className="md:w-1/3 flex flex-col items-center text-center md:sticky md:top-32">
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mb-6 text-gold border border-white/20">
                <span className="material-symbols-outlined text-4xl">public</span>
              </div>
              <h2 className="text-3xl font-serif font-bold text-white mb-4">Femme de marin</h2>
              {/* Séparateur signature */}
              <div className="w-16 h-0.5 bg-gold/50 my-4"></div>
            </div>

            {/* Colonne Récit */}
            <div className="md:w-2/3 space-y-8 text-lg text-cream/90 leading-relaxed font-light">
              <p>
                Après des études d&apos;histoire et de communication, j&apos;ai eu une vie de femme de marin remplie de déménagements, d&apos;enfants, de voyages, de destinations exotiques, de rencontres, d&apos;adieux et de retrouvailles.
              </p>

              <p className="text-xl text-white font-serif italic">
                &quot;J&apos;ai le grand bonheur d&apos;avoir un mari merveilleux, six enfants et une belle-fille en or et depuis quelques temps, un trésor de petite-fille.&quot;
              </p>

              <p>
                Ma vie ne ressemble pas à un grand lac aux eaux calmes. Je n&apos;ai pas suivi mon mari sur toutes les mers du globe mais j&apos;ai vécu quelques tempêtes, de belles accalmies et de magnifiques escales. Nous avons eu la chance d&apos;habiter à <strong className="text-gold font-normal">Tahiti</strong>, en <strong className="text-gold font-normal">Belgique</strong>, en <strong className="text-gold font-normal">Russie</strong> et en <strong className="text-gold font-normal">Afrique du Sud</strong>. J&apos;ai été aussi tour à tour toulonnaise, parisienne, crozonnaise et havraise.
              </p>

              <div className="bg-white/5 p-8 rounded-xl border-l-2 border-gold">
                <p>
                  Une vie trépidante au cours de laquelle il faut sans cesse se réadapter et qui laisse peu de place à la routine, encore moins à l&apos;écriture d&apos;un grand roman ! Cependant l&apos;écriture ne m&apos;a finalement jamais complètement abandonnée, j&apos;ai toujours éprouvé le besoin de coucher des mots sur le papier et sans écrire de grands romans, ma plume m&apos;a souvent démangée.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapitre 3 : Plume d'un recueil unique (Fond Crème) */}
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="flex flex-col md:flex-row gap-16 items-start">

            {/* Colonne Visuelle "Chapitre" */}
            <div className="md:w-1/3 flex flex-col items-center text-center md:sticky md:top-32">
              <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mb-6 text-gold">
                <span className="material-symbols-outlined text-4xl">history_edu</span>
              </div>
              <h2 className="text-3xl font-serif font-bold text-navy mb-4 leading-tight">
                Plume d&apos;un recueil unique<br />
                <span className="text-lg font-sans font-normal text-navy-light block mt-2">pour des personnes uniques</span>
              </h2>
              {/* Séparateur signature */}
              <div className="w-16 h-0.5 bg-gold/50 my-4"></div>
            </div>

            {/* Colonne Récit */}
            <div className="md:w-2/3 space-y-8 text-lg text-navy-light leading-relaxed">
              <p>
                Quand j&apos;y repense, cette aventure a même démarré lorsque j&apos;avais une dizaine d&apos;années, à la mort de mon arrière-grand-mère. Mon arrière-grand-père nous avait demandé d&apos;écrire les souvenirs que nous avions d&apos;elle. J&apos;avais aimé cet exercice et il m&apos;avait marquée.
              </p>
              <p>
                Quelques années après, à la mort de mes grands-parents cette fois-ci, j&apos;ai voulu leur dédier un recueil, pour garder une trace de leur vie si riche, pour transmettre à mes enfants ce passé qui nous avait construits et qui nous permettait de regarder l&apos;avenir en étant fiers de nos racines.
              </p>

              <div className="flex gap-4 bg-white p-6 rounded-xl shadow-sm">
                <span className="material-symbols-outlined text-gold text-3xl flex-shrink-0">sentiment_dissatisfied</span>
                <p className="italic text-navy">
                  Mon seul regret est de ne pas les avoir questionnés plus sur certains événements, certaines décisions qu&apos;ils avaient pu prendre. Ils n&apos;étaient plus là pour me répondre…
                </p>
              </div>

              {/* Bloc Formation / Crédibilité */}
              <div className="mt-12 pt-12 border-t border-gray-200">
                <div className="flex flex-col md:flex-row gap-6 items-center bg-sage/5 p-8 rounded-2xl border border-sage/10">
                  <div className="bg-white p-4 rounded-full shadow-sm text-sage">
                    <span className="material-symbols-outlined text-4xl">school</span>
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-navy text-xl mb-2">Une formation reconnue</h3>
                    <p className="text-base">
                      Avant de me lancer et de proposer mes services à un cercle plus élargi que la famille, j&apos;ai suivi la formation <a href="https://plume-academie.com/" target="_blank" rel="noopener noreferrer" className="underline hover:text-gold">Plume Académie</a> d&apos;<strong>Anne-Sylvie Pinel</strong>. Biographe renommée depuis de nombreuses années, sa formation est de grande qualité. J&apos;y ai appris une méthodologie, les différentes manières de conduire un entretien, toutes les facettes de ce métier si passionnant !
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BiographyExcerpts />

      {/* CTA Final */}
      <section className="py-24 bg-white text-center relative">
        <div className="container mx-auto px-6 max-w-3xl relative z-10">
          <div className="inline-block p-4 rounded-full bg-gold/10 text-gold mb-6">
            <span className="material-symbols-outlined text-4xl">edit_square</span>
          </div>
          <h2 className="text-4xl font-serif font-bold text-navy mb-6">
            Prêt à écrire votre histoire ensemble ?
          </h2>
          <p className="text-xl text-navy-light mb-10 leading-relaxed">
            Je suis là pour vous accompagner dans cette belle aventure qu&apos;est l&apos;écriture de votre biographie.
          </p>
          <a
            href="/contact"
            className="inline-block bg-gold text-black text-xl font-bold py-4 px-10 rounded-full hover:bg-navy hover:text-white transition-all duration-300 shadow-xl hover:shadow-gold/20"
          >
            Me contacter
          </a>
        </div>
      </section>
          <RelatedLinks
        links={[
          { href: "/comment", label: "Faire écrire sa biographie : comment ça se passe" },
          { href: "/avis", label: "Les avis sur mon travail de biographe" },
        ]}
      />
    </>
  );
}