import Link from "next/link";
import Navigation from "@/components/Navigation";
import { Metadata } from "next";
import CallToAction from "@/components/CallToAction";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FaqSection, { type FaqItem } from "@/components/FaqSection";
import RelatedLinks from "@/components/RelatedLinks";

export const metadata: Metadata = {
  title: { absolute: "Tarif écrivain biographe ou privé : 55 € de l’heure" },
  description: "Combien coûte une biographie ? 440 € la séance, environ 4 400 € pour un récit ciblé, 6 600 à 8 800 € pour une vie entière. Vous réglez séance par séance.",
  alternates: { canonical: "/tarif-biographe" },
  openGraph: {
    title: "Tarif écrivain biographe : combien coûte une biographie ?",
    description: "55 € de l’heure. Récit ciblé : environ 4 400 €. Biographie complète : de 6 600 € à 8 800 €. Vous réglez séance par séance.",
    url: "/tarif-biographe",
    type: "website",
    images: [{ url: "/partage/tarif-biographe.jpg", width: 1200, height: 630, alt: "Des mains sur le clavier d’un ordinateur portable" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tarif écrivain biographe : combien coûte une biographie ?",
    description: "55 € de l’heure, réglés séance par séance, sans engagement sur la durée.",
    images: ["/partage/tarif-biographe.jpg"],
  },
};

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Quel est le tarif d’un écrivain privé ?",
    answer:
      "Écrivain privé, biographe privé, écrivain biographe ou biographe familial désignent le même métier : écrire le livre de votre vie à partir de vos souvenirs. Mon tarif est de 55 € de l’heure, soit 440 € par séance de 8 heures. Selon les professionnels, le prix est calculé à l’heure, à la page ou au forfait : pour comparer, regardez toujours ce que comprend le prix (entretiens, écriture, relectures, mise en page, impression).",
  },
  {
    question: "Pourquoi un tarif à la séance plutôt qu’un forfait ?",
    answer:
      "Parce que nul ne sait à l’avance combien de souvenirs reviendront. Avec un tarif à la séance, vous ne réglez que le travail réellement accompli, vous décidez de la longueur du livre et vous pouvez arrêter à tout moment.",
  },
  {
    question: "Un biographe coûte-t-il plus cher qu’un écrivain public ?",
    answer:
      "Ce n’est pas le même travail. L’écrivain public rédige surtout des courriers, des dossiers ou des discours, souvent facturés à la page ou à la prestation. Une biographie demande des entretiens répétés, puis plusieurs heures d’écriture pour chaque heure d’entretien : c’est pourquoi le biographe facture au temps passé, ici 55 € de l’heure.",
  },
  {
    question: "Est-il possible d’écrire sa biographie gratuitement ?",
    answer:
      "Oui, en l’écrivant soi-même : il suffit de temps, d’un cahier et d’un peu de méthode. Faire appel à une biographe est utile si vous manquez de temps, si l’écriture vous intimide ou si vous voulez offrir le livre à un proche. Le premier échange avec moi est gratuit, pour en parler sans engagement.",
  },
  {
    question: "Le premier rendez-vous est-il payant ?",
    answer:
      "Non. Le premier contact est gratuit et sans engagement.",
  },
];

const HOURS_PER_SESSION = 8;

const BUDGETS = [
  { project: "Un épisode ou un souvenir précis", sessions: "5 séances", price: "2 200 €" },
  { project: "Récit ciblé sur une période de vie", sessions: "une dizaine de séances", price: "≈ 4 400 €" },
  { project: "Biographie complète, de la naissance à aujourd’hui", sessions: "15 à 20 séances", price: "6 600 € à 8 800 €" },
];

