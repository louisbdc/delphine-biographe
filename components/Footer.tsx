import Image from "next/image";
import AccessibilityControls from "@/components/AccessibilityControls";

const LINKS = [
  { href: "/qui-suis-je", label: "Delphine, biographe familiale" },
  { href: "/pourquoi-ecrire-ses-memoires", label: "Pourquoi écrire ses mémoires" },
  { href: "/offrir-une-biographie", label: "Offrir une biographie" },
  { href: "/faire-ecrire-sa-biographie", label: "Faire écrire sa biographie" },
  { href: "/tarif-biographe", label: "Tarif écrivain biographe" },
  { href: "/exemple-biographie-familiale", label: "Exemples de biographies" },
  { href: "/avis", label: "Avis clients" },
  { href: "/conseils", label: "Conseils et articles" },
  { href: "/contact", label: "Contact" },
];

const linkClass = "text-cream underline-offset-4 hover:underline";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-ink pb-28 pt-14 text-[17px] text-[#C9D2DA] lg:pb-14">
      <div className="wrap grid gap-10 md:grid-cols-3">
        <div>
          <Image src="/logo-delphine.png" alt="Logo à la plume" width={392} height={259} sizes="121px" className="mb-5 hidden h-20 w-auto md:block brightness-0 invert" />
          <p className="font-serif text-xl font-medium text-cream">Delphine de Lapeyrière</p>
          <p className="mt-2 text-[17px]">
            Biographe familiale à{" "}
            <a href="/biographe-versailles-yvelines" className={linkClass}>
              Versailles et dans les Yvelines
            </a>
            ,{" "}
            <a href="/biographe-paris" className={linkClass}>
              à Paris et dans les Hauts-de-Seine
            </a>
            , ou{" "}
            <a href="/biographe-a-distance" className={linkClass}>
              à distance, en visio
            </a>
          </p>
          <p className="mt-6 text-[17px]">
            <a href="tel:+33619426686" className={linkClass}>06 19 42 66 86</a>
            <br />
            <a href="mailto:delphine.biographe@gmail.com" className={`${linkClass} break-all`}>
              delphine.biographe@gmail.com
            </a>
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-x-5 gap-y-2 md:grid-cols-1">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={linkClass}>{link.label}</a>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-4">
          <AccessibilityControls />
          <p className="text-[15px]">
            © {currentYear} Delphine de Lapeyrière
            <br />
            <a href="/mentions-legales" className={linkClass}>Mentions légales</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
