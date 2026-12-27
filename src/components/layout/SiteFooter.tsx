import { Link } from 'react-router-dom'
import { ROUTES } from '../../routes'

const FOOTER_LINKS = [
  { to: ROUTES.movement, label: 'Valeurs et charte' },
  { to: ROUTES.faq, label: 'Questions fréquentes' },
  { to: ROUTES.privacy, label: 'Confidentialité' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-5 px-4 py-10 text-[15px] text-soft sm:px-8 md:flex-row md:items-center md:gap-10 lg:px-12">
        <span className="font-display text-[17px] font-medium text-ink">1&nbsp;000 Gagneurs d’Âmes</span>
        <span>Plateforme du mouvement · en français</span>
        <nav aria-label="Pied de page" className="flex flex-wrap gap-x-6 md:ml-auto">
          {FOOTER_LINKS.map((l) => (
            <Link key={l.label} to={l.to} className="inline-flex min-h-11 items-center rounded transition-colors hover:text-ink">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
