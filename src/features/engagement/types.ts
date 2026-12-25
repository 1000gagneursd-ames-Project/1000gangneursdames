export const PRESET_AMOUNTS = [1000, 2500, 5000] as const
export const FREQUENCIES = ['Ponctuel', 'Mensuel', 'Trimestriel', 'Annuel'] as const
export const SUPPORT_KINDS = ['Financier', 'En nature', 'Matériel', 'Bénévolat'] as const
export const PAYMENT_METHODS = ['Mobile Money', 'Carte bancaire'] as const

export type Frequency = (typeof FREQUENCIES)[number]
export type SupportKind = (typeof SUPPORT_KINDS)[number]
export type PaymentMethod = (typeof PAYMENT_METHODS)[number]

export type SupportPayload = {
  /** In FCFA. 0 when the support is not financial. */
  amount: number
  frequency: Frequency
  kind: SupportKind
  /** Only for a financial support. */
  paymentMethod?: PaymentMethod
  fullName: string
  /** WhatsApp number or e-mail. */
  contact: string
}

/* Partnership form: same wording as the checkboxes of docs/contenus/devenir-partenaire.md. */
export const PARTNER_TYPES = [
  'Partenaire individuel',
  'Église / Ministère',
  'Entreprise / ONG',
  'Partenaire de prière uniquement',
] as const
export const DOMAINS = [
  'Œuvre sociale (orphelins, handicapés, malades, démunis)',
  "Mini-croisades d'évangélisation",
  'Bibles et traités pour nouveaux convertis',
  "Formation des gagneurs d'âmes",
  'Soutien général de la mission',
] as const
export const SUPPORT_TYPES = ['Financier', 'En nature', 'Matériel', 'Bénévolat', 'Prière'] as const
export const FIELD_PARTICIPATIONS = ['Oui', 'Non', 'Parfois'] as const

export type PartnerType = (typeof PARTNER_TYPES)[number]
export type Domain = (typeof DOMAINS)[number]
export type SupportType = (typeof SUPPORT_TYPES)[number]
export type FieldParticipation = (typeof FIELD_PARTICIPATIONS)[number]

export type PartnershipPayload = {
  fullName: string
  whatsapp: string
  email: string
  cityCountry: string
  organization?: string
  partnerTypes: PartnerType[]
  partnerTypeDetails?: string
  domains: Domain[]
  supportTypes: SupportType[]
  /** Amount or nature of the commitment. */
  commitment?: string
  frequency?: Frequency
  startDate?: string
  fieldParticipation?: FieldParticipation
  skills?: string
  motivation?: string
  prayerRequest?: string
  accepted: true
}
