const FACTS = [
  ['Définition', 'Équipier formé ayant participé à une première mission encadrée.'],
  ['Source', 'Rapports reçus et vérifiés par l’équipe.'],
  ['Mise à jour', '—'],
] as const

export function Goal2030() {
  return (
    <section className="bg-forest-dark text-white">
      <div className="mx-auto grid max-w-[1280px] items-start gap-8 px-4 py-12 sm:px-8 lg:grid-cols-[1fr_520px] lg:gap-20 lg:px-12 lg:py-14">
        <div>
          <h2 className="font-display text-[30px] leading-[1.1] font-medium tracking-tight sm:text-[38px]">Objectif 2030</h2>
          <p className="mt-3 text-lg leading-relaxed text-white/80">
            1&nbsp;000 équipiers formés ayant participé à une première mission encadrée d’ici octobre 2030
          </p>
          <p className="mt-4 flex flex-wrap items-center gap-3 text-white/70">Chiffres publiés à partir du pilote.</p>
        </div>
        <dl className="grid gap-4 text-[15px]">
          {FACTS.map(([term, def]) => (
            <div key={term} className="grid gap-1 border-t border-white/15 pt-3 sm:grid-cols-[120px_1fr] sm:gap-4">
              <dt className="pt-0.5 font-mono text-[12px] tracking-[.14em] text-gold uppercase">{term}</dt>
              <dd className="text-white/80">{def}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
