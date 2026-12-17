import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink text-cream mt-auto">
      <div className="container mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Logo & Description */}
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.png"
                alt="Delphine de Lapeyrière - Biographe"
                width={128}
                height={128}
                className="h-12 md:h-16 w-auto"
              />
              <span className="text-xl md:text-2xl font-serif font-semibold text-cream">
                Delphine, biographe
              </span>
            </div>
            <p className="text-cream/80 text-center md:text-left text-base-lg">
              Biographe familiale, j&apos;écris le livre de votre vie
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-lg font-serif font-semibold mb-4 text-cream">
              Navigation
            </h3>
            <ul className="flex flex-col gap-3 text-base-lg">
              <li>
                <a
                  href="/qui-suis-je"
                  className="hover:text-white transition-colors underline-offset-4 hover:underline"
                >
                  Delphine, biographe familiale
                </a>
              </li>
              <li>
                <a
                  href="/pourquoi-ecrire-ses-memoires"
                  className="hover:text-white transition-colors underline-offset-4 hover:underline"
                >
                  Pourquoi écrire ses mémoires
                </a>
              </li>
              <li>
                <a
                  href="/offrir-une-biographie"
                  className="hover:text-white transition-colors underline-offset-4 hover:underline"
                >
                  Offrir une biographie
                </a>
              </li>
              <li>
                <a
                  href="/faire-ecrire-sa-biographie"
                  className="hover:text-white transition-colors underline-offset-4 hover:underline"
                >
                  Faire écrire sa biographie
                </a>
              </li>
              <li>
                <a
                  href="/tarif-biographe"
                  className="hover:text-white transition-colors underline-offset-4 hover:underline"
                >
                  Tarif écrivain biographe
                </a>
              </li>
              <li>
                <a
                  href="/avis"
                  className="hover:text-white transition-colors underline-offset-4 hover:underline"
                >
                  Avis clients
                </a>
              </li>
              <li>
                <Link
                  href="/conseils"
                  className="hover:text-white transition-colors underline-offset-4 hover:underline"
                >
                  Conseils et articles
                </Link>
              </li>
              <li>
                <a
                  href="/contact"
                  className="hover:text-white transition-colors underline-offset-4 hover:underline"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-lg font-serif font-semibold mb-4 text-cream">
              Contact
            </h3>
            <div className="flex flex-col gap-3 text-base-lg text-cream/80">
              <p className="flex items-center gap-2">
                <span className="material-symbols-outlined text-line">location_on</span>
                <a href="/biographe-versailles-yvelines" className="hover:text-white transition-colors underline-offset-4 hover:underline">Biographe à Versailles, Yvelines et région parisienne</a>
              </p>
              <p>
                <a href="tel:+33619426686" className="hover:text-white transition-colors">
                  06 19 42 66 86
                </a>
              </p>
              <p>
                <a href="mailto:delphine.biographe@gmail.com" className="hover:text-white transition-colors break-all">
                  delphine.biographe@gmail.com
                </a>
              </p>
              <p>
                <a
                  href="/contact"
                  className="hover:text-white transition-colors underline-offset-4 hover:underline"
                >
                  Me contacter
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-cream/20 mt-8 pt-6 text-center text-cream/60 text-sm md:text-base">
          <p className="flex flex-wrap justify-center items-center gap-2">
            <span>© {currentYear} Delphine de Lapeyrière - Tous droits réservés</span>
            <span>•</span>
            <a
              href="/mentions-legales"
              className="hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              Mentions légales
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

