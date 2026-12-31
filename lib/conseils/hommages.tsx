import Link from "next/link";
import type { Article } from "@/lib/articles";

const link = "text-navy-dark underline decoration-navy/40 underline-offset-4 hover:text-ink";

// Textes d’exemple écrits pour le site : aucun ne vient d’un client.
export const hommages: Article[] = [
  {
    slug: "texte-hommage-personne-decedee",
    group: "discours",
    featured: true,
    title: "Texte court pour rendre hommage à une personne décédée",
    description:
      "Douze textes courts pour rendre hommage à une personne décédée : à lire, à écrire sur une carte ou à adapter, avec une méthode pour trouver ses propres mots.",
    datePublished: "2026-12-31",
    image: "/sea.jpg",
    imageAlt: "Le mot « souvenirs » tracé dans le sable, au bord de l’eau",
    intro:
      "Un texte d’hommage court tient en trois à six phrases : un souvenir précis, ce que la personne vous a donné, un adieu. Voici douze textes à adapter. Changez un détail, un prénom, un lieu, et ils deviendront les vôtres.",
    content: (
      <>
        <h2>Trois textes très courts, pour une carte ou une plaque</h2>
        <blockquote>
          <p>Tu avais une façon d’écouter qui donnait envie de parler. Le silence, aujourd’hui, te ressemble un peu.</p>
        </blockquote>
        <blockquote>
          <p>Merci pour les dimanches, pour les histoires et pour la lumière laissée allumée dans l’entrée.</p>
        </blockquote>
        <blockquote>
          <p>Tu es de ces personnes dont le prénom suffit à faire sourire une pièce. Nous continuerons de le prononcer.</p>
        </blockquote>

        <h2>Trois textes à lire pendant la cérémonie</h2>
        <blockquote>
          <p>Nous sommes nombreux ici, et chacun de nous a connu une personne un peu différente. Pour certains, c’était un voisin toujours prêt à aider. Pour d’autres, une voix au téléphone, le soir. Pour nous, c’était la famille. Mettons ces portraits côte à côte&nbsp;: ils se ressemblent tous par la bonté.</p>
        </blockquote>
        <blockquote>
          <p>Il y a des vies bruyantes et des vies discrètes. La tienne tenait dans des gestes que nul ne remarquait&nbsp;: une porte réparée, un plat déposé, une lettre envoyée à temps. C’est maintenant que nous en mesurons le nombre.</p>
        </blockquote>
        <blockquote>
          <p>Nous aurions voulu un peu plus de temps. Une saison, un repas, une dernière question. Nous gardons ce que nous avons reçu, et c’est beaucoup. Va en paix. Nous nous occupons du reste.</p>
        </blockquote>

        <h2>Trois textes pour un départ brutal</h2>
        <blockquote>
          <p>Rien ne nous avait préparés. Hier encore, tu faisais des projets. Nous ne cherchons pas de raison aujourd’hui&nbsp;; nous cherchons seulement à nous tenir les uns près des autres, comme tu l’aurais fait.</p>
        </blockquote>
        <blockquote>
          <p>Il reste une veste sur une chaise, un livre ouvert, un message sans réponse. Il reste surtout tout ce que tu as eu le temps d’être.</p>
        </blockquote>
        <blockquote>
          <p>Ta vie fut trop courte, mais elle ne fut pas petite. Tous ceux qui sont ici en sont la preuve.</p>
        </blockquote>

        <h2>Trois textes sans référence religieuse</h2>
        <blockquote>
          <p>Nous ne savons pas où tu es. Nous savons où tu demeures&nbsp;: dans nos expressions, dans nos recettes, dans notre manière de rire.</p>
        </blockquote>
        <blockquote>
          <p>Tu n’aimais pas les grands discours. Alors voici un petit&nbsp;: tu nous manques, et nous sommes heureux de t’avoir connu.</p>
        </blockquote>
        <blockquote>
          <p>Ce que tu as planté continuera de pousser. Nous viendrons voir au printemps.</p>
        </blockquote>

        <h2>Écrire le vôtre en quatre phrases</h2>
        <ol>
          <li><strong>Un souvenir</strong>, avec un lieu et un geste.</li>
          <li><strong>Ce qu’il révèle</strong> de la personne.</li>
          <li><strong>Ce qu’elle vous laisse</strong>&nbsp;: une habitude, une phrase, un goût.</li>
          <li><strong>Un adieu</strong>, adressé à elle directement.</li>
        </ol>
        <p>Relisez à voix haute. Si une phrase pourrait convenir à n’importe qui, remplacez-la par un détail.</p>

        <h2>Trouver un texte selon votre lien</h2>
        <ul>
          <li><Link href="/conseils/texte-hommage-pere" className={link}>Un hommage à son père</Link></li>
          <li><Link href="/conseils/texte-hommage-mere" className={link}>Un hommage à sa mère</Link></li>
          <li><Link href="/conseils/texte-hommage-grand-mere" className={link}>Un hommage à sa grand-mère ou à son grand-père</Link></li>
          <li><Link href="/conseils/texte-hommage-frere-soeur" className={link}>Un hommage à son frère ou à sa sœur</Link></li>
          <li><Link href="/conseils/texte-hommage-mari-femme" className={link}>Un hommage à son mari ou à sa femme</Link></li>
          <li><Link href="/conseils/texte-hommage-oncle-tante" className={link}>Un hommage à un oncle ou à une tante</Link></li>
        </ul>
        <p>Pour un texte plus long, la structure de l’<Link href="/conseils/eloge-funebre" className={link}>éloge funèbre</Link> vous guidera pas à pas. Les démarches à accomplir sont réunies dans la fiche officielle <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F16507" className={link}>Un proche est décédé</a>.</p>
      </>
    ),
    callToAction: "Et si ses souvenirs méritaient davantage que quelques lignes ?",
    related: [
      { href: "/conseils/eloge-funebre", label: "Écrire un éloge funèbre" },
      { href: "/conseils/texte-hommage-mere", label: "Texte d’hommage à sa mère" },
      { href: "/conseils/texte-hommage-pere", label: "Texte d’hommage à son père" },
      { href: "/conseils/transmission-familiale", label: "Transmettre ses souvenirs à ses enfants" },
    ],
  },
  {
    slug: "texte-hommage-pere",
    group: "discours",
    title: "Texte d’hommage à mon père décédé : 6 exemples",
    description:
      "Six textes d’hommage à un père décédé, courts ou plus longs, pour un père tendre, pudique ou difficile, et des questions pour écrire avec vos propres mots.",
    datePublished: "2026-12-31",
    intro:
      "Pour rendre hommage à son père, racontez ce qu’il faisait plutôt que ce qu’il était. Un geste répété, un trajet en voiture, une phrase bien à lui en disent plus qu’une liste de qualités. Voici six textes à adapter à votre histoire.",
    content: (
      <>
        <h2>Un texte court</h2>
        <blockquote>
          <p>Papa, tu m’as appris à faire du vélo en courant derrière moi, la main sur la selle. Un jour, tu l’as lâchée sans me prévenir. Aujourd’hui encore, je roule, et je sais que tu cours quelque part derrière.</p>
        </blockquote>

        <h2>Pour un père pudique</h2>
        <blockquote>
          <p>Mon père parlait peu. Il demandait si la route avait été bonne, si la voiture faisait un bruit, si nous avions mangé. Il nous a fallu des années pour comprendre que c’étaient des déclarations d’amour. Papa, la route est bonne. Nous avons mangé. Nous t’aimons aussi.</p>
        </blockquote>

        <h2>Pour un père travailleur</h2>
        <blockquote>
          <p>Il se levait avant nous et nous entendions ses pas dans le couloir, très doux, pour ne réveiller personne. Ses mains portaient la trace de son métier. Il n’en faisait pas un sujet. Il disait que le travail bien fait se passe de commentaire. Nous allons tout de même en faire un&nbsp;: merci.</p>
        </blockquote>

        <h2>Pour un père drôle</h2>
        <blockquote>
          <p>Papa avait trois blagues, et il les racontait depuis quarante ans. Nous connaissions la chute, il savait que nous la connaissions, et nous riions quand même. Cette semaine, quelqu’un a commencé la deuxième. Nul n’a pu la finir. Il va falloir apprendre, pour les petits.</p>
        </blockquote>

        <h2>Pour un père avec qui ce fut difficile</h2>
        <blockquote>
          <p>Nous ne nous sommes pas toujours compris. Il y a eu des portes claquées et de longs silences. Il y a eu aussi un quai de gare où tu m’as attendu deux heures sous la pluie, sans un reproche. Je choisis de garder le quai de gare.</p>
        </blockquote>

        <h2>Pour un père parti trop tôt</h2>
        <blockquote>
          <p>Tu n’auras pas connu mes enfants. Ils te connaissent. Ils savent que tu sifflais faux, que tu coupais le pain contre toi et que tu pleurais aux mariages. Je leur raconte, et tu arrives un peu.</p>
        </blockquote>

        <h2>Les questions qui font venir les mots</h2>
        <ul>
          <li>Que faisait-il de ses mains&nbsp;?</li>
          <li>Quelle phrase disait-il toujours&nbsp;?</li>
          <li>Où s’asseyait-il&nbsp;?</li>
          <li>Quand l’avez-vous vu ému&nbsp;?</li>
          <li>Que faites-vous aujourd’hui exactement comme lui&nbsp;?</li>
        </ul>
        <p>Choisissez une seule réponse et racontez-la. Le reste viendra.</p>

        <h2>Le lire sans crainte</h2>
        <p>Imprimez le texte en gros caractères et confiez-en une copie à un proche. Deux minutes suffisent. Si vous devez parler plus longtemps, suivez la trame de l’<Link href="/conseils/eloge-funebre" className={link}>éloge funèbre</Link>.</p>

        <h2>Garder sa mémoire</h2>
        <p>Dans les semaines qui suivent, notez ce que les autres vous racontent de lui. Ces paroles s’oublient vite. Son <Link href="/conseils/retrouver-parcours-militaire" className={link}>parcours militaire</Link>, ses lettres et ses photos complèteront le portrait, que vous pourrez réunir dans l’<Link href="/conseils/ecrire-l-histoire-de-sa-famille" className={link}>histoire de votre famille</Link>.</p>
      </>
    ),
    callToAction: "La vie de votre père mérite peut-être plus qu’une page.",
    related: [
      { href: "/conseils/texte-hommage-personne-decedee", label: "Textes courts pour rendre hommage" },
      { href: "/conseils/texte-hommage-mere", label: "Texte d’hommage à sa mère" },
      { href: "/conseils/eloge-funebre", label: "Écrire un éloge funèbre" },
      { href: "/conseils/lettre-a-ma-mere-a-mon-pere", label: "Écrire une lettre à sa mère ou à son père" },
    ],
  },
  {
    slug: "texte-hommage-mere",
    group: "discours",
    title: "Texte d’hommage à ma mère décédée : 6 exemples",
    description:
      "Six textes d’hommage à une mère décédée, courts ou plus longs, à lire lors de la cérémonie ou à garder, et des conseils pour trouver les mots justes.",
    datePublished: "2026-12-31",
    intro:
      "Un hommage à sa mère touche lorsqu’il montre un moment et non une perfection. Choisissez une scène que vos frères et sœurs reconnaîtront aussitôt. Voici six textes à adapter, du plus bref au plus développé.",
    content: (
      <>
        <h2>Un texte court</h2>
        <blockquote>
          <p>Maman, tu disais toujours «&nbsp;envoie un message quand tu arrives&nbsp;». Nous sommes arrivés, tous, grâce à toi. À ton tour, fais-nous signe.</p>
        </blockquote>

        <h2>Pour une mère qui rassemblait</h2>
        <blockquote>
          <p>Chez maman, la table avait des rallonges et la porte n’avait pas d’heure. Elle comptait les couverts en ajoutant toujours un, pour celui qui viendrait peut-être. Dimanche, nous mettrons ce couvert de plus. Ce sera le sien.</p>
        </blockquote>

        <h2>Pour une mère courageuse</h2>
        <blockquote>
          <p>Elle a élevé ses enfants, tenu sa maison et traversé des années dont elle ne parlait qu’à demi-mot. Quand nous lui demandions comment elle avait fait, elle haussait les épaules&nbsp;: «&nbsp;Je n’avais pas le choix.&nbsp;» Nous savons bien que si. Elle avait choisi de rester debout, pour nous.</p>
        </blockquote>

        <h2>Pour une mère malade depuis longtemps</h2>
        <blockquote>
          <p>La maladie t’avait pris des mots, puis des prénoms. Elle ne t’a jamais pris ta main. Tu la tendais encore quand tu ne savais plus à qui. Aujourd’hui, nous te retrouvons tout entière&nbsp;: celle d’avant, celle qui chantait en étendant le linge.</p>
        </blockquote>

        <h2>Pour une mère discrète</h2>
        <blockquote>
          <p>Elle détestait être photographiée. Sur toutes nos images, elle manque&nbsp;: c’est elle qui tenait l’appareil. Il nous a fallu ce jour pour comprendre que chaque photo de notre enfance est son portrait. Elle est l’endroit d’où nous étions regardés.</p>
        </blockquote>

        <h2>Un adieu plus long</h2>
        <blockquote>
          <p>Maman, il y a une semaine, j’ai voulu t’appeler pour te demander une recette. J’avais déjà le téléphone à la main.</p>
          <p>Je crois que ce sera ainsi, désormais. Tu seras dans les gestes&nbsp;: dans la pincée de sel, dans le pli des draps, dans cette manière de poser la main sur un front pour savoir si l’enfant a de la fièvre.</p>
          <p>Tu nous as donné assez pour continuer. Nous continuerons. Repose-toi, tu l’as bien mérité.</p>
        </blockquote>

        <h2>Si les mots ne viennent pas</h2>
        <ol>
          <li>Ouvrez un placard, un album, un carnet de cuisine. Les objets parlent les premiers.</li>
          <li>Demandez à chacun de vos proches un seul souvenir.</li>
          <li>Écrivez-lui directement, en commençant par «&nbsp;Maman&nbsp;».</li>
          <li>Arrêtez-vous dès que l’essentiel est dit.</li>
        </ol>
        <p>Une <Link href="/conseils/lettre-a-ma-mere-a-mon-pere" className={link}>lettre à sa mère</Link>, que vous garderez pour vous, peut aussi précéder le texte lu devant les autres.</p>

        <h2>Plus tard, rassembler</h2>
        <p>Ses recettes, ses lettres, les récits de ses amies&nbsp;: gardez tout, sans trier. Le jour venu, vous pourrez en faire un <Link href="/conseils/recettes-de-famille-livre" className={link}>livre de recettes de famille</Link> ou écrire <Link href="/conseils/ecrire-l-histoire-de-sa-famille" className={link}>l’histoire de votre famille</Link>.</p>
      </>
    ),
    callToAction: "Les souvenirs de votre mère peuvent encore devenir un livre.",
    related: [
      { href: "/conseils/texte-hommage-personne-decedee", label: "Textes courts pour rendre hommage" },
      { href: "/conseils/texte-hommage-pere", label: "Texte d’hommage à son père" },
      { href: "/conseils/texte-hommage-grand-mere", label: "Texte d’hommage à une grand-mère" },
      { href: "/conseils/eloge-funebre", label: "Écrire un éloge funèbre" },
    ],
  },
  {
    slug: "texte-hommage-grand-mere",
    group: "discours",
    title: "Texte d’hommage à ma grand-mère décédée, à mon grand-père",
    description:
      "Des textes d’hommage à une grand-mère ou à un grand-père décédé, à lire seul ou entre cousins, et des idées pour garder vivante la mémoire de vos aînés.",
    datePublished: "2026-12-31",
    image: "/present_to_offer.jpg",
    imageAlt: "Une femme aux cheveux gris et deux enfants se tiennent la main sur un chemin",
    intro:
      "Pour rendre hommage à une grand-mère ou à un grand-père, parlez de sa maison : une odeur, un fauteuil, un rituel. Tous les petits-enfants s’y retrouveront. Voici des textes à lire seul ou à plusieurs voix.",
    content: (
      <>
        <h2>Un texte court pour une grand-mère</h2>
        <blockquote>
          <p>Mamie, ta maison sentait la cire et la confiture. Nous y arrivions en courant, nous en repartions les poches pleines. Nos poches le sont encore.</p>
        </blockquote>

        <h2>Pour une grand-mère qui racontait</h2>
        <blockquote>
          <p>Elle commençait toujours par «&nbsp;de mon temps&nbsp;», et nous levions les yeux au ciel. Puis elle racontait, et nul ne bougeait plus. L’école à pied, le bal, la lettre qu’elle attendait. Mamie, ton temps est devenu le nôtre. Nous le raconterons à notre tour, et nos enfants lèveront les yeux au ciel.</p>
        </blockquote>

        <h2>Pour une grand-mère de caractère</h2>
        <blockquote>
          <p>Elle trichait aux cartes et jurait que non. Elle disait ce qu’elle pensait, parfois avant de l’avoir pensé. Elle nous a appris qu’il est possible d’être redoutable et tendre dans la même phrase. Personne ne nous grondera plus jamais aussi bien.</p>
        </blockquote>

        <h2>Un texte court pour un grand-père</h2>
        <blockquote>
          <p>Papi, tu nommais les arbres et les oiseaux, et nous répétions derrière toi. Hier, j’ai reconnu une mésange. J’ai levé la tête pour te le dire.</p>
        </blockquote>

        <h2>Pour un grand-père jardinier</h2>
        <blockquote>
          <p>Il avait la patience des gens de la terre. Il semait en sachant qu’il faudrait attendre, et il attendait sans se plaindre. Il nous donnait un petit carré, à nous, avec trois radis. Ils étaient minuscules et il les trouvait magnifiques. C’est comme cela qu’il nous a élevés.</p>
        </blockquote>

        <h2>À plusieurs voix, entre cousins</h2>
        <p>Chacun lit une phrase, du plus jeune au plus âgé&nbsp;:</p>
        <blockquote>
          <p>— Chez toi, nous avions le droit de nous coucher tard.</p>
          <p>— Chez toi, il y avait un tiroir pour les ficelles trop courtes.</p>
          <p>— Chez toi, j’ai appris à perdre aux dames.</p>
          <p>— Chez toi, j’ai pleuré mon premier chagrin, et tu n’as rien dit à personne.</p>
          <p>— Chez toi, ce sera toujours chez nous.</p>
        </blockquote>
        <p>Remplacez chaque phrase par un souvenir réel&nbsp;: le texte s’écrit tout seul.</p>

        <h2>Faire participer les plus jeunes</h2>
        <p>Un enfant peut lire une phrase, déposer un dessin ou choisir une photo. Proposez, sans insister. Dites-lui simplement à quoi ressemblera la cérémonie.</p>

        <h2>Garder la mémoire de ceux qui restent</h2>
        <p>Un deuil donne souvent envie d’interroger les aînés encore présents. Quelques <Link href="/conseils/questions-a-poser-a-ses-grands-parents" className={link}>questions à poser à ses grands-parents</Link> suffisent pour commencer. J’ai moi-même dédié un recueil à mes grands-parents, pour garder une trace de leur vie. Une <Link href="/conseils/boite-a-souvenirs" className={link}>boîte à souvenirs</Link> peut accueillir le reste.</p>
      </>
    ),
    callToAction: "Vos grands-parents sont encore là ? C’est le moment de les écouter.",
    related: [
      { href: "/conseils/texte-hommage-personne-decedee", label: "Textes courts pour rendre hommage" },
      { href: "/conseils/texte-hommage-mere", label: "Texte d’hommage à sa mère" },
      { href: "/conseils/questions-a-poser-a-ses-grands-parents", label: "Questions à poser à ses grands-parents" },
      { href: "/conseils/eloge-funebre", label: "Écrire un éloge funèbre" },
    ],
  },
  {
    slug: "texte-hommage-frere-soeur",
    group: "discours",
    title: "Texte d’hommage à ma sœur ou à mon frère décédé",
    description:
      "Textes d’hommage à une sœur ou à un frère décédé : enfance partagée, complicité, distance. Des exemples à adapter et des conseils pour parler au nom de la fratrie.",
    datePublished: "2026-12-31",
    intro:
      "Perdre un frère ou une sœur, c’est perdre le témoin de son enfance. L’hommage le plus juste part de ce que vous étiez seuls à partager : un jeu, un code, une chambre. Voici des textes à adapter pour une sœur ou pour un frère.",
    content: (
      <>
        <h2>Un texte court pour une sœur</h2>
        <blockquote>
          <p>Ma sœur, tu connaissais la fin de mes phrases. Je vais devoir apprendre à les terminer. Prête-moi encore un peu ta voix.</p>
        </blockquote>

        <h2>Pour une grande sœur</h2>
        <blockquote>
          <p>Tu as tout fait avant moi&nbsp;: l’école, les bêtises, les départs. Tu ouvrais les portes et tu les tenais. Même aujourd’hui, tu passes devant. Je t’en veux un peu. Je te remercie beaucoup.</p>
        </blockquote>

        <h2>Pour une petite sœur</h2>
        <blockquote>
          <p>J’étais censé veiller sur toi. En vérité, c’est souvent toi qui m’as montré le chemin, avec ton entêtement et ton rire. Tu resteras ma petite sœur. Ce mot n’a pas de passé.</p>
        </blockquote>

        <h2>Un texte court pour un frère</h2>
        <blockquote>
          <p>Mon frère, nous nous sommes battus pour la place près de la fenêtre pendant quinze ans. Je te la laisse. Regarde bien le paysage et raconte-moi.</p>
        </blockquote>

        <h2>Pour un grand frère</h2>
        <blockquote>
          <p>Il m’a appris à nager, à mentir à nos parents et à demander pardon. Je lui dois à peu près tout ce qui sert dans la vie. Il disait qu’il n’avait rien fait de spécial. C’est faux, et vous êtes tous là pour le contredire.</p>
        </blockquote>

        <h2>Quand la vie vous avait éloignés</h2>
        <blockquote>
          <p>Nous nous parlions peu, ces dernières années. Il y avait la distance, le travail, et cette idée absurde que nous avions le temps. Mais il suffisait d’un mot de notre enfance pour que tout revienne. Je le prononce aujourd’hui tout bas. Tu es le seul à le comprendre.</p>
        </blockquote>

        <h2>Parler au nom de la fratrie</h2>
        <ul>
          <li>Répartissez les souvenirs&nbsp;: un par personne, sans doublon.</li>
          <li>Pensez à vos parents, s’ils sont présents. Une phrase pour eux compte beaucoup.</li>
          <li>Évitez les allusions que l’assemblée ne peut pas comprendre, ou expliquez-les d’un mot.</li>
          <li>Désignez celui ou celle qui prendra le relais en cas d’émotion.</li>
        </ul>

        <h2>Écrire ensuite, pour soi</h2>
        <p>Vous êtes désormais le gardien d’une partie de l’histoire commune. Notez vos <Link href="/conseils/ecrire-souvenirs-d-enfance" className={link}>souvenirs d’enfance</Link> sans attendre, même en désordre. Certains trouvent aussi un appui dans l’<Link href="/conseils/ecriture-therapeutique" className={link}>écriture intime</Link>, à leur rythme, sans qu’elle remplace l’aide d’un professionnel si la peine devient trop lourde.</p>
      </>
    ),
    callToAction: "Raconter une enfance partagée, c’est aussi la garder.",
    related: [
      { href: "/conseils/texte-hommage-personne-decedee", label: "Textes courts pour rendre hommage" },
      { href: "/conseils/eloge-funebre", label: "Écrire un éloge funèbre" },
      { href: "/conseils/ecrire-souvenirs-d-enfance", label: "Écrire ses souvenirs d’enfance" },
      { href: "/conseils/texte-hommage-mari-femme", label: "Texte d’hommage à son mari ou à sa femme" },
    ],
  },
  {
    slug: "texte-hommage-mari-femme",
    group: "discours",
    title: "Texte d’hommage à mon mari décédé, à ma femme",
    description:
      "Textes d’hommage à un mari ou à une épouse décédée : courts, tendres, pour une longue vie à deux ou un amour trop bref. À lire soi-même ou à confier à un proche.",
    datePublished: "2026-12-31",
    intro:
      "Un hommage à son conjoint peut tenir en quelques lignes. Dites un moment de votre vie à deux, puis adressez-vous à lui ou à elle. Si vous ne vous sentez pas la force de lire, confiez le texte à un proche : vos mots resteront les vôtres.",
    content: (
      <>
        <h2>Un texte court pour un mari</h2>
        <blockquote>
          <p>Tu dormais du côté de la fenêtre. Je n’ai pas changé de place. Bonne nuit, mon amour.</p>
        </blockquote>

        <h2>Après une longue vie à deux</h2>
        <blockquote>
          <p>Nous avons eu des meubles trop lourds, des enfants trop rapides et des fins de mois trop longues. Nous avons eu surtout des milliers de matins. Tu faisais le café, je faisais semblant de dormir. J’aurais aimé un matin de plus. Mais si le choix m’était donné, je reprendrais les mêmes, dans le même ordre.</p>
        </blockquote>

        <h2>Pour un amour trop bref</h2>
        <blockquote>
          <p>Certains comptent leur vie commune en décennies. Nous la comptons en saisons. Elles furent si pleines que je n’échangerais pas les nôtres. Tu m’as appris qu’un amour ne se mesure pas. Il se tient par la main.</p>
        </blockquote>

        <h2>Un texte court pour une épouse</h2>
        <blockquote>
          <p>Tu entrais dans une pièce et tu ouvrais les rideaux. Depuis, je les ouvre chaque matin. C’est ma façon de te dire bonjour.</p>
        </blockquote>

        <h2>Pour celle qui tenait la maison et bien davantage</h2>
        <blockquote>
          <p>Je croyais savoir faire. Je découvre chaque jour ce que tu faisais sans le dire&nbsp;: l’anniversaire du voisin, le lait d’avance, le mot glissé dans une valise. Tu portais notre vie, et tu la portais légèrement. J’apprends. Sois indulgente.</p>
        </blockquote>

        <h2>Pour les enfants et pour vous</h2>
        <blockquote>
          <p>Votre père vous regardait dormir. Il ne vous l’a sans doute jamais dit. Il restait dans l’encadrement de la porte, et il revenait en souriant. Voilà ce que je voulais vous donner aujourd’hui&nbsp;: la preuve que vous avez été regardés ainsi.</p>
        </blockquote>

        <h2>Quelques repères pour écrire</h2>
        <ol>
          <li>Commencez par une habitude, plutôt que par la rencontre.</li>
          <li>Gardez pour vous ce qui n’appartient qu’à vous.</li>
          <li>Écrivez au passé ou au présent, comme cela vient.</li>
          <li>Ne vous imposez rien&nbsp;: quelques lignes ou un silence sont aussi des hommages.</li>
        </ol>

        <h2>Conserver votre histoire</h2>
        <p>Vos enfants connaissent leurs parents. Ils connaissent rarement le couple d’avant. Racontez-leur la rencontre, la première maison, les années difficiles. Une <Link href="/conseils/lettre-a-ses-enfants" className={link}>lettre à vos enfants</Link> ou un <Link href="/conseils/album-photo-souvenir" className={link}>album de photos légendées</Link> en garderont la trace.</p>
      </>
    ),
    callToAction: "Votre histoire à deux peut encore être racontée.",
    related: [
      { href: "/conseils/texte-hommage-personne-decedee", label: "Textes courts pour rendre hommage" },
      { href: "/conseils/texte-hommage-pere", label: "Texte d’hommage à son père" },
      { href: "/conseils/eloge-funebre", label: "Écrire un éloge funèbre" },
      { href: "/conseils/ecriture-therapeutique", label: "L’écriture thérapeutique" },
    ],
  },
  {
    slug: "texte-hommage-oncle-tante",
    group: "discours",
    title: "Texte d’hommage à ma tante ou à mon oncle décédé",
    description:
      "Textes d’hommage à une tante ou à un oncle décédé, mais aussi à un beau-parent ou à un ami : des exemples à adapter et le ton juste quand la famille est endeuillée.",
    datePublished: "2026-12-31",
    intro:
      "Un neveu ou une nièce peut dire ce que les enfants, trop émus, ne diront pas. Racontez la personne vue de côté : celle des vacances, des fêtes, des confidences. Voici des textes pour une tante, un oncle, un beau-parent ou un ami.",
    content: (
      <>
        <h2>Un texte court pour une tante</h2>
        <blockquote>
          <p>Ma tante, tu avais l’art de prendre notre parti sans jamais fâcher nos parents. Combien de secrets emportes-tu&nbsp;? Les miens sont en de bonnes mains.</p>
        </blockquote>

        <h2>Pour une tante qui comptait comme une mère</h2>
        <blockquote>
          <p>Une mère se reçoit, une tante se choisit un peu. Je t’ai choisie très tôt, un été, parce que tu répondais à toutes mes questions. Tu ne m’as jamais dit que j’étais trop jeune pour comprendre. J’ai grandi dans cette confiance.</p>
        </blockquote>

        <h2>Un texte court pour un oncle</h2>
        <blockquote>
          <p>Mon oncle arrivait toujours en retard et toujours avec un cadeau trop grand. Il nous a appris que la joie prend de la place. Elle en laisse beaucoup, aujourd’hui.</p>
        </blockquote>

        <h2>Pour un oncle, au nom des neveux et nièces</h2>
        <blockquote>
          <p>Nous parlons pour toute la bande des cousins. Tu nous as appris à pêcher, à perdre et à recommencer. Tu ne faisais aucune différence entre tes enfants et nous. Aujourd’hui, nous n’en faisons pas non plus&nbsp;: c’est toute la bande qui a de la peine.</p>
        </blockquote>

        <h2>Pour une belle-mère ou un beau-père</h2>
        <blockquote>
          <p>La première fois que je suis entré chez vous, vous m’avez demandé si j’avais faim. Je n’étais encore personne. Vous avez ajouté une assiette, et cette assiette n’a plus jamais quitté la table. Merci de m’avoir fait une place.</p>
        </blockquote>

        <h2>Pour un ami ou une amie</h2>
        <blockquote>
          <p>La famille nous est donnée. Toi, tu t’es donné tout seul. Vingt ans de conversations interrompues et reprises le lendemain, comme si de rien n’était. Nous en étions restés au milieu d’une phrase. Je la garde ouverte.</p>
        </blockquote>

        <h2>Le ton juste, à la bonne place</h2>
        <ul>
          <li>Demandez aux proches s’ils souhaitent une prise de parole, et combien de temps elle peut durer.</li>
          <li>Commencez par un mot pour le conjoint et les enfants.</li>
          <li>Racontez une scène qu’ils ne connaissent peut-être pas. C’est le plus beau des cadeaux.</li>
          <li>Remettez-leur ensuite une copie de votre texte.</li>
        </ul>

        <h2>Une mémoire partagée</h2>
        <p>Les oncles et les tantes détiennent souvent la version des faits que les parents taisent. Avec les cousins, réunissez photos et anecdotes dans les <Link href="/conseils/archives-familiales" className={link}>archives familiales</Link>, puis replacez chacun dans un <Link href="/conseils/livre-genealogique" className={link}>livre généalogique</Link>.</p>
      </>
    ),
    callToAction: "Chaque famille a son grand raconteur. Gardez ses histoires.",
    related: [
      { href: "/conseils/texte-hommage-personne-decedee", label: "Textes courts pour rendre hommage" },
      { href: "/conseils/eloge-funebre", label: "Écrire un éloge funèbre" },
      { href: "/conseils/texte-hommage-grand-mere", label: "Texte d’hommage à une grand-mère" },
      { href: "/conseils/ecrire-l-histoire-de-sa-famille", label: "Écrire l’histoire de sa famille" },
    ],
  },
];
