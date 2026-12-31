import Link from "next/link";
import type { Article } from "@/lib/articles";

const link = "text-navy-dark underline decoration-navy/40 underline-offset-4 hover:text-ink";

export const livre: Article[] = [
  {
    slug: "mise-en-page-livre",
    group: "biographe",
    title: "Mise en page d’un livre : les règles pour bien faire",
    description:
      "Réussir la mise en page d’un livre de souvenirs : format, marges, police, interligne, titres, photos et vérifications avant d’envoyer le fichier à l’imprimeur.",
    datePublished: "2026-12-24",
    image: "/writing_job.jpg",
    imageAlt: "Des mains sur le clavier d’un ordinateur portable, un texte à l’écran",
    intro:
      "Une bonne mise en page de livre se fait oublier. Choisissez un format courant, une police à empattements de 11 à 12 points, un interligne aéré et des marges généreuses du côté de la reliure. Commencez chaque chapitre en haut de page, et vérifiez toujours un exemplaire d’essai.",
    content: (
      <>
        <h2>Le format et les marges</h2>
        <p>Le format A5 convient à la plupart des récits&nbsp;: il tient dans la main et s’imprime partout. Prévoyez une marge intérieure plus large que les autres, car la reliure en mange une partie. Un centimètre et demi à deux centimètres de tous côtés donnent de l’air.</p>

        <h2>La police et la taille</h2>
        <p>Les polices à empattements, comme Garamond ou Baskerville, se lisent bien sur la durée. Pour des lecteurs âgés, montez à 13 ou 14 points, avec un interligne en proportion. Une seule police pour le texte, une seconde pour les titres au plus.</p>

        <h2>Les règles qui font la différence</h2>
        <ul>
          <li>Un retrait en début de paragraphe, ou un espace entre les paragraphes, jamais les deux.</li>
          <li>Des guillemets français et des espaces insécables avant les signes doubles.</li>
          <li>Pas de titre seul en bas de page, ni de ligne isolée en haut.</li>
          <li>Des numéros de page, sauf sur les pages de titre.</li>
          <li>Un texte justifié, avec la coupure des mots activée.</li>
        </ul>

        <h2>Les pages du début et de la fin</h2>
        <p>Une page de titre, une dédicace si vous le souhaitez, puis un sommaire. À la fin, un arbre généalogique simplifié, une chronologie ou les remerciements. Datez le livre et indiquez le lieu&nbsp;: vos descendants vous en remercieront.</p>

        <h2>Les photos</h2>
        <p>Il faut 300 points par pouce à la taille d’impression. Regroupez-les par cahiers ou placez-les au fil du texte, mais ne mélangez pas les deux. Légendez chacune&nbsp;; l’article sur l’<Link href="/conseils/album-photo-souvenir" className={link}>album photo souvenir</Link> donne des exemples.</p>

        <h2>Quel logiciel&nbsp;?</h2>
        <p>Un traitement de texte suffit pour un récit avec peu d’images, si vous utilisez les styles plutôt que des mises en forme à la main. Un logiciel de mise en page devient utile dès que les photos sont nombreuses.</p>

        <h2>Avant d’imprimer</h2>
        <p>Exportez en PDF, polices incorporées. Relisez sur papier, puis faites relire à quelqu’un qui découvre le texte. Commandez un seul exemplaire, corrigez, et lancez ensuite le tirage. Les prix et les formats sont détaillés dans <Link href="/conseils/imprimer-sa-biographie" className={link}>imprimer sa biographie</Link>.</p>
        <p>Reste à choisir comment <Link href="/conseils/relier-un-livre" className={link}>faire relier le livre</Link>. Si vous préférez ne pas vous occuper de l’écriture, voyez <Link href="/faire-ecrire-sa-biographie" className={link}>comment faire écrire sa biographie</Link>.</p>
      </>
    ),
    callToAction: "Vous avez le texte, il lui manque une forme ?",
    related: [
      { href: "/conseils/imprimer-sa-biographie", label: "Imprimer sa biographie" },
      { href: "/conseils/relier-un-livre", label: "Faire relier un livre" },
      { href: "/conseils/titre-autobiographie", label: "Trouver le titre d’une autobiographie" },
      { href: "/conseils/autoedition-ou-tirage-prive", label: "Autoédition ou tirage privé" },
    ],
  },
  {
    slug: "autoedition-ou-tirage-prive",
    group: "biographe",
    title: "Autoédition ou tirage privé : publier ses mémoires",
    description:
      "Publier ses mémoires en autoédition, à compte d’auteur ou en tirage privé : différences, ISBN, dépôt légal, coûts cachés et choix selon vos lecteurs.",
    datePublished: "2026-12-24",
    intro:
      "Si vos mémoires s’adressent à votre famille, un tirage privé suffit : ni ISBN ni dépôt légal ne sont nécessaires. L’autoédition convient si vous voulez vendre ou diffuser plus largement. Méfiez-vous des contrats à compte d’auteur, où vous payez pour être édité sans garantie de lecteurs.",
    content: (
      <>
        <h2>Quatre voies possibles</h2>
        <ul>
          <li>Le tirage privé&nbsp;: vous imprimez quelques exemplaires pour vos proches.</li>
          <li>L’autoédition&nbsp;: vous êtes l’éditeur, vous assumez la fabrication, la vente et la promotion.</li>
          <li>L’édition classique&nbsp;: une maison choisit votre texte, le finance et vous verse des droits.</li>
          <li>Le compte d’auteur&nbsp;: une société publie votre livre à vos frais.</li>
        </ul>

        <h2>Ce que choisissent les familles</h2>
        <p>Un récit de vie n’a pas toujours besoin d’un public&nbsp;: ses lecteurs sont souvent connus par leur prénom. Le tirage privé garde l’intimité, coûte peu et ne demande aucune démarche. Vous écrivez aussi plus librement, puisque vous savez qui lira.</p>

        <h2>ISBN et dépôt légal</h2>
        <p>La <a href="https://www.bnf.fr/fr/le-depot-legal-de-lautoedition-la-bnf" className={link}>Bibliothèque nationale de France</a> est claire&nbsp;: le dépôt légal devient obligatoire dès qu’un livre est mis à la disposition d’un public, hors du cercle de la famille et des amis, qu’il soit vendu ou donné. L’ISBN, attribué par l’AFNIL ou par une plateforme d’autoédition, identifie le livre dans le commerce. Ce sont deux démarches distinctes.</p>

        <h2>Avant de signer un contrat</h2>
        <ol>
          <li>Qui paie, et quoi exactement&nbsp;?</li>
          <li>À qui appartiennent les droits, et pour combien de temps&nbsp;?</li>
          <li>Combien d’exemplaires devez-vous acheter&nbsp;?</li>
          <li>Où le livre sera-t-il réellement vendu&nbsp;?</li>
        </ol>
        <p>Une maison d’édition classique ne demande pas d’argent à l’auteur. Si la question du paiement arrive vite, prenez le temps de comparer.</p>

        <h2>L’autoédition, un vrai travail</h2>
        <p>Correction, couverture, prix, annonces, envois&nbsp;: tout vous revient. C’est passionnant pour qui aime entreprendre, et décevant pour qui espérait seulement être lu. Un <Link href="/conseils/ecrire-un-temoignage" className={link}>témoignage</Link> sur un sujet précis y trouve plus facilement ses lecteurs qu’une vie entière.</p>

        <h2>Et la vie privée&nbsp;?</h2>
        <p>Publier change la portée de ce que vous écrivez sur les autres. Relisez votre texte à la lumière de l’article <Link href="/conseils/parler-de-ses-proches-dans-un-livre" className={link}>parler de ses proches dans un livre</Link>.</p>

        <h2>En pratique, pour un tirage familial</h2>
        <p>Soignez la <Link href="/conseils/mise-en-page-livre" className={link}>mise en page</Link>, commandez un exemplaire d’essai, puis le nombre voulu, avec deux ou trois de plus pour les naissances à venir. Les ordres de prix sont donnés dans <Link href="/conseils/imprimer-sa-biographie" className={link}>imprimer sa biographie</Link>.</p>
        <p>Vous pouvez aussi <Link href="/faire-ecrire-sa-biographie" className={link}>faire écrire votre biographie</Link>, puis choisir la <Link href="/conseils/relier-un-livre" className={link}>reliure</Link> des exemplaires destinés aux vôtres.</p>
      </>
    ),
    callToAction: "Pour qui écrivez-vous ? La réponse décide de tout le reste.",
    related: [
      { href: "/conseils/imprimer-sa-biographie", label: "Imprimer sa biographie" },
      { href: "/conseils/mise-en-page-livre", label: "La mise en page d’un livre" },
      { href: "/conseils/ecrire-un-temoignage", label: "Écrire un témoignage" },
      { href: "/conseils/parler-de-ses-proches-dans-un-livre", label: "Parler de ses proches dans un livre" },
    ],
  },
  {
    slug: "relier-un-livre",
    group: "biographe",
    title: "Faire relier un livre : quelle reliure choisir ?",
    description:
      "Reliure collée, cousue, à spirale ou artisanale : comment faire relier un livre de famille, un manuscrit ou un carnet ancien, et que demander au relieur.",
    datePublished: "2026-12-24",
    intro:
      "Pour faire relier un livre de famille, la reliure collée suffit à un tirage courant, la reliure cousue dure davantage et s’ouvre mieux. Réservez la reliure artisanale à un exemplaire unique ou à un manuscrit ancien. Dans tous les cas, prévoyez la marge intérieure avant d’imprimer.",
    content: (
      <>
        <h2>Les principales reliures</h2>
        <ul>
          <li>Agrafée&nbsp;: pour un livret de quelques dizaines de pages.</li>
          <li>À spirale&nbsp;: elle s’ouvre à plat, parfaite pour un <Link href="/conseils/recettes-de-famille-livre" className={link}>livre de recettes</Link>, moins pour une bibliothèque.</li>
          <li>Collée, avec couverture souple&nbsp;: c’est celle de la plupart des livres de poche.</li>
          <li>Cousue&nbsp;: les cahiers sont liés par un fil avant d’être collés. Le livre s’ouvre bien et résiste aux lectures.</li>
          <li>Rigide&nbsp;: une couverture cartonnée protège un ouvrage appelé à circuler.</li>
        </ul>

        <h2>Laquelle pour un livre de famille&nbsp;?</h2>
        <p>Pensez à l’usage. Un récit lu une fois et gardé se contente d’une reliure collée de bonne qualité. Un livre que les enfants feuilletteront mérite d’être cousu ou cartonné. Vous pouvez aussi mêler les deux&nbsp;: des exemplaires souples pour tous, un exemplaire relié pour la personne qui a raconté.</p>

        <h2>Confier son livre à un relieur</h2>
        <p>Le relieur d’art travaille à l’unité. Il vous demandera les dimensions, le type de papier, le nombre de pages, puis proposera une toile, un cuir, un papier de garde, un titre doré. Montrez-lui un exemple de ce que vous aimez, fixez votre budget dès le départ et demandez un devis écrit avec un délai.</p>
        <p>Si vous imprimez vous-même les feuilles, consultez-le avant&nbsp;: une reliure cousue exige des pages imposées en cahiers, ce qui ne se rattrape pas ensuite.</p>

        <h2>Relier ou restaurer un document ancien</h2>
        <p>Un carnet de guerre, un cahier d’écolier ou un registre abîmé ne se relie pas comme un livre neuf. Rogner les bords pour les égaliser détruirait une part du document. Demandez une restauration réversible, et faites d’abord numériser chaque page. Les précautions de conservation sont décrites dans <Link href="/conseils/archives-familiales" className={link}>archives familiales</Link>.</p>

        <h2>Les erreurs fréquentes</h2>
        <ol>
          <li>Une marge intérieure trop étroite, et le texte plonge dans la pliure.</li>
          <li>Un papier trop épais, qui empêche le livre de s’ouvrir.</li>
          <li>Un dos trop mince pour porter le titre.</li>
          <li>Une commande entière lancée sans exemplaire d’essai.</li>
        </ol>

        <h2>Avant la reliure, le livre</h2>
        <p>La forme ne fait pas tout. Reprenez la <Link href="/conseils/mise-en-page-livre" className={link}>mise en page</Link> avec soin, vérifiez les prix dans l’article <Link href="/conseils/imprimer-sa-biographie" className={link}>imprimer sa biographie</Link>, et gardez pour la fin le plaisir de choisir la toile.</p>
        <p>Le texte lui-même reste à écrire&nbsp;? Découvrez les étapes pour <Link href="/faire-ecrire-sa-biographie" className={link}>faire écrire sa biographie</Link>.</p>
      </>
    ),
    callToAction: "Un beau livre commence par une belle histoire.",
    related: [
      { href: "/conseils/imprimer-sa-biographie", label: "Imprimer sa biographie" },
      { href: "/conseils/mise-en-page-livre", label: "La mise en page d’un livre" },
      { href: "/conseils/archives-familiales", label: "Classer ses archives familiales" },
      { href: "/conseils/recettes-de-famille-livre", label: "Faire un livre de recettes de famille" },
    ],
  },
];
