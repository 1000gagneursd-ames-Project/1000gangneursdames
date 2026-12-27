import { useEffect } from 'react'
import { PublicLayout } from '../../components/layout/PublicLayout'
import { TextLink } from '../../components/ui/TextLink'
import { ROUTES } from '../../routes'

/** Placeholder for public pages that are not written yet. */
export default function ComingSoonPage() {
  useEffect(() => {
    document.title = 'Bientôt disponible · 1 000 Gagneurs d’Âmes'
  }, [])

  return (
    <PublicLayout>
      <div className="mx-auto flex w-full max-w-[560px] flex-col px-5 py-16 lg:py-24">
        <h1 className="font-display text-[32px] text-forest font-medium leading-[1.12] tracking-[-.01em] lg:text-[40px]">
          Bientôt disponible
        </h1>
        <p className="mt-3.5 text-[17px] leading-relaxed text-soft">
          Cette page est en cours de préparation. Reviens très vite&nbsp;!
        </p>
        <p className="mt-6 text-[15px]">
          <TextLink to={ROUTES.home}>Retour à l’accueil</TextLink>
        </p>
      </div>
    </PublicLayout>
  )
}
