/**
 * Engagement service (donations and partnerships) — FRONT-END ONLY MOCK.
 *
 * No request leaves the browser: every function waits a moment and succeeds,
 * so the forms can be built and tested before the backend exists. Nothing is
 * paid or saved. When the API is ready, replace the bodies below with real
 * calls (same signatures) and the pages will not need to change.
 */
import type { PartnershipPayload, SupportPayload } from './types'

const MOCK_DELAY_MS = 900

function wait(ms = MOCK_DELAY_MS): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function submitSupport(payload: SupportPayload): Promise<void> {
  void payload
  await wait()
}

export async function submitPartnership(payload: PartnershipPayload): Promise<void> {
  void payload
  await wait()
}
