import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Logo } from '../brand/Logo'
import { ButtonLink } from '../ui/Button'
import { TextLink } from '../ui/TextLink'
import { ROUTES } from '../../routes'

const NAV_LINKS = [
  { to: ROUTES.home, label: 'Accueil', end: true },
  { to: ROUTES.movement, label: 'Le mouvement', end: false },
  { to: ROUTES.discoverFaith, label: 'Découvrir la foi', end: false },
  { to: ROUTES.faq, label: 'Questions fréquentes', end: false },
]

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `inline-flex min-h-11 items-center rounded text-[15px] whitespace-nowrap underline-offset-[8px] decoration-2 transition-colors hover:text-forest ${
    isActive ? 'font-semibold text-forest underline decoration-gold' : 'text-soft'
  }`

/** Ancre de l'accueil : un simple Link, jamais marqué comme page active. */
const SUPPORT_LINK = { to: `${ROUTES.home}#soutenir`, label: 'Soutenir' }

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const burgerRef = useRef<HTMLButtonElement>(null)

  // Close the mobile menu on every navigation (adjust state during render).
  const [menuPath, setMenuPath] = useState(pathname)
  if (menuPath !== pathname) {
    setMenuPath(pathname)
    setOpen(false)
  }

  // Close on Escape and give focus back to the burger.
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        burgerRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="border-b border-line bg-paper/90 backdrop-blur">
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex h-[72px] max-w-[1280px] items-center gap-6 px-4 sm:px-8 lg:px-12"
      >
        <Link
          to={ROUTES.home}
          className="flex min-h-11 shrink-0 items-center rounded-full"
          aria-label="1 000 Gagneurs d’Âmes — accueil"
        >
          <Logo className="h-11 w-auto" />
        </Link>
        <div className="ml-auto hidden items-center gap-5 lg:flex xl:gap-7">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={navLinkClass}>
              {l.label}
            </NavLink>
          ))}
          <Link to={SUPPORT_LINK.to} className={navLinkClass({ isActive: false })}>
            {SUPPORT_LINK.label}
          </Link>
        </div>
        <div className="ml-auto flex items-center gap-4 lg:ml-6">
          <TextLink to={ROUTES.login} className="hidden min-h-11 items-center text-sm sm:inline-flex">
            Connexion
          </TextLink>
          <ButtonLink to={ROUTES.register} className="w-auto! h-11! text-sm whitespace-nowrap max-sm:hidden">
            Rejoindre une équipe
          </ButtonLink>
          <button
            ref={burgerRef}
            type="button"
            className="-mr-2 grid size-11 place-items-center rounded-full text-forest lg:hidden"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((o) => !o)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>
      <div
        id="menu-mobile"
        hidden={!open}
        className="max-h-[calc(100dvh-113px)] flex-col gap-1 overflow-y-auto *:shrink-0 border-t border-line bg-paper px-4 py-4 text-[17px] not-[[hidden]]:flex sm:px-8 lg:hidden!"
      >
        {NAV_LINKS.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            onClick={() => setOpen(false)}
            className={(s) => `${navLinkClass(s)} text-[17px]! py-2.5`}
          >
            {l.label}
          </NavLink>
        ))}
        <Link
          to={SUPPORT_LINK.to}
          onClick={() => setOpen(false)}
          className={`${navLinkClass({ isActive: false })} text-[17px]! py-2.5`}
        >
          {SUPPORT_LINK.label}
        </Link>
        <TextLink to={ROUTES.login} onClick={() => setOpen(false)} className="mt-2 inline-flex min-h-11 items-center self-start">
          Connexion
        </TextLink>
        <ButtonLink to={ROUTES.register} onClick={() => setOpen(false)} className="mt-2">
          Rejoindre une équipe
        </ButtonLink>
      </div>
    </header>
  )
}
