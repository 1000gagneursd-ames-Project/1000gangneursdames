import { Link } from 'react-router-dom'
import { ROUTES } from '../../../routes'
import { ButtonLink } from '../../../components/ui/Button'
import groupImage from '../../../assets/images/home/group.jpg'

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest'

export function Hero() {
  return (
    <section className="mx-auto grid max-w-[1280px] items-center gap-12 px-4 pt-12 pb-16 sm:px-8 lg:grid-cols-[1fr_440px] lg:gap-16 lg:px-12 lg:pt-20 lg:pb-24 xl:grid-cols-[1fr_480px]">
      <div className="stagger">
        <p className="text-[12px] font-semibold tracking-[.14em] text-gold-deep uppercase sm:text-[13px]">Bienvenue</p>
        <h1 className="mt-5 font-display text-[44px] leading-[1.03] font-medium tracking-[-.025em] text-forest sm:text-[64px] xl:text-[80px]">
          Transformer des vies, ensemble.
        </h1>
        <p className="mt-6 max-w-[560px] text-lg leading-relaxed text-soft sm:text-xl">
          Un mouvement international qui rassemble, forme et connecte les croyants pour une mission commune de foi.
        </p>
        <p className="mt-6 text-[11.5px] font-semibold tracking-[.2em] text-gold-deep sm:text-[12.5px]">
          FORMATION · SERVICE · ÉVANGÉLISATION · ACCOMPAGNEMENT · MULTIPLICATION
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink to={ROUTES.discoverFaith} className="w-auto!">
            Découvrir la foi
          </ButtonLink>
          <Link
            to={ROUTES.register}
            className={`inline-flex h-[54px] items-center justify-center rounded-full px-6 font-semibold text-forest ring-[1.5px] ring-forest transition ring-inset hover:bg-forest hover:text-white ${focus}`}
          >
            Rejoindre une équipe
          </Link>
        </div>
      </div>
      <div className="relative h-[420px] animate-appear sm:h-[540px] lg:h-[600px]">
        <div className="absolute inset-0 overflow-hidden rounded-arch">
          <img
            src={groupImage}
            alt="Groupe de jeunes croyants réunis"
            className="h-full w-full animate-photo-zoom object-cover object-[50%_80%]"
          />
        </div>
        <svg
          className="absolute top-0 right-12 h-[70px] w-[22px] text-gold"
          viewBox="0 0 26 80"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 0H26V80L13 70L0 80Z" fill="currentColor" />
        </svg>
      </div>
    </section>
  )
}
