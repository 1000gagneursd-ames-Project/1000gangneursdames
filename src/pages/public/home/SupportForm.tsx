import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Alert } from '../../../components/ui/Alert'
import { Arrow, Button } from '../../../components/ui/Button'
import { TextField } from '../../../components/ui/Field'
import { submitSupport } from '../../../features/engagement/engagementService'
import {
  FREQUENCIES,
  PAYMENT_METHODS,
  PRESET_AMOUNTS,
  SUPPORT_KINDS,
  type Frequency,
  type PaymentMethod,
  type SupportKind,
} from '../../../features/engagement/types'
import { focusFirstInvalid, hasErrors, type FieldErrors } from '../../../features/auth/formHelpers'
import { isBlank } from '../../../features/auth/validation'
import { ChoiceGroup } from './ChoiceGroup'

const OTHER_AMOUNT = 'other'
type AmountChoice = (typeof PRESET_AMOUNTS)[number] | typeof OTHER_AMOUNT

type Field = 'amount' | 'customAmount' | 'frequency' | 'kind' | 'paymentMethod' | 'fullName' | 'contact'

type FormState = {
  amount: AmountChoice | null
  customAmount: string
  frequency: Frequency | null
  kind: SupportKind | null
  paymentMethod: PaymentMethod | null
  fullName: string
  contact: string
}

const EMPTY_FORM: FormState = {
  amount: null,
  customAmount: '',
  frequency: null,
  kind: null,
  paymentMethod: null,
  fullName: '',
  contact: '',
}

/** Whole number of FCFA typed by hand ("10 000" is accepted), or null when invalid. */
function parseAmount(value: string): number | null {
  const digits = value.replace(/\s/g, '')
  if (!/^\d+$/.test(digits)) return null
  const amount = Number(digits)
  return Number.isSafeInteger(amount) && amount > 0 ? amount : null
}

function formatAmount(choice: AmountChoice): string {
  return choice === OTHER_AMOUNT ? 'Autre montant' : `${choice.toLocaleString('fr-FR')}\u00a0FCFA`
}

const cardClass = 'min-w-0 rounded-2xl border border-line bg-white p-5 sm:p-8'

export function SupportForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLDivElement>(null)
  const restarting = useRef(false)
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [errors, setErrors] = useState<FieldErrors<Field>>({})
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [sent, setSent] = useState(false)

  const isFinancial = form.kind === 'Financier'
  /* The amount only counts for a financial support (or while the kind is not chosen yet). */
  const amountApplies = form.kind === null || isFinancial

  // Move the focus to the confirmation, then back to the form when starting over.
  useEffect(() => {
    if (sent) {
      successRef.current?.focus()
    } else if (restarting.current) {
      restarting.current = false
      formRef.current?.querySelector<HTMLElement>('input')?.focus()
    }
  }, [sent])

  function update<K extends Field>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  function updateKind(kind: SupportKind) {
    update('kind', kind)
    if (kind !== 'Financier') setForm((prev) => ({ ...prev, amount: null, customAmount: '' }))
    setErrors((prev) => ({ ...prev, amount: undefined, customAmount: undefined, paymentMethod: undefined }))
  }

  function validate(): FieldErrors<Field> {
    return {
      amount: isFinancial && form.amount === null ? 'Choisissez un montant.' : undefined,
      customAmount:
        amountApplies && form.amount === OTHER_AMOUNT && parseAmount(form.customAmount) === null
          ? 'Indiquez un montant entier supérieur à 0.'
          : undefined,
      frequency: form.frequency === null ? 'Choisissez une fréquence.' : undefined,
      kind: form.kind === null ? 'Choisissez un type de don.' : undefined,
      paymentMethod: isFinancial && form.paymentMethod === null ? 'Choisissez un moyen de paiement.' : undefined,
      fullName: isBlank(form.fullName) ? 'Indiquez votre nom et vos prénoms.' : undefined,
      contact: isBlank(form.contact) ? 'Indiquez votre numéro WhatsApp ou votre e-mail.' : undefined,
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (loading) return
    setSubmitError('')
    const nextErrors = validate()
    setErrors(nextErrors)
    const { frequency, kind } = form
    if (hasErrors(nextErrors) || frequency === null || kind === null) {
      focusFirstInvalid(formRef.current)
      return
    }
    const amount = form.amount === OTHER_AMOUNT ? parseAmount(form.customAmount) : form.amount
    setLoading(true)
    try {
      await submitSupport({
        amount: isFinancial ? (amount ?? 0) : 0,
        frequency,
        kind,
        paymentMethod: isFinancial ? (form.paymentMethod ?? undefined) : undefined,
        fullName: form.fullName.trim(),
        contact: form.contact.trim(),
      })
      setSent(true)
    } catch {
      setSubmitError('Une erreur est survenue. Réessayez dans un instant.')
    } finally {
      setLoading(false)
    }
  }

  function restart() {
    restarting.current = true
    setForm(EMPTY_FORM)
    setErrors({})
    setSent(false)
  }

  if (sent) {
    return (
      <div className={cardClass}>
        <div ref={successRef} role="status" tabIndex={-1} className="animate-appear">
          <p className="font-display text-2xl font-medium text-forest">Merci pour votre soutien&nbsp;!</p>
          <p className="mt-3 leading-relaxed text-soft">Démonstration : aucun paiement n'est effectué pour l'instant.</p>
        </div>
        <Button type="button" onClick={restart} className="mt-6">
          Faire un autre don
        </Button>
      </div>
    )
  }

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit} aria-label="Formulaire de soutien" className={`${cardClass} grid gap-6`}>
      {submitError && <Alert>{submitError}</Alert>}
      {amountApplies && (
        <>
          <ChoiceGroup
            legend="Montant"
            hint="Pour un don financier."
            options={[...PRESET_AMOUNTS, OTHER_AMOUNT]}
            format={formatAmount}
            isChecked={(v) => v === form.amount}
            onToggle={(amount) => {
              update('amount', amount)
              setErrors((prev) => ({ ...prev, customAmount: undefined }))
            }}
            error={errors.amount}
          />
          {form.amount === OTHER_AMOUNT && (
            <TextField
              label="Autre montant (FCFA)"
              inputMode="numeric"
              autoComplete="off"
              value={form.customAmount}
              onChange={(e) => update('customAmount', e.target.value)}
              error={errors.customAmount}
            />
          )}
        </>
      )}
      <ChoiceGroup legend="Fréquence" options={FREQUENCIES} isChecked={(v) => v === form.frequency} onToggle={(v) => update('frequency', v)} error={errors.frequency} />
      <ChoiceGroup legend="Type de don" options={SUPPORT_KINDS} isChecked={(v) => v === form.kind} onToggle={updateKind} error={errors.kind} />
      {isFinancial && (
        <ChoiceGroup
          legend="Moyen de paiement"
          options={PAYMENT_METHODS}
          isChecked={(v) => v === form.paymentMethod}
          onToggle={(v) => update('paymentMethod', v)}
          error={errors.paymentMethod}
        />
      )}
      <TextField label="Nom et prénoms" autoComplete="name" value={form.fullName} onChange={(e) => update('fullName', e.target.value)} error={errors.fullName} />
      <TextField label="Téléphone WhatsApp ou e-mail" value={form.contact} onChange={(e) => update('contact', e.target.value)} error={errors.contact} />
      <Button type="submit" loading={loading}>
        Envoyer mon soutien <Arrow />
      </Button>
    </form>
  )
}
