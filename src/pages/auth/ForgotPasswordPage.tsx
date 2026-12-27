import { useEffect, useRef, useState, type FormEvent } from 'react'
import forgotImage from '../../assets/images/forgot-password.jpg'
import { AuthLayout, PageIntro } from '../../components/auth/AuthLayout'
import { SuccessMessage } from '../../components/auth/SuccessMessage'
import { Alert } from '../../components/ui/Alert'
import { Arrow, Button, ButtonLink } from '../../components/ui/Button'
import { TextField } from '../../components/ui/Field'
import { TextLink, textLinkClass } from '../../components/ui/TextLink'
import { requestPasswordReset } from '../../features/auth/authService'
import { focusFirstInvalid } from '../../features/auth/formHelpers'
import { isBlank } from '../../features/auth/validation'
import { ROUTES } from '../../routes'

const RESEND_DELAY_S = 30

export default function ForgotPasswordPage() {
  const formRef = useRef<HTMLFormElement>(null)
  const [contact, setContact] = useState('')
  const [error, setError] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [loading, setLoading] = useState(false)
  const [sentTo, setSentTo] = useState<string | null>(null)
  const [countdown, setCountdown] = useState(0)

  useEffect(() => {
    if (countdown <= 0) return
    const timer = window.setTimeout(() => setCountdown((s) => s - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [countdown])

  async function send(value: string) {
    setLoading(true)
    setSubmitError('')
    try {
      await requestPasswordReset(value)
      setSentTo(value)
      setCountdown(RESEND_DELAY_S)
    } catch {
      setSubmitError('Une erreur est survenue. Réessaie dans un instant.')
    } finally {
      setLoading(false)
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isBlank(contact)) {
      setError('Indique ton e-mail ou ton numéro de téléphone.')
      focusFirstInvalid(formRef.current)
      return
    }
    void send(contact.trim())
  }

  return (
    <AuthLayout image={forgotImage} back={{ to: ROUTES.login, label: 'à la connexion' }}>
      {sentTo ? (
        <SuccessMessage
          eyebrow="Lien envoyé"
          title="Regarde tes messages"
          action={
            <>
              {/* Mock only: the real link arrives by e-mail or SMS. */}
              <ButtonLink to={`${ROUTES.resetPassword}?token=demo`}>
                Simuler l’ouverture du lien <Arrow />
              </ButtonLink>
              <p className="mt-5 text-[15px] text-soft">
                Rien reçu&nbsp;?{' '}
                {countdown > 0 ? (
                  <span>Renvoyer dans {countdown}&nbsp;s</span>
                ) : (
                  <button type="button" className={textLinkClass} disabled={loading} onClick={() => void send(sentTo)}>
                    {loading ? 'Envoi…' : 'Renvoyer le lien'}
                  </button>
                )}
              </p>
            </>
          }
        >
          Si un compte existe pour <b className="text-ink">{sentTo}</b>, tu vas recevoir un lien valable 30&nbsp;minutes. Pense à regarder dans les courriers
          indésirables.
        </SuccessMessage>
      ) : (
        <div className="stagger">
          <PageIntro eyebrow="Mot de passe oublié" title="Pas de souci, ça arrive">
            Indique l’e-mail ou le téléphone de ton compte. Nous t’envoyons un lien pour choisir un nouveau mot de passe.
          </PageIntro>
          <form ref={formRef} noValidate onSubmit={handleSubmit} className="mt-8 grid gap-[18px]">
            {submitError && <Alert>{submitError}</Alert>}
            <TextField
              label="E-mail ou téléphone"
              autoComplete="username"
              value={contact}
              onChange={(e) => {
                setContact(e.target.value)
                setError('')
              }}
              error={error}
            />
            <Button type="submit" loading={loading}>
              Envoyer le lien <Arrow />
            </Button>
          </form>
          <p className="mt-6 text-[15px] text-soft">
            Tu t’en souviens&nbsp;? <TextLink to={ROUTES.login}>Se connecter</TextLink>
          </p>
        </div>
      )}
    </AuthLayout>
  )
}
