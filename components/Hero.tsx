import Image from "next/image";

const FACTS = [
  { title: "55 € de l'heure", detail: "chaque séance réglée en avance" },
  { title: "Chez vous ou en visio", detail: "Versailles, Yvelines, Paris, Hauts-de-Seine" },
  { title: "Vous relisez tout", detail: "chaque chapitre, après chaque entretien" },
  { title: "Formée à la Plume Académie", detail: "écrivain biographe" },
];

export default function Hero() {
  return (
    <>
      <header className="pb-20 pt-6 md:pb-24 md:pt-[72px]">
        <div className="mx-auto grid max-w-[1160px] items-center gap-10 px-5 md:grid-cols-[1.05fr_1fr] md:gap-[72px] md:px-8">
          <Image
            src="/Delphine.jpg"
            alt="Delphine de Lapeyrière, carnet en main, pendant un entretien"
            width={1280}
            height={1085}
            sizes="(min-width: 768px) 45vw, 100vw"
            priority
            className="aspect-[3/2] w-full rounded-[20px] object-cover object-[70%_30%] md:order-2 md:aspect-[5/4]"
          />
          <div>
            <h1 className="font-serif text-[40px] font-medium leading-[1.06] tracking-[-0.01em] text-ink md:text-[62px]">
              Delphine de Lapeyrière, biographe familiale
              <span className="mt-4 block font-sans text-xl font-normal leading-snug tracking-normal text-navy-light md:text-[22px]">
                à Versailles et en région parisienne
              </span>
            </h1>
            <p className="mt-8 font-serif text-[26px] italic leading-snug text-ink md:text-[28px]">
              Votre vie est unique, écrivons-la ensemble&nbsp;!
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-5">
              <a href="#contact" className="btn-primary">
                Prendre rendez-vous
              </a>
              <a href="/tarif-biographe" className="text-lg text-navy-dark underline underline-offset-4 hover:text-ink">
                Voir les tarifs
              </a>
            </div>
            <p className="mt-5 text-[17px] text-navy-light">
              Premier échange sans engagement, par téléphone ou autour d&apos;un café.
            </p>
          </div>
        </div>
      </header>

      <section className="bg-cream-dark py-9">
        <ul className="mx-auto grid max-w-[1160px] gap-6 px-5 sm:grid-cols-2 md:px-8 lg:grid-cols-4 lg:gap-8">
          {FACTS.map((fact) => (
            <li key={fact.title} className="text-[17px] leading-snug">
              <strong className="block text-[19px] text-ink">{fact.title}</strong>
              {fact.detail}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