const PRICING_MODES = [
  { title: "À l’heure", text: "C’est mon choix : vous payez le temps réellement passé, séance par séance, sans engagement sur la durée totale." },
  { title: "À la page", text: "Le prix suit la longueur du livre. Vérifiez ce que recouvre une « page » et si les entretiens sont comptés en plus." },
  { title: "Au forfait", text: "Un prix fixé d’avance. Demandez combien d’entretiens et de relectures il comprend, et ce qui est prévu s’il en faut davantage." },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.biographedelphinedelapeyriere.fr/tarif-biographe#service",
  name: "Écriture de biographie familiale",
  serviceType: "Biographie familiale",
  category: "Écriture biographique",
  provider: { "@id": "https://www.biographedelphinedelapeyriere.fr/#business" },
  areaServed: { "@type": "Country", name: "France" },
  url: "https://www.biographedelphinedelapeyriere.fr/tarif-biographe",
  description:
    "Écriture de votre biographie familiale par séances. Premier contact gratuit, tarif horaire de 55 €, paiement à la séance. Récit ciblé ou biographie complète. TVA non applicable.",
  offers: [
    {
      "@type": "Offer",
      name: "Tarif horaire",
      priceCurrency: "EUR",
      priceSpecification: { "@type": "UnitPriceSpecification", price: "55", priceCurrency: "EUR", unitCode: "HUR" },
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "Récit ciblé",
      description: "Estimation : une période précise (enfance, guerre, rencontre) ou un événement marquant.",
      priceCurrency: "EUR",
      price: "4400",
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "Biographie complète",
      description: "Estimation : le livre de toute une vie, de la naissance à aujourd’hui.",
      priceCurrency: "EUR",
      priceSpecification: { "@type": "PriceSpecification", minPrice: "6600", maxPrice: "8800", priceCurrency: "EUR" },
      availability: "https://schema.org/InStock",
    },
  ],
};

