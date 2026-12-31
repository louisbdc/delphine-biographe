import Link from "next/link";
import type { ReactNode } from "react";
import ComparisonTable from "@/components/ComparisonTable";
import { biographe } from "@/lib/conseils/biographe";
import { cadeaux } from "@/lib/conseils/cadeaux";
import { discours } from "@/lib/conseils/discours";
import { ecriture } from "@/lib/conseils/ecriture";
import { hommages } from "@/lib/conseils/hommages";
import { livre } from "@/lib/conseils/livre";
import { recueillir } from "@/lib/conseils/recueillir";

// Articles de la rubrique « Conseils ». Chaque article cible un mot-clé réservé dans
// docs/seo-mots-cles.md : en ajouter un ici = le retirer de la liste « réservés ».
// Règle : aucun chiffre ni anecdote qui ne figure pas déjà sur le site ou n'ait été validé par Delphine.
export type ArticleGroup = "ecrire" | "recueillir" | "offrir" | "discours" | "biographe";

// Rubriques, dans l'ordre de la page /conseils. shareImage sert aux articles sans photo.
export const ARTICLE_GROUPS: { id: ArticleGroup; title: string; shareImage: string }[] = [
  { id: "ecrire", title: "Écrire sa vie", shareImage: "/partage/pourquoi-ecrire-ses-memoires.jpg" },
  { id: "recueillir", title: "Recueillir et transmettre les souvenirs", shareImage: "/partage/conseils.jpg" },
  { id: "offrir", title: "Offrir un cadeau qui a du sens", shareImage: "/partage/offrir-une-biographie.jpg" },
  { id: "discours", title: "Discours et hommages", shareImage: "/partage/conseils.jpg" },
  { id: "biographe", title: "Choisir un biographe et préparer le livre", shareImage: "/partage/faire-ecrire-sa-biographie.jpg" },
];

export interface Article {
  slug: string;
  group: ArticleGroup; // rubrique de la page /conseils
  featured?: true; // un seul par groupe : mis en avant sur /conseils
  title: string;
  description: string;
  datePublished: string; // ISO 8601 (AAAA-MM-JJ)
  dateModified?: string; // à renseigner quand le texte change vraiment
  image?: string;
  imageAlt?: string;
  intro: string; // réponse directe, première phrase lue par Google et les IA
  content: ReactNode;
  callToAction: string; // phrase au-dessus du bouton, différente d'un article à l'autre
  related: { href: string; label: string }[];
}

const link = "text-navy-dark underline decoration-navy/40 underline-offset-4 hover:text-ink";

