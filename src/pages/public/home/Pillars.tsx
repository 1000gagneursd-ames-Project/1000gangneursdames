const PILLARS = [
  ['01.', 'Formation continue', 'Des leçons courtes et un exercice, à ton rythme.'],
  ['02.', 'Service actif', 'Des sorties en équipe, avec un responsable.'],
  ['03.', 'Évangélisation', 'Partager sa foi avec respect, sans pression.'],
  ['04.', 'Accompagnement', 'Une personne pour le suivi, et son remplaçant.'],
  ['05.', 'Multiplication des leaders', 'Chaque équipier peut, à son tour, aider un nouvel équipier.'],
] as const

export function Pillars() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12" aria-labelledby="piliers">
      <div className="border-t border-line pt-14">
        <h2 id="piliers" className="font-display text-[34px] leading-[1.1] font-medium text-forest sm:text-[42px]">
          Mission
        </h2>
        <p className="mt-3 text-[13px] font-semibold tracking-[.14em] text-gold-deep">ET LES CINQ PILIERS.</p>
        <p className="mt-4 max-w-[680px] text-lg leading-relaxed text-soft italic">
          "Les fondements de notre action quotidienne reposent sur une stratégie de croissance spirituelle."
        </p>
      </div>
      <div className="stagger grid gap-10 pt-10 pb-20 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
        {PILLARS.map(([num, title, text]) => (
          <article key={num}>
            <p className="font-mono text-[13px] text-gold-deep">{num}</p>
            <h3 className="mt-3 font-display text-[24px] font-medium tracking-tight text-forest">{title}</h3>
            <p className="mt-2.5 leading-relaxed text-soft">{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
