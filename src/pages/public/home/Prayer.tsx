import letterImage from '../../../assets/images/home/c-letter.jpg'

export function Prayer() {
  return (
    <section className="grid bg-tint lg:grid-cols-2" aria-labelledby="priere">
      <div className="stagger px-4 py-16 sm:px-8 lg:py-24 lg:pr-16 lg:pl-12 xl:pl-[max(48px,calc((100vw-1280px)/2+48px))]">
        <p className="text-[13px] font-semibold tracking-[.14em] text-forest uppercase">Prière et accompagnement</p>
        <h2 id="priere" className="mt-4 font-display text-[36px] leading-[1.08] font-medium text-forest sm:text-[50px]">
          Tu n’as pas à porter cela seul(e).
        </h2>
        <p className="mt-5 max-w-[460px] text-lg leading-relaxed text-soft">
          Bientôt disponible. Cet espace ouvrira quand une permanence sera assurée pour répondre à chaque demande.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            disabled
            className="cursor-not-allowed rounded-full bg-line px-6 py-3.5 font-semibold text-soft"
          >
            Demander la prière · bientôt
          </button>
        </div>
        <p className="mt-4 text-[15px] text-soft">Cet outil n’est pas un canal d’urgence.</p>
      </div>
      <div className="h-[280px] lg:h-auto">
        <img src={letterImage} alt="" className="h-full w-full object-cover" />
      </div>
    </section>
  )
}
