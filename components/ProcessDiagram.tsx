type Step = {
  mark: string;
  title: string;
  text: string;
};

// Mêmes étapes et mêmes intitulés que `components/Timeline.tsx` sur /faire-ecrire-sa-biographie.
const STEPS: Step[] = [
  { mark: "Un café", title: "Nous faisons connaissance", text: "Après un premier appel, nous nous rencontrons autour d’un café ou en visio." },
  { mark: "1 h", title: "Les entretiens", text: "Chez vous. Vous racontez, je note." },
  { mark: "7 h", title: "L’écriture", text: "J’écris. Vous relisez, corrigez, ajoutez." },
  { mark: "Imprimé", title: "Le livre", text: "Photos choisies, titre trouvé\u00a0: l’imprimeur fait un bon à tirer, puis vos exemplaires." },
];
const LAST_LOOP_STEP = 2;

const penStroke = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;

// Schéma en HTML : le texte reste réel et lisible, seuls les traits de plume sont en SVG.
export default function ProcessDiagram() {
  return (
    <ol className="relative grid gap-6 lg:grid-cols-4 lg:gap-0 lg:pb-32">
      {STEPS.map((step, index) => (
        <li key={step.title} className="grid grid-cols-[6.4rem_1fr] gap-x-4 lg:block lg:pr-8">
          <p className="font-serif row-span-3 text-[1.75rem] leading-none text-navy-dark lg:text-[3rem]">{step.mark}</p>
          <h3 className="h3 mb-1 lg:mt-3">{step.title}</h3>
          <p>{step.text}</p>
          {index === LAST_LOOP_STEP && (
            <div className="col-span-2 mt-4 flex items-start gap-3 text-ink lg:absolute lg:bottom-0 lg:left-1/4 lg:mt-0 lg:block lg:w-1/2 lg:pr-8">
              <svg aria-hidden="true" viewBox="0 0 34 44" className="h-11 w-8 shrink-0 text-navy lg:hidden">
                <path d="M30 40C12 41 4 31 6 19 7 12 11 8 17 5" strokeWidth="2.4" {...penStroke} />
                <path d="M9 4.5 18 4.6 15.6 13" strokeWidth="2" {...penStroke} />
              </svg>
              <svg aria-hidden="true" viewBox="0 0 500 44" className="hidden w-full text-navy lg:block">
                <path d="M452 4C446 30 380 38 262 38 140 38 52 33 40 7" strokeWidth="2.4" {...penStroke} />
                <path d="M32 17 39.5 5.5 51 13" strokeWidth="2" {...penStroke} />
              </svg>
              <p className="lg:mt-2 lg:text-center">
                Puis nous recommençons&nbsp;: 10 séances pour un récit ciblé, 15 à 20 pour une biographie complète.
              </p>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
