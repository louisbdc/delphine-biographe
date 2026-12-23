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
    <nav aria-label="À lire aussi" className="py-12 bg-cream border-t border-line">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="mb-6 font-serif text-2xl font-medium text-ink">À lire aussi</h2>
        <ul className="grid gap-x-10 gap-y-4 text-lg md:grid-cols-2">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-navy-dark underline decoration-navy/40 underline-offset-4 hover:text-ink">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
