import { useEffect, useRef, useState, type FormEvent } from 'react'
import { resendEmailCode, verifyEmailCode } from '../../features/auth/authService'
import { focusFirstInvalid } from '../../features/auth/formHelpers'
import { AuthError, RESEND_DELAY_SECONDS, VERIFICATION_CODE_LENGTH } from '../../features/auth/types'
import { Alert } from '../ui/Alert'
import { Arrow, Button } from '../ui/Button'
import { TextField } from '../ui/Field'
import { textLinkClass } from '../ui/TextLink'
import { PageIntro } from './AuthLayout'

type EmailVerificationProps = {
  email: string
  onVerified: () => void
  onEditEmail: () => void
}

const GENERIC_ERROR = 'Une erreur est survenue. Réessaie dans un instant.'
const disabledLinkClass = 'cursor-not-allowed font-semibold text-soft'

function newCountdown() {
  const now = Date.now()
  return { now, deadline: now + RESEND_DELAY_SECONDS * 1000 }
}

/** Asks for the code sent by e-mail before the registration is confirmed. */
export function EmailVerification({ email, onVerified, onEditEmail }: EmailVerificationProps) {
  const formRef = useRef<HTMLFormElement>(null)
  const [code, setCode] = useState('')
  const [codeError, setCodeError] = useState<string>()
  const [formError, setFormError] = useState('')
  const [status, setStatus] = useState('')
  const [verifying, setVerifying] = useState(false)
  const [resending, setResending] = useState(false)
  const [{ now, deadline }, setCountdown] = useState(newCountdown)

  const secondsLeft = Math.max(0, Math.ceil((deadline - now) / 1000))
  const resendDisabled = secondsLeft > 0 || resending || verifying

  function focusInput() {
    formRef.current?.querySelector('input')?.focus()
  }

  // Move keyboard / screen-reader focus to the code field.
  useEffect(focusInput, [])

  useEffect(() => {
    const timer = setInterval(() => {
      const time = Date.now()
      setCountdown((prev) => ({ ...prev, now: time }))
      if (time >= deadline) clearInterval(timer)
    }, 250)
    return () => clearInterval(timer)
  }, [deadline])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError('')
    setStatus('')
    if (code.length !== VERIFICATION_CODE_LENGTH) {
      setCodeError(`Le code contient ${VERIFICATION_CODE_LENGTH} chiffres.`)
      focusFirstInvalid(formRef.current)
      return
    }
    setCodeError(undefined)
    setVerifying(true)
    try {
      await verifyEmailCode(email, code)
      onVerified()
    } catch (error) {
      if (error instanceof AuthError && error.code === 'invalid_code') {
        setCodeError(error.message)
        focusFirstInvalid(formRef.current)
      } else {
        setFormError(GENERIC_ERROR)
      }
    } finally {
      setVerifying(false)
    }
  }

  async function handleResend() {
    setFormError('')
    setStatus('')
    setResending(true)
    try {
      await resendEmailCode(email)
      setCountdown(newCountdown())
      setCode('')
      setCodeError(undefined)
      setStatus('Un nouveau code a été envoyé.')
      // The button is disabled again: keep the focus on the page.
      focusInput()
    } catch {
      setFormError(GENERIC_ERROR)
    } finally {
      setResending(false)
    }
  }

  return (
    <div className="stagger">
      <PageIntro eyebrow="Vérification" title="Vérifie ton e-mail">
        Nous avons envoyé un code à {VERIFICATION_CODE_LENGTH} chiffres à <b className="wrap-anywhere">{email}</b>.
      </PageIntro>

      <form ref={formRef} noValidate onSubmit={handleSubmit} className="mt-8 grid gap-[18px]">
        {formError && <Alert>{formError}</Alert>}
        <TextField
          label="Code de vérification"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={VERIFICATION_CODE_LENGTH}
          value={code}
          onChange={(e) => {
            setCode(e.target.value.replace(/\D/g, ''))
            setCodeError(undefined)
          }}
          error={codeError}
        />
        <Button type="submit" loading={verifying} disabled={resending}>
          Valider le code <Arrow />
        </Button>
      </form>

      <div>
        <p role="status" className="mt-4 text-[15px] text-forest empty:mt-0">
          {status}
        </p>
        <div className="mt-6 flex flex-wrap justify-between gap-x-6 gap-y-3 text-[15px]">
          <button type="button" disabled={resendDisabled} onClick={handleResend} className={resendDisabled ? disabledLinkClass : textLinkClass}>
            Renvoyer le code{secondsLeft > 0 && ` (${secondsLeft} s)`}
          </button>
          <button
            type="button"
            disabled={verifying || resending}
            onClick={onEditEmail}
            className={verifying || resending ? disabledLinkClass : textLinkClass}
          >
            Modifier mon e-mail
          </button>
        </div>
      </div>
    </div>
  )
}
