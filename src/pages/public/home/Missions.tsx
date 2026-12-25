export function Missions() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 pt-20 sm:px-8 lg:px-12 lg:pt-28" aria-labelledby="missions">
      <h2 id="missions" className="mb-8 font-display text-[34px] leading-[1.1] font-medium text-forest sm:text-[42px]">
        Missions ouvertes au public
      </h2>
      <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
        <p className="font-display text-[22px] text-forest">Aucune mission ouverte au public pour le moment.</p>
        <p className="mt-2 leading-relaxed text-soft">Les équipiers retrouvent leurs missions dans leur espace.</p>
        <p className="mt-4 border-t border-line pt-4 leading-relaxed text-soft">
          Les actions sociales sont ouvertes à tous, quelle que soit leur foi, avec ou sans inscription ou don.
        </p>
      </div>
    </section>
  )
}
