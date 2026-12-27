import { Link } from 'react-router-dom'
import { ROUTES } from '../../../routes'
import churchImage from '../../../assets/images/home/ghana-church.jpg'

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

/** Symbole « la Fenêtre et le Signet » (forme + croix évidée). */
function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 60" aria-hidden="true">
      <defs>
        <mask id="home-mark-cross" maskUnits="userSpaceOnUse" x="0" y="0" width="40" height="60">
          <rect width="40" height="60" fill="white" />
          <rect x="18.5" y="10" width="3" height="29" fill="black" />
          <rect x="12" y="18.5" width="16" height="3" fill="black" />
        </mask>
      </defs>
      <path mask="url(#home-mark-cross)" d="M2 58 V20 A18 18 0 0 1 38 20 V58 L20 47 Z" fill="currentColor" />
    </svg>
  )
}

export function FinalCall() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="appel">
      <img src={churchImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-forest-dark/80" />
      <div className="stagger relative mx-auto max-w-[900px] px-4 py-24 text-center text-white sm:px-8 lg:py-32">
        <Mark className="mx-auto h-6 w-4 text-gold" />
        <h2 id="appel" className="mt-6 font-display text-[36px] leading-[1.08] font-medium sm:text-[54px]">
          Deviens l’un des 1&nbsp;000.
        </h2>
        <p className="mt-5 text-lg text-white/80">Formé(e), accompagné(e), envoyé(e). Ta place t’attend.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            to={ROUTES.register}
            className={`inline-flex h-[54px] items-center justify-center rounded-full bg-white px-6 font-semibold text-forest transition hover:bg-tint ${focus}`}
          >
            Rejoindre une équipe
          </Link>
          <Link
            to={ROUTES.discoverFaith}
            className={`inline-flex h-[54px] items-center justify-center rounded-full px-6 font-semibold ring-[1.5px] ring-white transition ring-inset hover:bg-white hover:text-forest ${focus}`}
          >
            Découvrir la foi
          </Link>
        </div>
      </div>
    </section>
  )
}