export default function Combien() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: "/" },
          { name: "Tarif d’un écrivain biographe", url: "/tarif-biographe" },
        ]}
      />
      <Navigation />

      <section className="section-intro">
        <div className="wrap-read">
          <h1 className="h1 mb-6">Combien coûte une biographie&nbsp;? Tarif d’un écrivain biographe</h1>
          <p className="lead">
            Il faut compter <strong>55 euros × 8 heures par séance</strong>. Chaque séance est réglée en avance.
          </p>
          <div className="mt-8">
            <div aria-hidden="true" className="grid grid-cols-8 gap-1.5">
              {Array.from({ length: HOURS_PER_SESSION }, (_, hour) => (
                <span key={hour} className={`h-12 rounded-field md:h-14 ${hour === 0 ? "bg-navy" : "bg-navy/20"}`} />
              ))}
            </div>
            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <p>
                <strong className="text-ink">1 h</strong> d’entretien + <strong className="text-ink">7 h</strong>{" "}
                d’écriture
              </p>
              <p className="font-serif text-[1.9rem] leading-tight text-ink">440&nbsp;€ la séance</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap-read">
          <h2 className="h2 mb-4">Quel budget prévoir au total&nbsp;?</h2>
          <p className="mb-4">
            Parce que chaque histoire est unique, il est difficile de fixer un prix global à l’avance. J’ai donc opté pour une
            tarification à la séance. Cela vous offre une liberté totale&nbsp;: vous maîtrisez votre budget et la longueur de
            votre récit.
          </p>
          <p className="mb-6">
            Le budget dépend du nombre de séances&nbsp;: cinq pour un souvenir précis, une dizaine pour une période de vie,
            quinze à vingt pour une vie entière.
          </p>
          <dl className="rounded-card bg-white px-6 py-2 shadow-card md:px-9">
            {BUDGETS.map((budget) => (
              <div key={budget.project} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-4 last:border-0">
                <dt className="text-lg text-ink">
                  {budget.project}
                  <span className="block text-base text-navy-light">{budget.sessions}</span>
                </dt>
                <dd className="whitespace-nowrap text-2xl font-bold tabular-nums text-ink">{budget.price}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-base">Estimations hors impression et hors déplacements éventuels. TVA non applicable.</p>
          <Link href="/contact" className="btn-primary mt-8">Prendre rendez-vous</Link>
        </div>
      </section>

      <section className="section bg-cream-dark">
        <div className="wrap-read space-y-8">
          <h2 className="h2">Que comprend le prix d’une biographie&nbsp;?</h2>
          <p>
            Le prix d’une biographie comprend, à chaque séance, une heure d’entretien et sept heures de travail
            d’écriture. Les relectures avec vous et la mise en page sont incluses. L’impression des livres se règle à part, directement à l’imprimeur.
          </p>
          <div>
            <h3 className="h3 mb-2">Pourquoi sept heures d’écriture&nbsp;?</h3>
            <p>
              Un entretien ne donne pas un chapitre. Les souvenirs arrivent dans le désordre, se répètent, se complètent
              d’une séance à l’autre. Je reprends mes notes, je construis le récit et je l’écris en gardant
              votre ton. Vous le relisez, je corrige. Jugez du résultat avec ces{" "}
              <Link href="/exemple-biographie-familiale" className="link">exemples de biographies familiales</Link>.
            </p>
          </div>
          <div>
            <h3 className="h3 mb-2">Est-il possible d’arrêter avant la fin&nbsp;?</h3>
            <p>
              Oui. Vous ne réglez qu’au fur et à mesure, à chaque séance. Vous pouvez arrêter quand vous le souhaitez.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap-read space-y-8">
          <h2 className="h2">Ce qui fait varier le devis</h2>
          <div>
            <h3 className="h3 mb-2">Le nombre d’entretiens</h3>
            <p>C’est ce qui compte le plus. Si votre budget est limité, vous pouvez raconter une seule période de votre vie.</p>
          </div>
          <div>
            <h3 className="h3 mb-2">L’impression des livres</h3>
            <p>
              Vous la réglez directement à l’imprimeur, à la fin&nbsp;: environ 17 € par livre de 90 pages et 22 € par
              livre de 460 pages, selon les photos et la qualité du papier. En savoir plus&nbsp;:{" "}
              <Link href="/conseils/imprimer-sa-biographie" className="link">imprimer sa biographie</Link>.
            </p>
          </div>
          <div>
            <h3 className="h3 mb-2">Les déplacements</h3>
            <p>
              Aucun supplément en région parisienne&nbsp;: je suis{" "}
              <Link href="/biographe-versailles-yvelines" className="link">biographe à Versailles et dans les Yvelines</Link>, et
              aussi <Link href="/biographe-paris" className="link">à Paris et dans les Hauts-de-Seine</Link>. Ailleurs en
              France, le transport et éventuellement l’hébergement sont à votre charge. Travailler avec une{" "}
              <Link href="/biographe-a-distance" className="link">biographe à distance</Link>, en visio, réduit ces frais.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="h2 mb-4">Tarifs des écrivains biographes&nbsp;: comment comparer&nbsp;?</h2>
          <p className="mb-8 max-w-[720px]">
            Un écrivain biographe facture à l’heure, à la page ou au forfait. Pour comparer deux devis, ramenez-les au même
            livre&nbsp;: nombre d’entretiens, écriture, relectures et impression, comprises ou non.
          </p>
          <div className="grid gap-6 md:grid-cols-3 md:gap-10">
            {PRICING_MODES.map((mode) => (
              <div key={mode.title}>
                <h3 className="h3 mb-2">{mode.title}</h3>
                <p>{mode.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-[720px]">
            Le prix ne fait pas tout&nbsp;: voici{" "}
            <Link href="/conseils/choisir-son-biographe" className="link">comment choisir son biographe</Link>, et ce qui distingue un{" "}
            <Link href="/conseils/biographe-prete-plume-ecrivain-public" className="link">biographe d’un écrivain public ou d’un prête-plume</Link>.
          </p>
        </div>
      </section>

      <FaqSection title="Questions sur les tarifs" items={FAQ_ITEMS} />

      <CallToAction title="Une question sur votre budget ?">
        Dites-moi ce que vous aimeriez raconter, nous verrons ensemble quel ordre de grandeur prévoir. Vous prenez ensuite le temps d’y réfléchir.
      </CallToAction>

      <RelatedLinks
        links={[
          { href: "/faire-ecrire-sa-biographie", label: "Faire écrire sa biographie : les étapes" },
          { href: "/offrir-une-biographie", label: "Offrir une biographie à ses parents" },
          { href: "/conseils/combien-de-temps-ecrire-une-biographie", label: "Combien de temps pour écrire une biographie" },
          { href: "/conseils/ecrire-sa-biographie", label: "Écrire sa biographie seul ou avec un biographe" },
          { href: "/conseils/ecrivain-prive", label: "Écrivain privé : son métier et ses projets" },
          { href: "/avis", label: "Avis sur mon travail de biographe" },
        ]}
      />
    </>
  );
}