import Image from "next/image";

const linkClass = "text-navy-dark underline underline-offset-4 hover:text-ink";

export default function Introduction() {
  return (
    <section className="pb-[72px] md:pb-28">
      <div className="mx-auto grid max-w-[1160px] items-center gap-10 px-5 md:grid-cols-[1.05fr_1fr] md:gap-[72px] md:px-8">
        <Image
          src="/delphine_first_page.jpg"
          alt="Portrait de Delphine de Lapeyrière, biographe familiale"
          width={800}
          height={600}
          sizes="(min-width: 768px) 45vw, 100vw"
          className="aspect-[4/3] w-full rounded-[20px] object-cover"
        />
        <div className="space-y-5">
          <h2 className="mb-7 font-serif text-[34px] font-medium leading-[1.12] text-ink md:text-[44px]">
            Écrire le livre de votre vie
          </h2>
          <p>
            Je propose de vous prêter mon oreille pour écouter vos souvenirs remonter doucement à la surface. Et avant
            que le vent ne les emporte, je les mettrai en mots pour écrire le livre de votre vie.
          </p>
          <p>
            Lorsque les histoires ne sont pas écrites, elles finissent malheureusement par disparaître. Je
            m&apos;adapterai à votre style afin que les lecteurs entendent votre voix sous ma plume caméléon.
          </p>
          <p>
            Vous êtes parents, peut-être même déjà grands-parents&nbsp;: ce sera un beau témoignage que vous offrirez à
            votre famille. Vous souhaitez plutôt offrir ce livre à un parent ou à un grand-parent&nbsp;?{" "}
            <a href="/offrir-une-biographie" className={linkClass}>
              Offrir une biographie
            </a>
          </p>
          <p>
            <a href="/qui-suis-je" className={linkClass}>
              Mon parcours de biographe
            </a>
          </p>
          <p>
            <a href="/exemple-biographie-familiale" className={linkClass}>
              Lire des exemples de biographies familiales
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
