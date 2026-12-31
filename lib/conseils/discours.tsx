import Link from "next/link";
import type { Article } from "@/lib/articles";

const link = "text-navy-dark underline decoration-navy/40 underline-offset-4 hover:text-ink";

export const discours: Article[] = [
  {
    slug: "eloge-funebre",
    group: "discours",
    title: "Écrire un éloge funèbre : structure et exemples",
    description:
      "Comment écrire un éloge funèbre : structure en quatre temps, exemples de phrases, durée, ton à adopter et conseils pour le lire sans s’effondrer.",
    datePublished: "2026-12-24",
    dateModified: "2026-12-31",
    image: "/hero.jpg",
    imageAlt: "Une main écrit au stylo plume",
    intro:
      "Pour écrire un éloge funèbre, choisissez deux ou trois souvenirs qui montrent qui était la personne, plutôt que de résumer sa vie. Dites votre lien avec elle, racontez ces scènes, remerciez, puis dites au revoir. Trois à cinq minutes de lecture suffisent, soit une à deux pages.",
    content: (
      <>
        <h2>Une structure en quatre temps</h2>
        <ol>
          <li>Qui vous êtes&nbsp;: «&nbsp;Je suis l’aînée de ses petits-enfants.&nbsp;»</li>
          <li>Qui elle était&nbsp;: une qualité, montrée par une scène.</li>
          <li>Ce qu’elle laisse&nbsp;: un geste, une phrase, une manière d’être.</li>
          <li>L’adieu, en une ou deux phrases adressées à elle.</li>
        </ol>

        <h2>Trouver les mots</h2>
        <p>Appelez deux proches et demandez-leur&nbsp;: «&nbsp;Si tu ne devais garder qu’un moment&nbsp;?&nbsp;» Notez leurs mots exacts. Une expression favorite, une manie tendre, un plat du dimanche font exister quelqu’un mieux qu’une liste de vertus. L’humour a sa place, s’il est affectueux.</p>

        <h2>Des exemples de phrases</h2>
        <ul>
          <li>Pour une grand-mère&nbsp;: «&nbsp;Chez elle, il y avait toujours une assiette de trop, au cas où.&nbsp;»</li>
          <li>Pour un grand-père&nbsp;: «&nbsp;Il ne disait pas je t’aime. Il vérifiait la pression de nos pneus.&nbsp;»</li>
          <li>Pour une mère&nbsp;: «&nbsp;Maman, tu nous as appris à partir en sachant que la porte restait ouverte.&nbsp;»</li>
          <li>Pour un père&nbsp;: «&nbsp;Il se taisait beaucoup, et nous l’entendions très bien.&nbsp;»</li>
        </ul>
        <p>Adaptez-les ou, mieux, cherchez la phrase que vous seul pouvez dire. D’autres exemples vous attendent dans les <Link href="/conseils/texte-hommage-personne-decedee" className={link}>textes courts pour rendre hommage</Link>, notamment pour <Link href="/conseils/texte-hommage-mere" className={link}>une mère</Link> ou <Link href="/conseils/texte-hommage-pere" className={link}>un père</Link>.</p>

        <h2>Quand la relation fut difficile</h2>
        <p>Vous n’avez ni à mentir ni à régler des comptes. Une formule sobre suffit&nbsp;: «&nbsp;Il n’était pas un homme facile. Il était notre père.&nbsp;» L’assemblée comprendra.</p>

        <h2>Lire sans s’effondrer</h2>
        <p>Imprimez en gros caractères, avec des lignes espacées. Marquez les respirations. Lisez deux fois à voix haute la veille. Le jour venu, prenez votre temps, buvez une gorgée d’eau, et confiez une copie à quelqu’un qui pourra poursuivre si l’émotion l’emporte. Pleurer n’est pas échouer.</p>

        <h2>Selon la cérémonie</h2>
        <p>Dans un lieu de culte, voyez avec l’officiant le moment et la durée. Au crématorium ou au cimetière, le temps est parfois compté&nbsp;: demandez-le aux pompes funèbres. Pour les démarches qui entourent ces journées, la fiche officielle <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F16507" className={link}>Un proche est décédé</a> vous guidera.</p>

        <h2>Garder ces textes</h2>
        <p>Rassemblez les hommages lus ce jour-là, les lettres reçues, quelques photos. Plus tard, quand la peine le permettra, ils formeront le noyau d’un recueil. J’ai moi-même dédié un recueil à mes grands-parents, pour garder une trace de leur vie. La méthode pour <Link href="/conseils/ecrire-l-histoire-de-sa-famille" className={link}>écrire l’histoire de sa famille</Link> pourra vous guider.</p>
        <p>Pour une fête plutôt qu’un adieu, la trame du <Link href="/conseils/discours-anniversaire-80-ans" className={link}>discours d’anniversaire</Link> ou celle du <Link href="/conseils/discours-depart-retraite" className={link}>discours de départ à la retraite</Link> conviendra mieux.</p>
      </>
    ),
    callToAction: "Quelques pages d’hommage peuvent devenir un livre de mémoire.",
    related: [
      { href: "/conseils/lettre-a-ses-enfants", label: "Écrire une lettre à ses enfants" },
      { href: "/conseils/transmission-familiale", label: "La transmission familiale" },
      { href: "/conseils/ecrire-l-histoire-de-sa-famille", label: "Écrire l’histoire de sa famille" },
      { href: "/conseils/album-photo-souvenir", label: "Faire un album photo souvenir" },
    ],
  },
  {
    slug: "discours-depart-retraite",
    group: "discours",
    title: "Discours de départ à la retraite : trame et exemples",
    description:
      "Écrire un discours de départ à la retraite, pour soi ou pour un collègue : trame en cinq parties, exemples de phrases, ton juste et erreurs à éviter.",
    datePublished: "2026-12-24",
    intro:
      "Un bon discours de départ à la retraite dure trois à cinq minutes et raconte des scènes plutôt qu’une carrière. Remerciez nommément, partagez deux anecdotes, dites ce que le métier vous a appris, puis tournez-vous vers la suite. La même trame convient pour saluer un collègue.",
    content: (
      <>
        <h2>Si vous êtes celui ou celle qui part</h2>
        <ol>
          <li>Une ouverture légère&nbsp;: «&nbsp;J’avais préparé un discours de trente-huit ans. L’entreprise m’en accorde cinq minutes.&nbsp;»</li>
          <li>Le premier jour&nbsp;: ce que vous portiez, qui vous a accueilli, ce que vous n’aviez pas compris.</li>
          <li>Deux moments&nbsp;: un fou rire et une difficulté surmontée ensemble.</li>
          <li>Les remerciements, avec des prénoms et une raison pour chacun.</li>
          <li>La suite&nbsp;: un projet, même modeste, et une invitation à garder le lien.</li>
        </ol>

        <h2>Si vous prenez la parole pour un collègue</h2>
        <p>Interrogez trois personnes d’époques différentes. Cherchez ce que tous disent sans se concerter&nbsp;: sa rigueur, son café, sa façon de frapper aux portes. Construisez votre propos autour de ce trait, avec une scène pour l’illustrer. Terminez en vous adressant directement à lui ou à elle.</p>

        <h2>Des phrases à adapter</h2>
        <ul>
          <li>«&nbsp;Il y a ceux qui font leur travail, et ceux qui rendent celui des autres possible.&nbsp;»</li>
          <li>«&nbsp;Tu arrivais avant tout le monde, et tu prétendais que c’était pour les places de parking.&nbsp;»</li>
          <li>«&nbsp;Je ne pars pas avec des regrets, mais avec des noms.&nbsp;»</li>
        </ul>

        <h2>Le ton juste</h2>
        <p>Riez avec la personne, jamais à ses dépens. Laissez de côté les conflits, la santé, la vie privée et les plaisanteries sur l’âge. Si la direction est présente, restez franc et courtois&nbsp;: l’assemblée retiendra votre élégance.</p>

        <h2>Préparer la lecture</h2>
        <p>Écrivez, puis chronométrez-vous à voix haute. Une page dactylographiée se lit en deux à trois minutes. Supprimez ce qui ressemble à un curriculum. Notez vos idées sur des cartes plutôt que de lire, si vous êtes à l’aise.</p>

        <h2>Garder une trace</h2>
        <p>Ces quelques minutes contiennent souvent la matière d’un récit plus long. Placez les étapes sur une <Link href="/conseils/frise-chronologique-de-vie" className={link}>frise</Link>, conservez les mots des collègues. Et si vous cherchez encore quoi offrir, voyez les <Link href="/conseils/cadeau-depart-retraite" className={link}>idées de cadeaux de départ à la retraite</Link>.</p>
        <p>Vous prendrez la parole en famille&nbsp;? Le <Link href="/conseils/discours-anniversaire-80-ans" className={link}>discours d’anniversaire de 80 ans</Link> suit une trame voisine, et l’<Link href="/conseils/eloge-funebre" className={link}>éloge funèbre</Link> répond à d’autres circonstances.</p>
      </>
    ),
    callToAction: "Votre carrière tient mal en cinq minutes ? Un livre lui laisse la place.",
    related: [
      { href: "/conseils/cadeau-depart-retraite", label: "Cadeau de départ à la retraite" },
      { href: "/conseils/discours-anniversaire-80-ans", label: "Discours d’anniversaire de 80 ans" },
      { href: "/conseils/frise-chronologique-de-vie", label: "Faire la frise chronologique d’une vie" },
      { href: "/offrir-une-biographie", label: "Offrir une biographie à un proche" },
      { href: "/conseils/eloge-funebre", label: "Écrire un éloge funèbre" },
    ],
  },
  {
    slug: "discours-anniversaire-80-ans",
    group: "discours",
    title: "Discours d’anniversaire pour 80 ans : idées et trame",
    description:
      "Écrire un discours pour les 80 ans d’une mère, d’un père ou d’un grand-parent, ou pour des noces d’or : trame, exemples de phrases et mise en scène.",
    datePublished: "2026-12-24",
    intro:
      "Pour un discours d’anniversaire de 80 ans, bannissez la biographie complète. Choisissez un trait de caractère, illustrez-le par trois souvenirs d’époques différentes, donnez la parole à un petit-enfant, et finissez par un toast. Trois minutes bien dites valent mieux que dix pages.",
    content: (
      <>
        <h2>Trouver le fil</h2>
        <p>Complétez cette phrase&nbsp;: «&nbsp;Avec elle, il faut toujours…&nbsp;» Marcher vite, goûter, se taire pendant les informations. Ce petit trait, connu de tous, sera le fil du discours et fera sourire l’assemblée dès la première minute.</p>

        <h2>La trame</h2>
        <ol>
          <li>Adressez-vous à la personne, et non à la salle.</li>
          <li>Racontez un souvenir de jeunesse, recueilli auprès d’un frère, d’une sœur ou d’un ami.</li>
          <li>Racontez un souvenir de parent, vécu par vous.</li>
          <li>Racontez un souvenir récent, avec les petits-enfants.</li>
          <li>Dites merci pour une chose précise.</li>
          <li>Levez votre verre.</li>
        </ol>

        <h2>Des phrases à adapter</h2>
        <ul>
          <li>«&nbsp;Maman, tu as quatre-vingts ans, et c’est encore toi qui nous attends en haut des escaliers.&nbsp;»</li>
          <li>«&nbsp;Papa n’a jamais été en retard. Nous l’avons fait attendre toute notre vie.&nbsp;»</li>
          <li>«&nbsp;Quatre-vingts ans, cela fait beaucoup de dimanches, et nous nous souvenons surtout du gâteau.&nbsp;»</li>
        </ul>

        <h2>Pour 70 ou 90 ans</h2>
        <p>À 70 ans, parlez de ce qui commence. À 90 ans, soyez bref, parlez lentement et placez-vous près de la personne, qu’elle entende bien. Prévenez-la si elle n’aime pas les surprises.</p>

        <h2>Pour des noces d’or ou de diamant</h2>
        <p>Racontez le couple, non deux vies côte à côte. La rencontre, une décision prise à deux, une querelle devenue légendaire. Interrogez-les séparément avant la fête&nbsp;: lire l’une après l’autre leurs deux versions de la rencontre fait toujours merveille. Les idées de <Link href="/conseils/cadeau-noces-d-or-parents" className={link}>cadeaux de noces d’or</Link> complètent bien ce moment.</p>

        <h2>À plusieurs voix</h2>
        <p>Un discours partagé allège la charge. Donnez une phrase à chaque petit-enfant, dans l’ordre des âges. Répétez une fois, sans plus&nbsp;: les hésitations font partie du charme.</p>

        <h2>Préparer la matière</h2>
        <p>Une semaine avant, posez quelques <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className={link}>questions</Link> à la personne fêtée, sous un prétexte quelconque. Vous récolterez bien plus que le nécessaire. Gardez tout&nbsp;: c’est peut-être le début d’un <Link href="/conseils/cadeau-80-ans" className={link}>cadeau pour ses 80 ans</Link> d’une autre ampleur.</p>
        <p>D’autres occasions ont leur trame&nbsp;: le <Link href="/conseils/discours-depart-retraite" className={link}>discours de départ à la retraite</Link> et l’<Link href="/conseils/eloge-funebre" className={link}>éloge funèbre</Link>.</p>
      </>
    ),
    callToAction: "Le discours fait sourire un soir, le livre reste.",
    related: [
      { href: "/conseils/cadeau-80-ans", label: "Cadeau pour 80 ans" },
      { href: "/conseils/cadeau-noces-d-or-parents", label: "Cadeau de noces d’or" },
      { href: "/conseils/discours-depart-retraite", label: "Discours de départ à la retraite" },
      { href: "/conseils/questions-a-poser-a-ses-grands-parents", label: "Questions à poser à ses grands-parents" },
    ],
  },
];
