import Link from "next/link";
import type { Article } from "@/lib/articles";

const link = "text-navy-dark underline decoration-navy/40 underline-offset-4 hover:text-ink";

export const biographe: Article[] = [
  {
    slug: "ecrivain-prive",
    group: "biographe",
    title: "Écrivain privé : son métier, son prix, comment le choisir",
    description:
      "Un écrivain privé écrit pour un particulier : récit de vie, mémoires, livre de famille. Ce qu’il fait, ce qu’il coûte et les questions à lui poser.",
    datePublished: "2026-12-31",
    intro:
      "Un écrivain privé écrit pour un particulier, et non pour un éditeur. Il recueille vos souvenirs au cours d’entretiens, puis en fait un livre destiné à vos proches. Les mots biographe privé, biographe familial et écrivain biographe désignent le même métier.",
    content: (
      <>
        <h2>Que fait un écrivain privé&nbsp;?</h2>
        <p>Il écoute d’abord. Vous racontez, il prend des notes, il vous demande de préciser une scène ou un prénom. Il met ensuite vos paroles en ordre et en forme, en gardant votre voix. Vous relisez, vous corrigez, et le texte devient peu à peu un livre.</p>
        <p>Ses lecteurs sont vos enfants, vos petits-enfants, parfois quelques amis. Le livre est imprimé en petit nombre et n’est pas vendu en librairie. C’est ce qui le rend «&nbsp;privé&nbsp;»&nbsp;: vous y dites ce que vous voulez, à qui vous voulez.</p>

        <h2>Pour quels projets le solliciter&nbsp;?</h2>
        <ul>
          <li><strong>Le récit de toute une vie</strong>, de l’enfance à aujourd’hui.</li>
          <li><strong>Une seule période</strong>&nbsp;: une jeunesse à l’étranger, une carrière, une guerre, une rencontre.</li>
          <li><strong>L’histoire d’un parent</strong>, à qui ses enfants souhaitent <Link href="/offrir-une-biographie" className={link}>offrir sa biographie</Link>.</li>
          <li><strong>Un témoignage</strong> sur une épreuve traversée, pour ceux qui viendront après.</li>
        </ul>

        <h2>Écrivain privé, écrivain public, prête-plume</h2>
        <p>L’écrivain public rédige surtout des lettres et des dossiers. Le prête-plume écrit un livre qui paraîtra sous le nom d’un autre, souvent chez un éditeur. L’écrivain privé, lui, travaille pour la famille. Le détail se trouve dans l’article sur les différences entre <Link href="/conseils/biographe-prete-plume-ecrivain-public" className={link}>prête-plume, écrivain public et biographe</Link>.</p>

        <h2>Quel est le prix d’un écrivain privé&nbsp;?</h2>
        <p>Il n’existe pas de barème officiel. Chacun facture à l’heure, à la page ou au forfait. Mon tarif est de 55&nbsp;€ de l’heure, soit 440&nbsp;€ la séance&nbsp;: une heure d’entretien et sept heures d’écriture. Une dizaine de séances suffit pour une période de vie, soit environ 4&nbsp;400&nbsp;€. Une vie entière en demande quinze à vingt.</p>
        <p>Vous réglez séance par séance, et vous pouvez vous arrêter quand vous le souhaitez. Tous les chiffres sont sur la page du <Link href="/tarif-biographe" className={link}>tarif d’un écrivain privé ou biographe</Link>.</p>

        <h2>Comment reconnaître celui qui vous convient&nbsp;?</h2>
        <ol>
          <li>Lisez quelques pages de ses livres. Voici, pour ma part, des <Link href="/exemple-biographie-familiale" className={link}>exemples de biographies familiales</Link>.</li>
          <li>Parlez-lui de vive voix. Vous devez vous sentir à l’aise dès le premier échange.</li>
          <li>Demandez quand vous relirez le texte&nbsp;: au fil de l’écriture, ou seulement à la fin.</li>
          <li>Faites préciser ce que le prix comprend, et ce qui s’y ajoute, comme l’impression.</li>
          <li>Lisez <Link href="/avis" className={link}>les avis</Link> de ceux qu’il a accompagnés.</li>
        </ol>

        <h2>Faut-il habiter près de lui&nbsp;?</h2>
        <p>Pas nécessairement. Je me déplace à Paris et dans les Yvelines, et j’accompagne aussi des projets plus lointains comme <Link href="/biographe-a-distance" className={link}>biographe à distance</Link>, en visio. L’essentiel reste la qualité de l’écoute.</p>
      </>
    ),
    callToAction: "Vous cherchez une plume pour votre histoire ? Parlons-en.",
    related: [
      { href: "/tarif-biographe", label: "Tarif d’un écrivain biographe ou privé" },
      { href: "/", label: "Delphine de Lapeyrière, biographe familiale" },
      { href: "/faire-ecrire-sa-biographie", label: "Faire écrire sa biographie, étape par étape" },
      { href: "/conseils/choisir-son-biographe", label: "Trouver et choisir son biographe" },
      { href: "/conseils/biographe-prete-plume-ecrivain-public", label: "Prête-plume, écrivain public ou biographe" },
      { href: "/biographe-a-distance", label: "Biographe à distance, en visio" },
    ],
  },
];
