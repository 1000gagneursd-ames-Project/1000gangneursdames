import { useId, type ReactNode } from 'react'

type ChoiceGroupProps<T extends string | number> = {
  legend: string
  legendClass?: string
  options: readonly T[]
  onToggle: (value: T) => void
  isChecked: (value: T) => boolean
  /** Several answers allowed: checkboxes instead of radio buttons. */
  multiple?: boolean
  format?: (value: T) => string
  /** Layout of the cards. */
  gridClass?: string
  error?: string
  hint?: string
  /** Extra fields belonging to the same group, under the cards. */
  children?: ReactNode
}

/** A group of radio buttons or checkboxes drawn as cards. */
export function ChoiceGroup<T extends string | number>({
  legend,
  legendClass = 'mb-[7px] text-sm font-semibold',
  options,
  onToggle,
  isChecked,
  multiple = false,
  format = String,
  gridClass = 'grid-cols-2',
  error,
  hint,
  children,
}: ChoiceGroupProps<T>) {
  const id = useId()

  return (
    <fieldset className="min-w-0" aria-describedby={hint ? `${id}-hint` : undefined}>
      <legend className={legendClass}>{legend}</legend>
      {hint && (
        <p id={`${id}-hint`} className="mb-2 text-[13.5px] text-soft">
          {hint}
        </p>
      )}
      <div className={`grid gap-2.5 ${gridClass}`}>
        {options.map((option) => {
          const checked = isChecked(option)
          return (
            <label
              key={option}
              className={`relative flex min-h-[52px] min-w-0 cursor-pointer items-center gap-2.5 rounded-xl border-[1.5px] px-3 py-2 text-[15px] leading-tight font-semibold transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-forest ${
                checked ? 'border-forest bg-tint' : error ? 'border-danger bg-white' : 'border-line bg-white hover:border-line-strong'
              }`}
            >
              <input
                type={multiple ? 'checkbox' : 'radio'}
                name={id}
                className="sr-only"
                checked={checked}
                onChange={() => onToggle(option)}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${id}-error` : undefined}
              />
              <span
                aria-hidden="true"
                className={`grid size-5 shrink-0 place-items-center border-[1.5px] transition-colors ${multiple ? 'rounded-md' : 'rounded-full'} ${
                  checked ? (multiple ? 'border-forest bg-forest text-white' : 'border-forest') : 'border-line-strong'
                }`}
              >
                {multiple ? (
                  <svg viewBox="0 0 12 12" className={`size-3 fill-none stroke-current ${checked ? 'opacity-100' : 'opacity-0'}`} strokeWidth="2">
                    <path d="M2 6.5l2.5 2.5L10 3.5" />
                  </svg>
                ) : (
                  <span className={`size-2.5 rounded-full bg-forest transition-opacity ${checked ? 'opacity-100' : 'opacity-0'}`} />
                )}
              </span>
              <span className="min-w-0">{format(option)}</span>
            </label>
          )
        })}
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-[7px] text-[13.5px] text-danger">
          {error}
        </p>
      )}
      {children}
    </fieldset>
  )
}
