"use client";

import { useState } from "react";
import BiographyBookModal from "./BiographyBookModal";
import { EXCERPTS } from "@/lib/excerpts";

export default function BiographyExcerpts() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeExcerpt = EXCERPTS.find((e) => e.id === activeId) ?? null;

  return (
    <>
      <section className="py-20 bg-cream-dark/40">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-serif font-medium text-ink leading-tight mb-6">
              Quelques extraits de biographies
            </h2>
            <p className="text-lg text-navy-light italic max-w-2xl mx-auto">
              Cliquez sur un extrait pour l&apos;ouvrir comme un livre.
            </p>
            <p className="mt-4 text-lg">
              <a href="/exemple-biographie-familiale" className="text-navy-dark underline underline-offset-4 hover:text-ink">
                Lire ces exemples de biographies familiales en entier
              </a>
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {EXCERPTS.map((excerpt) => (
              <button
                key={excerpt.id}
                type="button"
                onClick={() => setActiveId(excerpt.id)}
                aria-label={`Ouvrir l'extrait : ${excerpt.title}`}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl hover:border-navy hover:-translate-y-1 transition-all duration-300 flex flex-col text-left group cursor-pointer"
              >
                <h3 className="text-2xl font-serif font-medium text-ink mb-3">
                  {excerpt.title}
                </h3>
                <p lang="fr" className="text-navy-light italic leading-relaxed flex-1 mb-6">
                  {excerpt.teaser}
                </p>
                <span className="self-start text-navy-light font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                  Ouvrir l&apos;extrait
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {activeExcerpt && (
        <BiographyBookModal
          excerpt={activeExcerpt}
          onClose={() => setActiveId(null)}
        />
      )}
    </>
  );
}
