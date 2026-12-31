import Link from "next/link";
import type { Article } from "@/lib/articles";

const link = "text-navy-dark underline decoration-navy/40 underline-offset-4 hover:text-ink";

export const cadeaux: Article[] = [
  {
    slug: "cadeau-grand-mere",
    group: "offrir",
    title: "Cadeau pour sa grand-mère : 9 idées qui la touchent",
    description:
      "Quel cadeau offrir à sa grand-mère quand elle dit n’avoir besoin de rien ? Neuf idées de cadeaux pour mamie, du plus simple au plus durable, et comment choisir.",
    datePublished: "2026-12-24",
    image: "/present_to_offer.jpg",
    imageAlt: "Une femme aux cheveux gris et deux enfants se tiennent la main sur un chemin",
    intro:
      "Le cadeau qui touche une grand-mère est rarement un objet de plus : c’est du temps, une attention ou la preuve que son histoire compte. Une photo légendée, un repas préparé à partir de ses recettes, une lettre ou le livre de ses souvenirs lui parleront davantage qu’un bibelot.",
    content: (
      <>
        <h2>Partir de ce qu’elle aime raconter</h2>
        <p>Avant de chercher une idée, écoutez de quoi elle parle volontiers&nbsp;: son village, son métier, ses frères et sœurs, la maison où elle a élevé ses enfants. Le bon cadeau se cache souvent dans une phrase déjà entendue dix fois. Si le couple est à fêter, les <Link href="/conseils/cadeau-grands-parents" className={link}>idées de cadeaux pour ses grands-parents</Link> conviendront mieux.</p>

        <h2>Des cadeaux simples, à préparer soi-même</h2>
        <ol>
          <li>Une lettre manuscrite, avec un souvenir précis que vous gardez d’elle.</li>
          <li>Un cadre contenant une photo ancienne restaurée, avec les prénoms et l’année au dos.</li>
          <li>Un après-midi à cuisiner ensemble, où elle dirige et où vous notez.</li>
          <li>Une visite de son lieu d’enfance, si le trajet lui convient.</li>
        </ol>

        <h2>Des cadeaux qui réunissent la famille</h2>
        <ol start={5}>
          <li>Un album où chaque petit-enfant écrit une page.</li>
          <li>Un déjeuner dont elle choisit les invités, et dont vous assurez tout le reste.</li>
          <li>Un recueil de <Link href="/conseils/recettes-de-famille-livre" className={link}>recettes de famille</Link>, avec l’histoire de chaque plat.</li>
        </ol>

        <h2>Des cadeaux qui demeurent</h2>
        <ol start={8}>
          <li>Une <Link href="/conseils/boite-a-souvenirs" className={link}>boîte à souvenirs</Link> composée avec elle, objet par objet.</li>
          <li>Le livre de sa vie. Elle raconte, une biographe écoute et écrit, et la famille reçoit un récit imprimé. C’est ce que propose la page <Link href="/offrir-une-biographie" className={link}>offrir une biographie</Link>.</li>
        </ol>

        <h2>Les fausses bonnes idées</h2>
        <p>Un appareil compliqué, une sortie fatigante ou un objet encombrant mettent parfois dans l’embarras. Si elle vit dans un petit logement, préférez ce qui se partage ou se lit à ce qui se range.</p>

        <h2>Quelle idée pour quelle grand-mère&nbsp;?</h2>
        <p>Elle est bavarde&nbsp;: enregistrez-la, puis mettez ses récits par écrit. Elle est discrète&nbsp;: commencez par des photos, qui parlent à sa place. Elle est loin&nbsp;: une correspondance régulière vaut mieux qu’un colis isolé. Elle a tout&nbsp;: offrez-lui votre curiosité, avec ces <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className={link}>questions à lui poser</Link>.</p>
        <p>Selon la date, d’autres pistes vous attendent&nbsp;: la <Link href="/conseils/cadeau-fete-des-grands-meres" className={link}>fête des grands-mères</Link>, <Link href="/conseils/cadeau-noel-grands-parents" className={link}>Noël</Link> ou un <Link href="/conseils/cadeau-80-ans" className={link}>anniversaire de 80 ans</Link>.</p>
      </>
    ),
    callToAction: "Votre grand-mère a mille histoires à raconter ? Faisons-en un livre.",
    related: [
      { href: "/offrir-une-biographie", label: "Offrir une biographie à un proche" },
      { href: "/conseils/cadeau-fete-des-grands-meres", label: "Cadeau de fête des grands-mères" },
      { href: "/conseils/recettes-de-famille-livre", label: "Faire un livre de recettes de famille" },
      { href: "/conseils/livre-raconte-moi-ton-histoire", label: "Le livre « Raconte-moi ton histoire »" },
    ],
  },
  {
    slug: "cadeau-grand-pere",
    group: "offrir",
    title: "Cadeau pour son grand-père : 8 idées loin des clichés",
    description:
      "Idées de cadeaux pour son grand-père : atelier partagé, objet restauré, parcours militaire retracé, livre de souvenirs. Comment choisir selon son caractère.",
    datePublished: "2026-12-24",
    intro:
      "Pour offrir un cadeau à son grand-père, partez de ce qu’il a su faire de ses mains, de son métier ou de ce qu’il évoque à demi-mot. Un objet restauré, une journée à transmettre un savoir-faire ou le récit de ses souvenirs ont plus de poids qu’un énième accessoire.",
    content: (
      <>
        <h2>Les grands-pères qui disent n’avoir besoin de rien</h2>
        <p>Beaucoup répondent «&nbsp;ne te mets pas en frais&nbsp;». Ils ne refusent pas l’attention, ils craignent la dépense inutile. Un cadeau qui a du sens lève cette réserve, surtout s’il lui donne un rôle.</p>

        <h2>Huit idées qui lui donnent la parole</h2>
        <ol>
          <li>Une journée d’atelier&nbsp;: qu’il vous apprenne à greffer un arbre, à affûter un outil, à réparer un moteur.</li>
          <li>La restauration d’un objet qu’il a gardé&nbsp;: montre, établi, vélo, poste de radio.</li>
          <li>Un repas dans un lieu de sa jeunesse, avec un ami d’autrefois.</li>
          <li>Une carte où vous marquez ensemble les endroits où il a vécu et travaillé.</li>
          <li>La recherche de son <Link href="/conseils/retrouver-parcours-militaire" className={link}>parcours militaire</Link> ou de celui de son père.</li>
          <li>Un tirage encadré de son équipe, de son bateau, de son atelier ou de sa promotion.</li>
          <li>Un carnet où il note les gestes de son métier, avec des croquis.</li>
          <li>Le livre de ses souvenirs, écrit à partir d’entretiens. La page <Link href="/offrir-une-biographie" className={link}>offrir une biographie</Link> en explique la préparation.</li>
        </ol>

        <h2>Faire parler un homme discret</h2>
        <p>Une question frontale le ferme, un objet l’ouvre. Posez une photo sur la table, demandez comment fonctionnait telle machine, et laissez-le dériver. Marcher ou bricoler côte à côte facilite aussi la conversation&nbsp;: le silence y paraît naturel.</p>
        <p>Évitez de commencer par la guerre ou par un deuil. Ces sujets viennent d’eux-mêmes, lorsque la confiance est là. Une liste de <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className={link}>questions à poser à ses grands-parents</Link> aide à trouver un point de départ plus doux.</p>

        <h2>Et pour l’offrir à deux</h2>
        <p>Si vous voulez gâter aussi votre grand-mère, voyez les <Link href="/conseils/cadeau-grand-mere" className={link}>idées de cadeaux pour une grand-mère</Link> ou celles pensées pour <Link href="/conseils/cadeau-grands-parents" className={link}>le couple</Link>.</p>
      </>
    ),
    callToAction: "Un grand-père peu bavard se livre souvent mieux à une oreille extérieure.",
    related: [
      { href: "/offrir-une-biographie", label: "Offrir une biographie à un proche" },
      { href: "/conseils/retrouver-parcours-militaire", label: "Retrouver un parcours militaire" },
      { href: "/conseils/cadeau-depart-retraite", label: "Cadeau de départ à la retraite" },
      { href: "/conseils/questions-a-poser-a-ses-grands-parents", label: "Questions à poser à ses grands-parents" },
    ],
  },
  {
    slug: "cadeau-fete-des-grands-meres",
    group: "offrir",
    title: "Fête des grands-mères : que lui offrir en mars ?",
    description:
      "Cadeau de fête des grands-mères : des idées à préparer en une heure, un week-end ou un mois, pour le premier dimanche de mars, avec ou sans budget.",
    datePublished: "2026-12-24",
    image: "/present_to_offer.jpg",
    imageAlt: "Une femme aux cheveux gris et deux enfants se tiennent la main sur un chemin",
    intro:
      "En France, la fête des grands-mères tombe le premier dimanche de mars. Le cadeau le plus juste dépend surtout du temps dont vous disposez : une lettre se prépare en une heure, un album en un week-end, un livre de souvenirs en plusieurs mois.",
    content: (
      <>
        <h2>Il vous reste une heure</h2>
        <p>Écrivez-lui. Une page suffit, à condition d’y mettre un souvenir que vous seul pouvez raconter&nbsp;: une odeur, un trajet, une phrase qu’elle disait. Joignez une photo où vous êtes ensemble. Les conseils pour <Link href="/conseils/lettre-a-ses-enfants" className={link}>écrire une lettre à un proche</Link> valent aussi pour elle.</p>

        <h2>Il vous reste un week-end</h2>
        <ul>
          <li>Demandez à chaque petit-enfant une phrase et une photo, puis réunissez-les dans un petit carnet.</li>
          <li>Préparez l’un de ses plats et apportez-le, avec la recette recopiée de votre main.</li>
          <li>Composez une <Link href="/conseils/boite-a-souvenirs" className={link}>boîte à souvenirs</Link> avec trois objets et l’histoire de chacun.</li>
        </ul>

        <h2>Il vous reste un mois</h2>
        <p>Faites imprimer un <Link href="/conseils/album-photo-souvenir" className={link}>album photo légendé</Link>. Comptez le temps de choisir les images, de vérifier les dates auprès d’elle et de recevoir le tirage.</p>

        <h2>Vous voyez plus loin</h2>
        <p>Certains projets ne tiennent pas dans un délai de fête, et c’est leur qualité. Vous pouvez offrir le début d’une aventure&nbsp;: une carte qui annonce que ses souvenirs deviendront un livre. Elle découvre l’idée ce dimanche-là, puis les entretiens commencent à son rythme. La page <Link href="/offrir-une-biographie" className={link}>offrir une biographie</Link> répond aux questions les plus fréquentes sur ce cadeau.</p>

        <h2>Avec de jeunes enfants</h2>
        <p>Les petits ont une place entière dans cette fête. Confiez-leur le rôle de journaliste&nbsp;: trois questions à poser à leur grand-mère, un dessin de sa réponse, et l’ensemble agrafé en livret. Que mangeait-elle au goûter&nbsp;? Avait-elle un animal&nbsp;? Quelle bêtise a-t-elle faite à l’école&nbsp;?</p>

        <h2>Si votre grand-mère vit loin</h2>
        <p>Envoyez le cadeau assez tôt, puis téléphonez le jour même en le regardant ensemble. L’appel est le vrai présent, le paquet en est le prétexte. Pour d’autres occasions que mars, voyez les <Link href="/conseils/cadeau-grand-mere" className={link}>cadeaux pour une grand-mère</Link>.</p>
        <p>Et si votre mère est devenue grand-mère cette année, pensez aussi à la <Link href="/conseils/cadeau-fete-des-meres" className={link}>fête des mères</Link>.</p>
      </>
    ),
    callToAction: "Et si cette fête était le premier jour de son livre ?",
    related: [
      { href: "/conseils/cadeau-grand-mere", label: "Cadeau pour sa grand-mère" },
      { href: "/offrir-une-biographie", label: "Offrir une biographie à un proche" },
      { href: "/conseils/boite-a-souvenirs", label: "Composer une boîte à souvenirs" },
      { href: "/conseils/lettre-a-ses-enfants", label: "Écrire une lettre à ses enfants" },
    ],
  },
  {
    slug: "cadeau-depart-retraite",
    group: "offrir",
    title: "Cadeau de départ à la retraite : des idées qui restent",
    description:
      "Quel cadeau de départ à la retraite offrir à un collègue, un parent ou un conjoint ? Idées pour un homme ou une femme, du livre d’or au récit de carrière.",
    datePublished: "2026-12-24",
    intro:
      "Un cadeau de départ à la retraite réussi rend hommage à ce qui a été accompli et ouvre sur la suite. Livre d’or, objet lié au métier, expérience à vivre ou récit de carrière : le choix dépend surtout de votre lien avec la personne, collègue, parent ou conjoint.",
    content: (
      <>
        <h2>Vous êtes collègue</h2>
        <p>Un cadeau collectif gagne à être personnel. Un livre d’or devient précieux si chacun y raconte une scène au lieu de signer sous «&nbsp;bonne retraite&nbsp;». Donnez une consigne claire&nbsp;: un souvenir, un lieu, une phrase entendue. Ajoutez des photos de l’équipe au fil des années, et confiez à une seule personne la relecture et la mise en page.</p>
        <p>Autres pistes&nbsp;: un outil du métier encadré, une carte des chantiers ou des clients marquants, un abonnement qui prolonge une passion.</p>

        <h2>Vous êtes son enfant ou son conjoint</h2>
        <p>Vous connaissez l’autre versant&nbsp;: les départs à l’aube, les déménagements, les inquiétudes, les fiertés tues. Demandez à voir le premier bulletin de salaire, le premier badge, une photo du premier bureau. Ces pièces font une très belle <Link href="/conseils/frise-chronologique-de-vie" className={link}>frise de vie</Link>.</p>

        <h2>Pour elle, pour lui&nbsp;: une fausse question</h2>
        <p>Les idées toutes faites opposent souvent le bien-être aux outils. Observez plutôt ce que la personne attend de ce temps nouveau&nbsp;: voyager, transmettre, se reposer, apprendre. Un cours choisi avec soin dira mieux votre attention qu’un coffret impersonnel.</p>

        <h2>Le récit d’une vie de travail</h2>
        <p>La retraite est un bon moment pour raconter. Les noms sont encore présents, les anecdotes aussi, et le temps ne manque plus. Une période de vie, comme une carrière, peut faire l’objet d’un livre à part entière&nbsp;: il faut compter une dizaine d’entretiens d’une heure. Vous trouverez le détail dans la page <Link href="/offrir-une-biographie" className={link}>offrir une biographie</Link> et le budget dans celle du <Link href="/tarif-biographe" className={link}>tarif d’un écrivain biographe</Link>.</p>

        <h2>Bien choisir le moment</h2>
        <p>Le jour du pot, l’émotion est grande et le temps compté. Gardez les cadeaux intimes pour un dîner en famille, et réservez à la réception ce qui se partage. Si vous devez prendre la parole, préparez votre <Link href="/conseils/discours-depart-retraite" className={link}>discours de départ à la retraite</Link> en même temps que le cadeau&nbsp;: l’un peut annoncer l’autre.</p>
        <p>Pour un père qui quitte la vie professionnelle, les <Link href="/conseils/cadeau-fete-des-peres" className={link}>idées de fête des pères</Link> et celles pour un <Link href="/conseils/cadeau-grand-pere" className={link}>grand-père</Link> se prêtent bien à ce moment.</p>
      </>
    ),
    callToAction: "Une carrière mérite mieux qu’un discours : elle peut devenir un livre.",
    related: [
      { href: "/conseils/discours-depart-retraite", label: "Discours de départ à la retraite" },
      { href: "/offrir-une-biographie", label: "Offrir une biographie à un proche" },
      { href: "/conseils/frise-chronologique-de-vie", label: "Faire la frise chronologique d’une vie" },
      { href: "/conseils/cadeau-grand-pere", label: "Cadeau pour son grand-père" },
    ],
  },
  {
    slug: "cadeau-80-ans",
    group: "offrir",
    title: "Cadeau pour ses 80 ans : 8 idées pour un parent",
    description:
      "Quel cadeau offrir pour les 80 ans d’une mère, d’un père ou d’un grand-parent ? Huit idées, un calendrier de préparation et des conseils pour 70 ou 90 ans.",
    datePublished: "2026-12-24",
    intro:
      "Pour les 80 ans d’un parent, offrez ce que l’âge rend précieux : la présence des siens, une fête à sa mesure, un récit de ce qu’il a vécu. Un grand rassemblement, un album commenté ou le livre de sa vie marquent davantage qu’un objet.",
    content: (
      <>
        <h2>Huit idées pour un anniversaire qui compte</h2>
        <ol>
          <li>Une fête où sont invités ceux qu’il ne voit plus&nbsp;: un ancien voisin, une cousine, un collègue.</li>
          <li>Un livret de huit décennies, avec une photo et une légende pour chacune.</li>
          <li>Un film court où chaque invité répond à la même question.</li>
          <li>Une journée sur un lieu important de sa vie, avec un seul de ses enfants.</li>
          <li>Des photos anciennes numérisées, triées et offertes dans un bel album.</li>
          <li>Une chanson, un poème ou un <Link href="/conseils/discours-anniversaire-80-ans" className={link}>discours</Link> lu par les petits-enfants.</li>
          <li>Un arbre planté chez vous, qui portera son prénom.</li>
          <li>Le récit de sa vie, recueilli au fil d’entretiens puis imprimé pour toute la famille.</li>
        </ol>

        <h2>Le calendrier à prévoir</h2>
        <p>Trois semaines suffisent pour des témoignages écrits, si une personne les relance. Un album demande un à deux mois. Un livre écrit avec une biographe se prépare bien plus tôt&nbsp;: voyez <Link href="/conseils/combien-de-temps-ecrire-une-biographie" className={link}>combien de temps il faut pour écrire une biographie</Link>. Si la date est proche, annoncez le projet le jour de la fête, avec une photo de sa jeunesse et quelques lignes.</p>

        <h2>Une surprise, vraiment&nbsp;?</h2>
        <p>La fête peut être une surprise, si la personne aime cela. Le livre, non&nbsp;: elle en sera l’auteur autant que le sujet, et il lui appartient de dire oui. La page <Link href="/offrir-une-biographie" className={link}>offrir une biographie</Link> explique comment aborder la question.</p>

        <h2>À 70 ans, à 90 ans</h2>
        <p>À 70 ans, les projets dominent&nbsp;: un voyage, un cours, une aventure à deux ont toute leur place. À 90 ans, la fatigue commande&nbsp;: préférez un moment court, assis, avec peu de monde à la fois, et des cadeaux qui ne demandent aucune manipulation. Les <Link href="/conseils/cadeau-personne-agee" className={link}>idées pour une personne âgée</Link> sont alors plus adaptées.</p>

        <h2>Partager la dépense</h2>
        <p>Entre frères et sœurs, un seul cadeau commun évite les doublons et permet un projet plus ambitieux. Désignez un responsable, fixez un montant par foyer sans obligation, et laissez à chacun une part personnelle&nbsp;: une lettre, une photo, un souvenir.</p>
        <p>Un couple fête parfois deux dates la même année&nbsp;: voyez alors les cadeaux de <Link href="/conseils/cadeau-noces-de-diamant" className={link}>noces de diamant</Link>.</p>
      </>
    ),
    callToAction: "Quatre-vingts ans de souvenirs : par lequel aimerait-il commencer ?",
    related: [
      { href: "/conseils/discours-anniversaire-80-ans", label: "Discours d’anniversaire de 80 ans" },
      { href: "/offrir-une-biographie", label: "Offrir une biographie à un proche" },
      { href: "/conseils/cadeau-personne-agee", label: "Cadeau pour une personne âgée" },
      { href: "/conseils/cadeau-parents-qui-ont-tout", label: "Cadeau pour des parents qui ont tout" },
    ],
  },
  {
    slug: "cadeau-personne-agee",
    group: "offrir",
    title: "Cadeau pour une personne âgée : 10 idées utiles et douces",
    description:
      "Idées de cadeaux pour une personne âgée, chez elle ou en maison de retraite : confort, présence, souvenirs. Ce qui plaît, et ce qu’il vaut mieux éviter.",
    datePublished: "2026-12-24",
    intro:
      "Un bon cadeau pour une personne âgée respecte trois choses : ses forces, sa place et ses goûts. Privilégiez ce qui apporte de la compagnie ou du confort sans rien lui imposer : visites régulières, lecture en gros caractères, photos légendées, conversation autour de ses souvenirs.",
    content: (
      <>
        <h2>Des cadeaux de présence</h2>
        <ol>
          <li>Un calendrier de visites, avec une date notée chaque mois et tenue.</li>
          <li>Un rendez-vous téléphonique hebdomadaire, toujours à la même heure.</li>
          <li>Une lecture à voix haute, un chapitre à chaque passage.</li>
        </ol>

        <h2>Des cadeaux de confort</h2>
        <ol start={4}>
          <li>Un plaid léger, facile à laver, dans une matière qu’elle aime toucher.</li>
          <li>Des livres en grands caractères ou des livres audio, selon la vue.</li>
          <li>Une bonne lampe de lecture, simple à allumer.</li>
        </ol>

        <h2>Des cadeaux de mémoire</h2>
        <ol start={7}>
          <li>Un <Link href="/conseils/album-photo-souvenir" className={link}>album photo</Link> aux légendes écrites en gros, avec les prénoms.</li>
          <li>Une sélection de musiques de ses vingt ans.</li>
          <li>Une boîte d’objets familiers, à ouvrir ensemble.</li>
          <li>Un entretien pour raconter une époque de sa vie, puis d’autres si le plaisir est là.</li>
        </ol>

        <h2>En maison de retraite</h2>
        <p>La chambre est petite et le linge se perd&nbsp;: évitez l’encombrant et le fragile, marquez ce qui doit l’être, et renseignez-vous auprès de l’équipe avant d’apporter des aliments ou une plante. Un cadeau que les soignants peuvent utiliser avec elle, comme un album légendé, continue de servir après votre départ. C’est l’esprit des <Link href="/conseils/atelier-reminiscence" className={link}>ateliers de réminiscence</Link>.</p>

        <h2>Si la vue ou l’ouïe baisse</h2>
        <p>Pour une personne malvoyante, pensez aux voix, aux textures, aux parfums connus. Pour une personne malentendante, préférez l’écrit et les images, et les tête-à-tête aux grandes tablées. Demandez toujours ce qui la fatigue&nbsp;: elle le sait mieux que nous.</p>

        <h2>Lui donner un rôle</h2>
        <p>Vieillir, c’est souvent recevoir sans plus pouvoir rendre. Demandez-lui un conseil, une recette, un récit. Une personne qui raconte n’est plus seulement celle dont la famille prend soin&nbsp;: elle transmet. C’est tout le sens de la démarche présentée dans <Link href="/offrir-une-biographie" className={link}>offrir une biographie</Link>.</p>
        <p>Les <Link href="/conseils/cadeau-80-ans" className={link}>80 ans d’un parent</Link>, la <Link href="/conseils/cadeau-fete-des-grands-meres" className={link}>fête des grands-mères</Link> ou <Link href="/conseils/cadeau-noel-grands-parents" className={link}>Noël</Link> sont de bonnes occasions d’essayer l’une de ces idées.</p>
      </>
    ),
    callToAction: "Ses souvenirs sont là, il suffit parfois de prendre le temps de les écouter.",
    related: [
      { href: "/offrir-une-biographie", label: "Offrir une biographie à un proche" },
      { href: "/conseils/atelier-reminiscence", label: "Animer un atelier réminiscence" },
      { href: "/conseils/cadeau-80-ans", label: "Cadeau pour 80 ans" },
      { href: "/conseils/album-photo-souvenir", label: "Faire un album photo souvenir" },
    ],
  },
  {
    slug: "cadeau-noces-de-diamant",
    group: "offrir",
    title: "Noces de diamant, d’émeraude, de platine : quel cadeau ?",
    description:
      "Idées de cadeaux pour les noces d’émeraude (40 ans), de diamant (60 ans) ou de platine (70 ans) de vos parents ou grands-parents, et comment les fêter.",
    datePublished: "2026-12-24",
    intro:
      "Quarante ans de mariage pour les noces d’émeraude, soixante pour les noces de diamant, soixante-dix pour celles de platine : à ces étapes, le plus beau cadeau raconte le couple. Photos commentées, voix enregistrées, lettre collective ou livre à deux voix diront mieux ces années qu’un bijou.",
    content: (
      <>
        <h2>Les noces d’émeraude, 40 ans</h2>
        <p>Le couple est souvent actif, parfois tout juste retraité. Un voyage sur le lieu de la rencontre, un dîner recomposant le menu du mariage ou un week-end avec les témoins de l’époque conviennent bien. La couleur verte donne un fil simple pour la table et les invitations.</p>

        <h2>Les noces de diamant, 60 ans</h2>
        <p>La fête doit être douce&nbsp;: un déjeuner plutôt qu’une soirée, des sièges confortables, une musique qui laisse parler. Comme cadeau&nbsp;:</p>
        <ul>
          <li>un album d’une photo par lustre, soit douze images légendées&nbsp;;</li>
          <li>les lettres de leurs enfants et petits-enfants, réunies dans un coffret&nbsp;;</li>
          <li>la numérisation de leur film ou de leurs photos de mariage&nbsp;;</li>
          <li>un livre où chacun raconte la même histoire, à sa manière.</li>
        </ul>

        <h2>Les noces de platine, 70 ans</h2>
        <p>Peu de couples y parviennent. L’essentiel est de recueillir leur parole sans les fatiguer&nbsp;: une demi-heure, un seul sujet, un enregistreur discret. Le jour de la fête, lisez-leur ces mots devant tous.</p>

        <h2>Des questions à leur poser à tous les deux</h2>
        <ul>
          <li>Qui a remarqué l’autre en premier&nbsp;?</li>
          <li>Qu’ont dit vos parents&nbsp;?</li>
          <li>Quel fut votre premier logement&nbsp;?</li>
          <li>Quelle dispute vous fait rire aujourd’hui&nbsp;?</li>
          <li>Qu’avez-vous appris l’un de l’autre&nbsp;?</li>
        </ul>
        <p>Interrogez-les ensemble, puis séparément&nbsp;: les écarts entre les deux récits sont souvent savoureux.</p>

        <h2>Un récit à deux voix</h2>
        <p>Le récit d’un couple gagne à laisser entendre les deux voix, l’une après l’autre. Si vous envisagez un livre, commencez par la page <Link href="/offrir-une-biographie" className={link}>offrir une biographie</Link>. Pour cinquante ans de mariage, un article est consacré aux <Link href="/conseils/cadeau-noces-d-or-parents" className={link}>cadeaux de noces d’or</Link>, et vous pouvez vous inspirer de ces <Link href="/conseils/discours-anniversaire-80-ans" className={link}>conseils de discours</Link> le jour venu.</p>
        <p>Des parents mariés depuis si longtemps disent souvent n’avoir besoin de rien&nbsp;: voici <Link href="/conseils/cadeau-parents-qui-ont-tout" className={link}>quel cadeau offrir à des parents qui ont tout</Link>.</p>
      </>
    ),
    callToAction: "Deux mémoires, une seule histoire : racontez-la-moi.",
    related: [
      { href: "/conseils/cadeau-noces-d-or-parents", label: "Cadeau de noces d’or" },
      { href: "/conseils/discours-anniversaire-80-ans", label: "Discours d’anniversaire de 80 ans" },
      { href: "/offrir-une-biographie", label: "Offrir une biographie à un proche" },
      { href: "/conseils/album-photo-souvenir", label: "Faire un album photo souvenir" },
    ],
  },
  {
    slug: "cadeau-fete-des-meres",
    group: "offrir",
    title: "Cadeau de fête des mères original : 8 idées sincères",
    description:
      "Un cadeau de fête des mères original, loin des bouquets de dernière minute : huit idées à faire soi-même, à vivre ou à transmettre, pour une mère de tout âge.",
    datePublished: "2026-12-24",
    intro:
      "Un cadeau de fête des mères original est d’abord un cadeau qui n’irait à aucune autre mère. Partez d’un souvenir commun, d’un goût, d’une histoire qu’elle aime raconter : une lettre, un album, un moment choisi ou le récit de sa vie la toucheront plus qu’un bouquet attendu.",
    content: (
      <>
        <h2>Connaître la femme avant la mère</h2>
        <p>Nous connaissons nos mères depuis notre naissance, et fort peu ce qui l’a précédée. Leur jeunesse, leurs premiers métiers, leurs renoncements restent souvent dans l’ombre. S’y intéresser est un présent rare, et il ne coûte rien.</p>

        <h2>Huit idées à adapter</h2>
        <ol>
          <li>Une lettre où vous lui dites merci pour une chose précise, et non pour tout.</li>
          <li>Une photo d’elle à votre âge, tirée et encadrée, à côté d’une photo de vous.</li>
          <li>Une journée sans intendance, organisée du matin au soir par ses enfants.</li>
          <li>Un enregistrement de ses berceuses ou de ses chansons.</li>
          <li>Un carnet de ses expressions favorites, illustré par les petits.</li>
          <li>Un cours suivi à deux, dans un domaine nouveau pour l’une comme pour l’autre.</li>
          <li>Un <Link href="/conseils/livre-raconte-moi-ton-histoire" className={link}>livre à compléter</Link>, à condition de le remplir avec elle.</li>
          <li>Le récit de sa vie, raconté à une biographe et offert à toute la fratrie.</li>
        </ol>

        <h2>La date, et le temps de s’y préparer</h2>
        <p>En France, la fête des mères a lieu le dernier dimanche de mai, sauf si ce jour est celui de la Pentecôte&nbsp;: elle est alors reportée au premier dimanche de juin. Commencez en avril pour un album ou un cadeau collectif. Pour un livre, la fête peut servir à annoncer le projet&nbsp;; la page <Link href="/offrir-une-biographie" className={link}>offrir une biographie</Link> vous guidera.</p>

        <h2>Quand la relation est délicate</h2>
        <p>Toutes les histoires ne sont pas simples. Un geste sobre vaut mieux qu’une déclaration forcée&nbsp;: une carte, une promenade, une question bienveillante. Un cadeau n’a pas à réparer, il peut seulement ouvrir une porte.</p>

        <h2>Et pour une mère qui dit avoir tout</h2>
        <p>C’est un cas à part entière, et il a son article&nbsp;: <Link href="/conseils/cadeau-parents-qui-ont-tout" className={link}>quel cadeau offrir à des parents qui ont tout</Link>. Pour les pères, voyez les <Link href="/conseils/cadeau-fete-des-peres" className={link}>idées de fête des pères</Link>.</p>
      </>
    ),
    callToAction: "Que savez-vous de la vie de votre mère avant votre naissance ?",
    related: [
      { href: "/conseils/lettre-a-ses-enfants", label: "Écrire une lettre à ses enfants" },
      { href: "/offrir-une-biographie", label: "Offrir une biographie à un proche" },
      { href: "/conseils/cadeau-parents-qui-ont-tout", label: "Cadeau pour des parents qui ont tout" },
      { href: "/conseils/livre-raconte-moi-ton-histoire", label: "Le livre « Raconte-moi ton histoire »" },
    ],
  },
  {
    slug: "cadeau-fete-des-peres",
    group: "offrir",
    title: "Cadeau de fête des pères original : 7 idées à partager",
    description:
      "Sept idées de cadeaux de fête des pères originaux : savoir-faire transmis, sortie à deux, objet réparé, souvenirs recueillis. Pour un père jeune ou âgé.",
    datePublished: "2026-12-24",
    intro:
      "Pour une fête des pères originale, offrez un moment où il transmet quelque chose. Une journée à deux, un objet réparé ensemble, une carte de ses voyages ou l’enregistrement de ses histoires valent mieux que la cravate ou le gadget que les vitrines proposent chaque mois de juin.",
    content: (
      <>
        <h2>Sept idées à partager</h2>
        <ol>
          <li>Refaire ensemble un trajet qu’il faisait enfant, à pied ou en voiture.</li>
          <li>Lui demander de vous apprendre un geste qu’il maîtrise, et filmer ses mains.</li>
          <li>Réparer un objet qu’il croyait perdu.</li>
          <li>Dresser la carte de ses adresses, de ses voyages ou de ses chantiers.</li>
          <li>Retrouver un livre, un disque ou une affiche de ses vingt ans.</li>
          <li>Écrire chacun une page sur le même souvenir, puis les échanger.</li>
          <li>Enregistrer une heure de conversation, et la <Link href="/conseils/enregistrer-retranscrire-entretien" className={link}>mettre par écrit</Link>.</li>
        </ol>

        <h2>Oser les questions que nous ne posons pas</h2>
        <p>Entre un père et ses enfants, l’habitude tient souvent lieu de parole. Quelques questions simples suffisent à en sortir&nbsp;:</p>
        <ul>
          <li>Comment as-tu choisi ton métier&nbsp;?</li>
          <li>De quoi avais-tu peur à mon âge&nbsp;?</li>
          <li>Quel conseil de ton père as-tu suivi, ou refusé&nbsp;?</li>
          <li>Quel jour de ta vie aimerais-tu revivre&nbsp;?</li>
        </ul>
        <p>Posez-en une seule, au bon moment. Une voiture, une cuisine, un banc font l’affaire.</p>

        <h2>Selon son âge</h2>
        <p>Un jeune père appréciera du temps pour lui autant qu’un cadeau. Un père qui quitte la vie professionnelle sera sensible aux <Link href="/conseils/cadeau-depart-retraite" className={link}>idées de départ à la retraite</Link>. Un père âgé préférera un moment court et sans apprêt&nbsp;; les <Link href="/conseils/cadeau-grand-pere" className={link}>idées pour un grand-père</Link> lui iront également.</p>

        <h2>La date</h2>
        <p>La fête des pères se tient en France le troisième dimanche de juin. Trois semaines suffisent pour la plupart de ces idées.</p>

        <h2>Aller jusqu’au livre</h2>
        <p>Certains pères écrivent, d’autres jamais. Raconter à voix haute leur convient souvent mieux. À partir d’entretiens d’une heure, leur parole devient un récit, qu’ils relisent et corrigent avant l’impression. Tout est expliqué sur la page <Link href="/offrir-une-biographie" className={link}>offrir une biographie</Link>, et vous pouvez lire quelques <Link href="/exemple-biographie-familiale" className={link}>exemples de biographies familiales</Link>.</p>
      </>
    ),
    callToAction: "Votre père raconte par bribes ? Rassemblons-les.",
    related: [
      { href: "/conseils/cadeau-grand-pere", label: "Cadeau pour son grand-père" },
      { href: "/conseils/cadeau-depart-retraite", label: "Cadeau de départ à la retraite" },
      { href: "/offrir-une-biographie", label: "Offrir une biographie à un proche" },
      { href: "/conseils/enregistrer-retranscrire-entretien", label: "Retranscrire un entretien audio" },
    ],
  },
  {
    slug: "cadeau-parents-qui-ont-tout",
    group: "offrir",
    title: "Quel cadeau offrir à des parents qui ont tout ?",
    description:
      "Cadeau pour ses parents quand ils ont tout : pourquoi l’objet déçoit, ce qui leur manque vraiment, et comment organiser un cadeau commun entre frères et sœurs.",
    datePublished: "2026-12-24",
    intro:
      "À des parents qui ont tout, n’offrez pas un objet : offrez ce qui ne s’achète pas seul. Du temps avec leurs enfants réunis, une corvée enlevée, un souvenir remis en lumière ou leur histoire mise en livre répondent à ce qui leur manque réellement.",
    content: (
      <>
        <h2>Pourquoi l’objet déçoit</h2>
        <p>Passé un certain âge, beaucoup de parents trient plus qu’ils n’achètent. Un objet supplémentaire leur demande de la place, parfois de la reconnaissance à feindre. Ce n’est pas de l’ingratitude, c’est un changement de besoins.</p>

        <h2>Ce qui leur manque souvent</h2>
        <ul>
          <li>Voir tous leurs enfants ensemble, sans occasion triste.</li>
          <li>Être déchargés d’une tâche pénible&nbsp;: trier le grenier, classer les photos, régler un dossier.</li>
          <li>Être interrogés sur leur vie, et écoutés jusqu’au bout.</li>
          <li>Savoir que ce qui compte pour eux sera <Link href="/conseils/transmission-familiale" className={link}>transmis</Link>.</li>
        </ul>

        <h2>Un cadeau commun, sans friction</h2>
        <p>Entre frères et sœurs, un projet unique est souvent plus juste que quatre paquets. Quelques règles évitent les malentendus&nbsp;:</p>
        <ol>
          <li>Une seule personne coordonne et tient les comptes.</li>
          <li>Chacun donne selon ses moyens, sans que les montants circulent.</li>
          <li>Chacun apporte aussi quelque chose de personnel, qui n’a pas de prix.</li>
          <li>La décision se prend avant de parler d’argent.</li>
        </ol>

        <h2>Quatre cadeaux communs qui ont du sens</h2>
        <p>Une maison louée pour trois jours, avec tout le monde. Les <Link href="/conseils/album-photo-souvenir" className={link}>photos de famille triées et légendées</Link>, réparties entre vous. Un portrait photographique de la famille au complet. Ou le récit de leur vie, recueilli par une biographe, dont chaque enfant recevra un exemplaire.</p>

        <h2>Leur demander, simplement</h2>
        <p>La question «&nbsp;qu’est-ce qui vous ferait plaisir&nbsp;?&nbsp;» appelle un «&nbsp;rien&nbsp;». Essayez&nbsp;: «&nbsp;qu’aimeriez-vous que nous fassions ensemble cette année&nbsp;?&nbsp;» ou «&nbsp;y a-t-il une histoire que vous aimeriez nous laisser&nbsp;?&nbsp;». La réponse est souvent plus précise que prévu.</p>
        <p>Si l’idée du livre fait son chemin, commencez par la page <Link href="/offrir-une-biographie" className={link}>offrir une biographie</Link>, puis regardez le <Link href="/tarif-biographe" className={link}>tarif</Link> pour en discuter entre vous.</p>
        <p>L’occasion peut vous guider&nbsp;: <Link href="/conseils/cadeau-80-ans" className={link}>les 80 ans</Link>, la <Link href="/conseils/cadeau-fete-des-meres" className={link}>fête des mères</Link>, la <Link href="/conseils/cadeau-fete-des-peres" className={link}>fête des pères</Link> ou des <Link href="/conseils/cadeau-noces-de-diamant" className={link}>noces de diamant</Link>.</p>
      </>
    ),
    callToAction: "Ils ont tout, sauf le livre de leur histoire.",
    related: [
      { href: "/offrir-une-biographie", label: "Offrir une biographie à un proche" },
      { href: "/conseils/cadeau-80-ans", label: "Cadeau pour 80 ans" },
      { href: "/conseils/cadeau-noel-grands-parents", label: "Cadeau de Noël pour ses grands-parents" },
      { href: "/conseils/transmission-familiale", label: "La transmission familiale" },
    ],
  },
  {
    slug: "cadeau-noel-grands-parents",
    group: "offrir",
    title: "Cadeau de Noël pour ses grands-parents : nos idées",
    description:
      "Idées de cadeaux de Noël pour des grands-parents : à faire soi-même, à offrir à plusieurs ou à commencer pendant les fêtes, quand la famille est réunie.",
    datePublished: "2026-12-24",
    intro:
      "À Noël, le meilleur cadeau pour des grands-parents tire parti d’une chance rare : toute la famille est là. Profitez-en pour identifier les photos, enregistrer une histoire, écrire à plusieurs mains ou lancer le livre de leurs souvenirs, plutôt que d’ajouter un paquet au pied du sapin.",
    content: (
      <>
        <h2>À faire soi-même en décembre</h2>
        <ul>
          <li>Un calendrier de l’année à venir, avec une photo de famille par mois et les anniversaires notés.</li>
          <li>Des biscuits d’après leur recette, dans une boîte ancienne.</li>
          <li>Un carnet de vingt-quatre souvenirs, un par jour de l’avent.</li>
          <li>Des dessins d’enfants reliés, avec une phrase dictée pour chacun.</li>
        </ul>

        <h2>À offrir à plusieurs</h2>
        <p>Une <Link href="/conseils/cadeau-grands-parents" className={link}>idée de cadeau pour des grands-parents</Link> prend une autre ampleur quand tous y participent. Répartissez les rôles dès novembre&nbsp;: l’un rassemble les photos, un autre relance les cousins, un troisième s’occupe de l’impression.</p>

        <h2>À vivre le jour même</h2>
        <p>Glissez sous chaque assiette une <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className={link}>question à poser aux grands-parents</Link>. Au dessert, chacun lit la sienne. Quel était leur Noël d’enfant&nbsp;? Que recevaient-ils&nbsp;? Qui préparait le repas&nbsp;? Un téléphone posé sur la table enregistre, avec leur accord.</p>
        <p>Vous pouvez aussi préparer une <Link href="/conseils/capsule-temporelle-famille" className={link}>capsule temporelle</Link> que la famille rouvrira dans dix ans.</p>

        <h2>À commencer pendant les fêtes</h2>
        <p>Un livre de souvenirs ne se glisse pas dans un paquet du jour au lendemain. En revanche, Noël est une belle date pour l’annoncer. Une enveloppe, une photo de leur jeunesse et quelques lignes expliquent le projet&nbsp;: ils raconteront, une biographe écoutera, la famille lira. Prévoyez une conversation en tête-à-tête ensuite, afin qu’ils puissent dire librement si l’idée leur plaît. Les étapes sont décrites dans <Link href="/offrir-une-biographie" className={link}>offrir une biographie</Link>.</p>

        <h2>Ce qu’il vaut mieux éviter</h2>
        <p>Un appareil à installer le soir même, un cadeau qui les compare, une sortie en plein froid. Et n’oubliez pas l’après-fête&nbsp;: la semaine qui suit est parfois plus vide. Un appel le 27 décembre est aussi un cadeau.</p>
        <p>Pour un présent destiné à l’un des deux, voyez les idées pour une <Link href="/conseils/cadeau-grand-mere" className={link}>grand-mère</Link> ou un <Link href="/conseils/cadeau-grand-pere" className={link}>grand-père</Link>.</p>
      </>
    ),
    callToAction: "Un livre commencé à Noël peut accompagner toute l’année.",
    related: [
      { href: "/conseils/cadeau-grands-parents", label: "Cadeau pour ses grands-parents" },
      { href: "/offrir-une-biographie", label: "Offrir une biographie à un proche" },
      { href: "/conseils/questions-a-poser-a-ses-grands-parents", label: "Questions à poser à ses grands-parents" },
      { href: "/conseils/capsule-temporelle-famille", label: "Préparer une capsule temporelle" },
    ],
  },
];
