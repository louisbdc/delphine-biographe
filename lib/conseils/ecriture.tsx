import Link from "next/link";
import type { Article } from "@/lib/articles";

const link = "text-navy-dark underline decoration-navy/40 underline-offset-4 hover:text-ink";

export const ecriture: Article[] = [
  {
    slug: "commencer-une-autobiographie",
    group: "ecrire",
    title: "Comment commencer une autobiographie ? 6 débuts possibles",
    description:
      "Comment commencer une autobiographie ou un livre sur sa vie : six façons d’ouvrir le récit, des exemples de première phrase et les débuts à éviter.",
    datePublished: "2026-12-24",
    image: "/hero.jpg",
    imageAlt: "Une main écrit au stylo plume",
    intro:
      "Pour commencer une autobiographie, évitez « je suis né le » et ouvrez sur une scène : un lieu, un geste, une voix. Le lecteur s’attache à un moment avant de s’intéresser à une chronologie. Écrivez ce début sans le soigner, vous le choisirez vraiment une fois le livre terminé.",
    content: (
      <>
        <h2>Six façons d’ouvrir le récit</h2>
        <ol>
          <li>Le plus ancien souvenir, même s’il tient en une image.</li>
          <li>Un tournant&nbsp;: le jour où tout a changé, avant de revenir en arrière.</li>
          <li>Un lieu&nbsp;: une maison décrite pièce par pièce.</li>
          <li>Un objet que vous avez gardé, et la raison de ce choix.</li>
          <li>Une phrase entendue cent fois dans votre famille.</li>
          <li>Le présent&nbsp;: pourquoi vous écrivez, aujourd’hui, à cette table.</li>
        </ol>

        <h2>Des exemples de première phrase</h2>
        <ul>
          <li>«&nbsp;La clé était toujours sous le troisième pot.&nbsp;»</li>
          <li>«&nbsp;Ma mère ne chantait que le lundi, jour de lessive.&nbsp;»</li>
          <li>«&nbsp;J’ai quitté mon pays avec une valise qui ne fermait pas.&nbsp;»</li>
          <li>«&nbsp;Personne ne m’a jamais dit pourquoi nous étions partis.&nbsp;»</li>
        </ul>
        <p>Chacune pose une question que le lecteur veut voir résolue. Voilà le secret d’un bon début&nbsp;: il donne moins de réponses que d’envies.</p>

        <h2>Les débuts qui découragent</h2>
        <p>La généalogie complète en ouverture perd le lecteur avant la page trois. Les excuses aussi&nbsp;: «&nbsp;je ne suis pas écrivain&nbsp;» n’apporte rien, et le texte prouvera le contraire. Quant à la longue réflexion sur le temps qui passe, gardez-la pour la fin, si elle s’impose encore.</p>

        <h2>Écrire le début en dernier</h2>
        <p>Beaucoup d’auteurs bloquent parce qu’ils cherchent la phrase parfaite. Commencez par la scène la plus facile, où qu’elle se situe. Quand vingt pages existent, relisez-les&nbsp;: le véritable début s’y trouve souvent, au milieu d’un chapitre.</p>

        <h2>Et ensuite&nbsp;?</h2>
        <p>Une ouverture réussie appelle un ordre. Dressez le <Link href="/conseils/plan-livre-de-vie" className={link}>plan de votre livre</Link>, puis avancez scène par scène, comme l’explique la méthode pour <Link href="/conseils/comment-ecrire-ses-memoires" className={link}>écrire ses mémoires</Link>.</p>

        <h2>Un exercice de dix minutes</h2>
        <p>Fermez les yeux et revenez dans la cuisine de votre enfance. Qui s’y trouve&nbsp;? Qu’entendez-vous&nbsp;? Écrivez sans vous arrêter, au présent. Vous venez de commencer.</p>
        <p>Ces premières lignes parlent souvent de l’enfance&nbsp;: voici comment <Link href="/conseils/ecrire-souvenirs-d-enfance" className={link}>écrire ses souvenirs d’enfance</Link>. Gardez le choix du <Link href="/conseils/titre-autobiographie" className={link}>titre</Link> pour plus tard.</p>
      </>
    ),
    callToAction: "Racontez-moi la première scène, je vous dirai où commence le livre.",
    related: [
      { href: "/conseils/raconter-son-histoire-personnelle", label: "Raconter son histoire personnelle : 5 exemples" },
      { href: "/conseils/comment-ecrire-ses-memoires", label: "Comment écrire ses mémoires" },
      { href: "/conseils/plan-livre-de-vie", label: "Le plan d’une autobiographie" },
      { href: "/conseils/titre-autobiographie", label: "Trouver le titre d’une autobiographie" },
      { href: "/conseils/ecrire-souvenirs-d-enfance", label: "Écrire ses souvenirs d’enfance" },
    ],
  },
  {
    slug: "titre-autobiographie",
    group: "ecrire",
    title: "Trouver le titre de son autobiographie : méthode",
    description:
      "Comment trouver le titre d’une autobiographie ou d’un livre sur sa vie : cinq pistes, des exemples de formes, les pièges et le bon moment pour décider.",
    datePublished: "2026-12-24",
    intro:
      "Un bon titre d’autobiographie évoque une vie sans la résumer. Cherchez-le dans votre propre texte : une expression familiale, un lieu, un objet, une phrase d’un proche. Notez vingt propositions, laissez-les reposer, et ne tranchez qu’une fois le livre écrit.",
    content: (
      <>
        <h2>Cinq pistes pour chercher</h2>
        <ol>
          <li>Le mot de famille&nbsp;: une expression que seuls les vôtres comprennent.</li>
          <li>Le lieu&nbsp;: une rue, une ferme, un port, un numéro de porte.</li>
          <li>L’objet&nbsp;: une valise, un tablier, une montre arrêtée.</li>
          <li>Le mouvement&nbsp;: partir, revenir, tenir, recommencer.</li>
          <li>La phrase&nbsp;: une parole de votre mère, le refrain d’une chanson ancienne.</li>
        </ol>

        <h2>Des formes qui fonctionnent</h2>
        <ul>
          <li>Un nom et un complément&nbsp;: «&nbsp;La Maison du passeur&nbsp;».</li>
          <li>Une phrase courte&nbsp;: «&nbsp;Nous partions avant l’aube&nbsp;».</li>
          <li>Un contraste&nbsp;: «&nbsp;Un hiver sans neige&nbsp;».</li>
          <li>Un titre et un sous-titre&nbsp;: le premier rêve, le second informe. «&nbsp;La Clé sous le pot, souvenirs d’une enfance bretonne&nbsp;».</li>
        </ul>
        <p>Pour un livre destiné à la famille, le sous-titre est précieux&nbsp;: dans cinquante ans, un descendant saura aussitôt de qui il s’agit.</p>

        <h2>Les pièges</h2>
        <p>«&nbsp;Ma vie&nbsp;», «&nbsp;Mémoires&nbsp;» ou «&nbsp;Souvenirs&nbsp;» conviennent à tout le monde, donc à personne. Un jeu de mots amuse un jour et lasse ensuite. Un titre trop solennel intimide. Vérifiez enfin, par une simple recherche, que votre titre n’est pas déjà celui d’un livre connu.</p>

        <h2>L’épreuve de la voix haute</h2>
        <p>Dites&nbsp;: «&nbsp;J’ai lu le livre de ma grand-mère, il s’appelle…&nbsp;» Si la phrase sonne juste, vous approchez. Demandez aussi à deux proches ce qu’ils imaginent en l’entendant.</p>

        <h2>Le bon moment pour décider</h2>
        <p>Un titre provisoire aide à travailler, sans vous engager. Le titre définitif apparaît souvent à la relecture, dans une ligne écrite sans y penser. Dans mes biographies, le choix du titre revient à la personne qui raconte, au moment de préparer le livre imprimé.</p>

        <h2>Le titre et la couverture</h2>
        <p>Pensez aux deux ensemble. Une photo parlante supporte un titre discret&nbsp;; une couverture nue demande un titre fort. L’article sur la <Link href="/conseils/mise-en-page-livre" className={link}>mise en page d’un livre</Link> détaille ces choix, et vous verrez dans ces <Link href="/exemple-biographie-familiale" className={link}>exemples de biographies</Link> comment un simple titre de chapitre donne le ton.</p>
        <p>Vous n’avez pas encore commencé&nbsp;? Reprenez la méthode pour <Link href="/conseils/comment-ecrire-ses-memoires" className={link}>écrire ses mémoires</Link>, cherchez <Link href="/conseils/commencer-une-autobiographie" className={link}>comment ouvrir le récit</Link>, puis établissez le <Link href="/conseils/plan-livre-de-vie" className={link}>plan</Link>. Le titre naîtra en chemin.</p>
      </>
    ),
    callToAction: "Le titre viendra. Commençons par l’histoire.",
    related: [
      { href: "/conseils/commencer-une-autobiographie", label: "Comment commencer une autobiographie" },
      { href: "/conseils/plan-livre-de-vie", label: "Le plan d’une autobiographie" },
      { href: "/conseils/imprimer-sa-biographie", label: "Imprimer sa biographie" },
      { href: "/conseils/mise-en-page-livre", label: "La mise en page d’un livre" },
    ],
  },
  {
    slug: "plan-livre-de-vie",
    group: "ecrire",
    title: "Plan d’une autobiographie : 4 structures pour sa vie",
    description:
      "Quel plan choisir pour une autobiographie ou un livre sur sa vie ? Quatre structures comparées, un exemple de sommaire et une méthode pour répartir ses souvenirs.",
    datePublished: "2026-12-24",
    intro:
      "Le plan d’une autobiographie peut suivre les années, les lieux, les thèmes ou les personnes. L’ordre chronologique reste le plus sûr pour un premier livre. Choisissez une dizaine de chapitres, donnez un titre provisoire à chacun, et répartissez vos souvenirs avant de rédiger.",
    content: (
      <>
        <h2>Quatre structures possibles</h2>
        <ul>
          <li>Par périodes&nbsp;: enfance, jeunesse, travail, famille, aujourd’hui. Claire et rassurante.</li>
          <li>Par lieux&nbsp;: une maison par chapitre. Idéale pour une vie de déménagements.</li>
          <li>Par thèmes&nbsp;: le métier, l’amour, la foi, la mer. Souple, mais expose aux répétitions.</li>
          <li>Par personnes&nbsp;: un portrait par chapitre. Très belle forme pour une histoire de famille.</li>
        </ul>

        <h2>Exemple de sommaire</h2>
        <ol>
          <li>La cuisine de la rue des Tanneurs</li>
          <li>L’école, et ce que j’y ai appris sans le vouloir</li>
          <li>L’année où papa n’est pas revenu</li>
          <li>Premier salaire</li>
          <li>Jeanne</li>
          <li>Quatre enfants, trois villes</li>
          <li>L’atelier</li>
          <li>Ce que je sais aujourd’hui</li>
        </ol>
        <p>Des titres concrets aident à écrire&nbsp;: ils disent quoi raconter, là où «&nbsp;Adolescence&nbsp;» laisse la page vide.</p>

        <h2>Répartir ses souvenirs</h2>
        <p>Écrivez chaque souvenir sur une fiche, en trois mots. Étalez-les, groupez-les, donnez un nom à chaque tas. Un tas trop gros se coupe en deux&nbsp;; une fiche isolée rejoint un voisin ou attend. Une <Link href="/conseils/frise-chronologique-de-vie" className={link}>frise chronologique</Link> règle les questions de dates.</p>

        <h2>Quelle longueur&nbsp;?</h2>
        <p>Un chapitre se lit d’une traite. S’il contient deux scènes fortes et un passage qui les relie, il est complet. Ne cherchez pas l’égalité&nbsp;: certaines années tiennent en une ligne, une matinée peut remplir dix pages.</p>

        <h2>Un fil pour tenir l’ensemble</h2>
        <p>Demandez-vous quelle question traverse votre vie. Trouver sa place, partir et revenir, tenir une promesse. Vous n’aurez pas à l’écrire&nbsp;: elle vous aidera à choisir ce qui reste et ce qui s’en va.</p>

        <h2>Un plan n’est pas un contrat</h2>
        <p>Il changera, et c’est bon signe. Commencez par le chapitre qui vous attire, sans suivre l’ordre. Pour la suite du travail, voyez <Link href="/conseils/comment-ecrire-ses-memoires" className={link}>comment écrire ses mémoires</Link> et ces idées pour <Link href="/conseils/commencer-une-autobiographie" className={link}>commencer une autobiographie</Link>.</p>
        <p>Les premiers chapitres réclament des <Link href="/conseils/ecrire-souvenirs-d-enfance" className={link}>souvenirs d’enfance</Link>, et le sommaire vous soufflera peut-être le <Link href="/conseils/titre-autobiographie" className={link}>titre</Link>.</p>
      </>
    ),
    callToAction: "Des souvenirs en désordre ? C’est le point de départ habituel.",
    related: [
      { href: "/conseils/comment-ecrire-ses-memoires", label: "Comment écrire ses mémoires" },
      { href: "/conseils/frise-chronologique-de-vie", label: "Faire la frise chronologique d’une vie" },
      { href: "/conseils/commencer-une-autobiographie", label: "Comment commencer une autobiographie" },
      { href: "/conseils/ecrire-souvenirs-d-enfance", label: "Écrire ses souvenirs d’enfance" },
    ],
  },
  {
    slug: "ecrire-souvenirs-d-enfance",
    group: "ecrire",
    title: "Écrire ses souvenirs d’enfance : les faire revenir",
    description:
      "Comment écrire ses souvenirs d’enfance : réveiller la mémoire par les sens, choisir le point de vue, raconter une scène et accepter les incertitudes.",
    datePublished: "2026-12-24",
    image: "/sea.jpg",
    imageAlt: "Le mot « souvenirs » tracé dans le sable, au bord de l’eau",
    intro:
      "Pour écrire ses souvenirs d’enfance, commencez par les sens : une odeur, un bruit, la lumière d’une pièce. Un détail en ramène un autre. Racontez ensuite une seule scène à la fois, à hauteur d’enfant, et dites franchement ce dont vous n’êtes pas certain.",
    content: (
      <>
        <h2>Réveiller la mémoire</h2>
        <ul>
          <li>Dessinez le plan de la maison, puis visitez-la pièce par pièce.</li>
          <li>Refaites en pensée le chemin de l’école.</li>
          <li>Écoutez une chanson de l’époque, cuisinez un plat oublié.</li>
          <li>Regardez une photo et cherchez ce qui se trouve hors du cadre.</li>
          <li>Appelez un frère, une sœur, un camarade, et comparez.</li>
        </ul>
        <p>Gardez un carnet à portée de main&nbsp;: les souvenirs reviennent rarement à l’heure prévue.</p>

        <h2>Raconter une scène, non une habitude</h2>
        <p>«&nbsp;Le dimanche, nous allions chez ma grand-mère&nbsp;» pose un décor. «&nbsp;Ce dimanche-là, ma grand-mère n’avait pas mis la table&nbsp;» commence une histoire. Partez de l’habitude, puis cherchez le jour où elle s’est rompue.</p>

        <h2>À hauteur d’enfant ou d’adulte&nbsp;?</h2>
        <p>Les deux regards sont possibles. L’enfant voit des chaussures sous une table et ne comprend pas les larmes. L’adulte, lui, sait. Vous pouvez raconter la scène avec les yeux de l’enfant, puis ajouter une phrase de l’adulte. Évitez seulement de prêter à l’enfant des pensées de grande personne.</p>

        <h2>Et si je me trompe&nbsp;?</h2>
        <p>La mémoire recompose, c’est sa nature. Écrivez «&nbsp;je crois&nbsp;», «&nbsp;il me semble&nbsp;», «&nbsp;ma sœur assure que&nbsp;». Ces précautions n’affaiblissent pas le texte, elles le rendent honnête. Deux versions d’un même souvenir valent parfois mieux qu’une.</p>

        <h2>Les souvenirs douloureux</h2>
        <p>Vous n’êtes pas tenu de commencer par eux, ni de les écrire. Certains choisissent de les dire en peu de mots, d’autres de les laisser de côté. Un deuil d’enfance peut aussi trouver sa forme dans un <Link href="/conseils/eloge-funebre" className={link}>texte d’hommage</Link>. L’article sur l’<Link href="/conseils/ecriture-therapeutique" className={link}>écriture thérapeutique</Link> donne quelques précautions.</p>

        <h2>Un exemple de passage</h2>
        <p>«&nbsp;Le poêle ronflait, et maman posait sur la plaque une écorce d’orange. L’odeur montait avant la chaleur. Aujourd’hui encore, quand j’épluche une orange, j’ai six ans et les pieds froids.&nbsp;»</p>
        <p>Trois phrases, un objet, un sens, un retour au présent. Voilà une scène.</p>

        <h2>Rassembler les morceaux</h2>
        <p>Une vingtaine de scènes forment déjà un petit livre. Ordonnez-les à l’aide d’un <Link href="/conseils/plan-livre-de-vie" className={link}>plan</Link>, et suivez les conseils généraux pour <Link href="/conseils/comment-ecrire-ses-memoires" className={link}>écrire ses mémoires</Link>.</p>
      </>
    ),
    callToAction: "Quel est votre plus ancien souvenir ?",
    related: [
      { href: "/conseils/raconter-son-histoire-personnelle", label: "Raconter son histoire personnelle : 5 exemples" },
      { href: "/conseils/comment-ecrire-ses-memoires", label: "Comment écrire ses mémoires" },
      { href: "/conseils/commencer-une-autobiographie", label: "Comment commencer une autobiographie" },
      { href: "/conseils/plan-livre-de-vie", label: "Le plan d’une autobiographie" },
      { href: "/conseils/album-photo-souvenir", label: "Faire un album photo souvenir" },
    ],
  },
  {
    slug: "ecrire-un-temoignage",
    group: "ecrire",
    title: "Écrire un témoignage : raconter une épreuve vécue",
    description:
      "Comment écrire un témoignage ou un livre témoignage : choisir son angle, structurer le récit, rester juste envers les autres et décider à qui le montrer.",
    datePublished: "2026-12-24",
    intro:
      "Écrire un témoignage, c’est raconter une expérience précise pour qu’elle serve à d’autres ou qu’elle ne se perde pas. Délimitez un sujet et une période, racontez les faits avant de les commenter, et décidez tôt à qui vous destinez le texte : à vous, à vos proches ou au public.",
    content: (
      <>
        <h2>Témoignage, autobiographie&nbsp;: la différence</h2>
        <p>L’autobiographie embrasse une vie. Le témoignage éclaire un seul pan&nbsp;: une maladie, un métier, un exil, un engagement, un deuil. Cette limite est une force&nbsp;: le lecteur sait pourquoi il lit. Pour les autres formes de récit, voyez <Link href="/conseils/biographie-autobiographie-memoires" className={link}>biographie, autobiographie ou mémoires</Link>.</p>

        <h2>Trois questions avant d’écrire</h2>
        <ol>
          <li>Qu’est-ce que j’ai vu ou vécu que d’autres ignorent&nbsp;?</li>
          <li>Où commence l’histoire, et où s’arrête-t-elle&nbsp;?</li>
          <li>Que voudrais-je que le lecteur comprenne en refermant le livre&nbsp;?</li>
        </ol>
        <p>Écrivez vos réponses en une phrase chacune, et gardez-les sous les yeux.</p>

        <h2>Une structure simple</h2>
        <ul>
          <li>Avant&nbsp;: la vie ordinaire, brièvement.</li>
          <li>Le basculement&nbsp;: le jour, l’heure, les mots prononcés.</li>
          <li>La traversée&nbsp;: les étapes, les rencontres, les reculs.</li>
          <li>Après&nbsp;: ce qui a changé, ce qui demeure sans réponse.</li>
        </ul>

        <h2>Les faits d’abord</h2>
        <p>«&nbsp;J’étais anéanti&nbsp;» dit peu. «&nbsp;J’ai plié sa chemise trois fois&nbsp;» dit tout. Racontez le geste, le lecteur comprendra le sentiment. Gardez les réflexions pour les moments où le récit respire.</p>

        <h2>Être juste envers les autres</h2>
        <p>Votre témoignage met en scène des personnes qui n’ont pas demandé à y figurer. Changer un prénom ne suffit pas toujours. L’article <Link href="/conseils/parler-de-ses-proches-dans-un-livre" className={link}>parler de ses proches dans un livre</Link> présente les précautions à prendre.</p>

        <h2>Se ménager</h2>
        <p>Revenir sur une épreuve fatigue. Écrivez par séances courtes, à heure fixe, et prévoyez une activité agréable ensuite. Si l’écriture ravive trop la douleur, arrêtez-vous et parlez-en à un professionnel.</p>

        <h2>Montrer ou garder&nbsp;?</h2>
        <p>Un témoignage peut rester dans un tiroir, circuler dans la famille ou être publié. Ces trois destins n’appellent ni le même ton ni les mêmes démarches&nbsp;; l’article <Link href="/conseils/autoedition-ou-tirage-prive" className={link}>autoédition ou tirage privé</Link> les compare. Et si écrire vous est difficile, vous pouvez <Link href="/faire-ecrire-sa-biographie" className={link}>faire écrire votre récit</Link> à partir d’entretiens.</p>
        <p>Si votre sujet s’élargit peu à peu à toute votre vie, passez à la méthode pour <Link href="/conseils/comment-ecrire-ses-memoires" className={link}>écrire ses mémoires</Link>.</p>
      </>
    ),
    callToAction: "Votre histoire peut commencer par une conversation.",
    related: [
      { href: "/conseils/ecriture-therapeutique", label: "L’écriture thérapeutique" },
      { href: "/conseils/parler-de-ses-proches-dans-un-livre", label: "Parler de ses proches dans un livre" },
      { href: "/conseils/comment-ecrire-ses-memoires", label: "Comment écrire ses mémoires" },
      { href: "/conseils/autoedition-ou-tirage-prive", label: "Autoédition ou tirage privé" },
    ],
  },
  {
    slug: "ecriture-therapeutique",
    group: "ecrire",
    title: "Écriture thérapeutique : écrire son histoire apaise-t-il ?",
    description:
      "Écriture thérapeutique et récit de soi : ce que l’écriture peut apporter, un exercice simple inspiré de la recherche, ses limites et les précautions à prendre.",
    datePublished: "2026-12-24",
    intro:
      "L’écriture thérapeutique consiste à mettre en mots une expérience pour mieux la comprendre et s’en libérer un peu. Des recherches lui prêtent des effets favorables chez beaucoup de personnes, mais elle ne remplace pas un soin. Avancez par séances courtes, et arrêtez-vous si la détresse augmente.",
    content: (
      <>
        <h2>D’où vient l’idée&nbsp;?</h2>
        <p>Le psychologue américain James Pennebaker a étudié ce qu’il a nommé l’écriture expressive. Dans ses travaux, les participants écrivaient une quinzaine de minutes par jour, quatre jours de suite, sur un événement éprouvant. Plusieurs études ont ensuite observé des bénéfices, variables selon les personnes. L’<a href="https://www.health.harvard.edu/staying-healthy/writing-about-emotions-may-ease-stress-and-trauma" className={link}>université Harvard</a> en propose une synthèse en anglais.</p>

        <h2>Un exercice, pas à pas</h2>
        <ol>
          <li>Choisissez un moment calme et un sujet que vous vous sentez capable d’aborder.</li>
          <li>Écrivez quinze minutes, sans souci d’orthographe ni de style.</li>
          <li>Dites les faits, puis ce que vous avez ressenti.</li>
          <li>Recommencez trois jours de suite, sur le même sujet ou un autre.</li>
          <li>Gardez, relisez ou détruisez ces pages&nbsp;: elles n’appartiennent qu’à vous.</li>
        </ol>

        <h2>Les précautions</h2>
        <p>Une tristesse passagère après la séance est fréquente. Elle doit s’estomper dans les heures qui suivent. Pennebaker conseille d’attendre un ou deux mois après un événement très récent. En cas de traumatisme grave, de dépression ou d’idées noires, tournez-vous d’abord vers un médecin ou un psychologue.</p>

        <h2>Écrire pour soi, écrire pour les siens</h2>
        <p>L’écriture expressive ne cherche pas de lecteur. Le récit de vie, si. Passer de l’un à l’autre demande du temps&nbsp;: relire, choisir, mettre à distance, trouver le ton. Beaucoup découvrent alors qu’une épreuve n’occupe pas toute la place dans leur histoire.</p>

        <h2>Ce que je peux vous apporter, et ce que je ne fais pas</h2>
        <p>Je suis biographe, et non thérapeute. J’écoute, j’écris, et vous ne me confiez que ce que vous voulez bien voir écrit. Mettre des mots sur sa vie peut faire du bien&nbsp;; ce n’est ni un traitement ni une promesse.</p>

        <h2>Par où commencer</h2>
        <p>Si l’écriture quotidienne vous attire, voyez comment <Link href="/conseils/tenir-un-journal-intime" className={link}>tenir un journal intime</Link>. Si vous souhaitez raconter une épreuve précise, lisez les conseils pour <Link href="/conseils/ecrire-un-temoignage" className={link}>écrire un témoignage</Link>. Et si vous pensez à vos enfants, la page <Link href="/pourquoi-ecrire-ses-memoires" className={link}>pourquoi écrire ses mémoires</Link> élargit la réflexion.</p>
        <p>Le jour où vous voudrez être lu, la méthode pour <Link href="/conseils/comment-ecrire-ses-memoires" className={link}>écrire ses mémoires</Link> prendra le relais.</p>
      </>
    ),
    callToAction: "Raconter à quelqu’un est parfois plus doux que d’écrire seul.",
    related: [
      { href: "/conseils/ecrire-un-temoignage", label: "Écrire un témoignage" },
      { href: "/conseils/tenir-un-journal-intime", label: "Tenir un journal intime" },
      { href: "/conseils/ecrire-souvenirs-d-enfance", label: "Écrire ses souvenirs d’enfance" },
      { href: "/pourquoi-ecrire-ses-memoires", label: "Pourquoi écrire ses mémoires" },
    ],
  },
  {
    slug: "tenir-un-journal-intime",
    group: "ecrire",
    title: "Tenir un journal intime à l’âge adulte : s’y mettre",
    description:
      "Commencer et tenir un journal intime adulte : quel carnet, quelle fréquence, quoi écrire les jours vides, et comment s’en servir un jour pour ses mémoires.",
    datePublished: "2026-12-24",
    image: "/hero.jpg",
    imageAlt: "Une main écrit au stylo plume",
    intro:
      "Pour tenir un journal intime à l’âge adulte, choisissez un carnet agréable, un moment fixe et une ambition modeste : trois lignes par jour suffisent. Datez chaque page, notez un fait, un détail, une pensée. La régularité compte davantage que la longueur, et les oublis n’ont aucune importance.",
    content: (
      <>
        <h2>Trouver sa forme</h2>
        <ul>
          <li>Le journal classique&nbsp;: la journée, racontée au fil de la plume.</li>
          <li>Le journal en trois lignes&nbsp;: un fait, une image, une phrase entendue.</li>
          <li>Le journal thématique&nbsp;: un jardin, une grossesse, un métier, une convalescence.</li>
          <li>Le journal de lettres, adressé à une personne précise.</li>
        </ul>
        <p>Essayez-en une pendant deux semaines avant d’en juger.</p>

        <h2>Qu’écrire les jours où il ne se passe rien&nbsp;?</h2>
        <p>Ces jours-là sont les plus précieux à relire. Notez le prix du pain, le temps, ce que vous voyez par la fenêtre, la conversation du palier. L’ordinaire change si lentement que nous le croyons immobile&nbsp;; vingt ans plus tard, il aura disparu.</p>

        <h2>Papier ou écran&nbsp;?</h2>
        <p>Le carnet se feuillette, s’illustre et n’a pas besoin de mot de passe. Le fichier se cherche et se sauvegarde. Si vous écrivez à l’écran, imprimez une fois par an&nbsp;: un format informatique vieillit plus vite que l’encre.</p>

        <h2>Protéger son intimité</h2>
        <p>Un journal n’est sincère que s’il est à l’abri. Dites clairement à vos proches qu’il est privé, et rangez-le. Écrivez aussi, sur une feuille séparée, ce que vous souhaitez qu’il devienne après vous&nbsp;: à lire, à garder, à détruire. Vos héritiers vous en sauront gré.</p>

        <h2>Quand l’élan retombe</h2>
        <p>N’essayez pas de rattraper les jours perdus. Tracez un trait, écrivez la date et reprenez. Une question par semaine peut relancer la plume&nbsp;: qu’ai-je appris, qui m’a manqué, de quoi suis-je fier&nbsp;?</p>

        <h2>Du journal aux mémoires</h2>
        <p>Un journal dit ce que vous pensiez alors, les mémoires disent ce que vous en pensez aujourd’hui. L’un nourrit l’autre. Relisez vos carnets en marquant les scènes, puis suivez la méthode pour <Link href="/conseils/comment-ecrire-ses-memoires" className={link}>écrire ses mémoires</Link>. Si le journal vous sert surtout à traverser une période difficile, l’article sur l’<Link href="/conseils/ecriture-therapeutique" className={link}>écriture thérapeutique</Link> vous intéressera.</p>
        <p>En voyage, le journal change de nature et peut devenir un <Link href="/conseils/ecrire-un-recit-de-voyage" className={link}>récit de voyage</Link>.</p>
      </>
    ),
    callToAction: "Des années de carnets ? Ils contiennent sans doute un livre.",
    related: [
      { href: "/conseils/ecriture-therapeutique", label: "L’écriture thérapeutique" },
      { href: "/conseils/comment-ecrire-ses-memoires", label: "Comment écrire ses mémoires" },
      { href: "/conseils/ecrire-un-recit-de-voyage", label: "Écrire un récit de voyage" },
      { href: "/conseils/archives-familiales", label: "Classer ses archives familiales" },
    ],
  },
  {
    slug: "ecrire-un-recit-de-voyage",
    group: "ecrire",
    title: "Écrire un récit de voyage : du carnet au livre",
    description:
      "Comment écrire un récit de voyage vivant à partir de notes, de photos et de souvenirs, même des années après : angle, scènes, rencontres et mise en livre.",
    datePublished: "2026-12-24",
    intro:
      "Pour écrire un récit de voyage, ne racontez pas l’itinéraire : racontez ce qui vous a surpris. Choisissez un fil, retenez une dizaine de scènes, donnez la parole aux personnes rencontrées. Même des années après, vos photos, billets et lettres suffisent à réveiller les détails.",
    content: (
      <>
        <h2>Trouver un fil</h2>
        <p>«&nbsp;Trois semaines au Pérou&nbsp;» est un sujet, non un fil. Cherchez ce qui relie vos journées&nbsp;: une quête, une peur, une personne qui vous accompagnait, une question que vous vous posiez en partant. Ce fil décide de ce qui entre dans le livre.</p>

        <h2>Pendant le voyage&nbsp;: noter peu, noter juste</h2>
        <p>Le soir, inscrivez cinq choses&nbsp;: une odeur, un prix, une phrase entendue, un visage, un contretemps. Les monuments se retrouvent partout, ces détails nulle part. Les habitudes du <Link href="/conseils/tenir-un-journal-intime" className={link}>journal intime</Link> conviennent très bien à la route.</p>

        <h2>Des années après&nbsp;: reconstituer</h2>
        <p>Étalez les photos dans l’ordre, ressortez billets, cartes et lettres. Dessinez l’itinéraire sur une carte. Appelez votre compagnon de voyage&nbsp;: il se rappellera ce que vous avez oublié, et contestera le reste. Écrivez aussi cette part d’incertitude.</p>

        <h2>Construire une scène</h2>
        <p>Un bon récit alterne le mouvement et l’arrêt. Résumez un trajet de huit heures en deux lignes, puis passez trois pages sur un repas partagé. Faites parler les gens avec leurs mots. Gardez l’humour pour vous-même plutôt que pour ceux qui vous accueillaient.</p>

        <h2>Les écueils</h2>
        <ul>
          <li>La liste&nbsp;: «&nbsp;puis nous avons visité&nbsp;».</li>
          <li>Le guide touristique&nbsp;: dates et superficies.</li>
          <li>L’admiration continue&nbsp;: le lecteur attend aussi la pluie, l’ennui, l’erreur de train.</li>
        </ul>

        <h2>Vivre ailleurs, un voyage au long cours</h2>
        <p>Une expatriation, un métier de marin, une enfance outre-mer donnent des récits plus amples. Le voyage devient alors un chapitre de vie, à replacer dans l’ensemble. Le <Link href="/conseils/plan-livre-de-vie" className={link}>plan d’une autobiographie</Link> construit autour des lieux s’y prête particulièrement.</p>

        <h2>Images et texte</h2>
        <p>Une photo n’illustre bien que si le texte dit autre chose qu’elle. Limitez-vous à une image forte par chapitre, et légendez-la comme dans un <Link href="/conseils/album-photo-souvenir" className={link}>album souvenir</Link>. Quelques exemplaires imprimés suffisent pour ceux qui étaient du voyage.</p>
        <p>Un voyage qui a changé votre vie trouvera aussi sa place dans vos <Link href="/conseils/comment-ecrire-ses-memoires" className={link}>mémoires</Link>.</p>
      </>
    ),
    callToAction: "Vos escales méritent mieux qu’un disque dur.",
    related: [
      { href: "/conseils/tenir-un-journal-intime", label: "Tenir un journal intime" },
      { href: "/conseils/plan-livre-de-vie", label: "Le plan d’une autobiographie" },
      { href: "/conseils/album-photo-souvenir", label: "Faire un album photo souvenir" },
      { href: "/conseils/comment-ecrire-ses-memoires", label: "Comment écrire ses mémoires" },
    ],
  },
  {
    slug: "recit-de-vie",
    group: "ecrire",
    title: "Récit de vie : définition, usages et étapes",
    description:
      "Qu’est-ce qu’un récit de vie ? Définition, usages en sociologie, en formation et en famille, formes possibles et étapes pour recueillir celui d’un proche.",
    datePublished: "2026-12-24",
    dateModified: "2026-12-31",
    image: "/entretien.jpg",
    imageAlt: "Delphine, carnet sur les genoux, écoute un homme près d’une cheminée",
    intro:
      "Un récit de vie est la narration, par une personne, de tout ou partie de son existence, le plus souvent recueillie au cours d’entretiens. Les sociologues s’en servent pour comprendre un milieu, les familles pour transmettre une mémoire. Il peut couvrir une vie entière ou une seule période.",
    content: (
      <>
        <h2>Ce qui le distingue d’une biographie</h2>
        <p>La biographie est écrite par un autre, à partir de sources diverses. Le récit de vie part d’une parole&nbsp;: celle de la personne, avec ses mots, ses oublis et son point de vue. Une biographie familiale écrite à partir d’entretiens tient des deux. Les autres nuances sont exposées dans <Link href="/conseils/biographie-autobiographie-memoires" className={link}>biographie, autobiographie, mémoires</Link>.</p>

        <h2>Trois usages</h2>
        <ul>
          <li>En sciences sociales&nbsp;: le chercheur recueille plusieurs récits pour éclairer un métier, un quartier, une migration. Le sociologue Daniel Bertaux a beaucoup contribué à faire connaître cette méthode en France.</li>
          <li>En formation et en accompagnement&nbsp;: la personne relit son parcours pour préparer une étape.</li>
          <li>En famille&nbsp;: le récit se destine aux enfants et petits-enfants, et devient souvent un livre.</li>
        </ul>

        <h2>Des exemples de formes</h2>
        <ul>
          <li>Le récit d’une période&nbsp;: une enfance à la ferme, des années de guerre, une carrière.</li>
          <li>Le récit à deux voix&nbsp;: un couple, deux sœurs.</li>
          <li>Le récit d’un lieu&nbsp;: une usine, un immeuble, un village.</li>
          <li>Le récit de toute une vie, organisé en chapitres.</li>
        </ul>
        <p>Vous pouvez en lire trois <Link href="/exemple-biographie-familiale" className={link}>extraits réels</Link>, écrits à partir d’entretiens.</p>

        <h2>Les étapes</h2>
        <ol>
          <li>Choisir la période et le destinataire.</li>
          <li>Préparer quelques questions ouvertes.</li>
          <li>Enregistrer, avec accord, des entretiens d’une heure au plus.</li>
          <li><Link href="/conseils/enregistrer-retranscrire-entretien" className={link}>Retranscrire</Link>, puis repérer les scènes.</li>
          <li>Ordonner, écrire, faire relire à la personne.</li>
          <li>Corriger avec elle, et n’imprimer qu’avec son approbation.</li>
        </ol>

        <h2>Garder la voix</h2>
        <p>Un récit de vie perd sa valeur si tout y est lissé. Une tournure régionale, un mot de métier, une manière de finir ses phrases font reconnaître la personne. Écrire ne consiste pas à embellir, mais à rendre lisible.</p>

        <h2>Seul ou accompagné</h2>
        <p>Recueillir le récit d’un proche demande de la patience et une certaine distance. Un enfant devine parfois trop vite la fin de l’histoire. Une personne extérieure pose les questions naïves, qui sont souvent les bonnes. La page <Link href="/faire-ecrire-sa-biographie" className={link}>faire écrire sa biographie</Link> décrit cet accompagnement.</p>
        <p>Vous cherchez des modèles pour vous lancer&nbsp;? Voici comment <Link href="/conseils/raconter-son-histoire-personnelle" className={link}>raconter son histoire de vie, avec cinq exemples</Link>. Pour écrire le vôtre sans aide, suivez la méthode pour <Link href="/conseils/comment-ecrire-ses-memoires" className={link}>écrire ses mémoires</Link> et choisissez un <Link href="/conseils/plan-livre-de-vie" className={link}>plan</Link>.</p>
      </>
    ),
    callToAction: "Quelle période de votre vie aimeriez-vous raconter ?",
    related: [
      { href: "/conseils/raconter-son-histoire-personnelle", label: "Raconter son histoire personnelle : 5 exemples" },
      { href: "/faire-ecrire-sa-biographie", label: "Faire écrire sa biographie, étape par étape" },
      { href: "/exemple-biographie-familiale", label: "Exemples de biographies familiales" },
      { href: "/conseils/enregistrer-retranscrire-entretien", label: "Retranscrire un entretien audio" },
      { href: "/conseils/biographie-autobiographie-memoires", label: "Biographie, autobiographie, mémoires : les différences" },
    ],
  },
  {
    slug: "parler-de-ses-proches-dans-un-livre",
    group: "ecrire",
    title: "Parler de ses proches dans un livre : droits et tact",
    description:
      "Secret de famille, vie privée, prénoms : ce que vous pouvez écrire sur vos proches dans un livre, les précautions à prendre et la façon d’en parler avant.",
    datePublished: "2026-12-24",
    intro:
      "Vous pouvez parler de vos proches dans un livre, à condition de respecter leur vie privée, que protège l’article 9 du code civil, et de ne pas porter atteinte à leur honneur. Dans un récit familial, la meilleure précaution reste humaine : prévenir, faire relire et savoir retirer un passage.",
    content: (
      <>
        <h2>Ce que dit la loi, en deux mots</h2>
        <p>«&nbsp;Chacun a droit au respect de sa vie privée&nbsp;», énonce l’article 9 du code civil, que présente la <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F32103" className={link}>fiche de Service Public sur la vie privée</a>. La santé, la vie amoureuse ou la filiation en font partie. Présenter le livre comme un roman ne met pas à l’abri si la personne reste reconnaissable. Ce droit s’éteint avec la personne, mais ses proches peuvent agir si le texte les atteint eux-mêmes.</p>
        <p>Ces repères ne remplacent pas un conseil juridique. Pour un livre publié et un sujet sensible, consultez un avocat.</p>

        <h2>Un cercle privé change la mesure, non le principe</h2>
        <p>Dix exemplaires remis à la famille n’exposent pas comme une vente en librairie. Les blessures, elles, peuvent être plus vives&nbsp;: vos lecteurs connaissent tout le monde. Le tact pèse alors davantage que la loi.</p>

        <h2>Le secret de famille</h2>
        <p>Avant d’écrire, posez-vous trois questions. Ce secret m’appartient-il&nbsp;? Qui souffrira de le lire, et l’apprendra-t-il par ce livre&nbsp;? Le récit tient-il sans lui&nbsp;? Il arrive qu’une phrase suffise&nbsp;: «&nbsp;Il y eut cette année-là un chagrin dont nul ne parlait.&nbsp;» Le lecteur comprend, et personne n’est trahi.</p>

        <h2>Des solutions concrètes</h2>
        <ul>
          <li>Demander l’accord des personnes dont vous racontez un moment intime.</li>
          <li>Modifier un prénom, un lieu, un métier, si le sens n’en souffre pas.</li>
          <li>Raconter ce que vous avez vécu, sans prêter d’intentions aux autres.</li>
          <li>Prévoir deux versions&nbsp;: l’une complète, pour vous, l’autre à partager.</li>
          <li>Laisser reposer le passage un mois, puis le relire comme si vous en étiez le sujet.</li>
        </ul>

        <h2>En parler avant, et comment</h2>
        <p>Une annonce simple désamorce bien des craintes&nbsp;: «&nbsp;J’écris mes souvenirs pour les enfants. Tu y figures, et j’aimerais que tu lises ces pages avant les autres.&nbsp;» Un proche averti à temps relit plus volontiers, et vous signalera peut-être une erreur de date ou de lieu.</p>

        <h2>Le rôle d’une personne extérieure</h2>
        <p>Une biographe n’a pas de place à défendre dans la famille. Elle entend, propose une formulation, et n’écrit que ce que vous acceptez de confier. Vous relisez tout avant l’impression, comme l’expliquent les <Link href="/faire-ecrire-sa-biographie" className={link}>étapes d’une biographie</Link>. La même prudence guide l’<Link href="/conseils/ecrire-l-histoire-de-sa-famille" className={link}>histoire de toute une famille</Link>.</p>
        <p>Ces précautions valent pour toutes les formes&nbsp;: des <Link href="/conseils/comment-ecrire-ses-memoires" className={link}>mémoires</Link>, un <Link href="/conseils/ecrire-un-temoignage" className={link}>témoignage</Link> ou un <Link href="/conseils/recit-de-vie" className={link}>récit de vie</Link>.</p>
      </>
    ),
    callToAction: "Tout peut se raconter avec tact. Parlons-en librement.",
    related: [
      { href: "/conseils/ecrire-un-temoignage", label: "Écrire un témoignage" },
      { href: "/conseils/ecrire-l-histoire-de-sa-famille", label: "Écrire l’histoire de sa famille" },
      { href: "/conseils/autoedition-ou-tirage-prive", label: "Autoédition ou tirage privé" },
      { href: "/conseils/recit-de-vie", label: "Le récit de vie, définition et méthode" },
    ],
  },
  {
    slug: "raconter-son-histoire-personnelle",
    group: "ecrire",
    title: "Raconter son histoire personnelle : 5 exemples pour débuter",
    description:
      "Comment raconter son histoire de vie sans se perdre : cinq courts exemples de textes, ce qui les rend vivants et une trame simple pour écrire le vôtre.",
    datePublished: "2026-12-31",
    intro:
      "Pour raconter son histoire personnelle, partez d’une scène précise plutôt que de votre date de naissance : un lieu, une personne, un geste. Dites ensuite ce que ce moment a changé. Une page suffit pour commencer ; les autres scènes viendront s’y accrocher.",
    content: (
      <>
        <p>Les cinq textes qui suivent ont été écrits pour cet article. Ils ne racontent la vie de personne&nbsp;: ils montrent cinq façons d’entrer dans la sienne.</p>

        <h2>Exemple 1&nbsp;: partir d’un lieu</h2>
        <blockquote>«&nbsp;La cuisine de ma grand-mère n’avait qu’une fenêtre. L’hiver, la buée la recouvrait et nous y dessinions des bateaux. C’est là que j’ai appris à lire, entre la toile cirée et le poêle, avec le journal de la veille.&nbsp;»</blockquote>
        <p>Trois détails suffisent&nbsp;: la buée, la toile cirée, le journal. Le lecteur voit la pièce avant de connaître l’auteur.</p>

        <h2>Exemple 2&nbsp;: partir d’un objet</h2>
        <blockquote>«&nbsp;Mon père ne portait sa montre que le dimanche. Le jour où il me l’a donnée, un mardi, j’ai compris qu’il était malade.&nbsp;»</blockquote>
        <p>L’objet dit ce que la phrase tait. Une photo, un outil ou une lettre peuvent jouer ce rôle.</p>

        <h2>Exemple 3&nbsp;: partir d’un tournant</h2>
        <blockquote>«&nbsp;J’avais vingt-trois ans, une valise et l’adresse d’une cousine que je n’avais jamais vue. Quand le train s’est arrêté, j’ai failli ne pas descendre.&nbsp;»</blockquote>
        <p>Le récit commence au moment où tout peut encore basculer. L’avant se racontera ensuite.</p>

        <h2>Exemple 4&nbsp;: partir d’une personne</h2>
        <blockquote>«&nbsp;Madame Morel corrigeait nos cahiers à l’encre violette. En marge du mien, elle a écrit un jour&nbsp;: “Continuez.” J’ai continué.&nbsp;»</blockquote>
        <p>Parler d’un autre est souvent la manière la plus simple de parler de soi.</p>

        <h2>Exemple 5&nbsp;: s’adresser à quelqu’un</h2>
        <blockquote>«&nbsp;Tu m’as demandé pourquoi nous n’étions jamais retournés là-bas. Je t’ai répondu que c’était loin. Ce n’était pas la vraie raison.&nbsp;»</blockquote>
        <p>Ce ton convient à un récit destiné à ses enfants. Il ressemble à une <Link href="/conseils/lettre-a-ses-enfants" className={link}>lettre à ses enfants</Link>, en plus long.</p>

        <h2>Une trame pour écrire le vôtre</h2>
        <ol>
          <li><strong>La scène.</strong> Où êtes-vous&nbsp;? Qui est là&nbsp;? Que voyez-vous&nbsp;?</li>
          <li><strong>Le contexte.</strong> Deux phrases, pas davantage&nbsp;: l’âge, l’année, la situation.</li>
          <li><strong>Ce qui arrive.</strong> Un fait, une parole, une décision.</li>
          <li><strong>Ce que vous avez ressenti.</strong> Avec vos mots de l’époque, si vous les retrouvez.</li>
          <li><strong>Ce qui a changé.</strong> Sans morale&nbsp;: le lecteur conclura lui-même.</li>
        </ol>

        <h2>Les pièges les plus fréquents</h2>
        <ul>
          <li>Vouloir tout dire dès la première page.</li>
          <li>Énumérer des dates sans raconter de scène.</li>
          <li>Se justifier, ou s’excuser d’écrire.</li>
          <li>Corriger chaque phrase avant d’avoir fini la page.</li>
        </ul>

        <h2>De la page au livre</h2>
        <p>Écrivez une dizaine de scènes, dans le désordre. Posez-les sur une <Link href="/conseils/frise-chronologique-de-vie" className={link}>frise de votre vie</Link>, puis choisissez un <Link href="/conseils/plan-livre-de-vie" className={link}>plan</Link>. La méthode complète est décrite dans <Link href="/conseils/comment-ecrire-ses-memoires" className={link}>comment écrire ses mémoires</Link>.</p>
        <p>Vous préférez parler plutôt qu’écrire&nbsp;? C’est tout l’objet de mon métier de <Link href="/" className={link}>biographe familiale</Link>&nbsp;: vous racontez, j’écris, vous relisez. Trois <Link href="/exemple-biographie-familiale" className={link}>extraits de biographies</Link>, bien réels ceux-là, vous montreront le résultat.</p>
      </>
    ),
    callToAction: "Une scène vous revient ? Racontez-la-moi.",
    related: [
      { href: "/exemple-biographie-familiale", label: "Exemples de biographies familiales" },
      { href: "/conseils/comment-ecrire-ses-memoires", label: "Comment écrire ses mémoires" },
      { href: "/conseils/commencer-une-autobiographie", label: "Comment commencer une autobiographie" },
      { href: "/conseils/ecrire-souvenirs-d-enfance", label: "Écrire ses souvenirs d’enfance" },
      { href: "/conseils/recit-de-vie", label: "Le récit de vie, définition et méthode" },
      { href: "/faire-ecrire-sa-biographie", label: "Faire écrire sa biographie, étape par étape" },
    ],
  },
  {
    slug: "ecrire-sa-biographie-gratuitement",
    group: "ecrire",
    title: "Écrire sa biographie gratuitement : outils et méthode",
    description:
      "Écrire sa biographie gratuitement, c’est possible : logiciels gratuits, dictée vocale, carnet, organisation et relecture. Ce qui ne coûte rien et ce qui se paie.",
    datePublished: "2026-12-31",
    image: "/writing_job.jpg",
    imageAlt: "Des mains sur le clavier d’un ordinateur portable, un texte à l’écran",
    intro:
      "Oui, il est possible d’écrire sa biographie gratuitement. Un cahier ou un logiciel de traitement de texte gratuit suffit. Ce qu’il faut surtout, c’est une habitude : une heure par semaine, une scène à la fois. Seule l’impression des livres reste payante.",
    content: (
      <>
        <h2>Quel logiciel gratuit pour écrire un livre sur sa vie&nbsp;?</h2>
        <ul>
          <li><strong><a href="https://fr.libreoffice.org/" className={link}>LibreOffice Writer</a></strong>&nbsp;: gratuit, complet, il fonctionne sans connexion à internet.</li>
          <li><strong>Google Docs</strong>&nbsp;: gratuit avec un compte Google, il enregistre tout seul et permet à un proche de relire à distance.</li>
          <li><strong>L’application de notes de votre téléphone</strong>&nbsp;: idéale pour saisir un souvenir dès qu’il passe.</li>
          <li><strong>Un cahier</strong>&nbsp;: il ne tombe jamais en panne et garde votre écriture.</li>
        </ul>
        <p>Choisissez l’outil que vous connaissez déjà. Aucun logiciel n’écrira à votre place ce que vous avez vécu.</p>

        <h2>Vous préférez parler&nbsp;? Dictez</h2>
        <p>Les téléphones récents proposent une dictée vocale&nbsp;: vous parlez, le texte s’affiche. Il faudra corriger la ponctuation et les noms propres. Vous pouvez aussi vous enregistrer, puis <Link href="/conseils/enregistrer-retranscrire-entretien" className={link}>retranscrire l’enregistrement</Link>.</p>

        <h2>Et l’intelligence artificielle&nbsp;?</h2>
        <p>Elle peut corriger l’orthographe ou proposer un plan. Soyez prudent sur deux points. Elle invente parfois des détails, ce qui est fâcheux dans un récit vrai. Elle lisse aussi le style, et vos petits-enfants chercheront votre voix. Évitez enfin de lui confier des secrets de famille.</p>

        <h2>Une méthode en cinq étapes</h2>
        <ol>
          <li>Notez vingt souvenirs, une ligne chacun.</li>
          <li>Classez-les sur une <Link href="/conseils/frise-chronologique-de-vie" className={link}>frise chronologique</Link>.</li>
          <li>Écrivez une scène par semaine, sans vous relire.</li>
          <li>Assemblez le tout selon un <Link href="/conseils/plan-livre-de-vie" className={link}>plan</Link>.</li>
          <li>Faites relire à une personne de confiance, puis corrigez.</li>
        </ol>
        <p>La démarche entière est décrite dans <Link href="/conseils/comment-ecrire-ses-memoires" className={link}>comment écrire ses mémoires</Link>.</p>

        <h2>Où trouver de l’aide sans payer&nbsp;?</h2>
        <p>Certaines médiathèques et associations proposent des ateliers d’écriture gratuits ou peu coûteux&nbsp;: renseignez-vous à la mairie. Les archives départementales mettent en ligne de nombreux documents pour vérifier un nom ou une date, et le portail <a href="https://francearchives.gouv.fr/" className={link}>FranceArchives</a> aide à les trouver. Un proche attentif reste le meilleur des premiers lecteurs.</p>

        <h2>Ce qui se paie</h2>
        <p>L’impression, d’abord&nbsp;: comptez environ 17&nbsp;€ par livre de 90 pages, selon les photos et le papier. Les détails sont dans <Link href="/conseils/imprimer-sa-biographie" className={link}>imprimer sa biographie</Link>. La correction ou la mise en page, ensuite, si vous les confiez à quelqu’un.</p>

        <h2>Quand se faire accompagner&nbsp;?</h2>
        <p>Si le projet dort dans un tiroir depuis des années, le manque n’est peut-être pas l’outil. Beaucoup racontent très bien et n’aiment pas écrire. C’est là qu’une biographe est utile. Vous pouvez comparer les deux voies dans <Link href="/conseils/ecrire-sa-biographie" className={link}>écrire sa biographie seul ou avec un biographe</Link>, et consulter le <Link href="/tarif-biographe" className={link}>tarif d’un écrivain biographe</Link>.</p>
      </>
    ),
    callToAction: "Le premier échange avec moi est gratuit, lui aussi.",
    related: [
      { href: "/conseils/comment-ecrire-ses-memoires", label: "Comment écrire ses mémoires" },
      { href: "/conseils/raconter-son-histoire-personnelle", label: "Raconter son histoire personnelle : 5 exemples" },
      { href: "/conseils/plan-livre-de-vie", label: "Le plan d’une autobiographie" },
      { href: "/conseils/enregistrer-retranscrire-entretien", label: "Retranscrire un entretien audio" },
      { href: "/conseils/imprimer-sa-biographie", label: "Imprimer sa biographie" },
    ],
  },
];
