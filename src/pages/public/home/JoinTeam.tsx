import { ROUTES } from '../../../routes'
import { ButtonLink, Arrow } from '../../../components/ui/Button'

const STEPS = [
  ['01', 'Je m’inscris', 'Un formulaire simple et sécurisé, et je choisis ma mission.'],
  ['02', 'Mon profil est validé', 'L’équipe vérifie chaque profil pour garder la plateforme sûre.'],
  ['03', 'J’accède aux ressources', 'Formations et outils pour agir dès mon arrivée.'],
] as const

export function JoinTeam() {
  return (
    <section id="rejoindre" className="mx-auto max-w-[1280px] scroll-mt-20 px-4 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="rounded-3xl border border-line bg-white p-6 sm:p-10 lg:p-14">
        <div className="grid gap-10 lg:grid-cols-[380px_1fr] lg:gap-16">
          <div>
            <p className="text-[13px] font-semibold tracking-[.14em] text-gold-deep uppercase">Inscription et intégration</p>
            <h2 className="mt-3 font-display text-[34px] leading-[1.1] font-medium text-forest sm:text-[42px]">
              Rejoindre une équipe
            </h2>
            <p className="mt-4 leading-relaxed text-soft">
              L’intégration repose sur un engagement sincère envers Christ, une volonté de grandir et une disposition à servir.{' '}
              <b className="font-semibold text-ink">Dès 16 ans</b> (autorisation parentale pour les mineurs).
            </p>
            <ButtonLink to={ROUTES.register} className="mt-7 w-auto!">
              Je m’inscris <Arrow />
            </ButtonLink>
          </div>
          <ol className="stagger grid content-start gap-8 sm:grid-cols-3">
            {STEPS.map(([num, title, text]) => (
              <li key={num}>
                <p className="font-mono text-[13px] text-gold-deep">{num}</p>
                <h3 className="mt-2 font-display text-[21px] font-medium text-forest">{title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-soft">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
