import { useRef, useState, type FormEvent } from 'react'
import registerImage from '../../assets/images/register.jpg'
import { AuthLayout, PageIntro } from '../../components/auth/AuthLayout'
import { PasswordStrength } from '../../components/auth/PasswordStrength'
import { StepIndicator } from '../../components/auth/StepIndicator'
import { SuccessMessage } from '../../components/auth/SuccessMessage'
import { Alert } from '../../components/ui/Alert'
import { Arrow, Button, ButtonLink } from '../../components/ui/Button'
import { Checkbox, PasswordField, SelectField, TextField } from '../../components/ui/Field'
import { TextLink } from '../../components/ui/TextLink'
import { register } from '../../features/auth/authService'
import { focusFirstInvalid, hasErrors, type FieldErrors } from '../../features/auth/formHelpers'
import { COUNTRIES, MISSIONS, type Mission, type RegisterResult } from '../../features/auth/types'
import { ADULT_AGE, MIN_AGE, ageFrom, isBlank, isPasswordAcceptable } from '../../features/auth/validation'
import { ROUTES } from '../../routes'

const STEPS = ['Toi', 'Ta mission', 'Ton compte'] as const

type Field =
  | 'firstName'
  | 'lastName'
  | 'contact'
  | 'birthDate'
  | 'missions'
  | 'password'
  | 'passwordConfirm'
  | 'guardianName'
  | 'guardianContact'
  | 'charter'

type FormState = {
  firstName: string
  lastName: string
  contact: string
  birthDate: string
  country: string
  missions: Mission[]
  password: string
  passwordConfirm: string
  guardianName: string
  guardianContact: string
  acceptedCharter: boolean
}

const EMPTY_FORM: FormState = {
  firstName: '',
  lastName: '',
  contact: '',
  birthDate: '',
  country: COUNTRIES[0],
  missions: [],
  password: '',
  passwordConfirm: '',
  guardianName: '',
  guardianContact: '',
  acceptedCharter: false,
}

const stepTitleClass = 'mb-1.5 font-display text-2xl font-medium'

