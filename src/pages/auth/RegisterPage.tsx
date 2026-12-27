import { useRef, useState, type FormEvent } from 'react'
import registerImage from '../../assets/images/register.jpg'
import { AuthLayout, PageIntro } from '../../components/auth/AuthLayout'
import { EmailVerification } from '../../components/auth/EmailVerification'
import { FileField } from '../../components/auth/FileField'
import { PasswordStrength } from '../../components/auth/PasswordStrength'
import { StepIndicator } from '../../components/auth/StepIndicator'
import { SuccessMessage } from '../../components/auth/SuccessMessage'
import { Alert } from '../../components/ui/Alert'
import { Arrow, Button, ButtonLink } from '../../components/ui/Button'
import { Checkbox, PasswordField, SelectField, TextField } from '../../components/ui/Field'
import { TextLink } from '../../components/ui/TextLink'
import { register } from '../../features/auth/authService'
import { focusFirstInvalid, hasErrors, type FieldErrors } from '../../features/auth/formHelpers'
import {
  COUNTRIES,
  MAX_MISSIONS,
  MISSIONS,
  RELIGIOUS_BACKGROUNDS,
  type Mission,
  type RegisterResult,
} from '../../features/auth/types'
import { ADULT_AGE, MIN_AGE, ageFrom, documentError, isBlank, isEmail, isPasswordAcceptable } from '../../features/auth/validation'
import { ROUTES } from '../../routes'

const STEPS = ['Toi', 'Ta mission', 'Ton compte'] as const
const NO_BACKGROUND = 'Choisis…'
const DOCUMENT_HINT = 'PDF, JPG ou PNG · 5 Mo max'

type Field =
  | 'firstName'
  | 'lastName'
  | 'email'
  | 'birthDate'
  | 'religiousBackground'
  | 'congregation'
  | 'baptismCertificate'
  | 'identityDocument'
  | 'missions'
  | 'password'
  | 'passwordConfirm'
  | 'guardianName'
  | 'guardianContact'
  | 'charter'

