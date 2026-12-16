import Link from "next/link";
import type { ReactNode } from "react";

// Articles de la rubrique « Conseils ». Chaque article cible un mot-clé réservé dans
// docs/seo-mots-cles.md : en ajouter un ici = le retirer de la liste « réservés ».
// Règle : aucun chiffre ni anecdote qui ne figure pas déjà sur le site ou n'ait été validé par Delphine.
export interface Article {
  slug: string;
  title: string;
  description: string;
  datePublished: string; // ISO 8601 (AAAA-MM-JJ)
  image: string;
  imageAlt: string;
  intro: string; // réponse directe, première phrase lue par Google et les IA
  content: ReactNode;
  related: { href: string; label: string }[];
}

const link = "text-navy-dark underline decoration-navy/40 underline-offset-4 hover:text-ink";

export const articles: Article[] = [
  {
    slug: "questions-a-poser-a-ses-grands-parents",
    title: "Questions à poser à ses grands-parents : 40 idées",
    description:
      "Les bonnes questions à poser à ses grands-parents pour recueillir leurs souvenirs : enfance, jeunesse, travail, famille, valeurs. Conseils d'une biographe familiale.",
    datePublished: "2026-12-13",
    image: "/entretien.jpg",
    imageAlt: "Entretien de biographie autour d'une table",
    intro:
      "Pour recueillir les souvenirs de ses grands-parents, mieux vaut poser des questions ouvertes, une période de vie à la fois, en commençant par l'enfance : où ils sont nés, la maison, l'école, les jeux. Voici 40 questions classées par thème, et quelques conseils pour que la conversation vienne naturellement.",
    content: (
      <>
        <h2>Avant de commencer</h2>
        <p>
          « Racontez-moi votre école » fait parler bien plus que « Vous aimiez l&apos;école ? ». Préférez les questions
          ouvertes, et laissez venir les silences : un souvenir met parfois quelques secondes à remonter. Pendant mes
          entretiens, je pose d&apos;ailleurs peu de questions, c&apos;est la personne qui mène le récit.
        </p>
        <p>
          Sortez un vieil album, une lettre, un objet : ils réveillent des souvenirs bien enfouis. Et ne dépassez pas une
          heure. Au-delà, la fatigue s&apos;installe ; mieux vaut plusieurs rendez-vous réguliers qu&apos;une longue
          après-midi. Si vos grands-parents sont d&apos;accord, enregistrez la conversation avec un téléphone : vous
          pourrez vérifier plus tard un nom, une date, une expression.
        </p>

        <h2>L&apos;enfance</h2>
        <ol>
          <li>Où êtes-vous né, et comment était la maison de votre enfance ?</li>
          <li>Que faisaient vos parents ? Comment étaient-ils avec vous ?</li>
          <li>Aviez-vous des frères et sœurs ? Quelle place aviez-vous parmi eux ?</li>
          <li>À quoi jouiez-vous ? Avec qui ?</li>
          <li>Comment se passait l&apos;école ? Vous souvenez-vous d&apos;un maître ou d&apos;une maîtresse ?</li>
          <li>Que mangeait-on à la maison ? Y avait-il un plat de fête ?</li>
          <li>Comment fêtait-on Noël ou les anniversaires ?</li>
          <li>Quel est votre plus ancien souvenir ?</li>
        </ol>

        <h2>La jeunesse</h2>
        <ol start={9}>
          <li>À quel âge avez-vous quitté l&apos;école ? Pourquoi ?</li>
          <li>Quels étaient vos rêves à vingt ans ?</li>
          <li>Que faisiez-vous le samedi soir ?</li>
          <li>Quelle musique, quels films, quels livres aimiez-vous ?</li>
          <li>Avez-vous fait votre service militaire ? Qu&apos;en gardez-vous ?</li>
          <li>Quel grand événement de l&apos;époque vous a marqué, et où étiez-vous ce jour-là ?</li>
          <li>Qui étaient vos meilleurs amis ? Les avez-vous gardés ?</li>
        </ol>

        <h2>La rencontre et la vie de couple</h2>
        <ol start={16}>
          <li>Comment avez-vous rencontré grand-père (ou grand-mère) ?</li>
          <li>Qu&apos;est-ce qui vous a plu chez lui, chez elle ?</li>
          <li>Comment s&apos;est passé votre mariage ?</li>
          <li>Où avez-vous vécu au début ? À quoi ressemblait votre premier logement ?</li>
          <li>Quelle a été la période la plus heureuse de votre vie à deux ?</li>
        </ol>

        <h2>Le travail</h2>
        <ol start={21}>
          <li>Quel a été votre premier emploi ? Combien gagniez-vous ?</li>
          <li>Avez-vous choisi votre métier, ou s&apos;est-il imposé ?</li>
          <li>Racontez-moi une journée de travail type.</li>
          <li>De quoi êtes-vous le plus fier dans votre vie professionnelle ?</li>
          <li>Qu&apos;auriez-vous aimé faire d&apos;autre ?</li>
        </ol>

        <h2>Les enfants et la famille</h2>
        <ol start={26}>
          <li>Comment avez-vous vécu la naissance de votre premier enfant ?</li>
          <li>Comment étiez-vous comme parent ? Qu&apos;avez-vous fait autrement que vos propres parents ?</li>
          <li>Quelles bêtises faisaient vos enfants ?</li>
          <li>Où partiez-vous en vacances ?</li>
          <li>Quelles traditions familiales aimeriez-vous qu&apos;on garde ?</li>
          <li>Qui, dans la famille, vous a le plus marqué ?</li>
        </ol>

        <h2>Les épreuves et les valeurs</h2>
        <ol start={32}>
          <li>Quel a été le moment le plus difficile de votre vie ? Comment l&apos;avez-vous traversé ?</li>
          <li>Avez-vous connu la guerre ou une période de privations ?</li>
          <li>Y a-t-il une décision que vous regrettez ?</li>
          <li>Qu&apos;est-ce qui compte le plus pour vous aujourd&apos;hui ?</li>
          <li>Quel conseil donneriez-vous à vos petits-enfants ?</li>
          <li>Comment le monde a-t-il changé depuis votre jeunesse ? En mieux, en moins bien ?</li>
          <li>Y a-t-il une histoire de famille que personne ne connaît ?</li>
          <li>De quoi aimeriez-vous qu&apos;on se souvienne de vous ?</li>
          <li>Si votre vie était un livre, quel en serait le titre ?</li>
        </ol>

        <h2>Garder une trace</h2>
        <p>
          Ces conversations sont précieuses, mais les enregistrements finissent souvent dans un tiroir. Pour que ces
          souvenirs se transmettent, ils gagnent à être mis en mots et rassemblés dans un livre. Vous pouvez le faire
          vous-même, ou confier ce travail à une biographe : c&apos;est mon métier. Je rencontre votre parent ou grand-parent
          chez lui, une heure à chaque fois, puis j&apos;écris son récit et le lui fais relire après chaque entretien.
        </p>
        <p>
          Pour en savoir plus : <a href="/pour-qui" className={link}>offrir une biographie à ses parents ou
          grands-parents</a>, ou <a href="/comment" className={link}>comment se passe l&apos;écriture d&apos;une
          biographie</a>.
        </p>
      </>
    ),
    related: [
      { href: "/pour-qui", label: "Offrir une biographie" },
      { href: "/conseils/ecrire-sa-biographie", label: "Écrire sa biographie : seul ou accompagné" },
    ],
  },
  {
    slug: "ecrire-sa-biographie",
    title: "Écrire sa biographie : seul ou avec un biographe ?",
    description:
      "Écrire sa biographie soi-même ou la confier à un biographe : comment s'y prendre, par où commencer, combien de temps et quel budget prévoir.",
    datePublished: "2026-12-13",
    image: "/writing_job.jpg",
    imageAlt: "Cahier et stylo pour écrire le récit d'une vie",
    intro:
      "Pour écrire sa biographie, il faut d'abord choisir ce que l'on raconte (toute sa vie ou une période), puis avancer par séances régulières, un souvenir après l'autre. On peut le faire seul, avec du temps et de la discipline, ou se faire accompagner par un biographe qui recueille les souvenirs en entretien et se charge de l'écriture.",
    content: (
      <>
        <h2>Choisir ce que l&apos;on veut raconter</h2>
        <p>
          Avant d&apos;écrire la première ligne, posez-vous deux questions : pour qui écrivez-vous, et quoi ? Un livre
          destiné à vos petits-enfants ne se raconte pas comme un témoignage sur votre métier. Vous pouvez retracer
          toute votre vie, de la naissance à aujourd&apos;hui, ou vous concentrer sur une période précise : l&apos;enfance,
          une guerre, une rencontre, un événement qui a tout changé.
        </p>

        <h2>Rassembler la matière</h2>
        <p>
          Photos, lettres, carnets, papiers officiels, objets : sortez tout ce qui peut réveiller des souvenirs. Notez
          les dates clés, les lieux, les noms. Interrogez aussi vos proches : un frère, une cousine se souviennent
          parfois de ce que vous avez oublié. Si vous manquez d&apos;idées pour démarrer, la liste de{" "}
          <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className={link}>
            questions à poser à ses grands-parents
          </Link>{" "}
          fonctionne aussi pour s&apos;interroger soi-même.
        </p>

        <h2>Écrire par petites séances</h2>
        <p>
          Inutile de vouloir tout écrire d&apos;un coup. Mieux vaut fixer un rendez-vous régulier avec
          soi-même et traiter un souvenir, ou une période, à chaque fois. Écrivez comme vous parlez : c&apos;est votre
          voix que vos proches veulent retrouver, pas un style d&apos;écrivain. Vous corrigerez plus tard.
        </p>

        <h2>Relire, puis faire imprimer</h2>
        <p>
          Une fois le récit terminé, faites-le relire par une personne de confiance. Ajoutez les photos qui comptent,
          puis passez par un imprimeur : il vous enverra un bon à tirer à vérifier avant de lancer les exemplaires.
        </p>

        <h2>Seul ou avec un biographe ?</h2>
        <p>
          Écrire seul ne coûte que l&apos;impression, mais demande du temps, de la régularité et l&apos;envie de se
          relire. Se raconter à quelqu&apos;un est aussi plus facile que de se raconter à une page blanche : la parole
          vient souvent plus librement que l&apos;écriture.
        </p>
        <p>
          Avec un biographe, vous n&apos;écrivez pas : vous racontez, une heure à chaque fois, chez vous ou en visio.
          Après chaque entretien, je consacre environ sept heures à mettre vos mots en récit, en gardant votre ton, puis
          vous relisez, corrigez, supprimez ou ajoutez ce que vous voulez. Une biographie complète demande 15 à 20
          entretiens, un récit ciblé une dizaine, jusqu&apos;au livre imprimé.
        </p>
        <p>
          Côté budget, je travaille à 55 € de l&apos;heure, réglés séance par séance. Le détail est sur la page{" "}
          <a href="/combien" className={link}>tarif d&apos;un écrivain biographe</a>, et le déroulement pas à pas sur{" "}
          <a href="/comment" className={link}>faire écrire sa biographie</a>.
        </p>
      </>
    ),
    related: [
      { href: "/comment", label: "Faire écrire sa biographie" },
      { href: "/combien", label: "Le tarif d'un écrivain biographe" },
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