export default function RegisterPage() {
  const formRef = useRef<HTMLFormElement>(null)
  const [step, setStep] = useState(1)
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [errors, setErrors] = useState<FieldErrors<Field>>({})
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [result, setResult] = useState<RegisterResult | null>(null)

  const age = ageFrom(form.birthDate)
  const tooYoung = age !== null && age < MIN_AGE
  const isMinor = age !== null && age < ADULT_AGE

  function update<K extends keyof FormState>(key: K, value: FormState[K], errorKey?: Field) {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [errorKey ?? key]: undefined }))
  }

  function toggleMission(mission: Mission) {
    const missions = form.missions.includes(mission)
      ? form.missions.filter((m) => m !== mission)
      : [...form.missions, mission]
    update('missions', missions)
  }

  function validate(currentStep: number): FieldErrors<Field> {
    if (currentStep === 1) {
      return {
        firstName: isBlank(form.firstName) ? 'Indique ton prénom.' : undefined,
        lastName: isBlank(form.lastName) ? 'Indique ton nom.' : undefined,
        contact: isBlank(form.contact) ? 'Indique ton e-mail ou ton numéro.' : undefined,
        birthDate: age === null ? 'Indique ta date de naissance.' : age < 0 ? 'Cette date est dans le futur.' : undefined,
      }
    }
    if (currentStep === 2) {
      return { missions: form.missions.length === 0 ? 'Choisis au moins une mission.' : undefined }
    }
    return {
      password: !isPasswordAcceptable(form.password) ? 'Il faut au moins 8 caractères et un chiffre.' : undefined,
      passwordConfirm:
        form.passwordConfirm === '' || form.passwordConfirm !== form.password
          ? 'Les deux mots de passe ne sont pas identiques.'
          : undefined,
      guardianName: isMinor && isBlank(form.guardianName) ? 'Indique son nom.' : undefined,
      guardianContact: isMinor && isBlank(form.guardianContact) ? 'Indique son e-mail ou son numéro.' : undefined,
      charter: !form.acceptedCharter ? 'Tu dois accepter la charte pour continuer.' : undefined,
    }
  }

  function goTo(nextStep: number) {
    setStep(nextStep)
    setErrors({})
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('fieldset input')?.focus({ preventScroll: true }))
  }

  function next() {
    const stepErrors = validate(step)
    setErrors(stepErrors)
    if (hasErrors(stepErrors)) {
      focusFirstInvalid(formRef.current)
      return
    }
    if (step === 1 && tooYoung) return
    goTo(step + 1)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (step < STEPS.length) {
      next()
      return
    }
    setSubmitError('')
    const stepErrors = validate(3)
    setErrors(stepErrors)
    if (hasErrors(stepErrors)) {
      focusFirstInvalid(formRef.current)
      return
    }
    setLoading(true)
    try {
      const response = await register({
        firstName: form.firstName,
        lastName: form.lastName.trim(),
        contact: form.contact.trim(),
        birthDate: form.birthDate,
        country: form.country,
        missions: form.missions,
        password: form.password,
        guardian: isMinor ? { name: form.guardianName.trim(), contact: form.guardianContact.trim() } : undefined,
        acceptedCharter: form.acceptedCharter,
      })
      setResult(response)
    } catch {
      setSubmitError('Une erreur est survenue. Réessaie dans un instant.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout image={registerImage} imagePosition="center 35%" back={{ to: ROUTES.home, label: 'à l’accueil' }}>
      {result ? (
        <SuccessMessage
          eyebrow="Inscription terminée"
          title={`Bienvenue, ${result.firstName}\u00a0!`}
          action={
            <ButtonLink to={ROUTES.login}>
              Aller à mon espace <Arrow />
            </ButtonLink>
          }
        >
          {result.pendingGuardianApproval
            ? 'Ton compte est créé. Il sera actif dès que ton parent ou tuteur aura donné son accord : nous venons de lui écrire.'
            : 'Ton compte est créé. Ton responsable d’équipe va te contacter dans les prochains jours.'}
        </SuccessMessage>
      ) : (
        <div className="stagger">
          <PageIntro eyebrow="Inscription" title="Rejoindre une équipe" />
          <StepIndicator steps={STEPS} current={step} />

          <form ref={formRef} noValidate onSubmit={handleSubmit} className="mt-8">
            {step === 1 && (
              <fieldset key="step-1" className="grid min-w-0 animate-appear gap-[18px]">
                <legend className={stepTitleClass}>Qui es-tu&nbsp;?</legend>
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <TextField label="Prénom" autoComplete="given-name" value={form.firstName} onChange={(e) => update('firstName', e.target.value)} error={errors.firstName} />
                  <TextField label="Nom" autoComplete="family-name" value={form.lastName} onChange={(e) => update('lastName', e.target.value)} error={errors.lastName} />
                </div>
                <TextField label="E-mail ou téléphone" autoComplete="email" value={form.contact} onChange={(e) => update('contact', e.target.value)} error={errors.contact} />
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <TextField label="Date de naissance" type="date" autoComplete="bday" value={form.birthDate} onChange={(e) => update('birthDate', e.target.value)} error={errors.birthDate} />
                  <SelectField label="Pays" autoComplete="country-name" options={COUNTRIES} value={form.country} onChange={(e) => update('country', e.target.value)} />
                </div>
                {tooYoung && (
                  <Alert>
                    L’inscription est ouverte à partir de <b>{MIN_AGE}&nbsp;ans</b>. En attendant, tu peux envoyer une demande de prière sans compte.
                  </Alert>
                )}
                <Button type="submit">
                  Continuer <Arrow />
                </Button>
              </fieldset>
            )}

            {step === 2 && (
              <fieldset key="step-2" className="grid min-w-0 animate-appear gap-[18px]">
                <legend className={stepTitleClass}>Comment veux-tu servir&nbsp;?</legend>
                <p className="-mt-2 text-[15px] text-soft">Choisis une ou plusieurs missions. Tu pourras changer plus tard.</p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2" aria-describedby={errors.missions ? 'missions-error' : undefined}>
                  {MISSIONS.map((mission) => {
                    const checked = form.missions.includes(mission)
                    return (
                      <label
                        key={mission}
                        className={`flex h-[52px] cursor-pointer items-center gap-2.5 rounded-xl border-[1.5px] px-3.5 text-[15px] font-semibold transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-forest ${
                          checked ? 'border-forest bg-tint' : 'border-line bg-white hover:border-line-strong'
                        }`}
                      >
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={checked}
                          onChange={() => toggleMission(mission)}
                          aria-invalid={errors.missions ? true : undefined}
                        />
                        <span
                          aria-hidden="true"
                          className={`grid size-5 shrink-0 place-items-center rounded-md border-[1.5px] transition-colors ${checked ? 'border-forest bg-forest' : 'border-line'}`}
                        >
                          <svg viewBox="0 0 12 12" className={`size-3 transition-opacity ${checked ? 'opacity-100' : 'opacity-0'}`}>
                            <path d="M2 6.5l2.5 2.5L10 3.5" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
                          </svg>
                        </span>
                        {mission}
                      </label>
                    )
                  })}
                </div>
                {errors.missions && (
                  <p id="missions-error" className="text-[13.5px] text-danger">
                    {errors.missions}
                  </p>
                )}
                <div className="flex gap-3">
                  <Button type="button" variant="secondary" onClick={() => goTo(1)}>
                    ← Retour
                  </Button>
                  <Button type="submit">
                    Continuer <Arrow />
                  </Button>
                </div>
              </fieldset>
            )}

            {step === 3 && (
              <fieldset key="step-3" className="grid min-w-0 animate-appear gap-[18px]">
                <legend className={stepTitleClass}>Sécurise ton compte</legend>
                {submitError && <Alert>{submitError}</Alert>}
                <PasswordField
                  label="Mot de passe"
                  autoComplete="new-password"
                  value={form.password}
                  onChange={(e) => update('password', e.target.value)}
                  error={errors.password}
                  below={<PasswordStrength password={form.password} />}
                />
                <PasswordField
                  label="Confirmer le mot de passe"
                  autoComplete="new-password"
                  value={form.passwordConfirm}
                  onChange={(e) => update('passwordConfirm', e.target.value)}
                  error={errors.passwordConfirm}
                />
                {isMinor && (
                  <div className="grid gap-3.5 rounded-xl border-[1.5px] border-line bg-white p-4">
                    <p className="text-[14.5px] leading-normal text-soft">
                      Tu as moins de {ADULT_AGE}&nbsp;ans&nbsp;: un parent ou tuteur doit donner son accord. Nous lui enverrons un message.
                    </p>
                    <TextField label="Nom du parent ou tuteur" value={form.guardianName} onChange={(e) => update('guardianName', e.target.value)} error={errors.guardianName} />
                    <TextField label="Son e-mail ou téléphone" value={form.guardianContact} onChange={(e) => update('guardianContact', e.target.value)} error={errors.guardianContact} />
                  </div>
                )}
                <Checkbox
                  checked={form.acceptedCharter}
                  onChange={(e) => update('acceptedCharter', e.target.checked, 'charter')}
                  invalid={Boolean(errors.charter)}
                >
                  J’accepte la charte du mouvement et la politique de confidentialité.
                </Checkbox>
                <div className="flex gap-3">
                  <Button type="button" variant="secondary" onClick={() => goTo(2)}>
                    ← Retour
                  </Button>
                  <Button type="submit" loading={loading}>
                    Créer mon compte
                  </Button>
                </div>
              </fieldset>
            )}
          </form>

          <p className="mt-6 text-[15px] text-soft">
            Tu as déjà un compte&nbsp;? <TextLink to={ROUTES.login}>Se connecter</TextLink>
          </p>
        </div>
      )}
    </AuthLayout>
  )
}
