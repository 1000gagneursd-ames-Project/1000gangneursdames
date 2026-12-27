export const MIN_AGE = 16
export const ADULT_AGE = 18
export const MIN_PASSWORD_LENGTH = 8

/** Age in full years at `today`, or null when the date is empty or invalid. */
export function ageFrom(birthDate: string, today: Date = new Date()): number | null {
  if (!birthDate) return null
  const birth = new Date(`${birthDate}T00:00:00`)
  if (Number.isNaN(birth.getTime())) return null
  let age = today.getFullYear() - birth.getFullYear()
  const birthdayPassed =
    today.getMonth() > birth.getMonth() ||
    (today.getMonth() === birth.getMonth() && today.getDate() >= birth.getDate())
  if (!birthdayPassed) age -= 1
  return age
}

export type PasswordRule = {
  id: 'length' | 'digit' | 'case' | 'symbol'
  label: string
  /** Rules marked required must pass before the form can be sent. */
  required: boolean
  test: (password: string) => boolean
}

export const PASSWORD_RULES: PasswordRule[] = [
  { id: 'length', label: `${MIN_PASSWORD_LENGTH} caractères minimum`, required: true, test: (p) => p.length >= MIN_PASSWORD_LENGTH },
  { id: 'digit', label: 'Au moins un chiffre', required: true, test: (p) => /\d/.test(p) },
  { id: 'case', label: 'Majuscule et minuscule', required: false, test: (p) => /[a-z]/.test(p) && /[A-Z]/.test(p) },
  { id: 'symbol', label: 'Un signe (!, ?, @…)', required: false, test: (p) => /[^A-Za-z0-9]/.test(p) },
]

/** Number of rules the password satisfies (0 to 4). */
export function passwordScore(password: string): number {
  return PASSWORD_RULES.filter((rule) => rule.test(password)).length
}

export function isPasswordAcceptable(password: string): boolean {
  return PASSWORD_RULES.every((rule) => !rule.required || rule.test(password))
}

export function isBlank(value: string): boolean {
  return value.trim() === ''
}

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export const ACCEPTED_DOCUMENT_TYPES = ['application/pdf', 'image/jpeg', 'image/png']
export const MAX_DOCUMENT_BYTES = 5 * 1024 * 1024

/** Error message for an uploaded document, or undefined when it can be sent. */
export function documentError(file: File | null): string | undefined {
  if (!file) return 'Ajoute ce document.'
  // Some systems give no MIME type: fall back on the extension.
  const accepted = file.type ? ACCEPTED_DOCUMENT_TYPES.includes(file.type) : /\.(pdf|jpe?g|png)$/i.test(file.name)
  if (!accepted) return 'Formats acceptés : PDF, JPG ou PNG.'
  if (file.size === 0) return 'Ce fichier est vide.'
  if (file.size > MAX_DOCUMENT_BYTES) return 'Le fichier dépasse 5 Mo.'
  return undefined
}
