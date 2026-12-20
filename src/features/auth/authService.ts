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
  await wait()
  const age = ageFrom(payload.birthDate)
  return {
    firstName: payload.firstName.trim(),
    pendingGuardianApproval: age !== null && age < ADULT_AGE,
  }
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
