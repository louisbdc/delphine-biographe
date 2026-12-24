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
    <nav aria-label="À lire aussi" className="section bg-cream-dark/40">
      <div className="wrap-read">
        <h2 className="mb-6 font-serif text-2xl font-medium text-ink">À lire aussi</h2>
        <ul className="grid gap-x-10 gap-y-4 text-lg md:grid-cols-2">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="link">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
