import { useRef, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import resetImage from '../../assets/images/reset-password.jpg'
import { AuthLayout, PageIntro } from '../../components/auth/AuthLayout'
import { PasswordRules } from '../../components/auth/PasswordStrength'
import { SuccessMessage } from '../../components/auth/SuccessMessage'
import { Alert } from '../../components/ui/Alert'
import { Arrow, Button, ButtonLink } from '../../components/ui/Button'
import { PasswordField } from '../../components/ui/Field'
import { TextLink } from '../../components/ui/TextLink'
import { resetPassword } from '../../features/auth/authService'
import { focusFirstInvalid, hasErrors, type FieldErrors } from '../../features/auth/formHelpers'
import { AuthError } from '../../features/auth/types'
import { isPasswordAcceptable } from '../../features/auth/validation'
import { ROUTES } from '../../routes'

type Field = 'password' | 'passwordConfirm'

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') ?? ''
  const formRef = useRef<HTMLFormElement>(null)

  const [password, setPassword] = useState('')
  const [passwordConfirm, setPasswordConfirm] = useState('')
  const [errors, setErrors] = useState<FieldErrors<Field>>({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError('')
    const nextErrors: FieldErrors<Field> = {
      password: !isPasswordAcceptable(password) ? 'Il faut au moins 8 caractères et un chiffre.' : undefined,
      passwordConfirm:
        passwordConfirm === '' || passwordConfirm !== password ? 'Les deux mots de passe ne sont pas identiques.' : undefined,
    }
    setErrors(nextErrors)
    if (hasErrors(nextErrors)) {
      focusFirstInvalid(formRef.current)
      return
    }
    setLoading(true)
    try {
      await resetPassword({ token, password })
      setDone(true)
    } catch (error) {
      setFormError(
        error instanceof AuthError && error.code === 'invalid_token'
          ? 'Ce lien n’est plus valable. Demande un nouveau lien depuis « Mot de passe oublié ».'
          : 'Une erreur est survenue. Réessaie dans un instant.',
      )
    } finally {
      setLoading(false)
    }
  }

  const missingToken = token === ''

  return (
    <AuthLayout image={resetImage} back={{ to: ROUTES.login, label: 'à la connexion' }}>
      {done ? (
        <SuccessMessage
          eyebrow="C’est fait"
          title="Mot de passe changé"
          action={
            <ButtonLink to={ROUTES.login}>
              Se connecter <Arrow />
            </ButtonLink>
          }
        >
          Tu peux maintenant te connecter avec ton nouveau mot de passe.
        </SuccessMessage>
      ) : missingToken ? (
        <div className="stagger">
          <PageIntro eyebrow="Nouveau mot de passe" title="Ce lien est incomplet">
            Ouvre le lien reçu par e-mail ou par SMS, ou demande-en un nouveau.
          </PageIntro>
          <ButtonLink to={ROUTES.forgotPassword} className="mt-8">
            Demander un nouveau lien <Arrow />
          </ButtonLink>
        </div>
      ) : (
        <div className="stagger">
          <PageIntro eyebrow="Nouveau mot de passe" title="Choisis ton nouveau mot de passe" />
          <form ref={formRef} noValidate onSubmit={handleSubmit} className="mt-8 grid gap-[18px]">
            {formError && <Alert>{formError}</Alert>}
            <PasswordField
              label="Nouveau mot de passe"
              autoComplete="new-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                setErrors((prev) => ({ ...prev, password: undefined }))
              }}
              error={errors.password}
              below={<PasswordRules password={password} />}
            />
            <PasswordField
              label="Confirmer le mot de passe"
              autoComplete="new-password"
              value={passwordConfirm}
              onChange={(e) => {
                setPasswordConfirm(e.target.value)
                setErrors((prev) => ({ ...prev, passwordConfirm: undefined }))
              }}
              error={errors.passwordConfirm}
            />
            <Button type="submit" loading={loading}>
              Enregistrer <Arrow />
            </Button>
          </form>
          <p className="mt-6 text-[15px] text-soft">
            Lien expiré&nbsp;? <TextLink to={ROUTES.forgotPassword}>Demander un nouveau lien</TextLink>
          </p>
        </div>
      )}
    </AuthLayout>
  )
}
