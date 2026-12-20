import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Logo } from '../brand/Logo'

type AuthLayoutProps = {
  /** Photo shown in the arch (hidden on phones). */
  image: string
  imagePosition?: string
  back: { to: string; label: string }
  /**
   * Photo on the left, form on the right. The two panels slide into place
   * when the page opens (used by the login page).
   */
  reversed?: boolean
  /** Plays the slide back before leaving a reversed page. */
  leaving?: boolean
  children: ReactNode
}

/** Shared layout of every account page: form + photo in an arch. */
export function AuthLayout({ image, imagePosition = 'center', reversed = false, leaving = false, children }: AuthLayoutProps) {
  const formMotion = reversed ? (leaving ? 'lg:animate-to-left' : 'lg:animate-from-left') : ''
  const photoMotion = reversed ? (leaving ? 'lg:animate-to-right' : 'lg:animate-from-right') : ''

  return (
    <div className="grid min-h-screen overflow-x-clip lg:grid-cols-2">
      <section className={`flex flex-col px-5 lg:px-14 ${formMotion}`}>
        <header className="flex h-[84px] items-center justify-between gap-4 lg:h-[112px]">
          <Link to="/" className="rounded-lg" aria-label="1 000 Gagneurs d’Âmes, accueil">
            <Logo />
          </Link>
        </header>
        <main className="mx-auto flex w-full max-w-[460px] flex-1 flex-col justify-center pb-14 pt-6">{children}</main>
      </section>

      <aside
        aria-hidden="true"
        className={`sticky top-0 hidden h-screen flex-col items-center justify-center gap-8 bg-tint p-12 lg:flex ${
          reversed ? 'z-10 lg:order-first' : ''
        } ${photoMotion}`}
      >
        <div className="h-[min(560px,62vh)] w-full max-w-[420px] overflow-hidden rounded-arch shadow-[0_30px_60px_-30px_rgba(28,64,48,.4)]">
          <img src={image} alt="" className="size-full animate-photo-zoom object-cover" style={{ objectPosition: imagePosition }} />
        </div>
        <div className="max-w-[420px] animate-appear text-center">
          <p className="font-display text-[26px] font-medium leading-snug text-forest">Transformer des vies, ensemble.</p>
          <p className="mt-2 text-[15px] font-semibold text-gold-deep">Former · Servir · Transmettre · Multiplier</p>
        </div>
      </aside>
    </div>
  )
}

type PageIntroProps = {
  eyebrow: string
  title: ReactNode
  children?: ReactNode
}

/** Small gold label + big title + intro sentence, identical on every page. */
export function PageIntro({ eyebrow, title, children }: PageIntroProps) {
  return (
    <>
      <p className="flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[.14em] text-gold-deep">
        <span aria-hidden="true" className="h-[3px] w-6 rounded-full bg-gold" />
        {eyebrow}
      </p>
      <h1 className="mt-3 font-display text-[32px] font-medium leading-[1.12] tracking-[-.01em] lg:text-[40px]">{title}</h1>
      {children && <p className="mt-3.5 text-[17px] leading-relaxed text-soft">{children}</p>}
    </>
  )
}
