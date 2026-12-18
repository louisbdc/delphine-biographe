import Image from "next/image";

const h2Class = "font-serif text-[34px] font-medium leading-[1.12] text-ink md:text-[44px]";
const linkClass = "text-navy-dark underline underline-offset-4 hover:text-ink";

export function FeaturedQuote() {
  return (
    <section className="py-[72px] md:py-[104px]">
      <figure className="mx-auto max-w-[880px] px-5 md:px-8">
        <blockquote className="font-serif text-[25px] leading-[1.4] text-ink md:text-[31px]">
          «&nbsp;Delphine a réussi la grande performance de me faire parler en réveillant mes souvenirs, moi qui ai
          la réputation d&apos;être un taiseux. […] Au final elle a ouvert mon cœur.&nbsp;»
        </blockquote>
        <figcaption className="mt-6 text-lg text-navy-light">A.M.</figcaption>
      </figure>
    </section>
  );
}

const STEPS = [
  {
    image: "/first_contact2.jpg",
    alt: "Rencontre autour d'un café",
    title: "1. On fait connaissance",
    text: "Après un premier appel, nous nous rencontrons autour d'un café, ou en visio si vous habitez loin.",
  },
  {
    image: "/entretien.jpg",
    alt: "Prise de notes pendant un entretien",
    title: "2. Les entretiens",
    text: "Une heure chez vous. Vous racontez, je note. Quinze à vingt entretiens pour une vie entière.",
  },
  {
    image: "/writing_job.jpg",
    alt: "Travail d'écriture",
    title: "3. L'écriture",
    text: "Sept heures d'écriture après chaque entretien. Vous relisez, corrigez, ajoutez.",
  },
  {
    image: "/hero.jpg",
    alt: "Écriture à la plume",
    title: "4. Le livre",
    text: "Photos choisies, titre trouvé : l'imprimeur fait un bon à tirer, puis vos exemplaires.",
  },
];

export function Steps() {
  return (
    <section className="bg-cream-dark py-[72px] md:py-[104px]">
      <div className="mx-auto max-w-[1160px] px-5 md:px-8">
        <h2 className={h2Class}>Comment se passe une biographie</h2>
        <p className="mb-14 mt-4 max-w-[680px]">Du premier café au livre imprimé, en quatre temps.</p>
        <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((step) => (
            <li key={step.title}>
              <Image
                src={step.image}
                alt={step.alt}
                width={600}
                height={450}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="aspect-[4/3] w-full rounded-[14px] object-cover"
              />
              <h3 className="mb-2 mt-5 font-serif text-2xl font-semibold leading-tight text-ink">{step.title}</h3>
              <p className="text-lg">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-12">
          <a href="/faire-ecrire-sa-biographie" className={linkClass}>
            Voir les étapes en détail
          </a>
        </p>
      </div>
    </section>
  );
}

const PRICES = [
  { label: "Une séance (8 h)", detail: null, price: "440 €" },
  { label: "Récit ciblé", detail: "une dizaine de séances", price: "≈ 4 400 €" },
  { label: "Biographie complète", detail: "15 à 20 séances", price: "6 600 – 8 800 €" },
  { label: "Impression", detail: "par livre, selon les pages", price: "17 – 22 €" },
];

export function Pricing() {
  return (
    <section className="py-[72px] md:py-28">
      <div className="mx-auto grid max-w-[1160px] items-start gap-10 px-5 md:grid-cols-[1.05fr_1fr] md:gap-[72px] md:px-8">
        <div>
          <h2 className={`${h2Class} mb-6`}>Tarif</h2>
          <p className="mb-5 text-xl text-ink">
            Il faut compter 55 euros × 8 heures par séance. Chaque séance est réglée en avance.
          </p>
          <p className="mb-8">
            Une séance, c&apos;est une heure d&apos;entretien et sept heures d&apos;écriture. L&apos;impression est réglée
            directement à l&apos;imprimeur, à la fin.
          </p>
          <a href="/tarif-biographe" className={linkClass}>
            Le tarif d&apos;un écrivain biographe en détail
          </a>
          <div className="mt-10">
            <a href="#contact" className="btn-primary">
              Prendre rendez-vous
            </a>
          </div>
        </div>
        <dl className="rounded-[20px] bg-white px-6 py-3 shadow-lg md:px-9">
          {PRICES.map((row, index) => (
            <div
              key={row.label}
              className={`flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-5 ${index < PRICES.length - 1 ? "border-b border-line" : ""}`}
            >
              <dt>
                {row.label}
                {row.detail && <span className="block text-base text-navy-light">{row.detail}</span>}
              </dt>
              <dd className="whitespace-nowrap text-2xl font-bold tabular-nums text-ink">{row.price}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const REVIEWS = [
  {
    text: "J'ai dévoré votre livre. Votre écriture est si fluide et vous rendez les situations extrêmement vivantes.",
    author: "V., sœur du biographé",
  },
  {
    text: "Chaque soir, j'ai hâte de retrouver mon gros livre dans ma chambre. Vous avez vraiment un don exceptionnel pour faire ressurgir les souvenirs.",
    author: "M.D., belle-sœur du biographé",
  },
  {
    text: "Ce fut un véritable honneur de partager avec vous les chapitres de mon parcours.",
    author: "I.D.",
  },
];

export function Reviews() {
  return (
    <section id="avis" className="bg-ink py-[72px] text-[#D9E0E6] md:py-[104px]">
      <div className="mx-auto max-w-[1160px] px-5 md:px-8">
        <h2 className="mb-14 font-serif text-[34px] font-medium leading-[1.12] text-cream md:text-[44px]">
          Ce qu&apos;en disent les familles
        </h2>
        <div className="grid gap-10 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <figure key={review.author}>
              <blockquote className="font-serif text-[22px] leading-normal text-cream">
                «&nbsp;{review.text}&nbsp;»
              </blockquote>
              <figcaption className="mt-4 text-[17px]">{review.author}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-14">
          <a href="/avis" className="text-cream underline underline-offset-4">
            Lire tous les avis
          </a>
        </p>
      </div>
    </section>
  );
}
