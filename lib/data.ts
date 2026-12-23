export type Testimonial = {
  id: number;
  text: string;
  author: string;
  /** Version courte pour l'accueil : mots exacts du témoignage, coupes signalées par […]. */
  excerpt?: string;
};

export const testimonials: Testimonial[] = [
  {
    id: 1,
    text: "Delphine a réussi la grande performance de me faire parler en réveillant mes souvenirs, moi qui ai la réputation d'être un taiseux. Mais au fil des nombreux rendez-vous suivis de longues heures de mise en forme d'un récit parfois décousu, elle a fait travailler ma mémoire, a souvent ouvert ma carapace et même a fait surgir mes émotions. Au final elle a ouvert mon cœur. Et pour tout cela, je lui en suis profondément reconnaissant.",
    author: "A.M.",
    excerpt: "Delphine a réussi la grande performance de me faire parler […], moi qui ai la réputation d'être un taiseux.",
  },
  {
    id: 2,
    text: "Je vous félicite pour votre si belle plume ! J'ai dévoré votre livre. Votre écriture est si fluide et vous rendez les situations extrêmement vivantes. Par ailleurs, j'ai appris beaucoup de choses sur l'enfance de mon frère et de la vie de mes parents…",
    author: "V., sœur du biographé",
    excerpt: "J'ai dévoré votre livre. Votre écriture est si fluide et vous rendez les situations extrêmement vivantes. […]",
  },
  {
    id: 3,
    text: "Je suis passionnée par le livre sur la vie de mon beau-frère. J'ai appris plein de choses sur sa petite enfance, son enfance et son adolescence et sa passion pour l'armée… Chaque soir, j'ai hâte de retrouver mon gros livre dans ma chambre. Vous avez vraiment un don exceptionnel pour faire ressurgir les souvenirs.",
    author: "M.D., belle-sœur du biographé",
    excerpt: "[…] Chaque soir, j'ai hâte de retrouver mon gros livre dans ma chambre. Vous avez vraiment un don exceptionnel pour faire ressurgir les souvenirs.",
  },
  {
    id: 4,
    text: "Récit fluide à lire, joyeux mais également profond grâce à une mise en lumière de la personnalité de A avec beaucoup de justesse.",
    author: "B.",
  },
  {
    id: 5,
    text: "Ce fut un véritable honneur de partager avec vous les chapitres de mon parcours. Pouvoir vous confier ces moments de vie et voir votre attention portée à mon récit a été une expérience profondément enrichissante et mémorable.",
    author: "I.D.",
    excerpt: "Ce fut un véritable honneur de partager avec vous les chapitres de mon parcours. […]",
  },
];

export const [featuredTestimonial, ...otherTestimonials] = testimonials;
