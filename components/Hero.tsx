import Image from "next/image";

export default function Hero() {
  return (
    <header className="relative min-h-[70vh] md:min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background Overlay for Contrast */}
      <div className="absolute inset-0 bg-cream/75 md:bg-transparent md:bg-gradient-to-r md:from-cream md:via-cream/95 md:to-transparent z-10 w-full md:w-3/4"></div>

      {/* Hero Image */}
      <div className="absolute inset-0 w-full h-full z-0">
        <Image
          src="/hero.jpg"
          alt="Journal intime écrit à la main - Illustration biographie familiale"
          fill
          className="object-cover object-[60%_center] md:object-[70%_center]"
          sizes="(max-width: 767px) 250vw, 100vw"
          priority
        />
      </div>

      <div className="container mx-auto px-6 relative z-20 flex flex-col md:flex-row items-center">
        <div className="md:w-3/4 lg:w-3/5 max-w-3xl text-left py-12 fade-in">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-semibold text-ink leading-[1.1]">
            Delphine de Lapeyrière, biographe familiale{" "}
            <span className="block mt-4 text-xl sm:text-2xl font-sans font-normal leading-snug text-navy-light">
              à Versailles et en région parisienne
            </span>
          </h1>
          <p className="mt-7 font-dancing text-[1.75rem] sm:text-3xl md:text-4xl leading-snug text-ink">
            Votre vie est unique, écrivons-la ensemble&nbsp;!
          </p>
          <div className="mt-10 flex flex-col sm:flex-row sm:items-baseline gap-6 sm:gap-8">
            <a
              href="#contact"
              className="bg-navy text-white text-xl sm:text-2xl md:text-[1.625rem] font-bold leading-tight sm:leading-none px-8 sm:px-11 py-4 rounded-full shadow-lg hover:bg-navy-dark transition-colors text-center sm:whitespace-nowrap"
            >
              Prendre rendez-vous
            </a>
            <a
              href="/tarif-biographe"
              className="inline-block py-2 text-xl text-ink underline underline-offset-4 hover:text-navy-dark whitespace-nowrap"
            >
              Voir les tarifs
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

