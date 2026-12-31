import Link from "next/link";
import type { Article } from "@/lib/articles";

const link = "text-navy-dark underline decoration-navy/40 underline-offset-4 hover:text-ink";

export const recueillir: Article[] = [
  {
    slug: "livre-raconte-moi-ton-histoire",
    group: "recueillir",
    title: "Livre « Raconte-moi ton histoire » : bien le remplir",
    description:
      "Livre à compléter « Raconte-moi ton histoire » pour maman, papa, mamie ou papi : avantages, limites, méthode pour ne pas l’abandonner et que faire des réponses.",
    datePublished: "2026-12-24",
    intro:
      "Un livre « Raconte-moi ton histoire » est un carnet de questions qu’un parent ou un grand-parent remplit sur sa vie. Il convient à ceux qui aiment écrire et disposent de temps. Pour les autres, mieux vaut le compléter à deux, une question par visite, sans chercher à suivre l’ordre des pages.",
    content: (
      <>
        <h2>Ce que ce carnet fait bien</h2>
        <p>Il lève l’angoisse de la page blanche&nbsp;: la question est posée, il suffit d’y répondre. Il donne aussi un prétexte à la conversation, et laisse une trace manuscrite, ce qu’aucun fichier ne remplace.</p>

        <h2>Pourquoi tant de carnets restent vides</h2>
        <p>Le cadeau est ouvert, admiré, puis rangé. Trois raisons reviennent&nbsp;: l’écriture fatigue la main, l’espace prévu est trop court ou trop long, et certaines questions tombent à côté. Une personne qui n’a pas connu son père n’a rien à écrire sous «&nbsp;Que faisiez-vous avec votre papa&nbsp;?&nbsp;», et cette case vide peut faire mal.</p>

        <h2>Une méthode pour aller au bout</h2>
        <ol>
          <li>Feuilletez-le d’abord seul et repérez les questions qui lui iront.</li>
          <li>Fixez un rendez-vous court et régulier, une question à la fois.</li>
          <li>Écrivez sous sa dictée, avec ses mots, sans les corriger.</li>
          <li>Barrez sans regret ce qui ne la concerne pas.</li>
          <li>Glissez une photo ou une lettre entre les pages quand un souvenir l’appelle.</li>
        </ol>
        <p>Si parler lui est plus naturel, <Link href="/conseils/enregistrer-retranscrire-entretien" className={link}>enregistrez la conversation et retranscrivez-la</Link>.</p>

        <h2>Pour maman, papa, mamie ou papi&nbsp;?</h2>
        <p>Les versions diffèrent surtout par la couverture et quelques questions. Choisissez d’après la place laissée aux réponses et la qualité du papier. Vous pouvez aussi composer votre propre liste à partir de ces <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className={link}>40 questions à poser à ses grands-parents</Link>, et l’écrire dans un beau cahier.</p>

        <h2>Du carnet au récit</h2>
        <p>Un carnet rempli rassemble des réponses, non une histoire. Pour qu’il se lise d’une traite, il faut relier les épisodes, retrouver l’ordre, garder la voix. Vous pouvez vous y essayer vous-même ou <Link href="/faire-ecrire-sa-biographie" className={link}>confier ce travail à une biographe</Link>&nbsp;; le carnet servira alors de point de départ aux entretiens.</p>
        <p>Le carnet terminé, rangez-le avec les photos et les objets qu’il évoque, par exemple dans une <Link href="/conseils/boite-a-souvenirs" className={link}>boîte à souvenirs</Link>.</p>
      </>
    ),
    callToAction: "Le carnet est resté vide ? La conversation peut prendre le relais.",
    related: [
      { href: "/conseils/questions-a-poser-a-ses-grands-parents", label: "Questions à poser à ses grands-parents" },
      { href: "/conseils/enregistrer-retranscrire-entretien", label: "Retranscrire un entretien audio" },
      { href: "/offrir-une-biographie", label: "Offrir une biographie à un proche" },
      { href: "/conseils/ecrire-sa-biographie", label: "Écrire sa biographie, seul ou accompagné" },
    ],
  },
  {
    slug: "enregistrer-retranscrire-entretien",
    group: "recueillir",
    title: "Retranscrire un entretien audio : méthode et outils",
    description:
      "Enregistrer un proche puis retranscrire l’entretien audio en texte : matériel, réglages, transcription automatique, relecture et mise en forme du récit.",
    datePublished: "2026-12-24",
    image: "/writing_job.jpg",
    imageAlt: "Des mains sur le clavier d’un ordinateur portable, un texte à l’écran",
    intro:
      "Pour retranscrire un entretien, enregistrez dans une pièce calme, faites une première transcription automatique ou manuelle, puis relisez-la en écoutant la voix. La transcription brute garde tout ; le récit, lui, demande ensuite de couper, d’ordonner et de ponctuer sans trahir la personne.",
    content: (
      <>
        <h2>Bien enregistrer</h2>
        <p>Un téléphone récent suffit. Posez-le à moins d’un mètre, sur un tissu qui amortit les vibrations, et éloignez-vous de la cuisine, de l’horloge et de la fenêtre ouverte. Passez-le en mode avion. Faites un essai de trente secondes, puis réécoutez-le.</p>
        <p>Demandez toujours l’accord de la personne, et dites-lui ce que deviendra l’enregistrement. Annoncez à voix haute la date, le lieu et les prénoms&nbsp;: dans vingt ans, ce sera précieux. Pour préparer la conversation, appuyez-vous sur ces <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className={link}>questions à poser à ses grands-parents</Link>.</p>

        <h2>Transcription automatique ou à la main&nbsp;?</h2>
        <p>Les logiciels de transcription font gagner beaucoup de temps sur une voix claire. Ils peinent sur les noms propres, les accents, les mots anciens et les voix fatiguées. Avant d’envoyer un fichier à un service en ligne, lisez ce qu’il fait des données&nbsp;: une histoire de famille est une donnée intime.</p>
        <p>La transcription à la main est longue, mais elle oblige à entendre. Un ralentisseur de lecture et des pauses fréquentes la rendent supportable.</p>

        <h2>Relire avec la voix</h2>
        <p>Réécoutez en suivant le texte. Corrigez les noms, les lieux, les dates. Notez entre crochets ce que l’écrit perd&nbsp;: [elle rit], [long silence]. Ces indications vous guideront plus tard.</p>

        <h2>De la transcription au récit</h2>
        <p>Le mot à mot fatigue le lecteur. Comparez&nbsp;:</p>
        <ul>
          <li>Brut&nbsp;: «&nbsp;Alors euh, mon père, il, enfin, il partait tôt, très tôt, le matin, quoi.&nbsp;»</li>
          <li>Récit&nbsp;: «&nbsp;Mon père partait tôt, très tôt le matin.&nbsp;»</li>
        </ul>
        <p>La répétition de «&nbsp;tôt&nbsp;» est gardée, parce qu’elle dit quelque chose. Les hésitations disparaissent, parce qu’elles ne disent rien. C’est ce tri qui fait le métier.</p>

        <h2>Conserver les fichiers</h2>
        <p>Gardez l’enregistrement d’origine en deux endroits, avec un nom clair&nbsp;: prénom, date, sujet. Le texte ne remplace pas la voix. Rangez le tout avec vos <Link href="/conseils/archives-familiales" className={link}>archives familiales</Link>.</p>

        <h2>Si le travail vous dépasse</h2>
        <p>Après chaque heure d’entretien, je consacre sept heures à l’écriture. Ce rapport donne une idée de l’effort réel. Si vous préférez déléguer, voyez <Link href="/faire-ecrire-sa-biographie" className={link}>comment se déroule une biographie</Link>.</p>
        <p>Pour savoir ce que devient un entretien une fois écrit, lisez la définition et les étapes du <Link href="/conseils/recit-de-vie" className={link}>récit de vie</Link>, puis la méthode pour <Link href="/conseils/ecrire-l-histoire-de-sa-famille" className={link}>écrire l’histoire de sa famille</Link>.</p>
      </>
    ),
    callToAction: "Des heures d’enregistrement dorment dans votre téléphone ?",
    related: [
      { href: "/conseils/questions-a-poser-a-ses-grands-parents", label: "Questions à poser à ses grands-parents" },
      { href: "/conseils/ecrire-un-temoignage", label: "Écrire un témoignage" },
      { href: "/conseils/comment-ecrire-ses-memoires", label: "Comment écrire ses mémoires" },
      { href: "/faire-ecrire-sa-biographie", label: "Faire écrire sa biographie, étape par étape" },
    ],
  },
  {
    slug: "boite-a-souvenirs",
    group: "recueillir",
    title: "Boîte à souvenirs : que mettre et comment la garder ?",
    description:
      "Comment composer une boîte à souvenirs pour un parent, un enfant ou une famille : objets à choisir, étiquettes, conservation et idées pour la faire parler.",
    datePublished: "2026-12-24",
    intro:
      "Une boîte à souvenirs réunit quelques objets, photos et papiers qui racontent une personne ou une époque. Choisissez-en peu, une quinzaine au plus, et joignez à chacun une étiquette : ce que c’est, à qui, quand, et surtout pourquoi il a été gardé. Sans ces mots, la boîte devient muette.",
    content: (
      <>
        <h2>Que mettre dans la boîte&nbsp;?</h2>
        <ul>
          <li>Un objet du quotidien&nbsp;: un dé à coudre, une clé, une pipe, un ticket.</li>
          <li>Une photo où la personne est elle-même, plutôt qu’en représentation.</li>
          <li>Un écrit&nbsp;: une lettre, une liste de courses, un bulletin d’école.</li>
          <li>Un tissu, un ruban, un bouton d’uniforme.</li>
          <li>Une trace d’un lieu&nbsp;: une carte postale, un caillou, un plan.</li>
        </ul>
        <p>Résistez à l’envie de tout garder. Une boîte trop pleine ne s’ouvre plus.</p>

        <h2>L’étiquette, plus importante que l’objet</h2>
        <p>Écrivez au crayon, sur un petit carton relié à l’objet, quatre informations&nbsp;: quoi, qui, quand, pourquoi. Par exemple&nbsp;: «&nbsp;Clé de la maison de mes parents, vendue en 1974. Papa l’a gardée dans sa poche jusqu’à la fin.&nbsp;» Deux phrases, et l’objet devient un récit.</p>

        <h2>La composer avec la personne</h2>
        <p>Remplir la boîte à deux est la moitié du plaisir. Posez trois objets sur la table et demandez lequel elle garderait. Son choix, et la raison de ce choix, ouvrent souvent des portes que nulle <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className={link}>question</Link> n’aurait poussées. En établissement, ces boîtes nourrissent les <Link href="/conseils/atelier-reminiscence" className={link}>ateliers de réminiscence</Link>.</p>

        <h2>Quelle boîte, et où la ranger&nbsp;?</h2>
        <p>Préférez une boîte en carton neutre ou en métal sans rouille à une boîte en plastique. Évitez la cave, humide, et le grenier, trop chaud l’été. Séparez les photos par des feuilles de papier, et bannissez le ruban adhésif. Les règles détaillées figurent dans l’article sur les <Link href="/conseils/archives-familiales" className={link}>archives familiales</Link>.</p>

        <h2>Boîte à souvenirs ou capsule temporelle&nbsp;?</h2>
        <p>La première s’ouvre quand le cœur en dit, la seconde se ferme jusqu’à une date choisie. Si vous aimez l’idée du rendez-vous, lisez <Link href="/conseils/capsule-temporelle-famille" className={link}>comment préparer une capsule temporelle</Link>.</p>

        <h2>Aller plus loin</h2>
        <p>Photographiez chaque objet avec son étiquette&nbsp;: vous tenez les premières pages d’un livre. Chaque objet peut devenir un court chapitre, et leur suite, une <Link href="/conseils/ecrire-l-histoire-de-sa-famille" className={link}>histoire de famille</Link>.</p>
      </>
    ),
    callToAction: "Derrière chaque objet, une histoire attend d’être écrite.",
    related: [
      { href: "/conseils/archives-familiales", label: "Classer ses archives familiales" },
      { href: "/conseils/capsule-temporelle-famille", label: "Préparer une capsule temporelle" },
      { href: "/conseils/atelier-reminiscence", label: "Animer un atelier réminiscence" },
      { href: "/conseils/questions-a-poser-a-ses-grands-parents", label: "Questions à poser à ses grands-parents" },
    ],
  },
  {
    slug: "capsule-temporelle-famille",
    group: "recueillir",
    title: "Capsule temporelle : la réussir en famille",
    description:
      "Comment faire une capsule temporelle en famille : contenu, contenant, date d’ouverture, lettres aux générations futures et erreurs qui abîment tout.",
    datePublished: "2026-12-24",
    intro:
      "Une capsule temporelle est un contenant fermé jusqu’à une date choisie, où la famille dépose des lettres, des photos et des objets du présent. Pour qu’elle tienne ses promesses, choisissez un lieu sec et accessible, évitez les supports numériques seuls, et écrivez clairement qui doit l’ouvrir et quand.",
    content: (
      <>
        <h2>Choisir une date qui a du sens</h2>
        <p>Dix ans conviennent avec de jeunes enfants&nbsp;: ils auront oublié, et vous serez là. Vingt-cinq ans donnent une autre profondeur. Rattachez l’ouverture à un événement&nbsp;: la majorité d’un enfant, des noces, un anniversaire rond.</p>

        <h2>Que mettre dedans&nbsp;?</h2>
        <ul>
          <li>Une lettre de chacun, sous enveloppe à son nom.</li>
          <li>Une photo de la famille, avec tous les prénoms au dos.</li>
          <li>Des prix du jour&nbsp;: un ticket de caisse, un billet de train.</li>
          <li>Un journal ou un programme de la semaine.</li>
          <li>Un dessin, une empreinte de main, un menu de fête.</li>
          <li>Les réponses de tous à une même question&nbsp;: que croyez-vous que nous ferons ce jour-là&nbsp;?</li>
        </ul>

        <h2>Ce qui abîme une capsule</h2>
        <p>L’humidité est la première ennemie&nbsp;: enterrer une boîte au jardin est romanesque et souvent désastreux. Un placard sec vaut mieux. Écartez les piles, les aliments, les élastiques et les trombones, qui coulent, attirent ou rouillent. Une clé numérique risque d’être illisible&nbsp;: imprimez l’essentiel.</p>

        <h2>Écrire la lettre</h2>
        <p>C’est le cœur de la capsule. Racontez une journée ordinaire, dans le détail&nbsp;: le trajet, le repas, ce qui vous inquiète, ce qui vous fait rire. L’ordinaire d’aujourd’hui sera l’étonnement de demain. Vous trouverez une trame dans l’article sur la <Link href="/conseils/lettre-a-ses-enfants" className={link}>lettre à ses enfants</Link>.</p>

        <h2>Ne pas l’oublier</h2>
        <p>Notez l’emplacement et la date en trois endroits&nbsp;: le livret de famille, un agenda partagé, le dos d’un cadre. Désignez deux gardiens, de deux générations différentes.</p>

        <h2>Et la mémoire des aînés&nbsp;?</h2>
        <p>Une capsule parle du présent à l’avenir. Le passé, lui, n’attend pas&nbsp;: ce que savent vos parents et grands-parents doit être recueilli maintenant. Profitez du même après-midi pour leur poser quelques <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className={link}>questions</Link>, et pour réfléchir à ce que signifie la <Link href="/conseils/transmission-familiale" className={link}>transmission familiale</Link>.</p>
      </>
    ),
    callToAction: "Que voudriez-vous dire à vos petits-enfants dans vingt ans ?",
    related: [
      { href: "/conseils/boite-a-souvenirs", label: "Composer une boîte à souvenirs" },
      { href: "/conseils/lettre-a-ses-enfants", label: "Écrire une lettre à ses enfants" },
      { href: "/conseils/transmission-familiale", label: "La transmission familiale" },
      { href: "/conseils/cadeau-noel-grands-parents", label: "Cadeau de Noël pour ses grands-parents" },
    ],
  },
  {
    slug: "album-photo-souvenir",
    group: "recueillir",
    title: "Album photo souvenir : trier, légender, raconter",
    description:
      "Faire un album photo souvenir qui se lit : trier des centaines d’images, numériser les photos anciennes, écrire de vraies légendes et choisir l’ordre.",
    datePublished: "2026-12-24",
    intro:
      "Un bel album photo souvenir tient à deux choses : un tri sévère et des légendes qui racontent. Gardez une image par moment, numérisez les originaux, puis écrivez sous chacune ce que la photo ne montre pas : qui tient l’appareil, ce qui s’est passé juste après, pourquoi ce jour a compté.",
    content: (
      <>
        <h2>Trier sans se perdre</h2>
        <p>Étalez les photos sur une table et faites trois tas&nbsp;: indispensable, peut-être, non. N’ouvrez pas les enveloppes une à une en rêvant, vous n’en finiriez pas. Entre dix images d’une même fête, gardez celle où il se passe quelque chose, même si elle est un peu floue.</p>

        <h2>Identifier pendant qu’il est temps</h2>
        <p>Les visages sans nom sont la grande perte des familles. Montrez les images à vos aînés et notez leurs réponses aussitôt, au crayon, au dos de la photo ou sur une feuille numérotée. C’est aussi une excellente entrée en matière pour les <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className={link}>interroger sur leur vie</Link>.</p>

        <h2>Numériser les photos anciennes</h2>
        <p>Une définition de 300 points par pouce convient pour un tirage de même taille. Montez à 600 pour une petite photo que vous voulez agrandir. Nettoyez la vitre, ne forcez jamais un tirage collé, et gardez l’original&nbsp;: la copie ne le remplace pas. La conservation des tirages est expliquée dans l’article sur les <Link href="/conseils/archives-familiales" className={link}>archives familiales</Link>.</p>

        <h2>Écrire une légende qui raconte</h2>
        <p>Comparez&nbsp;:</p>
        <ul>
          <li>«&nbsp;Vacances, 1962.&nbsp;»</li>
          <li>«&nbsp;Été 1962, plage du Trez. La voiture était tombée en panne la veille, et c’est papa, derrière l’appareil, qui nous fait rire.&nbsp;»</li>
        </ul>
        <p>La seconde donne une date, un lieu, une anecdote et une personne invisible. Deux phrases suffisent.</p>

        <h2>Quel ordre choisir&nbsp;?</h2>
        <p>L’ordre des années est le plus simple. Vous pouvez aussi suivre une maison, une table de Noël, une personne à tous les âges. Un album resserré sur un fil se feuillette mieux qu’un inventaire.</p>

        <h2>De l’album au livre</h2>
        <p>Quand les légendes s’allongent, l’image devient l’illustration d’un récit. C’est le moment de penser à la <Link href="/conseils/mise-en-page-livre" className={link}>mise en page d’un livre</Link>, ou de <Link href="/conseils/ecrire-l-histoire-de-sa-famille" className={link}>raconter l’histoire de sa famille</Link> en entier.</p>
      </>
    ),
    callToAction: "Vos photos ont des légendes ? Vous avez déjà le début d’un livre.",
    related: [
      { href: "/conseils/archives-familiales", label: "Classer ses archives familiales" },
      { href: "/conseils/livre-genealogique", label: "Faire un livre généalogique" },
      { href: "/conseils/mise-en-page-livre", label: "La mise en page d’un livre" },
      { href: "/conseils/cadeau-grand-mere", label: "Cadeau pour sa grand-mère" },
    ],
  },
  {
    slug: "archives-familiales",
    group: "recueillir",
    title: "Archives familiales : classer, conserver, transmettre",
    description:
      "Comment classer et conserver ses archives familiales : lettres, photos, livrets, actes. Température, pochettes, numérisation et ce qu’il ne faut jamais faire.",
    datePublished: "2026-12-24",
    image: "/to_not_forget.jpg",
    imageAlt: "Lettres et actes anciens écrits à la plume",
    intro:
      "Pour conserver des archives familiales, rangez-les à plat, dans une pièce habitée, à l’abri de la lumière, dans des pochettes de papier neutre et non de plastique. Classez par personne ou par branche, puis dressez une liste simple : sans elle, vos héritiers ne sauront pas ce qu’ils tiennent.",
    content: (
      <>
        <h2>Commencer par regarder, sans rien jeter</h2>
        <p>Ouvrez tout avant de trier. Une enveloppe vide porte une adresse et un cachet, une liste au dos d’un menu donne des prénoms. Notez d’où vient chaque lot&nbsp;: «&nbsp;tiroir du bureau de tante Jeanne&nbsp;» est déjà une information.</p>

        <h2>Un classement simple</h2>
        <p>Une boîte par personne ou par couple, puis des chemises&nbsp;: état civil, école, travail, guerre, lettres, photos. Ne séparez pas des papiers trouvés ensemble sans le noter. Une feuille en tête de boîte en dit le contenu.</p>

        <h2>Les bonnes conditions</h2>
        <p>Les services d’archives donnent des repères clairs&nbsp;: une température stable d’environ 18 à 21 degrés, une humidité proche de 50&nbsp;%, de l’air et peu de lumière. En pratique, une armoire de chambre fait mieux que la cave ou le grenier. Les moisissures apparaissent au-delà de 65&nbsp;% d’humidité.</p>

        <h2>Ce qui abîme</h2>
        <ul>
          <li>Les pochettes en plastique ordinaire, qui collent aux photos.</li>
          <li>Le ruban adhésif, les étiquettes autocollantes, les élastiques.</li>
          <li>Les trombones et les agrafes, qui rouillent.</li>
          <li>Le stylo à bille au dos d’un tirage&nbsp;: préférez un crayon tendre.</li>
        </ul>
        <p>Utilisez du papier permanent et des boîtes au pH neutre, vendus par les fournisseurs spécialisés.</p>

        <h2>Numériser, pour partager</h2>
        <p>La copie numérique protège de la perte et évite les disputes&nbsp;: chacun reçoit tout. Nommez les fichiers avec une date, un lieu et un nom, et gardez-les en deux endroits. Pour les images, suivez les conseils de l’<Link href="/conseils/album-photo-souvenir" className={link}>album photo souvenir</Link>.</p>

        <h2>Lire une écriture ancienne</h2>
        <p>Repérez d’abord les mots attendus&nbsp;: une date, une formule, un prénom. Ils vous donnent la forme des lettres du scripteur. Recopiez ligne à ligne, laissez un blanc sur ce qui résiste, et revenez le lendemain.</p>

        <h2>Donner une voix aux papiers</h2>
        <p>Des archives bien rangées restent silencieuses si personne ne les raconte. Choisissez une lettre, demandez à un aîné ce qu’elle évoque, et écrivez. L’article <Link href="/conseils/ecrire-l-histoire-de-sa-famille" className={link}>écrire l’histoire de sa famille</Link> propose une méthode pour la suite, et celui sur le <Link href="/conseils/retrouver-parcours-militaire" className={link}>parcours militaire</Link> indique où compléter vos papiers.</p>
        <p>Avant de ranger une photo sans nom, pensez aussi à <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className={link}>interroger vos grands-parents</Link>.</p>
      </>
    ),
    callToAction: "Des lettres, des carnets, et personne pour les lire ?",
    related: [
      { href: "/conseils/album-photo-souvenir", label: "Faire un album photo souvenir" },
      { href: "/conseils/retrouver-parcours-militaire", label: "Retrouver un parcours militaire" },
      { href: "/conseils/livre-genealogique", label: "Faire un livre généalogique" },
      { href: "/conseils/ecrire-l-histoire-de-sa-famille", label: "Écrire l’histoire de sa famille" },
    ],
  },
  {
    slug: "frise-chronologique-de-vie",
    group: "recueillir",
    title: "Faire la frise chronologique de sa vie : la méthode",
    description:
      "Tracer la frise chronologique ou la ligne de vie d’une personne : dates à retenir, repères historiques, présentation et usage pour écrire ses souvenirs.",
    datePublished: "2026-12-24",
    intro:
      "Une frise chronologique de vie, ou ligne de vie, place sur un même axe les événements personnels et l’histoire de l’époque. Tracez une ligne, marquez les décennies, posez d’abord les naissances, les déménagements et les métiers, puis les souvenirs. En une heure, vous obtenez le plan d’un récit.",
    content: (
      <>
        <h2>Le matériel</h2>
        <p>Une longue bande de papier et des feuillets adhésifs valent mieux qu’un logiciel&nbsp;: les souvenirs se déplacent, et une personne âgée peut y participer. Comptez une largeur de main par décennie.</p>

        <h2>Trois lignes superposées</h2>
        <ol>
          <li>En haut, les faits&nbsp;: naissances, mariages, deuils, diplômes, emplois.</li>
          <li>Au milieu, les lieux&nbsp;: chaque adresse, avec ses années.</li>
          <li>En bas, le monde&nbsp;: ce qui se passait dans le pays, les prix, les chansons, les inventions arrivées à la maison.</li>
        </ol>
        <p>Le rapprochement fait surgir des évidences. Vous comprenez pourquoi telle famille a déménagé cette année-là, ou quel âge avait votre mère quand la télévision est entrée au salon.</p>

        <h2>Les lieux avant les dates</h2>
        <p>Beaucoup de gens hésitent sur une année et jamais sur une maison. Partez des adresses&nbsp;: «&nbsp;nous étions rue des Lilas&nbsp;» situe un souvenir plus sûrement qu’un calendrier. Les dates se vérifient ensuite dans le livret de famille et les papiers.</p>

        <h2>Marquer les tournants</h2>
        <p>Entourez cinq ou six moments après lesquels la vie n’a plus été la même. Une rencontre, un départ, une maladie, un concours réussi. Ce sont vos futurs chapitres&nbsp;: l’article sur le <Link href="/conseils/plan-livre-de-vie" className={link}>plan d’un livre de vie</Link> montre comment passer de l’un à l’autre.</p>

        <h2>Laisser des blancs</h2>
        <p>Une période vide est une information. Elle peut signaler des années heureuses, dont il n’y a rien à dire, ou au contraire un silence. Ne forcez pas la réponse, notez la question.</p>

        <h2>À offrir ou à garder</h2>
        <p>Recopiée au propre et illustrée de photos, la frise fait un beau <Link href="/conseils/cadeau-depart-retraite" className={link}>cadeau de départ à la retraite</Link> ou d’anniversaire. Elle sert aussi de support à la conversation&nbsp;: c’est autour d’elle que se posent le mieux les <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className={link}>questions aux grands-parents</Link>.</p>
        <p>Les blancs se comblent parfois dans les papiers&nbsp;: reprenez vos <Link href="/conseils/archives-familiales" className={link}>archives familiales</Link>, un <Link href="/conseils/livre-genealogique" className={link}>livre généalogique</Link> commencé par un cousin, ou les traces d’un <Link href="/conseils/retrouver-parcours-militaire" className={link}>parcours militaire</Link>.</p>
      </>
    ),
    callToAction: "Votre frise est tracée ? Il reste à la raconter.",
    related: [
      { href: "/conseils/plan-livre-de-vie", label: "Le plan d’une autobiographie" },
      { href: "/conseils/comment-ecrire-ses-memoires", label: "Comment écrire ses mémoires" },
      { href: "/conseils/retrouver-parcours-militaire", label: "Retrouver un parcours militaire" },
      { href: "/conseils/questions-a-poser-a-ses-grands-parents", label: "Questions à poser à ses grands-parents" },
    ],
  },
  {
    slug: "livre-genealogique",
    group: "recueillir",
    title: "Livre généalogique : faire vivre son arbre",
    description:
      "Transformer un arbre généalogique en livre : contenu, plan par branche, notices de personnes, sources, photos et impression pour toute la famille.",
    datePublished: "2026-12-24",
    image: "/to_not_forget.jpg",
    imageAlt: "Lettres et actes anciens écrits à la plume",
    intro:
      "Un livre généalogique présente un arbre et donne vie à ceux qui le composent. Limitez-vous à une branche ou à quatre générations, consacrez une notice à chaque couple, ajoutez photos et documents, et séparez toujours ce qui est prouvé de ce que la famille raconte.",
    content: (
      <>
        <h2>Arbre, livre, récit&nbsp;: trois objets distincts</h2>
        <p>L’arbre dit qui descend de qui. Le livre généalogique y ajoute des notices et des images. Le récit de famille raconte une histoire suivie, avec des scènes et des voix. Beaucoup de généalogistes rêvent du troisième et s’arrêtent au premier. Pour le récit, suivez la méthode pour <Link href="/conseils/ecrire-l-histoire-de-sa-famille" className={link}>écrire l’histoire de sa famille</Link>.</p>

        <h2>Choisir son périmètre</h2>
        <p>Un livre qui veut tout contenir n’est jamais imprimé. Trois choix raisonnables&nbsp;:</p>
        <ul>
          <li>vos huit arrière-grands-parents et leur descendance&nbsp;;</li>
          <li>un seul nom, sur un seul village&nbsp;;</li>
          <li>une maison et ceux qui l’ont habitée.</li>
        </ul>

        <h2>La notice d’un ancêtre</h2>
        <p>Une page suffit. L’état civil en tête, puis un paragraphe sur le métier et le lieu, un document reproduit, une anecdote si vous en avez une. Écrivez des phrases plutôt que des abréviations&nbsp;: «&nbsp;il épouse, à vingt-quatre ans, la fille du meunier&nbsp;» se retient mieux qu’un symbole suivi d’une date.</p>

        <h2>Prouvé ou raconté&nbsp;?</h2>
        <p>Les familles aiment leurs légendes&nbsp;: un château perdu, un ancêtre illustre. Gardez-les, elles disent quelque chose des vôtres, mais signalez-les par une formule simple&nbsp;: «&nbsp;la famille raconte que&nbsp;». Indiquez les sources en fin de notice, afin qu’un cousin puisse poursuivre.</p>

        <h2>Les personnes vivantes</h2>
        <p>Pour les contemporains, restez sobre&nbsp;: pas d’adresse, pas de date complète, pas de détail intime sans accord. L’article <Link href="/conseils/parler-de-ses-proches-dans-un-livre" className={link}>parler de ses proches dans un livre</Link> précise les précautions utiles.</p>

        <h2>Mettre en page et imprimer</h2>
        <p>Placez un petit arbre simplifié au début de chaque partie, pour que le lecteur se repère. Réservez un index des noms à la fin. Vous trouverez les repères de format et de prix dans l’article <Link href="/conseils/imprimer-sa-biographie" className={link}>imprimer sa biographie</Link>.</p>

        <h2>Recueillir la parole en même temps</h2>
        <p>Les registres attendront. Les derniers à avoir connu vos arrière-grands-parents, non. Commencez par <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className={link}>interroger les aînés</Link>, et revenez ensuite aux actes.</p>
        <p>Un <Link href="/conseils/album-photo-souvenir" className={link}>album photo légendé</Link> et des <Link href="/conseils/archives-familiales" className={link}>archives bien classées</Link> vous feront gagner un temps précieux.</p>
      </>
    ),
    callToAction: "Derrière les dates de votre arbre, qui étaient-ils ?",
    related: [
      { href: "/conseils/ecrire-l-histoire-de-sa-famille", label: "Écrire l’histoire de sa famille" },
      { href: "/conseils/archives-familiales", label: "Classer ses archives familiales" },
      { href: "/conseils/retrouver-parcours-militaire", label: "Retrouver un parcours militaire" },
      { href: "/conseils/imprimer-sa-biographie", label: "Imprimer sa biographie" },
    ],
  },
  {
    slug: "transmission-familiale",
    group: "recueillir",
    title: "Transmettre ses souvenirs à ses enfants : par où commencer",
    description:
      "Transmettre ses souvenirs et la mémoire familiale : récits, gestes, objets, valeurs. Quatre façons simples de commencer, à table, par lettre ou par un livre.",
    datePublished: "2026-12-24",
    dateModified: "2026-12-31",
    image: "/present_to_offer.jpg",
    imageAlt: "Une femme aux cheveux gris et deux enfants se tiennent la main sur un chemin",
    intro:
      "La transmission familiale ne se limite pas aux biens : elle passe par des récits, des gestes, des mots et des valeurs. Ce qui n’est ni raconté ni écrit disparaît souvent en deux générations. Commencer est simple : une histoire à table, une recette expliquée, une lettre, un livre.",
    content: (
      <>
        <h2>Ce qui se transmet sans que nous y pensions</h2>
        <p>Une façon de plier le linge, une expression, un silence sur tel oncle. Les enfants reçoivent bien plus que ce que nous leur expliquons. Mettre des mots sur cet héritage permet de choisir ce que nous voulons leur laisser, et de comprendre ce que nous avons nous-mêmes reçu.</p>

        <h2>Quatre formes de mémoire familiale</h2>
        <ul>
          <li>Les récits&nbsp;: comment vos parents se sont rencontrés, pourquoi la famille a quitté son village.</li>
          <li>Les gestes&nbsp;: la cuisine, le jardin, un métier, une langue régionale.</li>
          <li>Les objets et les papiers, à condition que leur histoire les accompagne.</li>
          <li>Les valeurs, qui se comprennent mieux par une scène que par une leçon.</li>
        </ul>

        <h2>Pourquoi les aînés se taisent</h2>
        <p>«&nbsp;Cela n’intéresse personne.&nbsp;» Cette phrase cache souvent une attente. D’autres se taisent par pudeur, ou parce que nul ne leur a posé de question. Une curiosité sincère et répétée finit presque toujours par ouvrir la conversation. Les <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className={link}>questions à poser à ses grands-parents</Link> donnent un point d’appui.</p>

        <h2>Commencer petit</h2>
        <ol>
          <li>Racontez une histoire de famille par mois, toujours à table.</li>
          <li>Faites écrire à un enfant le portrait d’un grand-parent.</li>
          <li>Notez une <Link href="/conseils/recettes-de-famille-livre" className={link}>recette de famille</Link> avec celui qui la connaît.</li>
          <li>Écrivez une <Link href="/conseils/lettre-a-ses-enfants" className={link}>lettre</Link>, à remettre maintenant ou plus tard.</li>
        </ol>

        <h2>Transmettre aussi ce qui fut difficile</h2>
        <p>Une famille n’est pas une vitrine. Dire une épreuve avec des mots simples aide souvent les plus jeunes à situer un malaise dont ils percevaient l’existence. Vous restez libre de choisir ce que vous confiez, à qui, et à quel moment.</p>

        <h2>Donner une forme durable</h2>
        <p>La parole s’envole, le papier attend. Un récit écrit traverse les déménagements et touche des lecteurs que vous ne connaîtrez pas. Même un <Link href="/conseils/eloge-funebre" className={link}>hommage lu lors d’une cérémonie</Link> mérite d’être gardé. La page <Link href="/pourquoi-ecrire-ses-memoires" className={link}>pourquoi écrire ses mémoires</Link> développe cette idée, et vous pouvez lire quelques <Link href="/exemple-biographie-familiale" className={link}>exemples de biographies familiales</Link> pour voir ce que cela donne.</p>
      </>
    ),
    callToAction: "Quelle histoire de votre famille ne doit pas se perdre ?",
    related: [
      { href: "/pourquoi-ecrire-ses-memoires", label: "Transmettre son histoire : quatre bonnes raisons d’écrire" },
      { href: "/conseils/lettre-a-ses-enfants", label: "Écrire une lettre à ses enfants" },
      { href: "/conseils/recettes-de-famille-livre", label: "Faire un livre de recettes de famille" },
      { href: "/conseils/ecrire-l-histoire-de-sa-famille", label: "Écrire l’histoire de sa famille" },
    ],
  },
  {
    slug: "recettes-de-famille-livre",
    group: "recueillir",
    title: "Livre de recettes de famille : le faire et le raconter",
    description:
      "Créer un livre de recettes de famille : recueillir les plats auprès des aînés, noter les tours de main, raconter leur histoire, mettre en page et imprimer.",
    datePublished: "2026-12-24",
    intro:
      "Un livre de recettes de famille réunit les plats, les tours de main et les histoires qui vont avec. Cuisinez avec celui ou celle qui sait, pesez ce qui se mesurait à l’œil, notez ses phrases, puis donnez à chaque recette une page de préparation et quelques lignes de souvenir.",
    content: (
      <>
        <h2>Recueillir une recette qui n’a jamais été écrite</h2>
        <p>«&nbsp;Tu mets de la farine jusqu’à ce que ce soit bon.&nbsp;» Voilà la difficulté. Placez-vous à côté de la cuisinière ou du cuisinier avec une balance. Avant chaque ajout, pesez le bol, puis pesez-le de nouveau après. Photographiez la texture aux étapes qui comptent, et essayez la recette seul la semaine suivante.</p>

        <h2>Écouter pendant que les mains travaillent</h2>
        <p>La cuisine est un merveilleux lieu d’entretien. Les regards sont occupés, les souvenirs montent avec les odeurs. Demandez de qui vient le plat, quel jour il se servait, qui n’en voulait pas. Laissez tourner un enregistreur, avec son accord, puis <Link href="/conseils/enregistrer-retranscrire-entretien" className={link}>retranscrivez</Link> les meilleurs passages.</p>

        <h2>La page type</h2>
        <ul>
          <li>Le nom que la famille donne au plat, même s’il est faux.</li>
          <li>Qui le faisait, et pour quelle occasion.</li>
          <li>Les ingrédients, puis les étapes, en phrases courtes.</li>
          <li>Le secret&nbsp;: le geste que nul livre n’indique.</li>
          <li>Un souvenir de cinq lignes, dans les mots de la personne.</li>
        </ul>

        <h2>Organiser l’ensemble</h2>
        <p>Le classement habituel, des entrées aux desserts, est pratique. Un classement par personne ou par fête est plus vivant&nbsp;: les dimanches de mamie, les vendanges, le réveillon. Gardez une trentaine de recettes, celles qui se font vraiment.</p>

        <h2>Faire participer toute la famille</h2>
        <p>Demandez une recette à chaque foyer, avec une photo de la table plutôt que du plat. Fixez une date limite et une longueur. Une seule personne harmonise les textes.</p>

        <h2>Les cahiers anciens</h2>
        <p>Si vous possédez un vieux cahier de recettes, reproduisez-en quelques pages telles quelles&nbsp;: l’écriture, les taches et les ratures font partie de l’histoire. Protégez l’original comme une <Link href="/conseils/archives-familiales" className={link}>archive de famille</Link>.</p>

        <h2>Imprimer</h2>
        <p>Choisissez une reliure qui reste ouverte sur le plan de travail et un papier qui supporte d’être essuyé. Les choix de <Link href="/conseils/mise-en-page-livre" className={link}>mise en page</Link> sont les mêmes que pour tout livre, avec une exigence de plus&nbsp;: la recette doit tenir sur une double page.</p>
        <p>Pour prolonger la conversation au-delà de la cuisine, gardez sous la main ces <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className={link}>questions à poser à ses grands-parents</Link>.</p>
      </>
    ),
    callToAction: "Et si les recettes n’étaient que le premier chapitre ?",
    related: [
      { href: "/conseils/transmission-familiale", label: "La transmission familiale" },
      { href: "/conseils/album-photo-souvenir", label: "Faire un album photo souvenir" },
      { href: "/conseils/cadeau-grand-mere", label: "Cadeau pour sa grand-mère" },
      { href: "/conseils/mise-en-page-livre", label: "La mise en page d’un livre" },
    ],
  },
  {
    slug: "retrouver-parcours-militaire",
    group: "recueillir",
    title: "Retrouver le parcours militaire de son grand-père",
    description:
      "Comment retrouver le parcours militaire d’un grand-père ou d’un père : registres matricules, Mémoire des hommes, archives de Pau, et comment en faire un récit.",
    datePublished: "2026-12-24",
    image: "/to_not_forget.jpg",
    imageAlt: "Lettres et actes anciens écrits à la plume",
    intro:
      "Pour retrouver le parcours militaire d’un grand-père, réunissez d’abord les papiers de famille, puis cherchez sa fiche matricule aux archives du département où il a été recensé. Pour les périodes récentes, la demande s’adresse au centre des archives du personnel militaire, à Pau.",
    content: (
      <>
        <h2>Ce qu’il faut savoir avant de chercher</h2>
        <p>Notez son nom complet, sa date et son lieu de naissance, et le département où il habitait à vingt ans&nbsp;: c’est là qu’il a été recensé. Sa classe correspond en principe à l’année de ses vingt ans. Regardez aussi dans les tiroirs&nbsp;: livret militaire, carte de combattant, citation, photo d’uniforme avec un numéro au col.</p>

        <h2>La fiche matricule</h2>
        <p>C’est la pièce maîtresse. Elle résume l’état civil, la description physique, le métier, les affectations, les campagnes, les blessures et les décorations. Beaucoup de registres anciens sont numérisés sur le site des archives départementales&nbsp;; le portail <a href="https://francearchives.gouv.fr/" className={link}>FranceArchives</a> indique lesquels.</p>

        <h2>Les ressources du ministère des Armées</h2>
        <p>Le site <a href="https://www.memoiredeshommes.defense.gouv.fr/" className={link}>Mémoire des hommes</a> donne accès gratuitement à des bases de noms et à des documents numérisés, dont des journaux d’unités. Vous y lisez parfois, jour après jour, ce que vivait le régiment d’un ancêtre.</p>
        <p>Pour un militaire du XXe siècle dont le dossier n’est pas en ligne, le Service historique de la Défense conserve des archives de personnel à Pau. Une <a href="https://demarche.numerique.gouv.fr/commencer/demande-aupres-du-centre-des-archives-de-pau" className={link}>demande en ligne</a> est possible. Les délais et les règles de communication varient selon les périodes&nbsp;: vérifiez-les avant de compter sur une date.</p>

        <h2>Lire entre les lignes</h2>
        <p>Une fiche dit «&nbsp;évacué malade&nbsp;» et rien de plus. Croisez-la avec le journal de l’unité, une carte, les lettres. Reportez le tout sur une <Link href="/conseils/frise-chronologique-de-vie" className={link}>frise chronologique</Link>&nbsp;: les trous et les coïncidences y sautent aux yeux.</p>

        <h2>Interroger ceux qui l’ont connu</h2>
        <p>Les archives ne disent pas ce qu’il racontait, ni ce qu’il taisait. Demandez à ses enfants quels mots il employait, quel jour de l’année il devenait sombre, avec qui il correspondait encore. Procédez avec tact&nbsp;: certains silences étaient une promesse.</p>

        <h2>En faire un récit</h2>
        <p>Évitez de réécrire l’histoire de la guerre. Racontez un homme&nbsp;: le départ, le froid, l’ami, le retour. Distinguez ce que prouvent les papiers de ce que dit la famille. L’article <Link href="/conseils/ecrire-l-histoire-de-sa-famille" className={link}>écrire l’histoire de sa famille</Link> vous aidera à composer ce chapitre.</p>
        <p>Si votre grand-père est encore là, préparez l’échange avec ces <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className={link}>questions à poser à ses grands-parents</Link>, qui commencent par des sujets plus légers.</p>
      </>
    ),
    callToAction: "Vous tenez les dates ? Donnons-leur un visage.",
    related: [
      { href: "/conseils/archives-familiales", label: "Classer ses archives familiales" },
      { href: "/conseils/ecrire-l-histoire-de-sa-famille", label: "Écrire l’histoire de sa famille" },
      { href: "/conseils/livre-genealogique", label: "Faire un livre généalogique" },
      { href: "/conseils/frise-chronologique-de-vie", label: "Faire la frise chronologique d’une vie" },
    ],
  },
  {
    slug: "lettre-a-ses-enfants",
    group: "recueillir",
    title: "Écrire une lettre à ses enfants : trame et exemples",
    description:
      "Écrire une lettre à sa fille, à son fils, à sa mère ou à son père : par où commencer, quoi dire, trame en cinq temps et exemples de premières phrases.",
    datePublished: "2026-12-24",
    image: "/hero.jpg",
    imageAlt: "Une main écrit au stylo plume",
    intro:
      "Pour écrire une lettre à ses enfants, partez d’un souvenir précis, dites ce que vous avez aimé et appris auprès d’eux, puis terminez par un souhait plutôt que par un conseil. Une page sincère suffit. La même trame convient pour écrire à sa mère, à son père ou à un grand-parent.",
    content: (
      <>
        <h2>Une trame en cinq temps</h2>
        <ol>
          <li>Le moment&nbsp;: où êtes-vous, pourquoi écrivez-vous aujourd’hui&nbsp;?</li>
          <li>Un souvenir&nbsp;: une seule scène, avec ses détails.</li>
          <li>Ce qu’elle révèle&nbsp;: ce que vous avez compris de votre enfant ce jour-là.</li>
          <li>Ce que vous voulez lui dire et que vous n’avez jamais dit.</li>
          <li>Un souhait, sans condition.</li>
        </ol>

        <h2>Des premières phrases pour se lancer</h2>
        <ul>
          <li>«&nbsp;Tu dormais encore quand j’ai commencé cette lettre.&nbsp;»</li>
          <li>«&nbsp;Il y a une histoire que je ne t’ai jamais racontée.&nbsp;»</li>
          <li>«&nbsp;Je me souviens du jour où tu as refusé de me donner la main.&nbsp;»</li>
          <li>«&nbsp;Maman, j’ai aujourd’hui l’âge que tu avais quand je suis né.&nbsp;»</li>
        </ul>
        <p>Ces phrases ne sont pas des modèles à recopier, mais des portes. La vôtre viendra dès que vous aurez choisi le souvenir.</p>

        <h2>Lettre à sa fille, lettre à son fils</h2>
        <p>Résistez aux généralités sur les filles et les garçons. Écrivez à cette personne-là&nbsp;: sa manière d’entrer dans une pièce, sa colère de ses huit ans, ce qu’elle ou il vous a appris. Une lettre pour un mariage, une naissance ou un départ gagne à parler peu de l’événement et beaucoup de celui qui le vit.</p>

        <h2>Lettre à sa mère ou à son père</h2>
        <p>Le remerciement y a sa place, la nuance aussi. Vous pouvez dire votre gratitude sans prétendre que tout fut simple. Si votre parent n’est plus là, la lettre garde son sens&nbsp;: beaucoup trouvent un apaisement à l’écrire, sans autre destinataire qu’eux-mêmes. Vous trouverez des exemples dans l’article <Link href="/conseils/lettre-a-ma-mere-a-mon-pere" className={link}>lettre à ma mère, à mon père</Link>. Pour une cérémonie, voyez plutôt comment <Link href="/conseils/eloge-funebre" className={link}>écrire un éloge funèbre</Link>.</p>

        <h2>Les maladresses à éviter</h2>
        <p>La liste de recommandations, le reproche glissé entre deux compliments, la comparaison avec un frère ou une sœur. Laissez reposer la lettre une nuit, puis relisez-la en vous mettant à la place de celui qui l’ouvrira seul, un soir.</p>

        <h2>À la main ou à l’écran&nbsp;?</h2>
        <p>La main, si elle reste lisible&nbsp;: votre écriture fait partie du message. Gardez une copie avec vos papiers, ou glissez la lettre dans une <Link href="/conseils/capsule-temporelle-famille" className={link}>capsule temporelle</Link>. Et si une page ne suffit plus, c’est peut-être que vous commencez vos <Link href="/conseils/comment-ecrire-ses-memoires" className={link}>mémoires</Link>.</p>
        <p>Vous écrivez à un aîné&nbsp;? Quelques <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className={link}>questions à poser à ses grands-parents</Link>, glissées à la fin de la lettre, l’inviteront à vous répondre. Vos lettres rejoindront ensuite les <Link href="/conseils/archives-familiales" className={link}>archives familiales</Link>.</p>
      </>
    ),
    callToAction: "Une lettre en appelle souvent une autre, puis un livre.",
    related: [
      { href: "/conseils/transmission-familiale", label: "La transmission familiale" },
      { href: "/conseils/capsule-temporelle-famille", label: "Préparer une capsule temporelle" },
      { href: "/conseils/ecrire-un-temoignage", label: "Écrire un témoignage" },
      { href: "/pourquoi-ecrire-ses-memoires", label: "Transmettre son histoire : quatre bonnes raisons d’écrire" },
    ],
  },
  {
    slug: "atelier-reminiscence",
    group: "recueillir",
    title: "Atelier réminiscence en EHPAD : thèmes et déroulement",
    description:
      "Animer un atelier réminiscence avec des personnes âgées : définition, supports, thèmes, déroulement d’une séance, précautions et traces à garder pour les familles.",
    datePublished: "2026-12-24",
    intro:
      "Un atelier de réminiscence invite un petit groupe de personnes âgées à évoquer des souvenirs à partir d’objets, de photos ou de musiques. Choisissez un thème simple, un ou deux supports, et laissez chacun parler ou se taire : le but est le plaisir de l’échange, non l’exactitude de la mémoire.",
    content: (
      <>
        <h2>D’où vient cette pratique&nbsp;?</h2>
        <p>Le psychiatre américain Robert Butler a défendu dès 1963 l’intérêt du retour sur sa vie chez les personnes âgées. La réminiscence figure aujourd’hui parmi les approches non médicamenteuses proposées aux personnes malades et à leurs aidants&nbsp;; la <a href="https://www.fondation-mederic-alzheimer.org/" className={link}>Fondation Médéric Alzheimer</a> lui consacre une fiche pratique. À visée thérapeutique, elle relève de professionnels formés. En famille ou en animation, elle reste une conversation bien préparée.</p>

        <h2>Des thèmes qui parlent à tous</h2>
        <ul>
          <li>L’école&nbsp;: l’encre, le tablier, la récréation.</li>
          <li>Le travail&nbsp;: le premier jour, la première paie.</li>
          <li>La cuisine&nbsp;: les odeurs, le pain, les conserves.</li>
          <li>Les bals, les chansons, le cinéma du samedi.</li>
          <li>Les saisons&nbsp;: les moissons, les vendanges, la neige.</li>
          <li>Les Noëls d’enfance, à évoquer en décembre.</li>
        </ul>

        <h2>Le déroulement d’une séance</h2>
        <ol>
          <li>Accueillez chacun par son nom et annoncez le thème.</li>
          <li>Faites circuler un objet, sans commentaire, et laissez-le agir.</li>
          <li>Posez une question ouverte, puis une autre, plus précise.</li>
          <li>Donnez la parole sans l’imposer, et reformulez ce qui a été dit.</li>
          <li>Terminez par un moment léger&nbsp;: une chanson, un goûter.</li>
        </ol>
        <p>Un groupe restreint et une durée modérée évitent la fatigue.</p>

        <h2>Les précautions</h2>
        <p>Ne corrigez pas une date, ne contredisez pas un récit. Un souvenir peut faire pleurer&nbsp;: accueillez l’émotion, proposez une pause, et signalez-la à l’équipe si elle persiste. Renseignez-vous à l’avance sur les deuils et les épreuves de chacun.</p>

        <h2>À la maison, avec un parent</h2>
        <p>La même démarche convient en tête-à-tête. Une <Link href="/conseils/boite-a-souvenirs" className={link}>boîte à souvenirs</Link> et dix minutes suffisent. Les <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className={link}>questions à poser à ses grands-parents</Link> fournissent des amorces.</p>

        <h2>Garder une trace</h2>
        <p>Avec l’accord des personnes, notez une phrase de chacun et remettez-la à la famille. Elle y découvrira souvent un épisode inconnu. Si une histoire demande à être développée, un entretien individuel prendra le relais&nbsp;; vous pourrez l’<Link href="/conseils/enregistrer-retranscrire-entretien" className={link}>enregistrer et le retranscrire</Link>.</p>
      </>
    ),
    callToAction: "Une histoire entendue en atelier mérite d’être gardée ?",
    related: [
      { href: "/conseils/boite-a-souvenirs", label: "Composer une boîte à souvenirs" },
      { href: "/conseils/cadeau-personne-agee", label: "Cadeau pour une personne âgée" },
      { href: "/conseils/enregistrer-retranscrire-entretien", label: "Retranscrire un entretien audio" },
      { href: "/conseils/questions-a-poser-a-ses-grands-parents", label: "Questions à poser à ses grands-parents" },
    ],
  },
  {
    slug: "lettre-a-ma-mere-a-mon-pere",
    group: "recueillir",
    title: "Lettre à ma mère, à mon père : 5 exemples pour l’écrire",
    description:
      "Écrire une lettre à sa mère ou à son père, pour un anniversaire, pour dire merci, pour renouer ou après un décès : cinq exemples et une trame simple.",
    datePublished: "2026-12-31",
    image: "/to_not_forget.jpg",
    imageAlt: "Lettres et actes anciens écrits à la plume",
    intro:
      "Pour écrire à sa mère ou à son père, commencez par un souvenir que vous seul pouvez raconter. Dites ensuite ce que vous en gardez, puis ce que vous souhaitez pour la suite. Voici cinq lettres courtes, à adapter à votre histoire.",
    content: (
      <>
        <h2>Lettre à ma mère, pour dire merci</h2>
        <blockquote>
          <p>Maman, je viens de recoudre un bouton, et j’ai tiré la langue comme toi. J’ai ri tout haut, dans ma cuisine. Je ne t’ai jamais remerciée pour les choses minuscules&nbsp;: les cahiers recouverts, les trajets sous la pluie, les soupes que je n’aimais pas. Alors voilà. Merci pour tout ce que j’ai mis si longtemps à voir.</p>
        </blockquote>

        <h2>Lettre à mon père, pour son anniversaire</h2>
        <blockquote>
          <p>Papa, tu vas dire qu’il ne fallait rien t’offrir. C’est donc une lettre. Je voulais te raconter le jour où tu m’as laissé conduire dans le champ. Tu avais très peur, et tu regardais par la fenêtre en sifflotant. C’est ce jour-là que j’ai compris ce qu’est la confiance. Bon anniversaire. Raconte-moi, toi, ton premier volant.</p>
        </blockquote>

        <h2>Lettre à ma mère, pour renouer</h2>
        <blockquote>
          <p>Maman, cela fait longtemps. Je ne reviens pas sur ce qui s’est dit&nbsp;; nous avons chacune et chacun notre version. Je t’écris parce que j’ai entendu ta chanson à la radio et que je n’ai pas éteint. Si tu le veux, je t’appelle dimanche. Si tu préfères écrire, j’attendrai.</p>
        </blockquote>

        <h2>Lettre à mon père, que je n’ai jamais su lui dire</h2>
        <blockquote>
          <p>Papa, chez nous, ces choses-là ne se disaient pas. Je les écris. J’ai été fier de toi bien plus souvent que tu ne l’as cru. Je t’ai vu perdre ton travail et te lever quand même. Je t’ai vu demander pardon à maman. J’essaie de faire comme toi.</p>
        </blockquote>

        <h2>Lettre à ma mère décédée</h2>
        <blockquote>
          <p>Maman, je t’écris sans adresse. Les enfants vont bien. L’aînée a ton menton et ton caractère. J’ai gardé ton manteau&nbsp;; je ne le porte pas, je le salue. Je voulais te dire que nous avons ri hier, tous ensemble, pour la première fois. J’ai pensé que tu aimerais le savoir.</p>
        </blockquote>
        <p>Pour un texte destiné à être lu devant d’autres, voyez l’<Link href="/conseils/texte-hommage-mere" className={link}>hommage à sa mère</Link> ou l’<Link href="/conseils/texte-hommage-pere" className={link}>hommage à son père</Link>.</p>

        <h2>La trame, en quatre temps</h2>
        <ol>
          <li><strong>L’occasion</strong>&nbsp;: pourquoi écrivez-vous aujourd’hui&nbsp;?</li>
          <li><strong>Le souvenir</strong>&nbsp;: une scène, une seule.</li>
          <li><strong>Ce qu’il vous a laissé</strong>&nbsp;: un geste, une force, une question.</li>
          <li><strong>L’ouverture</strong>&nbsp;: une invitation, un vœu ou une question à laquelle répondre.</li>
        </ol>

        <h2>Ce qu’il vaut mieux éviter</h2>
        <ul>
          <li>Le reproche caché dans un compliment.</li>
          <li>Les formules toutes faites, que votre parent ne reconnaîtrait pas.</li>
          <li>La lettre écrite sous le coup de la colère. Attendez une nuit.</li>
        </ul>

        <h2>Et s’il ou elle répondait&nbsp;?</h2>
        <p>Terminez par une question simple&nbsp;: «&nbsp;Comment était ta chambre d’enfant&nbsp;?&nbsp;» Beaucoup de parents répondent plus volontiers par écrit que de vive voix. Vous trouverez d’autres idées dans les <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className={link}>questions à poser à ses parents et grands-parents</Link>. Et si vous écrivez dans l’autre sens, voici la <Link href="/conseils/lettre-a-ses-enfants" className={link}>lettre à ses enfants</Link>.</p>
      </>
    ),
    callToAction: "Une réponse à votre lettre ? Ce pourrait être le premier chapitre.",
    related: [
      { href: "/conseils/lettre-a-ses-enfants", label: "Écrire une lettre à ses enfants" },
      { href: "/conseils/questions-a-poser-a-ses-grands-parents", label: "Questions à poser à ses grands-parents" },
      { href: "/conseils/cadeau-fete-des-meres", label: "Cadeau de fête des mères" },
      { href: "/conseils/cadeau-fete-des-peres", label: "Cadeau de fête des pères" },
      { href: "/offrir-une-biographie", label: "Offrir une biographie à ses parents" },
    ],
  },
];
