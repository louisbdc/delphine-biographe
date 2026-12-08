type RelatedLink = {
  href: string;
  label: string;
};

type Props = {
  links: RelatedLink[];
};

// Maillage interne : chaque lien porte le mot-clé principal de la page cible (voir docs/seo-mots-cles.md).
export default function RelatedLinks({ links }: Props) {
  return (
    <nav aria-label="À lire aussi" className="py-12 bg-cream border-t border-gold/20">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <p className="text-gold font-bold uppercase tracking-widest text-sm mb-4">À lire aussi</p>
        <ul className="flex flex-col md:flex-row justify-center gap-4 md:gap-10 text-lg">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-navy underline decoration-gold underline-offset-4 hover:text-gold">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