type FormState = {
  firstName: string
  lastName: string
  email: string
  birthDate: string
  country: string
  religiousBackground: string
  congregation: string
  baptismCertificate: File | null
  identityDocument: File | null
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
  email: '',
  birthDate: '',
  country: COUNTRIES[0],
  religiousBackground: '',
  congregation: '',
  baptismCertificate: null,
  identityDocument: null,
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
  /** Account created, waiting for the code sent by e-mail. */
  const [pendingVerification, setPendingVerification] = useState<RegisterResult | null>(null)

  const age = ageFrom(form.birthDate)
  const tooYoung = age !== null && age < MIN_AGE
  const isMinor = age !== null && age < ADULT_AGE

  function update<K extends keyof FormState>(key: K, value: FormState[K], errorKey?: Field) {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [errorKey ?? key]: undefined }))
  }

  /** A refused file is reported as soon as it is picked, not only on "Continuer". */
  function updateDocument(key: 'baptismCertificate' | 'identityDocument', file: File | null) {
    update(key, file)
    if (file) setErrors((prev) => ({ ...prev, [key]: documentError(file) }))
  }

  function toggleMission(mission: Mission) {
    if (!form.missions.includes(mission) && form.missions.length >= MAX_MISSIONS) return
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
        email: isBlank(form.email) ? 'Indique ton e-mail.' : !isEmail(form.email) ? 'Cet e-mail n’est pas valide.' : undefined,
        birthDate: age === null ? 'Indique ta date de naissance.' : age < 0 ? 'Cette date est dans le futur.' : undefined,
        religiousBackground: form.religiousBackground === '' ? 'Choisis ta provenance religieuse.' : undefined,
        congregation: isBlank(form.congregation) ? 'Indique ta congrégation.' : undefined,
        baptismCertificate: documentError(form.baptismCertificate),
        identityDocument: documentError(form.identityDocument),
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

  function goTo(nextStep: number, focusSelector = 'fieldset input:not(:disabled)') {
    setStep(nextStep)
    setErrors({})
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>(focusSelector)?.focus({ preventScroll: true }))
  }

  function editEmail() {
    setPendingVerification(null)
    goTo(1, 'input[name="email"]')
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
    const { baptismCertificate, identityDocument } = form
    if (!baptismCertificate || !identityDocument) {
      goTo(1)
      return
    }
    setLoading(true)
    try {
      const response = await register({
        firstName: form.firstName,
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        birthDate: form.birthDate,
        country: form.country,
        religiousBackground: form.religiousBackground,
        congregation: form.congregation.trim(),
        baptismCertificate,
        identityDocument,
        missions: form.missions,
        password: form.password,
        guardian: isMinor ? { name: form.guardianName.trim(), contact: form.guardianContact.trim() } : undefined,
        acceptedCharter: form.acceptedCharter,
      })
      setPendingVerification(response)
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
      ) : pendingVerification ? (
        <EmailVerification email={form.email.trim()} onVerified={() => setResult(pendingVerification)} onEditEmail={editEmail} />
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
                <TextField label="E-mail" name="email" type="email" autoComplete="email" value={form.email} onChange={(e) => update('email', e.target.value)} error={errors.email} />
                <div className="grid items-start gap-3.5 sm:grid-cols-2">
                  <TextField label="Date de naissance" type="date" autoComplete="bday" value={form.birthDate} onChange={(e) => update('birthDate', e.target.value)} error={errors.birthDate} />
                  <SelectField label="Pays" autoComplete="country-name" options={COUNTRIES} value={form.country} onChange={(e) => update('country', e.target.value)} />
                </div>
                <div className="grid items-start gap-3.5 sm:grid-cols-2">
                  <div className="grid gap-[7px]">
                    <SelectField
                      label="Provenance religieuse"
                      options={[NO_BACKGROUND, ...RELIGIOUS_BACKGROUNDS]}
                      value={form.religiousBackground || NO_BACKGROUND}
                      onChange={(e) => update('religiousBackground', e.target.value === NO_BACKGROUND ? '' : e.target.value)}
                      aria-invalid={errors.religiousBackground ? true : undefined}
                      aria-describedby={errors.religiousBackground ? 'religious-background-error' : undefined}
                    />
                    {errors.religiousBackground && (
                      <p id="religious-background-error" className="text-[13.5px] text-danger">
                        {errors.religiousBackground}
                      </p>
                    )}
                  </div>
                  <TextField label="Congrégation / église locale" value={form.congregation} onChange={(e) => update('congregation', e.target.value)} error={errors.congregation} />
                </div>
                <FileField
                  label="Certificat de baptême"
                  hint={DOCUMENT_HINT}
                  file={form.baptismCertificate}
                  onChange={(file) => updateDocument('baptismCertificate', file)}
                  error={errors.baptismCertificate}
                />
                <FileField
                  label="Pièce d’identité"
                  hint={DOCUMENT_HINT}
                  file={form.identityDocument}
                  onChange={(file) => updateDocument('identityDocument', file)}
                  error={errors.identityDocument}
                />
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
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2" aria-describedby={errors.missions ? 'missions-error' : undefined}>
                  {MISSIONS.map((mission) => {
                    const checked = form.missions.includes(mission)
                    const disabled = !checked && form.missions.length >= MAX_MISSIONS
                    return (
                      <label
                        key={mission}
                        className={`flex h-[52px] items-center gap-2.5 rounded-xl border-[1.5px] px-3.5 text-[15px] font-semibold transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-forest ${
                          checked
                            ? 'cursor-pointer border-forest bg-tint'
                            : disabled
                              ? 'cursor-not-allowed border-line bg-white opacity-50'
                              : 'cursor-pointer border-line bg-white hover:border-line-strong'
                        }`}
                      >
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={checked}
                          disabled={disabled}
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
                  <Button type="button" variant="secondary" disabled={loading} onClick={() => goTo(2)}>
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
