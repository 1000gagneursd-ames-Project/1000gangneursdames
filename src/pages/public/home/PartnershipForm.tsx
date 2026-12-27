import { useEffect, useId, useRef, useState, type FormEvent, type TextareaHTMLAttributes } from 'react'
import { Alert } from '../../../components/ui/Alert'
import { Arrow, Button } from '../../../components/ui/Button'
import { Checkbox, inputClass, TextField } from '../../../components/ui/Field'
import { submitPartnership } from '../../../features/engagement/engagementService'
import {
  DOMAINS,
  FIELD_PARTICIPATIONS,
  FREQUENCIES,
  PARTNER_TYPES,
  SUPPORT_TYPES,
  type Domain,
  type FieldParticipation,
  type Frequency,
  type PartnerType,
  type SupportType,
} from '../../../features/engagement/types'
import { focusFirstInvalid, hasErrors, type FieldErrors } from '../../../features/auth/formHelpers'
import { isBlank } from '../../../features/auth/validation'
import { ChoiceGroup } from './ChoiceGroup'
import { Emphasis } from './RichText'

type Field = 'fullName' | 'whatsapp' | 'email' | 'cityCountry' | 'partnerTypes' | 'domains' | 'supportTypes' | 'accepted'

type FormState = {
  fullName: string
  whatsapp: string
  email: string
  cityCountry: string
  organization: string
  partnerTypes: PartnerType[]
  partnerTypeDetails: string
  domains: Domain[]
  supportTypes: SupportType[]
  commitment: string
  frequency: Frequency | null
  startDate: string
  fieldParticipation: FieldParticipation | null
  skills: string
  motivation: string
  prayerRequest: string
  accepted: boolean
}

const EMPTY_FORM: FormState = {
  fullName: '',
  whatsapp: '',
  email: '',
  cityCountry: '',
  organization: '',
  partnerTypes: [],
  partnerTypeDetails: '',
  domains: [],
  supportTypes: [],
  commitment: '',
  frequency: null,
  startDate: '',
  fieldParticipation: null,
  skills: '',
  motivation: '',
  prayerRequest: '',
  accepted: false,
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value]
}

type TextAreaFieldProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> & {
  label: string
  hint?: string
}

function TextAreaField({ label, hint, ...props }: TextAreaFieldProps) {
  const id = useId()
  return (
    <div className="grid gap-[7px]">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <textarea {...props} id={id} aria-describedby={hint ? `${id}-hint` : undefined} className={`${inputClass} min-h-[120px] resize-y py-3`} />
      {hint && (
        <p id={`${id}-hint`} className="text-[13.5px] text-soft">
          {hint}
        </p>
      )}
    </div>
  )
}

const cardClass = 'mx-auto mt-12 max-w-[1000px] min-w-0 rounded-2xl border border-line bg-white p-5 sm:p-8 lg:p-10'
const legendClass = 'mb-4 font-display text-xl font-medium text-forest'

