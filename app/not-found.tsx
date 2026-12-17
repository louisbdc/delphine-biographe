import Navigation from "@/components/Navigation";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false },
};

const LINKS = [
  { href: "/tarif-biographe", label: "Le tarif d'un écrivain biographe" },
  { href: "/faire-ecrire-sa-biographie", label: "Comment faire écrire sa biographie" },
  { href: "/conseils", label: "Conseils et articles" },
];

export default function NotFound() {
  return (
    <>
      <Navigation />
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-6 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-serif text-ink leading-tight mb-6">Cette page n&apos;existe pas</h1>
          <p className="text-xl text-navy-light leading-relaxed mb-8">
            Le lien que vous avez suivi est peut-être ancien. Voici les pages les plus consultées&nbsp;:
          </p>
          <ul className="space-y-3 text-xl mb-10">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-navy-dark underline underline-offset-4 hover:text-ink">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="/contact" className="btn-primary">
            Prendre rendez-vous
          </a>
        </div>
      </section>
    </>
  );
}