const firstArticles: Article[] = [
  {
    slug: "questions-a-poser-a-ses-grands-parents",
    group: "recueillir",
    featured: true,
    title: "Questions à poser à ses grands-parents : 40 idées",
    description:
      "Les bonnes questions à poser à ses grands-parents pour recueillir leurs souvenirs : enfance, jeunesse, travail, famille, valeurs. Conseils d’une biographe familiale.",
    datePublished: "2026-12-13",
    dateModified: "2026-12-24",
    image: "/entretien.jpg",
    imageAlt: "Entretien de biographie près d’une cheminée",
    intro:
      "Pour recueillir les souvenirs de ses grands-parents, mieux vaut poser des questions ouvertes, une période de vie à la fois, en commençant par l’enfance : où ils sont nés, la maison, l’école, les jeux. Voici 40 questions classées par thème, et quelques conseils pour que la conversation vienne naturellement.",
    content: (
      <>
        <h2>Avant de commencer</h2>
        <p>
          «&nbsp;Racontez-moi votre école&nbsp;» invite bien davantage à la confidence que «&nbsp;Vous aimiez
          l’école&nbsp;?&nbsp;». Préférez les questions ouvertes, et respectez les silences&nbsp;: un souvenir met
          parfois quelques instants à revenir. Au cours de mes entretiens, je pose d’ailleurs peu de questions&nbsp;:
          la personne mène elle-même son récit.
        </p>
        <p>
          Un album ancien, une lettre, un objet réveillent des souvenirs enfouis. Veillez à ne pas dépasser une
          heure&nbsp;: au-delà, la fatigue s’installe, et plusieurs rendez-vous réguliers valent mieux qu’une longue
          après-midi. Si vos grands-parents sont d’accord, enregistrez la conversation avec un téléphone : vous
          pourrez vérifier plus tard un nom, une date, une expression.
        </p>

        <h2>L’enfance</h2>
        <ol>
          <li>Où êtes-vous né, et comment était la maison de votre enfance ?</li>
          <li>Que faisaient vos parents ? Comment étaient-ils avec vous ?</li>
          <li>Aviez-vous des frères et sœurs ? Quelle place aviez-vous parmi eux ?</li>
          <li>À quoi jouiez-vous ? Avec qui ?</li>
          <li>Comment se passait l’école ? Vous souvenez-vous d’un maître ou d’une maîtresse ?</li>
          <li>Que mangiez-vous à la maison ? Y avait-il un plat de fête ?</li>
          <li>Comment fêtiez-vous Noël ou les anniversaires ?</li>
          <li>Quel est votre plus ancien souvenir ?</li>
        </ol>

        <h2>La jeunesse</h2>
        <ol start={9}>
          <li>À quel âge avez-vous quitté l’école ? Pourquoi ?</li>
          <li>Quels étaient vos rêves à vingt ans ?</li>
          <li>Que faisiez-vous le samedi soir ?</li>
          <li>Quelle musique, quels films, quels livres aimiez-vous ?</li>
          <li>Avez-vous fait votre service militaire ? Qu’en gardez-vous ?</li>
          <li>Quel grand événement de l’époque vous a marqué, et où étiez-vous ce jour-là ?</li>
          <li>Qui étaient vos meilleurs amis ? Les avez-vous gardés ?</li>
        </ol>

        <h2>La rencontre et la vie de couple</h2>
        <ol start={16}>
          <li>Comment avez-vous rencontré grand-père (ou grand-mère) ?</li>
          <li>Qu’est-ce qui vous a plu chez lui, chez elle ?</li>
          <li>Comment s’est passé votre mariage ?</li>
          <li>Où avez-vous vécu au début ? À quoi ressemblait votre premier logement ?</li>
          <li>Quelle a été la période la plus heureuse de votre vie à deux ?</li>
        </ol>

        <h2>Le travail</h2>
        <ol start={21}>
          <li>Quel a été votre premier emploi ? Combien gagniez-vous ?</li>
          <li>Avez-vous choisi votre métier, ou s’est-il imposé ?</li>
          <li>Racontez-moi une journée de travail ordinaire.</li>
          <li>De quoi êtes-vous le plus fier dans votre vie professionnelle ?</li>
          <li>Qu’auriez-vous aimé faire d’autre ?</li>
        </ol>

        <h2>Les enfants et la famille</h2>
        <ol start={26}>
          <li>Comment avez-vous vécu la naissance de votre premier enfant ?</li>
          <li>Comment étiez-vous comme parent ? Qu’avez-vous fait autrement que vos propres parents ?</li>
          <li>Quelles bêtises faisaient vos enfants ?</li>
          <li>Où partiez-vous en vacances ?</li>
          <li>Quelles traditions familiales aimeriez-vous voir perdurer ?</li>
          <li>Qui, dans la famille, vous a le plus marqué ?</li>
        </ol>

        <h2>Les épreuves et les valeurs</h2>
        <ol start={32}>
          <li>Quel a été le moment le plus difficile de votre vie ? Comment l’avez-vous traversé ?</li>
          <li>Avez-vous connu la guerre ou une période de privations ?</li>
          <li>Y a-t-il une décision que vous regrettez ?</li>
          <li>Qu’est-ce qui compte le plus pour vous aujourd’hui ?</li>
          <li>Quel conseil donneriez-vous à vos petits-enfants ?</li>
          <li>Comment le monde a-t-il changé depuis votre jeunesse ? En mieux, en moins bien ?</li>
          <li>Y a-t-il une histoire de famille que personne ne connaît ?</li>
          <li>Quel souvenir aimeriez-vous laisser ?</li>
          <li>Si votre vie était un livre, quel en serait le titre ?</li>
        </ol>

        <h2>Et à ses parents&nbsp;?</h2>
        <p>Avec nos parents, nous osons moins, parce que nous croyons déjà savoir. Voici quelques questions supplémentaires&nbsp;:</p>
        <ul>
          <li>Comment étiez-vous à mon âge&nbsp;?</li>
          <li>Qu’avez-vous ressenti le jour où vous êtes devenus parents&nbsp;?</li>
          <li>Pourquoi avez-vous choisi mon prénom&nbsp;?</li>
          <li>Qu’est-ce que vous ne m’avez jamais raconté&nbsp;?</li>
          <li>Que referiez-vous autrement avec nous&nbsp;?</li>
          <li>Qu’aimeriez-vous que je transmette à mes enfants&nbsp;?</li>
        </ul>

        <h2>Garder une trace</h2>
        <p>
          Ces conversations sont précieuses, mais les enregistrements restent souvent au fond d’un tiroir. Pour se
          transmettre, ces souvenirs gagnent à être mis en mots et rassemblés dans un livre, celui d’une personne ou <Link href="/conseils/ecrire-l-histoire-de-sa-famille" className={link}>l’histoire de toute la famille</Link>. Vous pouvez le faire
          vous-même, ou confier ce travail à une biographe : c’est mon métier. Je rencontre votre parent ou grand-parent
          chez lui, une heure à chaque fois, puis j’écris son récit et le lui fais relire après chaque entretien.
        </p>
        <p>
          Pour en savoir plus&nbsp;: <a href="/offrir-une-biographie" className={link}>offrir une biographie à ses parents ou
          grands-parents</a>, ou <a href="/faire-ecrire-sa-biographie" className={link}>comment se déroule l’écriture
          d’une biographie</a>.
        </p>

        <h2>Prolonger la conversation</h2>
        <p>Pour ne rien perdre de leurs mots, apprenez à <Link href="/conseils/enregistrer-retranscrire-entretien" className={link}>enregistrer et retranscrire un entretien</Link>. S’ils préfèrent écrire, un <Link href="/conseils/livre-raconte-moi-ton-histoire" className={link}>livre «&nbsp;Raconte-moi ton histoire&nbsp;»</Link> leur conviendra, à condition de le remplir ensemble. En établissement, ces questions nourrissent un <Link href="/conseils/atelier-reminiscence" className={link}>atelier réminiscence</Link>.</p>
        <p>Les objets font parler autant que les questions&nbsp;: composez une <Link href="/conseils/boite-a-souvenirs" className={link}>boîte à souvenirs</Link>, légendez un <Link href="/conseils/album-photo-souvenir" className={link}>album photo</Link>, notez les <Link href="/conseils/recettes-de-famille-livre" className={link}>recettes de famille</Link> ou préparez une <Link href="/conseils/capsule-temporelle-famille" className={link}>capsule temporelle</Link>. Une <Link href="/conseils/frise-chronologique-de-vie" className={link}>frise chronologique</Link> remet ensuite les récits dans l’ordre.</p>
        <p>Les papiers complètent la mémoire. Vous pouvez classer vos <Link href="/conseils/archives-familiales" className={link}>archives familiales</Link>, retrouver un <Link href="/conseils/retrouver-parcours-militaire" className={link}>parcours militaire</Link> et réunir le tout dans un <Link href="/conseils/livre-genealogique" className={link}>livre généalogique</Link>. Enfin, une <Link href="/conseils/lettre-a-ses-enfants" className={link}>lettre à ses enfants</Link> est une belle façon de poursuivre la <Link href="/conseils/transmission-familiale" className={link}>transmission familiale</Link>.</p>
      </>
    ),
    callToAction: "Vous préférez confier ces entretiens à une biographe ?",
    related: [
      { href: "/conseils/ecrire-l-histoire-de-sa-famille", label: "Écrire l’histoire de sa famille" },
      { href: "/offrir-une-biographie", label: "Offrir une biographie à ses parents ou grands-parents" },
      { href: "/conseils/cadeau-grands-parents", label: "10 idées de cadeaux pour ses grands-parents" },
      { href: "/conseils/comment-ecrire-ses-memoires", label: "Comment écrire ses mémoires" },
      { href: "/conseils/enregistrer-retranscrire-entretien", label: "Retranscrire un entretien audio" },
      { href: "/conseils/livre-raconte-moi-ton-histoire", label: "Le livre « Raconte-moi ton histoire »" },
      { href: "/conseils/boite-a-souvenirs", label: "Composer une boîte à souvenirs" },
      { href: "/conseils/atelier-reminiscence", label: "Animer un atelier réminiscence" },
    ],
  },
  {
    slug: "ecrire-sa-biographie",
    group: "ecrire",
    title: "Écrire sa biographie : seul ou avec un biographe ?",
    description:
      "Écrire sa biographie soi-même ou la confier à un biographe : le temps, le budget, la relecture. Quatre questions pour choisir ce qui vous convient.",
    datePublished: "2026-12-13",
    dateModified: "2026-12-24",
    image: "/writing_job.jpg",
    imageAlt: "Des mains sur le clavier d’un ordinateur portable",
    intro:
      "Écrivez seul si vous aimez écrire et si vous avez du temps devant vous. Faites-vous accompagner si vous préférez parler, si la page blanche vous intimide ou si le livre est destiné à un parent qui n’écrira pas. Voici ce que chaque choix demande réellement.",
    content: (
      <>
        <h2>Quatre questions pour décider</h2>
        <ul>
          <li>Aimez-vous écrire&nbsp;? Si vous consacrez volontiers une soirée à une lettre, et que vous y prenez plaisir, écrivez seul.</li>
          <li>Avez-vous du temps, régulièrement&nbsp;? Un livre avance par petites séances, semaine après semaine.</li>
          <li>Parlez-vous plus facilement que vous n’écrivez&nbsp;? L’entretien est alors plus naturel que la page.</li>
          <li>Pour qui est le livre&nbsp;? S’il raconte la vie d’un parent, demandez-lui d’abord s’il préfère écrire ou raconter.</li>
        </ul>

        <h2>Écrire seul&nbsp;: ce qu’il faut prévoir</h2>
        <p>
          Écrire seul ne coûte que l’impression, mais demande du temps et de la régularité&nbsp;: plusieurs mois
          de séances d’écriture, puis la relecture, la mise en page, le choix des photos et le bon à tirer de
          l’imprimeur. Si vous choisissez cette voie, la méthode pas à pas est détaillée dans{" "}
          <Link href="/conseils/comment-ecrire-ses-memoires" className={link}>
            comment écrire ses mémoires
          </Link>
          .
        </p>

        <h2>Avec un biographe&nbsp;: ce qui change</h2>
        <p>
          Se confier à une personne est souvent plus aisé que de se confier à une page blanche&nbsp;: la parole vient
          plus librement que l’écriture.
        </p>
        <p>
          Avec un biographe, vous n’écrivez pas : vous racontez, une heure à chaque fois, chez vous ou en visio.
          Après chaque entretien, je consacre sept heures à mettre vos mots en récit, en gardant votre ton, puis
          vous relisez, corrigez, supprimez ou ajoutez ce que vous voulez. Une biographie complète demande 15 à 20
          entretiens, un récit ciblé une dizaine, jusqu’au livre imprimé.
        </p>
        <p>
          Quant au budget, il faut compter 55 euros × 8 heures par séance, chaque séance étant réglée en avance. Le détail est sur la page{" "}
          <a href="/tarif-biographe" className={link}>tarif d’un écrivain biographe</a>, et le déroulement pas à pas sur{" "}
          <a href="/faire-ecrire-sa-biographie" className={link}>faire écrire sa biographie</a>.
        </p>
        <h2>Associer les deux</h2>
        <p>
          Vous avez déjà écrit quelques pages&nbsp;? Dites-le-moi dès le premier échange&nbsp;: nous verrons ensemble comment poursuivre. Avant de choisir quelqu’un, lisez{" "}
          <Link href="/exemple-biographie-familiale" className={link}>des exemples de biographies familiales</Link> et voyez{" "}
          <Link href="/conseils/choisir-son-biographe" className={link}>comment choisir son biographe</Link>.
        </p>
        <p>Vous préférez écrire vous-même&nbsp;? Commencez par le <Link href="/conseils/plan-livre-de-vie" className={link}>plan d’une autobiographie</Link> et ces idées pour <Link href="/conseils/commencer-une-autobiographie" className={link}>commencer le récit</Link>.</p>
      </>
    ),
    callToAction: "Vous racontez, j’écris : en parler ne vous engage à rien.",
    related: [
      { href: "/conseils/ecrire-sa-biographie-gratuitement", label: "Écrire sa biographie gratuitement" },
      { href: "/faire-ecrire-sa-biographie", label: "Faire écrire sa biographie, étape par étape" },
      { href: "/tarif-biographe", label: "Le tarif d’un écrivain biographe" },
      { href: "/conseils/choisir-son-biographe", label: "Comment choisir son biographe" },
      { href: "/exemple-biographie-familiale", label: "Exemples de biographies familiales" },
      { href: "/conseils/recit-de-vie", label: "Le récit de vie, définition et méthode" },
      { href: "/conseils/commencer-une-autobiographie", label: "Comment commencer une autobiographie" },
      { href: "/conseils/plan-livre-de-vie", label: "Le plan d’une autobiographie" },
    ],
  },
  {
    slug: "cadeau-grands-parents",
    group: "offrir",
    featured: true,
    title: "Cadeau pour ses grands-parents : 10 idées qui ont du sens",
    description:
      "Un cadeau original pour des grands-parents qui ont déjà tout : 10 idées personnalisées autour de leurs souvenirs, de l’album photo à la biographie.",
    datePublished: "2026-12-16",
    image: "/present_to_offer.jpg",
    imageAlt: "Une femme aux cheveux gris et deux enfants se tiennent la main sur un chemin",
    intro:
      "Le plus beau cadeau pour des grands-parents qui ont déjà tout, c’est souvent du temps et de l’attention portée à leur histoire : un album photo commenté avec eux, le recueil de leurs recettes, l’enregistrement de leurs souvenirs, ou le livre de leur vie. Voici dix idées, des plus simples aux plus ambitieuses.",
    content: (
      <>
        <h2>Des cadeaux qui partent de leurs souvenirs</h2>
        <p>
          Passé un certain âge, les objets comptent moins que l’attention. Rien ne touche davantage des grands-parents
          que l’intérêt porté à ce qu’ils ont vécu. Les idées qui suivent ont toutes ce point commun&nbsp;: elles se
          préparent avec eux, et laissent une trace à toute la famille.
        </p>
        <ol>
          <li>Un album photo commenté. Rouvrez les anciennes boîtes de photos et demandez-leur de raconter chaque image&nbsp;: les personnes, le lieu, l’année. Notez leurs mots sous chaque photo.</li>
          <li>Le recueil de leurs recettes. Les plats de grand-mère disparaissent souvent avec elle. Cuisinez ensemble et écrivez les recettes telles qu’elle les dit, avec ses astuces.</li>
          <li>L’enregistrement de leurs histoires. Un téléphone suffit. Choisissez un thème par séance, l’enfance, la guerre, la rencontre, et gardez les fichiers pour toute la famille.</li>
          <li>Un arbre généalogique illustré. Remontez ensemble les branches de la famille et faites-le imprimer en grand format.</li>
          <li>Une journée sur les lieux de leur enfance. Le village, l’école, la maison&nbsp;: les souvenirs reviennent bien plus facilement sur place.</li>
          <li>Un cahier de lettres des petits-enfants. Chaque petit-enfant écrit ce qu’il aime chez eux ou un souvenir partagé.</li>
          <li>Un cahier de questions à remplir. Une question par page, à compléter à leur rythme. Pour vous inspirer, voici <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className={link}>40 questions à poser à ses grands-parents</Link>.</li>
          <li>Un calendrier de famille. Douze photos de toutes les générations, avec les anniversaires de chacun.</li>
          <li>Un atelier partagé. Un cours de cuisine, de jardinage ou de dessin à suivre ensemble&nbsp;: le véritable cadeau est le temps que vous y passerez.</li>
          <li>Le livre de leur vie. Une biographie familiale écrite à partir d’entretiens avec eux, imprimée et transmise à toute la famille.</li>
        </ol>
        <h2>Le livre de leur vie, un cadeau à part</h2>
        <p>
          Les neuf premières idées se préparent en famille. La dernière demande davantage de temps&nbsp;: il faut des
          entretiens, puis des heures d’écriture pour transformer des souvenirs racontés en un récit qui se lit. C’est
          alors qu’intervient la biographe. Vos grands-parents racontent, je les écoute, j’écris, et ils relisent
          chaque chapitre avant l’impression du livre.
        </p>
        <p>
          C’est un cadeau qui se prépare à plusieurs&nbsp;: les enfants et petits-enfants peuvent se partager le coût. Pour
          savoir combien prévoir, voici le <Link href="/tarif-biographe" className={link}>tarif d’un écrivain biographe</Link>,
          détaillé séance par séance. Et pour savoir comment l’annoncer et l’organiser, lisez comment{" "}
          <Link href="/offrir-une-biographie" className={link}>offrir une biographie à ses grands-parents</Link>.
        </p>
        <p>Pour l’un des deux seulement, voyez les idées de cadeaux pour une <Link href="/conseils/cadeau-grand-mere" className={link}>grand-mère</Link> ou pour un <Link href="/conseils/cadeau-grand-pere" className={link}>grand-père</Link>&nbsp;; pour les fêtes, les <Link href="/conseils/cadeau-noel-grands-parents" className={link}>cadeaux de Noël pour ses grands-parents</Link>.</p>
      </>
    ),
    callToAction: "Et si vous leur offriez le livre de leur vie ?",
    related: [
      { href: "/offrir-une-biographie", label: "Offrir une biographie à ses parents ou grands-parents" },
      { href: "/conseils/cadeau-noces-d-or-parents", label: "Cadeau de noces d’or pour ses parents" },
      { href: "/conseils/ecrire-l-histoire-de-sa-famille", label: "Écrire l’histoire de sa famille" },
      { href: "/tarif-biographe", label: "Le tarif d’un écrivain biographe" },
      { href: "/conseils/cadeau-grand-mere", label: "Cadeau pour sa grand-mère" },
      { href: "/conseils/cadeau-grand-pere", label: "Cadeau pour son grand-père" },
      { href: "/conseils/cadeau-noel-grands-parents", label: "Cadeau de Noël pour ses grands-parents" },
      { href: "/conseils/cadeau-personne-agee", label: "Cadeau pour une personne âgée" },
    ],
  },
  {
    slug: "comment-ecrire-ses-memoires",
    group: "ecrire",
    featured: true,
    title: "Comment écrire ses mémoires ou un livre sur sa vie ?",
    description:
      "Écrire un livre sur sa vie ou sur son histoire : par où commencer, quel plan suivre, comment trouver le ton et aller au bout. La méthode d’une biographe familiale.",
    datePublished: "2026-12-16",
    dateModified: "2026-12-24",
    image: "/to_not_forget.jpg",
    imageAlt: "Lettres et actes anciens écrits à la plume",
    intro:
      "Pour écrire ses mémoires, le plus simple est de commencer par une liste de souvenirs, sans ordre, puis de les regrouper par périodes de vie et d’en écrire un à la fois, un peu chaque semaine. Inutile de commencer par la naissance ni de viser la perfection : le récit se construit au fil des souvenirs.",
    content: (
      <>
        <h2>Commencer par une liste, pas par un chapitre</h2>
        <p>
          La page blanche intimide parce que nous croyons devoir tout raconter dans l’ordre. Commencez plutôt par une
          liste de souvenirs, notés en quelques mots, comme ils se présentent&nbsp;: une odeur de cuisine, un prénom d’instituteur,
          une valise sur un quai de gare. Gardez ce carnet à portée de main pendant quelques semaines&nbsp;: la liste
          s’allongera d’elle-même.
        </p>
        <h2>Regrouper par périodes de vie</h2>
        <p>
          Classez ensuite ces souvenirs par grandes périodes&nbsp;: l’enfance, la jeunesse, le travail, la famille, les
          voyages. Chaque période deviendra un chapitre. Vous n’êtes pas obligé de suivre la chronologie&nbsp;: certains
          mémoires s’ouvrent sur un moment fort, puis reviennent en arrière.
        </p>
        <h2>Un plan type pour un livre sur sa vie</h2>
        <ol>
          <li>Une scène qui vous ressemble, à n’importe quel âge, pour ouvrir le livre.</li>
          <li>La famille et la maison d’enfance.</li>
          <li>L’école, les amis, les premières libertés.</li>
          <li>Les rencontres, l’amour, les enfants.</li>
          <li>Le travail&nbsp;: ce que vous faisiez de vos journées, ce dont vous êtes fier.</li>
          <li>Les épreuves, et ce qui vous a aidé à les traverser.</li>
          <li>Ce que vous voulez dire à ceux qui vous liront.</li>
        </ol>
        <p>
          Si la matière vous manque pour un chapitre, répondez par écrit à quelques{" "}
          <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className={link}>questions à poser à ses grands-parents</Link>&nbsp;:
          elles sont tout aussi utiles pour interroger sa propre mémoire.
        </p>
        <h2>Écrire un souvenir à la fois</h2>
        <p>
          Choisissez un souvenir de la liste et racontez-le comme si vous le racontiez à un petit-enfant, avec des
          détails concrets&nbsp;: les lieux, les personnes, ce que vous ressentiez. Une à deux pages suffisent. Écrire un peu chaque
          semaine vaut mieux que de longues séances espacées&nbsp;: le fil ne se perd pas.
        </p>
        <h2>Trouver le ton</h2>
        <p>
          Écrivez à la première personne, avec vos mots de tous les jours. Si une phrase ne vous ressemble pas,
          relisez-la à voix haute&nbsp;: vous entendrez aussitôt si c’est bien vous qui parlez. Ces{" "}
          <Link href="/exemple-biographie-familiale" className={link}>extraits de biographies</Link> montrent qu’un ton simple suffit.
        </p>
        <h2>Relire avec un proche</h2>
        <p>
          Faites lire vos pages à quelqu’un de confiance. Ses questions vous montreront ce qui manque&nbsp;: un prénom, une
          date, ce que vous avez éprouvé. C’est souvent en lui répondant que vous retrouverez les plus beaux passages.
        </p>
        <h2>Donner au texte la forme d’un livre</h2>
        <p>
          Lorsque le texte est abouti, choisissez les photos, trouvez un titre et faites imprimer un exemplaire d’essai.
          Les étapes et les prix sont dans{" "}
          <Link href="/conseils/imprimer-sa-biographie" className={link}>imprimer sa biographie</Link>.
        </p>
        <h2>Se faire accompagner</h2>
        <p>
          Beaucoup de personnes ont le désir d’écrire sans en avoir le temps, ou se sentent peu à l’aise avec l’écriture. Elles préfèrent
          raconter de vive voix et confier l’écriture à une biographe&nbsp;: c’est ce que je propose, au fil d’entretiens
          d’une heure, chez vous ou en visio. Pour comparer les deux façons de faire, lisez{" "}
          <Link href="/conseils/ecrire-sa-biographie" className={link}>écrire sa biographie seul ou avec un biographe</Link>,
          et pour le déroulé pas à pas, voyez comment <Link href="/faire-ecrire-sa-biographie" className={link}>faire écrire sa biographie</Link>.
        </p>

        <h2>Approfondir chaque étape</h2>
        <p>Quatre articles détaillent le travail&nbsp;: établir le <Link href="/conseils/plan-livre-de-vie" className={link}>plan d’une autobiographie</Link>, trouver <Link href="/conseils/commencer-une-autobiographie" className={link}>comment commencer</Link>, <Link href="/conseils/ecrire-souvenirs-d-enfance" className={link}>écrire ses souvenirs d’enfance</Link> et choisir un <Link href="/conseils/titre-autobiographie" className={link}>titre</Link>.</p>
        <p>D’autres formes vous conviendront peut-être mieux&nbsp;: le <Link href="/conseils/ecrire-un-temoignage" className={link}>témoignage</Link>, le <Link href="/conseils/ecrire-un-recit-de-voyage" className={link}>récit de voyage</Link>, le <Link href="/conseils/tenir-un-journal-intime" className={link}>journal intime</Link> ou le <Link href="/conseils/recit-de-vie" className={link}>récit de vie</Link> issu d’entretiens. L’article <Link href="/conseils/biographie-autobiographie-memoires" className={link}>biographie, autobiographie, mémoires</Link> explique ce qui les sépare.</p>
        <p>Deux sujets demandent de la délicatesse&nbsp;: l’<Link href="/conseils/ecriture-therapeutique" className={link}>écriture thérapeutique</Link>, quand le récit touche à une épreuve, et la manière de <Link href="/conseils/parler-de-ses-proches-dans-un-livre" className={link}>parler de ses proches dans un livre</Link>.</p>
      </>
    ),
    callToAction: "Vous avez les souvenirs, mais vous préférez les raconter ?",
    related: [
      { href: "/conseils/ecrire-sa-biographie-gratuitement", label: "Écrire sa biographie gratuitement : outils et méthode" },
      { href: "/pourquoi-ecrire-ses-memoires", label: "Transmettre son histoire : quatre bonnes raisons d’écrire" },
      { href: "/conseils/ecrire-l-histoire-de-sa-famille", label: "Écrire l’histoire de sa famille" },
      { href: "/conseils/biographie-autobiographie-memoires", label: "Biographie, autobiographie, mémoires : la différence" },
      { href: "/conseils/imprimer-sa-biographie", label: "Imprimer sa biographie" },
      { href: "/conseils/plan-livre-de-vie", label: "Le plan d’une autobiographie" },
      { href: "/conseils/commencer-une-autobiographie", label: "Comment commencer une autobiographie" },
      { href: "/conseils/titre-autobiographie", label: "Trouver le titre d’une autobiographie" },
      { href: "/conseils/ecrire-souvenirs-d-enfance", label: "Écrire ses souvenirs d’enfance" },
    ],
  },
  {
    slug: "biographe-prete-plume-ecrivain-public",
    group: "biographe",
    title: "Prête-plume, écrivain public ou biographe : que choisir ?",
    description:
      "Prête-plume ou écrivain fantôme, écrivain public, biographe : ce que fait chacun, comment se fixe son tarif et lequel choisir pour raconter sa vie.",
    datePublished: "2026-12-16",
    dateModified: "2026-12-31",
    image: "/first_contact2.jpg",
    imageAlt: "Deux tasses et des biscuits sur une table basse",
    intro:
      "Le biographe familial écrit le récit de votre vie à partir d’entretiens, pour votre famille. Le prête-plume, aussi appelé écrivain fantôme, écrit un livre qui paraîtra sous le nom de quelqu’un d’autre, souvent pour être publié. L’écrivain public rédige surtout des courriers et des documents. Pour transmettre vos souvenirs, c’est le biographe qu’il vous faut.",
    content: (
      <>
        <ComparisonTable
          caption="Les trois métiers en un coup d’œil"
          head={["Métier", "Il écrit", "Pour"]}
          rows={[
            ["Biographe familial", "Le récit de votre vie, à partir d’entretiens", "Vos proches"],
            ["Prête-plume", "Un livre signé par quelqu’un d’autre", "Souvent, une publication en librairie"],
            ["Écrivain public", "Lettres, démarches, CV, discours", "Les écrits du quotidien"],
          ]}
        />
        <h2>Le biographe familial</h2>
        <p>
          Il recueille vos souvenirs au cours d’entretiens, puis les met en forme en un récit fidèle à votre voix. Le livre
          est le vôtre&nbsp;: il est d’abord destiné à vos proches, imprimé en quelques exemplaires. Ce métier porte
          aussi les noms d’écrivain biographe ou d’<Link href="/conseils/ecrivain-prive" className={link}>écrivain privé</Link>. C’est mon métier de <Link href="/" className={link}>biographe familiale</Link>&nbsp;: je raconte la vie de mes clients pour qu’ils la
          transmettent à leurs enfants et petits-enfants.
        </p>
        <h2>Le prête-plume, ou écrivain fantôme</h2>
        <p>
          Le prête-plume écrit un livre que signera quelqu’un d’autre&nbsp;: témoignage d’une personnalité, livre
          d’entreprise, essai. Son nom n’apparaît pas, ou seulement de façon discrète. Il est aussi appelé écrivain fantôme&nbsp;;
          l’ancien terme de nègre littéraire n’est plus employé aujourd’hui. Le livre vise souvent une publication en
          librairie, avec un éditeur.
        </p>
        <h2>Quel est le tarif d’un prête-plume&nbsp;?</h2>
        <p>
          Aucun barème officiel n’existe. Le prix dépend de la longueur du livre, du temps d’entretien, des recherches à
          mener et du délai. Le prête-plume travaille souvent au forfait ou à la page, parfois avec une part des droits
          d’auteur. Avant de signer, demandez un contrat qui précise&nbsp;:
        </p>
        <ul>
          <li>le nombre d’entretiens et de relectures compris&nbsp;;</li>
          <li>le calendrier et les échéances de paiement&nbsp;;</li>
          <li>la mention, ou non, de son nom dans le livre&nbsp;;</li>
          <li>les droits sur le texte et la confidentialité.</li>
        </ul>
        <h2>L’écrivain public</h2>
        <p>
          L’écrivain public aide à rédiger des écrits du quotidien&nbsp;: lettres, démarches administratives, CV,
          discours, parfois des textes personnels courts. Il intervient souvent en libéral, en association ou en mairie,
          et facture généralement à la page ou à la prestation. Certains écrivains publics proposent aussi des récits de
          vie, mais ce n’est pas le cœur de leur métier.
        </p>
        <h2>Lequel choisir pour raconter sa vie&nbsp;?</h2>
        <p>
          Si votre but est de laisser une trace à votre famille, le biographe familial est le plus adapté&nbsp;: il prend le
          temps des entretiens et vous fait relire chaque chapitre. Si vous visez une publication chez un éditeur, tournez-vous
          vers un prête-plume. Pour une lettre ou un dossier, l’écrivain public est le bon interlocuteur.
        </p>
        <p>
          Les façons de facturer diffèrent aussi&nbsp;: à la page, au forfait ou à l’heure. Pour comparer, regardez ce que
          comprend le prix. Voici le détail du <Link href="/tarif-biographe" className={link}>tarif d’un écrivain biographe</Link>,
          et la façon dont se déroulent les <Link href="/faire-ecrire-sa-biographie" className={link}>étapes pour faire écrire sa biographie</Link>.
        </p>
        <p>Votre choix se porte sur une biographe&nbsp;? Voici <Link href="/conseils/choisir-son-biographe" className={link}>comment choisir son biographe</Link> et <Link href="/conseils/combien-de-temps-ecrire-une-biographie" className={link}>combien de temps demande une biographie</Link>.</p>
      </>
    ),
    callToAction: "Vous hésitez encore ? Décrivez-moi votre projet.",
    related: [
      { href: "/conseils/choisir-son-biographe", label: "Comment choisir son biographe" },
      { href: "/tarif-biographe", label: "Le tarif d’un écrivain biographe" },
      { href: "/qui-suis-je", label: "Le parcours de Delphine de Lapeyrière" },
      { href: "/biographe-versailles-yvelines", label: "Biographe à Versailles et dans les Yvelines" },
      { href: "/conseils/recit-de-vie", label: "Le récit de vie, définition et méthode" },
      { href: "/conseils/parler-de-ses-proches-dans-un-livre", label: "Parler de ses proches dans un livre" },
    ],
  },
  {
    slug: "biographie-autobiographie-memoires",
    group: "ecrire",
    title: "Biographie, autobiographie, mémoires : quelle différence ?",
    description:
      "Définition simple de la biographie, de l’autobiographie, des mémoires et du récit de vie, avec des exemples, et ce que l’on appelle une biographie familiale.",
    datePublished: "2026-12-16",
    dateModified: "2026-12-24",
    image: "/hero.jpg",
    imageAlt: "Une main écrit au stylo plume",
    intro:
      "Une biographie est le récit de la vie d’une personne écrit par quelqu’un d’autre. Une autobiographie est le récit de sa propre vie, écrit par soi-même. Les mémoires racontent une vie à travers les événements et l’époque traversés. Le récit de vie, lui, désigne tout récit d’une existence, souvent recueilli à l’oral.",
    content: (
      <>
        <ComparisonTable
          caption="Quatre récits, quatre points de vue"
          head={["Récit", "Qui écrit", "Ce que le lecteur y trouve"]}
          rows={[
            ["Biographie", "Une autre personne", "La vie de quelqu’un"],
            ["Autobiographie", "Soi-même", "Sa propre vie, sa personnalité"],
            ["Mémoires", "Soi-même", "Les événements et l’époque traversés"],
            ["Récit de vie", "Soi-même ou un autre", "Une existence, souvent racontée à l’oral"],
          ]}
        />
        <h2>La biographie</h2>
        <p>
          Du grec bios, la vie, et graphein, écrire&nbsp;: la biographie raconte la vie de quelqu’un, écrite par une autre
          personne. Elle peut porter sur un personnage célèbre, à partir d’archives, ou sur un particulier, à partir de ses
          propres souvenirs. Elle s’écrit le plus souvent à la troisième personne, mais une biographie familiale peut aussi
          être écrite à la première, dans la voix de la personne qui raconte.
        </p>
        <h2>L’autobiographie</h2>
        <p>
          L’auteur raconte sa propre vie, à la première personne. Les Confessions de Rousseau en sont l’exemple classique.
          L’autobiographie met l’accent sur la construction d’une personnalité&nbsp;: l’enfance, les choix, les
          remises en question.
        </p>
        <h2>Les mémoires</h2>
        <p>
          Proches de l’autobiographie, les mémoires s’intéressent davantage aux événements et à l’époque qu’à
          l’intimité de celui qui écrit&nbsp;: une guerre, une carrière, un pays traversé. Les Mémoires de guerre du général
          de Gaulle en sont un exemple célèbre.
        </p>
        <h2>Le récit de vie</h2>
        <p>
          Terme plus large, le récit de vie désigne toute mise en récit d’une existence, souvent à partir de témoignages
          oraux. Il s’emploie en sociologie, à l’hôpital, dans les associations, et pour les biographies familiales.
        </p>
        <h2>Et la biographie familiale&nbsp;?</h2>
        <p>
          Une biographie familiale est le récit de la vie d’un particulier, écrit pour sa famille. La personne raconte, la biographe écrit&nbsp;:
          c’est une biographie par sa méthode, mais une autobiographie par sa voix, puisque le texte reprend vos mots et
          votre façon de parler. Si vous voulez écrire la vôtre, voici <Link href="/conseils/comment-ecrire-ses-memoires" className={link}>comment écrire ses mémoires</Link>&nbsp;;
          si vous préférez la confier, découvrez comment <Link href="/faire-ecrire-sa-biographie" className={link}>faire écrire sa biographie</Link>.
        </p>
        <p>Deux formes voisines ont leur propre article&nbsp;: le <Link href="/conseils/recit-de-vie" className={link}>récit de vie</Link>, né d’entretiens, et le <Link href="/conseils/ecrire-un-temoignage" className={link}>témoignage</Link>, centré sur une seule expérience.</p>
      </>
    ),
    callToAction: "Quel récit vous ressemble ? Cherchons-le ensemble.",
    related: [
      { href: "/conseils/biographe-definition", label: "Biographe : définition et métier" },
      { href: "/exemple-biographie-familiale", label: "Exemples de biographies familiales" },
      { href: "/conseils/comment-ecrire-ses-memoires", label: "Comment écrire ses mémoires" },
      { href: "/conseils/ecrire-l-histoire-de-sa-famille", label: "Écrire l’histoire de sa famille" },
      { href: "/conseils/biographe-prete-plume-ecrivain-public", label: "Biographe, prête-plume ou écrivain public" },
      { href: "/conseils/recit-de-vie", label: "Le récit de vie, définition et méthode" },
      { href: "/conseils/ecrire-un-temoignage", label: "Écrire un témoignage" },
      { href: "/conseils/commencer-une-autobiographie", label: "Comment commencer une autobiographie" },
    ],
  },
  {
    slug: "combien-de-temps-ecrire-une-biographie",
    group: "biographe",
    title: "Combien de temps faut-il pour écrire une biographie ?",
    description:
      "Combien de temps pour écrire une biographie avec une biographe : nombre d’entretiens, rythme, écriture, relecture et impression, étape par étape.",
    datePublished: "2026-12-17",
    dateModified: "2026-12-24",
    image: "/writing_job.jpg",
    imageAlt: "Des mains sur le clavier d’un ordinateur portable",
    intro:
      "Une biographie complète demande quinze à vingt entretiens d’une heure, un récit ciblé une dizaine. À raison d’un entretien par semaine ou par quinzaine, il faut donc compter plusieurs mois d’entretiens, puis le temps de la mise en page et de l’impression.",
    content: (
      <>
        <h2>Le nombre d’entretiens</h2>
        <p>
          Tout dépend de ce que vous voulez raconter. Une biographie complète, qui retrace toute une vie, demande de
          quinze à vingt entretiens d’une heure. Un récit ciblé sur une période (l’enfance, la guerre, une rencontre) en
          demande une dizaine.
        </p>
        <h2>Le rythme des séances</h2>
        <p>
          Je suggère un entretien tous les quinze jours au maximum, pour ne pas perdre le fil des souvenirs. Après chaque
          entretien, j’ai sept heures d’écriture, puis je vous soumets le texte avant la séance suivante. Au rythme
          d’un entretien par semaine, quinze séances prennent un peu moins de quatre mois&nbsp;; au rythme d’un
          entretien par quinzaine, vingt séances prennent un peu plus de neuf mois.
        </p>
        <ComparisonTable
          caption="Durée des entretiens selon le rythme"
          head={["Projet", "Un par semaine", "Un par quinzaine"]}
          rows={[
            ["Récit ciblé, 10 séances", "Environ 2 mois et demi", "Environ 5 mois"],
            ["Vie complète, 15 séances", "Environ 3 mois et demi", "Environ 7 mois"],
            ["Vie complète, 20 séances", "Environ 4 mois et demi", "Environ 9 mois"],
          ]}
        />
        <h2>La relecture et l’impression</h2>
        <p>
          Comme vous relisez chaque chapitre au fil des entretiens, il n’y a pas de longue relecture à la fin. Une fois le
          récit validé, les photos choisies et le titre trouvé, j’envoie le fichier à l’imprimeur, qui imprime d’abord
          un bon à tirer. Après corrections éventuelles, vous commandez vos exemplaires. Voir{" "}
          <Link href="/conseils/imprimer-sa-biographie" className={link}>comment imprimer sa biographie</Link>.
        </p>
        <h2>Pour un cadeau à date fixe</h2>
        <p>
          Si le livre doit être prêt pour un anniversaire ou une fête de famille, prévenez-moi dès le premier échange&nbsp;:
          nous choisirons ensemble entre un récit ciblé et une biographie complète, et le rythme des séances. Les{" "}
          <Link href="/faire-ecrire-sa-biographie" className={link}>étapes pour faire écrire sa biographie</Link>{" "}
          sont détaillées ici.
        </p>
        <p>Gardez aussi une marge pour la fabrication&nbsp;: la <Link href="/conseils/mise-en-page-livre" className={link}>mise en page</Link> et l’<Link href="/conseils/imprimer-sa-biographie" className={link}>impression</Link> viennent après la dernière relecture.</p>
      </>
    ),
    callToAction: "Une date en tête ? Voyons si le livre peut être prêt.",
    related: [
      { href: "/faire-ecrire-sa-biographie", label: "Faire écrire sa biographie, étape par étape" },
      { href: "/tarif-biographe", label: "Le tarif d’un écrivain biographe" },
      { href: "/conseils/imprimer-sa-biographie", label: "Imprimer sa biographie" },
      { href: "/conseils/cadeau-noces-d-or-parents", label: "Cadeau de noces d’or pour ses parents" },
      { href: "/conseils/enregistrer-retranscrire-entretien", label: "Retranscrire un entretien audio" },
      { href: "/conseils/cadeau-80-ans", label: "Cadeau pour 80 ans" },
    ],
  },
  {
    slug: "imprimer-sa-biographie",
    group: "biographe",
    title: "Imprimer sa biographie : prix, format et nombre d’exemplaires",
    description:
      "Comment imprimer sa biographie ou un livre de famille : bon à tirer, choix des photos, prix d’impression par livre et nombre d’exemplaires.",
    datePublished: "2026-12-17",
    image: "/present_to_offer.jpg",
    imageAlt: "Une femme aux cheveux gris et deux enfants se tiennent la main sur un chemin",
    intro:
      "Imprimer sa biographie coûte environ 17 € par livre de 90 pages et 22 € par livre de 460 pages, selon le nombre de pages, de photos et la qualité du papier. L’impression est réglée directement à l’imprimeur, après validation d’un bon à tirer.",
    content: (
      <>
        <h2>Les étapes avant l’impression</h2>
        <p>
          Une fois votre récit validé, il reste à choisir les photos et à trouver le titre. J’envoie ensuite le fichier à
          un imprimeur, qui imprime d’abord un bon à tirer&nbsp;: un exemplaire d’essai que l’on relit pour corriger les
          dernières coquilles ou une photo mal placée.
        </p>
        <h2>Le prix d’impression</h2>
        <p>
          Comptez environ 17&nbsp;€ par livre de 90 pages et 22&nbsp;€ par livre de 460 pages. Le prix varie selon le
          nombre de pages, le nombre de photos et la qualité du papier. Il est réglé directement à l’imprimeur, à la fin
          du projet, et s’ajoute au{" "}
          <Link href="/tarif-biographe" className={link}>tarif de la biographe</Link>.
        </p>
        <h2>Combien d’exemplaires commander&nbsp;?</h2>
        <p>
          Vous commandez le nombre d’exemplaires que vous souhaitez. Faites la liste avant de commander&nbsp;: un
          exemplaire pour chaque enfant et petit-enfant, un pour le conjoint, parfois un pour les frères et sœurs ou les
          amis proches. Il est souvent plus simple d’en commander quelques-uns de plus en une fois que de relancer une
          impression plus tard.
        </p>
        <h2>Les photos dans le livre</h2>
        <p>
          Les photos que vous apportez aux entretiens aident à retrouver des souvenirs, et certaines trouvent leur place
          dans le livre. Choisissez-les pour ce qu’elles racontent&nbsp;: un visage, une maison, un moment. Plus il y a
          de photos, plus le prix par exemplaire augmente.
        </p>
        <p>Avant l’impression, soignez la <Link href="/conseils/mise-en-page-livre" className={link}>mise en page du livre</Link>, choisissez la <Link href="/conseils/relier-un-livre" className={link}>reliure</Link>, et décidez entre <Link href="/conseils/autoedition-ou-tirage-prive" className={link}>autoédition et tirage privé</Link>. Si le texte n’est pas encore écrit, voyez comment <Link href="/faire-ecrire-sa-biographie" className={link}>faire écrire sa biographie</Link>.</p>
      </>
    ),
    callToAction: "Avant l’impression, il y a un récit à écrire.",
    related: [
      { href: "/tarif-biographe", label: "Le tarif d’un écrivain biographe" },
      { href: "/conseils/combien-de-temps-ecrire-une-biographie", label: "Combien de temps pour écrire une biographie" },
      { href: "/offrir-une-biographie", label: "Offrir une biographie à ses parents ou grands-parents" },
      { href: "/exemple-biographie-familiale", label: "Exemples de biographies familiales" },
      { href: "/conseils/mise-en-page-livre", label: "La mise en page d’un livre" },
      { href: "/conseils/relier-un-livre", label: "Faire relier un livre" },
      { href: "/conseils/autoedition-ou-tirage-prive", label: "Autoédition ou tirage privé" },
    ],
  },
  {
    slug: "choisir-son-biographe",
    group: "biographe",
    featured: true,
    title: "Trouver et choisir son biographe : 6 questions à poser",
    description:
      "Où trouver un biographe et comment le choisir ? La rencontre, les extraits à lire, la relecture, ce que comprend le prix et les questions à poser.",
    datePublished: "2026-12-17",
    dateModified: "2026-12-31",
    image: "/first_contact2.jpg",
    imageAlt: "Deux tasses et des biscuits sur une table basse",
    intro:
      "Pour choisir son biographe, rencontrez-le avant de vous engager, vérifiez que vous relirez le texte au fil de l’écriture, et demandez ce que comprend son prix : entretiens, écriture, relectures, mise en page, impression.",
    content: (
      <>
        <h2>Où trouver un biographe&nbsp;?</h2>
        <p>
          Le bouche-à-oreille reste la voie la plus sûre&nbsp;: demandez autour de vous qui a fait écrire l’histoire d’un
          parent. Les réseaux de biographes tiennent aussi des annuaires, classés par région. Enfin, le site d’un
          biographe vous apprend beaucoup&nbsp;: sa façon d’écrire, ses tarifs, les avis de ses clients. Retenez deux ou trois noms,
          puis appelez-les. S’il n’y en a aucun près de chez vous, pensez à une{" "}
          <Link href="/biographe-a-distance" className={link}>biographe à distance</Link>.
        </p>
        <h2>Le rencontrer avant de s’engager</h2>
        <p>
          Vous allez confier vos souvenirs, parfois intimes, à cette personne pendant des mois. La confiance compte
          autant que la plume. Un premier échange, en personne ou en visio, permet de savoir si la confiance
          s’installe. Je propose toujours ce premier rendez-vous autour d’un café ou en visio, sans engagement.
        </p>
        <h2>Lire quelques pages</h2>
        <p>
          Demandez à lire des extraits de livres déjà écrits, avec l’accord des familles. Vous verrez si l’écriture vous
          plaît et si le biographe sait garder la voix de la personne qu’il raconte, plutôt que d’imposer la sienne. Vous
          pouvez lire ici des{" "}
          <Link href="/exemple-biographie-familiale" className={link}>extraits de biographies familiales</Link> et{" "}
          <Link href="/avis" className={link}>les avis de mes clients</Link>.
        </p>
        <h2>Relire au fil de l’écriture</h2>
        <p>
          Assurez-vous de pouvoir relire et corriger le texte au fil de l’écriture, et non seulement à la fin. Je vous
          soumets mes écrits après chaque entretien&nbsp;: vous validez, corrigez, supprimez ou ajoutez ce que vous
          voulez, et je ne raconte que ce que vous avez bien voulu me confier.
        </p>
        <h2>Savoir ce que comprend le prix</h2>
        <p>
          Les biographes facturent à l’heure, à la page ou au forfait. Pour comparer, demandez ce qui est inclus&nbsp;:
          le nombre d’entretiens, l’écriture, les relectures, la mise en page et l’impression. Voici mon{" "}
          <Link href="/tarif-biographe" className={link}>tarif d’écrivain biographe</Link>, détaillé séance par séance.
        </p>
        <h2>Les questions à poser</h2>
        <ul>
          <li>Où se passent les entretiens&nbsp;: chez moi, en visio&nbsp;?</li>
          <li>Combien d’entretiens faut-il pour le livre que j’imagine&nbsp;?</li>
          <li>Pourrai-je relire chaque chapitre&nbsp;?</li>
          <li>Que comprend le prix, et comment se règle-t-il&nbsp;?</li>
          <li>Qui s’occupe de l’impression, et combien coûte un exemplaire&nbsp;?</li>
          <li>Puis-je m’arrêter en cours de route&nbsp;?</li>
        </ul>
        <p>Pour situer les métiers, lisez les différences entre <Link href="/conseils/biographe-prete-plume-ecrivain-public" className={link}>biographe, prête-plume et écrivain public</Link>. Pour prévoir votre calendrier, voyez <Link href="/conseils/combien-de-temps-ecrire-une-biographie" className={link}>combien de temps demande une biographie</Link>, puis les étapes pour <Link href="/faire-ecrire-sa-biographie" className={link}>faire écrire sa biographie</Link>.</p>
      </>
    ),
    callToAction: "Posez-moi vos questions, de vive voix.",
    related: [
      { href: "/conseils/biographe-definition", label: "Qu’est-ce qu’un biographe ?" },
      { href: "/exemple-biographie-familiale", label: "Exemples de biographies familiales" },
      { href: "/avis", label: "Avis sur mon travail de biographe" },
      { href: "/conseils/biographe-prete-plume-ecrivain-public", label: "Biographe, prête-plume ou écrivain public" },
      { href: "/biographe-paris", label: "Biographe à Paris et dans les Hauts-de-Seine" },
      { href: "/biographe-versailles-yvelines", label: "Biographe à Versailles et dans les Yvelines" },
      { href: "/qui-suis-je", label: "Le parcours de Delphine de Lapeyrière" },
      { href: "/conseils/recit-de-vie", label: "Le récit de vie, définition et méthode" },
      { href: "/conseils/parler-de-ses-proches-dans-un-livre", label: "Parler de ses proches dans un livre" },
    ],
  },
  {
    slug: "cadeau-noces-d-or-parents",
    group: "offrir",
    title: "Cadeau de noces d’or pour ses parents : 8 idées",
    description:
      "Quel cadeau offrir à ses parents pour leurs noces d’or ? 8 idées pour 50 ans de mariage, autour de leur histoire, et les questions à leur poser.",
    datePublished: "2026-12-23",
    image: "/present_to_offer.jpg",
    imageAlt: "Une femme aux cheveux gris et deux enfants se tiennent la main sur un chemin",
    intro:
      "Pour des noces d’or, le cadeau qui touche le plus est souvent celui qui raconte le couple : un album commenté, des lettres de leurs enfants, un retour sur les lieux de leur rencontre ou le livre de leur histoire. Voici huit idées à préparer à plusieurs, pour célébrer leurs cinquante ans de mariage.",
    content: (
      <>
        <h2>Huit idées qui parlent d’eux</h2>
        <ol>
          <li>Un album de leurs années ensemble. Une photo par année, ou par grande étape, avec une légende écrite de leur main ou sous leur dictée.</li>
          <li>Une boîte de lettres. Chaque enfant, petit-enfant et ami proche écrit un souvenir vécu avec eux.</li>
          <li>Un retour sur les lieux de leur rencontre. La ville, la salle de bal, la mairie, l’église&nbsp;: une journée organisée pour eux, avec ceux qui le peuvent.</li>
          <li>Le repas de leur mariage. Si le menu existe encore, cuisinez-le. Sinon, demandez-leur ce dont ils se souviennent.</li>
          <li>La photo de mariage, cinquante ans après. La même pose, au même endroit si possible, avec toute la famille autour.</li>
          <li>Un film de témoignages. Quelques minutes par personne, filmées au téléphone, sur une même question&nbsp;: qu’avez-vous appris d’eux&nbsp;?</li>
          <li>L’arbre de la famille qu’ils ont fondée. Leurs deux noms au départ, et tous ceux qui sont venus après.</li>
          <li>Le livre de leur histoire. Celle de l’un, de l’autre, ou des deux, écrite par vous ou avec l’aide d’un biographe.</li>
        </ol>
        <h2>Les questions à leur poser</h2>
        <p>Pour l’album, le film ou le discours, commencez par les écouter. Ces questions ouvrent volontiers la conversation&nbsp;:</p>
        <ul>
          <li>Où vous êtes-vous vus pour la première fois&nbsp;? Qui a parlé le premier&nbsp;?</li>
          <li>Qu’ont dit vos parents quand vous avez annoncé le mariage&nbsp;?</li>
          <li>Que s’est-il passé d’imprévu ce jour-là&nbsp;?</li>
          <li>À quoi ressemblait votre premier logement&nbsp;?</li>
          <li>Quelle période a été la plus difficile, et qu’est-ce qui vous a tenus ensemble&nbsp;?</li>
          <li>Qu’est-ce que l’autre fait encore qui vous fait rire&nbsp;?</li>
        </ul>
        <p>
          Posez-les à l’un, puis à l’autre&nbsp;: les deux versions ne concordent pas toujours, et c’est ce qui fait
          leur saveur. Vous en trouverez d’autres dans les{" "}
          <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className={link}>40 questions à poser à ses grands-parents</Link>.
        </p>
        <h2>Le livre, un projet à préparer tôt</h2>
        <p>
          Un livre ne se prépare pas en quinze jours. Le récit d’une période de vie demande une dizaine
          d’entretiens&nbsp;; mieux vaut donc s’y prendre plusieurs mois à l’avance&nbsp;: voici{" "}
          <Link href="/conseils/combien-de-temps-ecrire-une-biographie" className={link}>combien de temps il faut pour écrire une biographie</Link>.
          Si la date est trop proche, annoncez le cadeau le jour de la fête et commencez les entretiens ensuite.
        </p>
        <p>
          Pour voir à quoi ressemble un récit terminé, lisez ces{" "}
          <Link href="/exemple-biographie-familiale" className={link}>exemples de biographies familiales</Link>. Pour savoir
          comment en parler à vos parents, voici comment{" "}
          <Link href="/offrir-une-biographie" className={link}>offrir une biographie à ses parents</Link>. Les frères et
          sœurs peuvent se partager le <Link href="/tarif-biographe" className={link}>tarif de la biographe</Link>.
        </p>
        <h2>Pour un autre anniversaire de mariage</h2>
        <p>Pour quarante, soixante ou soixante-dix ans de mariage, un autre article traite des <Link href="/conseils/cadeau-noces-de-diamant" className={link}>noces d’émeraude, de diamant et de platine</Link>. Et si vos parents disent n’avoir besoin de rien, voyez <Link href="/conseils/cadeau-parents-qui-ont-tout" className={link}>quel cadeau offrir à des parents qui ont tout</Link>.</p>
      </>
    ),
    callToAction: "Racontez-moi l’histoire de vos parents.",
    related: [
      { href: "/offrir-une-biographie", label: "Offrir une biographie à ses parents" },
      { href: "/conseils/cadeau-grands-parents", label: "10 idées de cadeaux pour ses grands-parents" },
      { href: "/conseils/ecrire-l-histoire-de-sa-famille", label: "Écrire l’histoire de sa famille" },
      { href: "/conseils/imprimer-sa-biographie", label: "Imprimer sa biographie" },
      { href: "/conseils/cadeau-noces-de-diamant", label: "Cadeau de noces de diamant" },
      { href: "/conseils/discours-anniversaire-80-ans", label: "Discours d’anniversaire de 80 ans" },
      { href: "/conseils/cadeau-parents-qui-ont-tout", label: "Quel cadeau offrir à des parents qui ont tout" },
    ],
  },
  {
    slug: "ecrire-l-histoire-de-sa-famille",
    group: "recueillir",
    title: "Écrire l’histoire de sa famille : la méthode",
    description:
      "Écrire son histoire familiale pas à pas : choisir une branche, interroger les anciens, retrouver les documents, bâtir un plan et faire un livre que l’on lira.",
    datePublished: "2026-12-23",
    image: "/to_not_forget.jpg",
    imageAlt: "Lettres et actes anciens écrits à la plume",
    intro:
      "Pour écrire l’histoire de sa famille, commencez par interroger les plus âgés, car eux seuls savent ce qui n’est écrit nulle part. Choisissez ensuite une branche ou une période, rassemblez photos et papiers, puis racontez les personnes plutôt que d’aligner les dates.",
    content: (
      <>
        <h2>Choisir une branche, une époque ou une maison</h2>
        <p>
          Raconter toute la famille depuis trois siècles est un projet qui s’interrompt souvent en chemin. Choisissez
          un périmètre que vous pourrez mener à bien&nbsp;: la vie de vos quatre grands-parents, une fratrie pendant la guerre, une maison et
          ceux qui l’ont habitée. Vous pourrez toujours écrire la suite.
        </p>
        <h2>Interroger les anciens en premier</h2>
        <p>
          Les archives peuvent attendre, les souvenirs non. Rendez visite aux plus âgés avec quelques photos,
          laissez-les parler et enregistrez-les s’ils sont d’accord. Demandez des scènes plutôt que des dates&nbsp;: un repas, un départ, une
          dispute. Les{" "}
          <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className={link}>questions à poser à ses grands-parents</Link>{" "}
          donnent un bon point de départ.
        </p>
        <h2>Rassembler les papiers</h2>
        <ul>
          <li>À la maison&nbsp;: livret de famille, lettres, carnets, faire-part, livrets militaires, dos des photos.</li>
          <li>Aux archives départementales&nbsp;: état civil ancien, recensements, registres matricules, souvent consultables en ligne.</li>
          <li>Chez les cousins&nbsp;: une même photo a parfois une légende chez l’un et aucune chez l’autre.</li>
        </ul>
        <p>
          Notez toujours d’où vient l’information. Quand deux récits se contredisent, gardez les deux et dites-le&nbsp;: c’est
          aussi cela, une histoire de famille.
        </p>
        <h2>Un plan simple</h2>
        <ol>
          <li>Une scène d’ouverture&nbsp;: un lieu ou un moment que tout le monde connaît dans la famille.</li>
          <li>Les origines&nbsp;: d’où venaient-ils, que faisaient-ils&nbsp;?</li>
          <li>Un chapitre par personne ou par couple.</li>
          <li>Les grands tournants&nbsp;: une guerre, un déménagement, un métier qui disparaît.</li>
          <li>Ce qui reste aujourd’hui&nbsp;: une recette, une expression, un objet, une façon d’être.</li>
          <li>En annexe&nbsp;: l’arbre, les dates, les documents.</li>
        </ol>
        <h2>Raconter des personnes, non une liste</h2>
        <p>
          «&nbsp;Né en 1921, marié en 1946&nbsp;» ne dit rien d’un homme. Ce qu’il mangeait le matin, le surnom que
          lui donnaient les siens, ce qui le mettait en colère&nbsp;: voilà ce qui le
          fait revivre. Vous verrez dans ces{" "}
          <Link href="/exemple-biographie-familiale" className={link}>exemples de biographies familiales</Link> comment une
          brouette en bois suffit à faire revivre une enfance.
        </p>
        <h2>Respecter les vivants</h2>
        <p>
          Certaines histoires appartiennent à d’autres. Avant d’imprimer, faites relire les passages qui concernent des
          personnes vivantes, et demandez-leur si elles sont d’accord pour y figurer.
        </p>
        <h2>Partir de la voix d’une seule personne</h2>
        <p>
          Si un parent ou un grand-parent peut encore raconter, son récit est la meilleure porte d’entrée. Il peut{" "}
          <Link href="/conseils/comment-ecrire-ses-memoires" className={link}>écrire ses mémoires</Link>{" "}
          lui-même, ou me les
          confier&nbsp;: je l’écoute chez lui, j’écris, il relit. C’est ce que l’on appelle{" "}
          <Link href="/faire-ecrire-sa-biographie" className={link}>faire écrire sa biographie</Link>. Une fois le texte
          terminé, il reste à <Link href="/conseils/imprimer-sa-biographie" className={link}>l’imprimer pour toute la famille</Link>.
        </p>
        <p>Pour rassembler la matière, voyez comment classer ses <Link href="/conseils/archives-familiales" className={link}>archives familiales</Link>, retrouver un <Link href="/conseils/retrouver-parcours-militaire" className={link}>parcours militaire</Link> et composer un <Link href="/conseils/livre-genealogique" className={link}>livre généalogique</Link>.</p>
      </>
    ),
    callToAction: "Par qui commencer dans votre famille ? Parlons-en.",
    related: [
      { href: "/pourquoi-ecrire-ses-memoires", label: "Pourquoi écrire ses mémoires" },
      { href: "/exemple-biographie-familiale", label: "Exemples de biographies familiales" },
      { href: "/conseils/questions-a-poser-a-ses-grands-parents", label: "Questions à poser à ses grands-parents" },
      { href: "/tarif-biographe", label: "Le tarif d’un écrivain biographe" },
      { href: "/conseils/livre-genealogique", label: "Faire un livre généalogique" },
      { href: "/conseils/archives-familiales", label: "Classer ses archives familiales" },
      { href: "/conseils/retrouver-parcours-militaire", label: "Retrouver un parcours militaire" },
      { href: "/conseils/transmission-familiale", label: "La transmission familiale" },
    ],
  },
];

export const articles: Article[] = [...firstArticles, ...biographe, ...ecriture, ...recueillir, ...cadeaux, ...discours, ...hommages, ...livre];

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
