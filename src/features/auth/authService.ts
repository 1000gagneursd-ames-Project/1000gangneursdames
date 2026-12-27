/**
 * Authentication service — FRONT-END ONLY MOCK.
 *
 * No request leaves the browser: every function waits a moment and returns a
 * fake answer, so the screens can be built and tested before the backend
 * exists. When the API is ready, replace the bodies below with real calls
 * (same signatures) and the pages will not need to change.
 *
 * Mock conventions:
 * - login: the password "erreur" returns an "invalid credentials" error.
 * - resetPassword: the token "expire" returns an "invalid link" error.
 * - verifyEmailCode: the code "00000" returns an "invalid code" error, any
 *   other 5-digit code is accepted.
 *
 * Notes for the real API (backend team):
 * - register: send the payload as multipart/form-data (FormData). The two
 *   documents are File objects and are lost with JSON.stringify. The server
 *   must re-check type (PDF/JPG/PNG) and size (5 MB max): the browser check
 *   can be bypassed.
 * - "Modifier mon e-mail" on the code screen sends the user back to step 1,
 *   and step 3 calls register() again. The real API must handle this (update
 *   the pending registration's e-mail, or return a registration id to reuse)
 *   instead of creating a second account. Rate-limit code e-mails.
 */
import {
  AuthError,
  type LoginPayload,
  type RegisterPayload,
  type RegisterResult,
  type ResetPasswordPayload,
} from './types'
import { ADULT_AGE, ageFrom } from './validation'

const MOCK_DELAY_MS = 900

function wait(ms = MOCK_DELAY_MS): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function login(payload: LoginPayload): Promise<void> {
  await wait()
  if (payload.password === 'erreur') {
    throw new AuthError('invalid_credentials', 'E-mail, téléphone ou mot de passe incorrect.')
  }
}

export async function register(payload: RegisterPayload): Promise<RegisterResult> {
  // Mock: nothing is sent, neither the form nor the two documents, and no
  // e-mail with the verification code.
  await wait()
  const age = ageFrom(payload.birthDate)
  return {
    firstName: payload.firstName.trim(),
    pendingGuardianApproval: age !== null && age < ADULT_AGE,
  }
}

export async function verifyEmailCode(email: string, code: string): Promise<void> {
  void email
  await wait()
  if (code === '00000') {
    throw new AuthError('invalid_code', 'Ce code est incorrect. Vérifie ton e-mail et réessaie.')
  }
}

export async function resendEmailCode(email: string): Promise<void> {
  void email
  await wait()
  // Mock: no e-mail is sent.
}

export async function requestPasswordReset(contact: string): Promise<void> {
  void contact
  await wait()
  // Always succeeds: the real API must not reveal whether an account exists.
}

export async function resetPassword(payload: ResetPasswordPayload): Promise<void> {
  await wait()
  if (payload.token === 'expire') {
    throw new AuthError('invalid_token', 'Ce lien n’est plus valable.')
  }
}
