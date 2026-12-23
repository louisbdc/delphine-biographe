import Image from "next/image";
import { featuredTestimonial } from "@/lib/data";

export default function Hero() {
  return (
    <header className="pb-8 pt-4 md:pb-20 md:pt-14">
      <div className="wrap grid items-center gap-5 md:grid-cols-[1.05fr_1fr] md:gap-[72px]">
        <Image
          src="/Delphine.jpg"
          alt="Delphine de Lapeyrière, carnet en main, pendant un entretien"
          width={1280}
          height={1085}
          sizes="(min-width: 768px) 45vw, 100vw"
          priority
          className="aspect-[2/1] w-full max-md:max-h-[45vh] rounded-card object-cover object-[70%_22%] md:order-2 md:aspect-[5/4] md:object-[70%_30%]"
        />
        <div>
          <h1 className="h1 max-md:text-[2rem]">Delphine de Lapeyrière, biographe familiale</h1>
          <p className="lead mt-4 md:mt-6">
            J’écoute vos souvenirs, une heure à la fois, et j’en fais un livre pour votre famille.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4 md:mt-8">
            <a href="#contact" className="btn-primary">
              Prendre rendez-vous
            </a>
            <a href="/tarif-biographe" className="link hidden text-lg md:inline">
              Voir les tarifs
            </a>
          </div>
          <p className="mt-3 text-navy-light">À Versailles, à Paris ou en visio.</p>
          <figure className="mt-5 md:mt-8">
            <blockquote className="font-serif text-[1.25rem] leading-snug text-ink md:text-[1.4rem]">
              «&nbsp;{featuredTestimonial.excerpt}&nbsp;»
            </blockquote>
            <figcaption className="mt-1 text-navy-light">{featuredTestimonial.author}</figcaption>
          </figure>
        </div>
      </div>
    </header>
  );
}