export function PartnershipForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLDivElement>(null)
  const acceptedErrorId = useId()
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [errors, setErrors] = useState<FieldErrors<Field>>({})
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (sent) successRef.current?.focus()
  }, [sent])

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  function validate(): FieldErrors<Field> {
    return {
      fullName: isBlank(form.fullName) ? 'Indiquez votre nom et vos prénoms.' : undefined,
      whatsapp: isBlank(form.whatsapp) ? 'Indiquez votre numéro WhatsApp.' : undefined,
      email: !EMAIL_PATTERN.test(form.email.trim()) ? 'Indiquez une adresse e-mail valide.' : undefined,
      cityCountry: isBlank(form.cityCountry) ? 'Indiquez votre ville et votre pays.' : undefined,
      partnerTypes: form.partnerTypes.length === 0 ? 'Choisissez au moins un type de partenaire.' : undefined,
      domains: form.domains.length === 0 ? 'Choisissez au moins un domaine.' : undefined,
      supportTypes: form.supportTypes.length === 0 ? 'Choisissez au moins un type de soutien.' : undefined,
      accepted: !form.accepted ? 'Cochez cette case pour valider votre engagement.' : undefined,
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (loading) return
    setSubmitError('')
    const nextErrors = validate()
    setErrors(nextErrors)
    if (hasErrors(nextErrors)) {
      focusFirstInvalid(formRef.current)
      return
    }
    setLoading(true)
    try {
      await submitPartnership({
        fullName: form.fullName.trim(),
        whatsapp: form.whatsapp.trim(),
        email: form.email.trim(),
        cityCountry: form.cityCountry.trim(),
        organization: form.organization.trim() || undefined,
        partnerTypes: form.partnerTypes,
        partnerTypeDetails: form.partnerTypeDetails.trim() || undefined,
        domains: form.domains,
        supportTypes: form.supportTypes,
        commitment: form.commitment.trim() || undefined,
        frequency: form.frequency ?? undefined,
        startDate: form.startDate || undefined,
        fieldParticipation: form.fieldParticipation ?? undefined,
        skills: form.skills.trim() || undefined,
        motivation: form.motivation.trim() || undefined,
        prayerRequest: form.prayerRequest.trim() || undefined,
        accepted: true,
      })
      setSent(true)
    } catch {
      setSubmitError('Une erreur est survenue. Réessayez dans un instant.')
    } finally {
      setLoading(false)
    }
  }

  if (sent) {
    return (
      <div className={cardClass}>
        <div ref={successRef} role="status" tabIndex={-1} className="animate-appear scroll-mt-40">
          <p className="font-display text-2xl font-medium text-forest">Merci&nbsp;! Votre engagement a bien été enregistré.</p>
          <p className="mt-3 leading-relaxed text-soft">Démonstration : rien n'est encore envoyé.</p>
        </div>
      </div>
    )
  }

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit} aria-label="Formulaire d'engagement partenaire" className={`${cardClass} grid gap-8`}>
      <h3 className="font-display text-[22px] leading-snug font-medium text-forest sm:text-[26px]">FORMULAIRE D'ENGAGEMENT PARTENAIRE</h3>
      {submitError && <Alert>{submitError}</Alert>}
      <div className="grid gap-x-10 gap-y-10 lg:grid-cols-2">
        <fieldset className="min-w-0 lg:col-span-2">
          <legend className={legendClass}>1. Informations personnelles</legend>
          <div className="grid gap-5 lg:grid-cols-2 lg:items-start lg:gap-x-10">
            <TextField label="Nom et Prénoms" autoComplete="name" value={form.fullName} onChange={(e) => update('fullName', e.target.value)} error={errors.fullName} />
            <TextField label="Téléphone WhatsApp" type="tel" autoComplete="tel" value={form.whatsapp} onChange={(e) => update('whatsapp', e.target.value)} error={errors.whatsapp} />
            <TextField label="Email" type="email" autoComplete="email" value={form.email} onChange={(e) => update('email', e.target.value)} error={errors.email} />
            <TextField label="Ville / Pays" value={form.cityCountry} onChange={(e) => update('cityCountry', e.target.value)} error={errors.cityCountry} />
            <TextField label="Église / Organisation (si applicable)" autoComplete="organization" value={form.organization} onChange={(e) => update('organization', e.target.value)} />
          </div>
        </fieldset>

        <ChoiceGroup
          legend="2. Type de partenaire"
          legendClass={legendClass}
          multiple
          gridClass="grid-cols-1"
          options={PARTNER_TYPES}
          isChecked={(v) => form.partnerTypes.includes(v)}
          onToggle={(v) => update('partnerTypes', toggle(form.partnerTypes, v))}
          error={errors.partnerTypes}
        >
          <div className="mt-5">
            <TextAreaField label="Décrivez votre type de partenariat" value={form.partnerTypeDetails} onChange={(e) => update('partnerTypeDetails', e.target.value)} />
          </div>
        </ChoiceGroup>

        <ChoiceGroup
          legend="3. Domaine de soutien souhaité"
          legendClass={legendClass}
          multiple
          gridClass="grid-cols-1"
          options={DOMAINS}
          isChecked={(v) => form.domains.includes(v)}
          onToggle={(v) => update('domains', toggle(form.domains, v))}
          error={errors.domains}
        />

        <fieldset className="min-w-0 lg:col-span-2">
          <legend className={legendClass}>4. Votre engagement</legend>
          <div className="grid gap-5 lg:grid-cols-2 lg:items-start lg:gap-x-10">
            <ChoiceGroup
              legend="Type de soutien"
              multiple
              options={SUPPORT_TYPES}
              isChecked={(v) => form.supportTypes.includes(v)}
              onToggle={(v) => update('supportTypes', toggle(form.supportTypes, v))}
              error={errors.supportTypes}
            />
            <ChoiceGroup
              legend="Fréquence"
              options={FREQUENCIES}
              isChecked={(v) => form.frequency === v}
              onToggle={(v) => update('frequency', v)}
            />
            <TextField label="Montant / Nature de l'engagement" value={form.commitment} onChange={(e) => update('commitment', e.target.value)} />
            <TextField label="Date de début souhaitée" type="date" value={form.startDate} onChange={(e) => update('startDate', e.target.value)} />
          </div>
        </fieldset>

        <fieldset className="min-w-0">
          <legend className={legendClass}>5. Disponibilité sur le terrain</legend>
          <div className="grid gap-5">
            <ChoiceGroup
              legend="Souhaitez-vous participer aux actions ?"
              gridClass="grid-cols-1 sm:grid-cols-3"
              options={FIELD_PARTICIPATIONS}
              isChecked={(v) => form.fieldParticipation === v}
              onToggle={(v) => update('fieldParticipation', v)}
            />
            <TextAreaField
              label="Vos compétences utiles à la mission"
              hint="(chant, prédication, technique, santé, communication...)"
              value={form.skills}
              onChange={(e) => update('skills', e.target.value)}
            />
          </div>
        </fieldset>

        <fieldset className="min-w-0">
          <legend className={legendClass}>6. Message libre</legend>
          <div className="grid gap-5">
            <TextAreaField label="Pourquoi souhaitez-vous devenir partenaire ?" value={form.motivation} onChange={(e) => update('motivation', e.target.value)} />
            <TextAreaField label="Sujet de prière personnel (confidentiel)" value={form.prayerRequest} onChange={(e) => update('prayerRequest', e.target.value)} />
          </div>
        </fieldset>
      </div>

      <div>
        <Checkbox
          checked={form.accepted}
          onChange={(e) => update('accepted', e.target.checked)}
          invalid={Boolean(errors.accepted)}
          aria-describedby={errors.accepted ? acceptedErrorId : undefined}
        >
          <Emphasis text={"*J'accepte de devenir partenaire de la Mission 1000 Gagneurs d'Âmes et je m'engage à soutenir la vision selon mes capacités, dans la prière et l'intégrité.*"} />
        </Checkbox>
        {errors.accepted && (
          <p id={acceptedErrorId} className="mt-[7px] text-[13.5px] text-danger">
            {errors.accepted}
          </p>
        )}
      </div>
      <Button type="submit" loading={loading}>
        Valider mon engagement <Arrow />
      </Button>
    </form>
  )
}
