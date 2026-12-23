import ProcessDiagram from "@/components/ProcessDiagram";


export function Steps() {
  return (
    <section className="section bg-cream-dark">
      <div className="wrap">
        <h2 className="h2 mb-10">Comment se passe une biographie</h2>
        <ProcessDiagram />
        <p className="mt-10">
          <a href="/faire-ecrire-sa-biographie" className="link">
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
    <section className="section">
      <div className="wrap grid items-start gap-10 md:grid-cols-[1.05fr_1fr] md:gap-[72px]">
        <div>
          <h2 className="h2 mb-6">Tarif</h2>
          <p className="mb-5 text-xl text-ink">
            Il faut compter 55 euros × 8 heures par séance. Chaque séance est réglée en avance.
          </p>
          <a href="/tarif-biographe" className="link">
            Le tarif d&apos;un écrivain biographe en détail
          </a>
        </div>
        <dl className="rounded-card bg-white px-6 py-3 shadow-card md:px-9">
          {PRICES.map((row, index) => (
            <div
              key={row.label}
              className={`flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3 md:py-5 ${index < PRICES.length - 1 ? "border-b border-line" : ""}`}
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
    <section id="avis" className="section bg-ink text-[#D9E0E6]">
      <div className="wrap">
        <h2 className="h2 mb-8 !text-cream">
          Ce qu&apos;en disent les familles
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {REVIEWS.map((review, index) => (
            // Deux avis suffisent sur téléphone ; tous sont sur /avis.
            <figure key={review.author} className={index > 1 ? "hidden md:block" : undefined}>
              <blockquote className="font-serif text-[22px] leading-normal text-cream">
                «&nbsp;{review.text}&nbsp;»
              </blockquote>
              <figcaption className="mt-4 text-[17px]">{review.author}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-8">
          <a href="/avis" className="text-cream underline underline-offset-4">
            Lire tous les avis
          </a>
        </p>
      </div>
    </section>
  );
}
