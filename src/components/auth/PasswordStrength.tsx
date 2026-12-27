import { MIN_PASSWORD_LENGTH, PASSWORD_RULES, passwordScore } from '../../features/auth/validation'

const LEVELS = [
  { label: '', color: '' },
  { label: 'Faible', color: 'bg-danger' },
  { label: 'Moyen', color: 'bg-warning' },
  { label: 'Bon', color: 'bg-forest-light' },
  { label: 'Très bon', color: 'bg-forest' },
]

/** Four-segment bar + one-word level (used at sign-up). */
export function PasswordStrength({ password }: { password: string }) {
  const score = passwordScore(password)
  const level = LEVELS[score]
  return (
    <div className="mt-1">
      <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
        {PASSWORD_RULES.map((rule, index) => (
          <span key={rule.id} className={`h-1 rounded transition-colors duration-300 ${index < score ? level.color : 'bg-sand'}`} />
        ))}
      </div>
      <p className="mt-2 text-[13.5px] text-soft" aria-live="polite">
        {password
          ? `Sécurité : ${level.label || 'Faible'}`
          : `${MIN_PASSWORD_LENGTH} caractères minimum, avec au moins un chiffre.`}
      </p>
    </div>
  )
}

/** Checklist of the rules, ticked live (used when choosing a new password). */
export function PasswordRules({ password }: { password: string }) {
  return (
    <ul className="mt-0.5 grid gap-2 sm:grid-cols-2" aria-live="polite">
      {PASSWORD_RULES.map((rule) => {
        const ok = rule.test(password)
        return (
          <li key={rule.id} className={`flex items-center gap-2 text-sm transition-colors ${ok ? 'text-ink' : 'text-soft'}`}>
            <span
              className={`grid size-[18px] shrink-0 place-items-center rounded-full border-[1.5px] transition-colors ${
                ok ? 'border-forest bg-forest' : 'border-line'
              }`}
            >
              <svg viewBox="0 0 12 12" className={`size-2.5 transition-opacity ${ok ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true">
                <path d="M2 6.5l2.5 2.5L10 3.5" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
              </svg>
            </span>
            {rule.label}
            <span className="sr-only">{ok ? ' : respecté' : ' : pas encore'}</span>
          </li>
        )
      })}
    </ul>
  )
}
