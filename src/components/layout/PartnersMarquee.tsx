import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../../routes'

// Contenu provisoire, en attendant la liste réelle des partenaires.
// Assez de répétitions pour qu'une liste dépasse la largeur d'un grand écran.
const ITEMS = Array.from({ length: 10 }, (_, i) => i)

function PartnerList({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul className="flex shrink-0" aria-hidden={duplicate || undefined}>
      {ITEMS.map((i) => {
        // Un seul lien pour le clavier et les lecteurs d'écran : les répétitions sont décoratives.
        const repeated = duplicate || i > 0
        return (
          <li key={i} aria-hidden={repeated || undefined}>
            <Link
              to={`${ROUTES.home}#devenir-partenaire`}
              tabIndex={repeated ? -1 : undefined}
              className="flex h-10 items-center px-8 whitespace-nowrap hover:underline focus-visible:-outline-offset-4 focus-visible:outline-white"
            >
              Votre logo ici · Devenez partenaire
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

export function PartnersMarquee() {
  const [paused, setPaused] = useState(false)

  return (
    <section className="flex bg-forest text-sm text-white" aria-label="Partenaires de la mission">
      <div className="min-w-0 flex-1 overflow-hidden">
        {/* Au focus clavier, la piste revient au départ pour que le lien actif soit visible. */}
        <div
          className={`flex w-max has-[:focus-visible]:animate-none motion-reduce:animate-none ${
            paused ? 'animate-none' : 'animate-marquee hover:[animation-play-state:paused]'
          }`}
        >
          <PartnerList />
          <PartnerList duplicate />
        </div>
      </div>
      <button
        type="button"
        aria-pressed={paused}
        aria-label="Mettre en pause le défilement"
        onClick={() => setPaused((p) => !p)}
        className="grid h-10 w-11 shrink-0 cursor-pointer place-items-center border-l border-white/20 hover:bg-forest-dark focus-visible:-outline-offset-4 focus-visible:outline-white motion-reduce:hidden"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
          {paused ? <path d="M3 1.5v11L12.5 7z" /> : <path d="M3 2h3v10H3zM8 2h3v10H8z" />}
        </svg>
      </button>
    </section>
  )
}
