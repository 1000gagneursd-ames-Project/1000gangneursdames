import { Link } from 'react-router-dom'
import { ROUTES } from '../../../routes'
import { ButtonLink } from '../../../components/ui/Button'
import groupImage from '../../../assets/images/home/group.jpg'

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

export function Hero() {
  return (
    <section className="relative flex min-h-[min(88vh,760px)] items-center overflow-hidden bg-forest-dark">
      <img
        src={groupImage}
        alt="Groupe de jeunes croyants réunis"
        className="absolute inset-0 h-full w-full animate-photo-zoom object-cover object-[50%_70%]"
      />
      <div className="absolute inset-0 bg-forest-dark/88 lg:bg-transparent lg:bg-linear-to-r lg:from-forest-dark/95 lg:via-forest-dark/88 lg:via-60% lg:to-forest-dark/70" />
      <div className="stagger relative mx-auto w-full max-w-[1280px] px-4 py-16 text-white sm:px-8 lg:px-12 lg:py-24">
        <h1 className="max-w-[820px] font-display text-[44px] leading-[1.03] font-medium tracking-[-.025em] sm:text-[64px] xl:text-[80px]">
          Transformer des vies, ensemble.
        </h1>
        <p className="mt-6 max-w-[560px] text-lg leading-relaxed text-white/90 sm:text-xl">
          Un mouvement international qui rassemble, forme et connecte les croyants pour une mission commune de foi.
        </p>
        <p className="mt-6 max-w-[560px] text-[11.5px] font-semibold tracking-[.2em] text-gold sm:text-[12.5px]">
          FORMATION · SERVICE · ÉVANGÉLISATION · ACCOMPAGNEMENT · MULTIPLICATION
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink
            to={ROUTES.discoverFaith}
            className="w-auto! bg-white! text-forest! hover:bg-tint! focus-visible:outline-white!"
          >
            Découvrir la foi
          </ButtonLink>
          <Link
            to={ROUTES.register}
            className={`inline-flex h-[54px] items-center justify-center rounded-full px-6 font-semibold text-white ring-[1.5px] ring-white transition ring-inset hover:bg-white hover:text-forest ${focus}`}
          >
            Rejoindre une équipe
          </Link>
        </div>
      </div>
    </section>
  )
}
