const KEYWORDS = ['Croissance', 'Impact', 'Réseau'] as const

const GOALS = [
  ['Mobilisation Active', 'Atteindre et mobiliser 1 000 membres actifs dédiés à la mission.'],
  ['Extension Mondiale', "Déployer notre réseau à l'échelle internationale pour une influence spirituelle globale."],
  ['Écosystème Social', "Création d'un écosystème spirituel et social interconnecté et en constante évolution"],
] as const

/** Vision text provided by the team (docs/contenus/vision.md), word for word. */
export function Vision() {
  return (
    <section id="vision" className="mx-auto max-w-[1280px] scroll-mt-32 px-4 py-20 sm:px-8 lg:px-12 lg:py-28" aria-labelledby="vision-titre">
      <div className="max-w-[760px]">
        <h2 id="vision-titre" className="font-display text-[34px] leading-[1.1] font-medium text-forest sm:text-[42px]">
          Vision et Ambition
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-soft italic">
          "Nos objectifs de croissance et d'impact mondial pour transformer des vies à travers le monde entier."
        </p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Croissance Impact Réseau">
          {KEYWORDS.map((word) => (
            <li key={word} className="rounded-full bg-tint px-3.5 py-1.5 text-[13px] font-semibold tracking-[.08em] text-forest uppercase">
              {word}
            </li>
          ))}
        </ul>
      </div>

      <div className="stagger mt-10 grid gap-4 md:grid-cols-3">
        {GOALS.map(([title, text]) => (
          <article key={title} className="rounded-2xl border border-line bg-white p-6">
            <h3 className="font-display text-[22px] font-medium text-forest">{title}</h3>
            <p className="mt-2.5 leading-relaxed text-soft">{text}</p>
          </article>
        ))}
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <p className="font-display text-[24px] leading-snug text-forest sm:text-[28px]">
            « La moisson est grande, mais il y a peu d’ouvriers. » Cette parole de notre Seigneur Jésus-Christ n’est pas un vain mot. Parce que la
            vision du Christ est de faire de toute la terre le lieu où Il règne dans chaque cœur, nous portons ce fardeau avec conviction : que
            toutes les oreilles entendent, et que chaque vie voie le Christ glorifié.
          </p>
          <p className="mt-6 border-l-[3px] border-gold pl-4 text-lg font-semibold text-gold-deep">
            En Christ Jésus, nous sommes UN, comme les enfants d’un même Père et d’une même famille.
          </p>
        </div>
        <div className="grid content-start gap-5 text-[17px] leading-relaxed text-soft">
          <p>
            1000 Gagneurs d’Âmes est un mouvement international qui a pour mission de révéler l’amour du Christ au monde. Il rassemble une
            génération d’élite, formée et accompagnée pour affermir sa foi et partager le témoignage de sa transformation avec son entourage,
            sans distinction de sexe, d’ethnie, de race ou de région.
          </p>
          <p>
            Chaque membre devient un maillon stratégique pour la transformation des vies dans son pays et sa communauté, en manifestant et en
            développant les talents que Dieu lui a confiés.
          </p>
          <p>
            1000 Gagneurs d’Âmes forme et accompagne chaque enfant de Dieu pour qu’il devienne un vase d’honneur, un instrument utile dans la
            maison du Seigneur. Chaque membre bénéficie d’un accompagnement spirituel et professionnel, afin de vivre en équilibre entre sa foi
            et sa vie professionnelle.
          </p>
        </div>
      </div>
    </section>
  )
}
