import Image from "next/image";

export default function Introduction() {
  return (
    <section className="section">
      <div className="wrap grid items-center gap-10 md:grid-cols-[1fr_1.4fr] md:gap-[72px]">
        <Image
          src="/delphine_first_page.jpg"
          alt="Portrait de Delphine de Lapeyrière, biographe familiale"
          width={800}
          height={600}
          sizes="(min-width: 768px) 40vw, 1px"
          className="hidden aspect-[4/3] w-full rounded-card object-cover md:block"
        />
        <div className="space-y-5">
          <h2 className="h2">Votre vie est unique, écrivons-la ensemble&nbsp;!</h2>
          <p>
            Je propose de vous prêter mon oreille pour écouter vos souvenirs remonter doucement à la surface. Et avant que le vent ne les emporte, je les mettrai en mots pour écrire le livre de votre vie.
          </p>
          <p>
            Lorsque les histoires ne sont pas écrites, elles finissent malheureusement par disparaître. Je m’adapterai à votre style afin que les lecteurs entendent votre voix sous ma plume caméléon.
          </p>
          <p>
            Vous êtes parents, peut-être même déjà grands-parents, ce sera un beau témoignage que vous offrirez à votre famille.
          </p>
          <p>
            Découvrez <a href="/qui-suis-je" className="link">mon parcours de biographe</a>, lisez{" "}
            <a href="/exemple-biographie-familiale" className="link">des exemples de biographies familiales</a> ou voyez
            comment <a href="/offrir-une-biographie" className="link">offrir une biographie</a> à un parent.
          </p>
        </div>
      </div>
    </section>
  );
}
