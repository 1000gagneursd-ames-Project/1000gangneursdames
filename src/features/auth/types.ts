export const MISSIONS = [
  'Évangéliste',
  'Intercesseur·se',
  'Œuvres sociales',
  'Adorateur·rice',
  'Musicien·ne',
  'Arts chrétiens',
] as const

export type Mission = (typeof MISSIONS)[number]

export const COUNTRIES = [
  'Bénin',
  'Togo',
  'Côte d’Ivoire',
  'Burkina Faso',
  'Sénégal',
  'Cameroun',
  'France',
  'Autre pays',
] as const

export const RELIGIOUS_BACKGROUNDS = ['Catholique', 'Protestante', 'Évangélique', 'Pentecôtiste', 'Autre'] as const

export const MAX_MISSIONS = 2

export const VERIFICATION_CODE_LENGTH = 5
export const RESEND_DELAY_SECONDS = 60

export type LoginPayload = {
  /** E-mail or phone number. */
  contact: string
  password: string
  rememberMe: boolean
}

export type Guardian = {
  name: string
  contact: string
}

/** Contains File objects: send as multipart/form-data, not JSON (see authService). */
export type RegisterPayload = {
  firstName: string
  lastName: string
  email: string
  /** ISO date, YYYY-MM-DD. */
  birthDate: string
  country: string
  religiousBackground: string
  /** Congregation or local church. */
  congregation: string
  baptismCertificate: File
  identityDocument: File
  missions: Mission[]
  password: string
  /** Required when the member is under 18. */
  guardian?: Guardian
  acceptedCharter: boolean
}

export type RegisterResult = {
  firstName: string
  /** True when the account waits for the guardian's approval. */
  pendingGuardianApproval: boolean
}

export type ResetPasswordPayload = {
  token: string
  password: string
}

export class AuthError extends Error {
  readonly code: 'invalid_credentials' | 'invalid_token' | 'invalid_code' | 'unknown'

  constructor(code: AuthError['code'], message: string) {
    super(message)
    this.name = 'AuthError'
    this.code = code
  }
}
