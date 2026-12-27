import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import loginImage from '../../assets/images/login.jpg'
import { AuthLayout, PageIntro } from '../../components/auth/AuthLayout'
import { SuccessMessage } from '../../components/auth/SuccessMessage'
import { Alert } from '../../components/ui/Alert'
import { Arrow, Button } from '../../components/ui/Button'
import { Checkbox, PasswordField, TextField } from '../../components/ui/Field'
import { TextLink } from '../../components/ui/TextLink'
import { login } from '../../features/auth/authService'
import { canAnimateLayout, focusFirstInvalid, hasErrors, type FieldErrors } from '../../features/auth/formHelpers'
import { AuthError } from '../../features/auth/types'
import { isBlank } from '../../features/auth/validation'
import { ROUTES } from '../../routes'

type Field = 'contact' | 'password'

const LEAVE_DURATION_MS = 650

export default function LoginPage() {
  const navigate = useNavigate()
  const formRef = useRef<HTMLFormElement>(null)
  const leaveTimer = useRef<number | undefined>(undefined)

  const [contact, setContact] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [errors, setErrors] = useState<FieldErrors<Field>>({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => () => window.clearTimeout(leaveTimer.current), [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError('')
    const nextErrors: FieldErrors<Field> = {
      contact: isBlank(contact) ? 'Indique ton e-mail ou ton numéro de téléphone.' : undefined,
      password: password === '' ? 'Indique ton mot de passe.' : undefined,
    }
    setErrors(nextErrors)
    if (hasErrors(nextErrors)) {
      focusFirstInvalid(formRef.current)
      return
    }

    setLoading(true)
    try {
      await login({ contact: contact.trim(), password, rememberMe })
      setDone(true)
    } catch (error) {
      setFormError(error instanceof AuthError ? `${error.message} Vérifie et réessaie.` : 'Une erreur est survenue. Réessaie dans un instant.')
    } finally {
      setLoading(false)
    }
  }

  // The two panels slide back to their usual place before opening the sign-up page.
  function goToRegister(event: MouseEvent<HTMLAnchorElement>) {
    if (!canAnimateLayout()) return
    event.preventDefault()
    setLeaving(true)
    leaveTimer.current = window.setTimeout(() => navigate(ROUTES.register), LEAVE_DURATION_MS)
  }

  return (
    <AuthLayout image={loginImage} back={{ to: ROUTES.home, label: 'à l’accueil' }} reversed leaving={leaving}>
      {done ? (
        <SuccessMessage
          eyebrow="Connexion réussie"
          title="Content de te revoir !"
          action={<p className="text-[15px] text-soft">Ton espace membre arrive bientôt.</p>}
        >
          Tu es bien connecté·e.
        </SuccessMessage>
      ) : (
        <div className="stagger">
          <PageIntro eyebrow="Connexion" title="Content de te revoir">
            Connecte-toi pour retrouver ton équipe, tes formations et tes missions.
          </PageIntro>

          <form ref={formRef} noValidate onSubmit={handleSubmit} className="mt-8 grid gap-[18px]">
            {formError && <Alert>{formError}</Alert>}
            <TextField
              label="E-mail ou téléphone"
              autoComplete="username"
              value={contact}
              onChange={(e) => {
                setContact(e.target.value)
                setErrors((prev) => ({ ...prev, contact: undefined }))
              }}
              error={errors.contact}
            />
            <PasswordField
              label="Mot de passe"
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                setErrors((prev) => ({ ...prev, password: undefined }))
              }}
              error={errors.password}
              labelAside={
                <TextLink to={ROUTES.forgotPassword} className="text-sm">
                  Mot de passe oublié&nbsp;?
                </TextLink>
              }
            />
            <Checkbox checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)}>
              Rester connecté sur cet appareil
            </Checkbox>
            <Button type="submit" loading={loading}>
              Se connecter <Arrow />
            </Button>
          </form>

          <p className="mt-6 text-[15px] text-soft">
            Pas encore de compte&nbsp;?{' '}
            <TextLink to={ROUTES.register} onClick={goToRegister}>
              Rejoindre une équipe
            </TextLink>
          </p>
        </div>
      )}
    </AuthLayout>
  )
}
