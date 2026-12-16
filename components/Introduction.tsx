import Image from "next/image";

export default function Introduction() {
  return (
    <section id="pour-quoi" className="py-20 bg-white">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Visual for Intro */}
          <div className="order-2 md:order-1 relative">
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-line rounded-2xl z-0"></div>
            <Image
              src="/delphine_first_page.jpg"
              alt="Bibliothèque personnelle - Organisation de souvenirs et mémoires"
              width={800}
              sizes="(min-width: 768px) 45vw, 100vw"
              height={600}
              className="relative z-10 rounded-2xl shadow-2xl w-full"
            />
          </div>

          {/* Text Content */}
          <div className="order-1 md:order-2">
            <h2 className="text-4xl font-serif font-bold text-navy-light mb-8">
              Écrire le livre de votre vie
            </h2>

            <div className="space-y-6 text-xl text-navy-light">
              <p>
                Je propose de vous prêter mon oreille pour écouter vos souvenirs
                remonter doucement à la surface. Et avant que le vent ne les emporte{" "}
                je les mettrai en mots pour écrire le livre de votre
                vie.
              </p>
              <p>
                Lorsque les histoires ne sont pas écrites, elles finissent
                malheureusement par disparaître. Je m&apos;adapterai à votre style afin que
                les lecteurs entendent votre voix sous ma plume
                caméléon.
              </p>
              <p className="bg-cream-dark p-6 rounded-xl">
                <span className="material-symbols-outlined text-navy-light float-left mr-3 text-3xl">
                  diversity_3
                </span>
                Vous êtes parents, peut-être même déjà grands-parents, ce sera un beau
                témoignage que vous offrirez à votre famille.
              </p>
              <p>
                Vous souhaitez plutôt offrir ce livre à un parent ou à un grand-parent ?{" "}
                <a href="/offrir-une-biographie" className="text-navy-dark underline decoration-navy/40 underline-offset-4 hover:text-ink">
                  Offrir une biographie
                </a>
              </p>
              <p>
                <a href="/qui-suis-je" className="text-navy-dark underline decoration-navy/40 underline-offset-4 hover:text-ink">
                  Découvrir mon parcours
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

