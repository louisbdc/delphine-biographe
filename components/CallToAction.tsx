import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

interface CallToActionProps {
  title: string;
  /** Ce qui se passe après l'appel, propre à la page : ne pas répéter une phrase d'une page à l'autre. */
  children: ReactNode;
}

export default function CallToAction({ title, children }: CallToActionProps) {
  return (
    <section className="section bg-cream-dark">
      <div className="wrap">
        <div className="flex max-w-[860px] flex-col items-start gap-6 md:flex-row md:gap-10">
          <Image
            src="/delphine_first_page.jpg"
            alt="Delphine de Lapeyrière"
            width={264}
            height={264}
            sizes="132px"
            className="h-[96px] w-[96px] shrink-0 rounded-full object-cover md:h-[132px] md:w-[132px]"
          />
          <div>
            <h2 className="h2 mb-4">{title}</h2>
            <p className="mb-8">{children}</p>
            <div className="flex flex-col items-start gap-x-8 gap-y-4 sm:flex-row sm:items-center">
              <Link href="/contact" className="btn-primary">Prendre rendez-vous</Link>
              <a href="tel:+33619426686" className="inline-flex min-h-[44px] items-center whitespace-nowrap text-xl font-bold text-ink">
                06 19 42 66 86
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
