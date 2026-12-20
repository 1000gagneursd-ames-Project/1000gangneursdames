/** Puts the cursor in the first field marked invalid, once React has rendered the errors. */
export function focusFirstInvalid(form: HTMLFormElement | null) {
  requestAnimationFrame(() => {
    form?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  })
}

/** True when the slide animations should play (large screen, motion allowed). */
export function canAnimateLayout(): boolean {
  return (
    window.matchMedia('(min-width: 64rem)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export type FieldErrors<K extends string> = Partial<Record<K, string>>

export function hasErrors<K extends string>(errors: FieldErrors<K>): boolean {
  return Object.values(errors).some(Boolean)
}
