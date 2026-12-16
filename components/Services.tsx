export default function Services() {
  return (
    <section className="py-20 bg-cream-dark">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-ink mb-4">
            Comment puis-je vous aider ?
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Card 1: Pour qui ? */}
          <a
            href="/offrir-une-biographie"
            className="group bg-white rounded-2xl px-10 py-8 shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="bg-cream-dark w-16 h-16 rounded-full flex items-center justify-center mb-6 transition-colors">
              <span className="material-symbols-outlined text-4xl text-navy-light">
                face_4
              </span>
            </div>
            <h3 className="text-2xl font-serif font-semibold leading-tight mb-4 text-ink">Pour qui ?</h3>
            <p className="text-lg text-navy-light mb-4">
              Offrir une biographie à un parent, ou l&apos;écrire pour soi : toute vie vaut la peine d&apos;être racontée.
            </p>
            <span className="text-navy-dark underline underline-offset-4 group-hover:text-ink flex items-center gap-2">
              Offrir une biographie
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </span>
          </a>

          {/* Card 2: Comment ? */}
          <a
            href="/faire-ecrire-sa-biographie"
            className="group bg-white rounded-2xl px-10 py-8 shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="bg-cream-dark w-16 h-16 rounded-full flex items-center justify-center mb-6 transition-colors">
              <span className="material-symbols-outlined text-4xl text-navy-light">
                edit_note
              </span>
            </div>
            <h3 className="text-2xl font-serif font-semibold leading-tight mb-4 text-ink">Comment ?</h3>
            <p className="text-lg text-navy-light mb-4">
              Faire écrire sa biographie : des entretiens à votre rythme, une écoute attentive, mon savoir-faire afin de créer un livre qui vous ressemble, vivant et fidèle à vos souvenirs.
            </p>
            <span className="text-navy-dark underline underline-offset-4 group-hover:text-ink flex items-center gap-2">
              Voir les étapes, du café au livre{" "}
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </span>
          </a>

          {/* Card 3: Combien ? */}
          <a
            href="/tarif-biographe"
            className="group bg-white rounded-2xl px-10 py-8 shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="bg-cream-dark w-16 h-16 rounded-full flex items-center justify-center mb-6 transition-colors">
              <span className="material-symbols-outlined text-4xl text-navy-light">
                euro
              </span>
            </div>
            <h3 className="text-2xl font-serif font-semibold leading-tight mb-4 text-ink">Tarifs</h3>
            <p className="text-lg text-navy-light mb-4">
              Il faut compter 55 euros × 8 heures par séance. Chaque séance est réglée en avance.
            </p>
            <span className="text-navy-dark underline underline-offset-4 group-hover:text-ink flex items-center gap-2">
              Voir le tarif d&apos;un écrivain biographe{" "}
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

