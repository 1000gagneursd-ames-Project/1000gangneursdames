import { useId, useState, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from 'react'

export const inputClass =
  'h-[52px] w-full rounded-xl border-[1.5px] border-line bg-white px-4 text-base outline-none transition-[border-color,box-shadow] duration-200 hover:border-line-strong focus:border-forest focus:shadow-[0_0_0_4px_rgba(28,64,48,.12)] aria-invalid:border-danger'

type FieldShellProps = {
  id: string
  label: string
  error?: string
  hint?: ReactNode
  /** Shown on the right of the label (e.g. "Mot de passe oublié ?"). */
  labelAside?: ReactNode
  children: ReactNode
}

/** Label + control + help text / error message, with the right ARIA links. */
function FieldShell({ id, label, error, hint, labelAside, children }: FieldShellProps) {
  return (
    <div className="grid gap-[7px]">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold">
          {label}
        </label>
        {labelAside}
      </div>
      {children}
      {error ? (
        <p id={`${id}-message`} className="text-[13.5px] text-danger">
          {error}
        </p>
      ) : hint ? (
        <div id={`${id}-message`} className="text-[13.5px] text-soft">
          {hint}
        </div>
      ) : null}
    </div>
  )
}

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> & {
  label: string
  error?: string
  hint?: ReactNode
  labelAside?: ReactNode
}

export function TextField({ label, error, hint, labelAside, ...props }: TextFieldProps) {
  const id = useId()
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} labelAside={labelAside}>
      <input
        {...props}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? `${id}-message` : undefined}
        className={inputClass}
      />
    </FieldShell>
  )
}

type PasswordFieldProps = Omit<TextFieldProps, 'type'> & {
  /** Extra content under the input (strength bar, rules…). */
  below?: ReactNode
}

export function PasswordField({ label, error, hint, labelAside, below, ...props }: PasswordFieldProps) {
  const id = useId()
  const [visible, setVisible] = useState(false)
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} labelAside={labelAside}>
      <div className="relative">
        <input
          {...props}
          id={id}
          type={visible ? 'text' : 'password'}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? `${id}-message` : undefined}
          className={`${inputClass} pr-[100px]`}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-pressed={visible}
          aria-label={visible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
          className="absolute right-1.5 top-1.5 h-10 rounded-lg px-3 text-sm font-semibold text-forest hover:bg-tint"
        >
          {visible ? 'Masquer' : 'Afficher'}
        </button>
      </div>
      {below}
    </FieldShell>
  )
}

type SelectFieldProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id'> & {
  label: string
  options: readonly string[]
}

export function SelectField({ label, options, ...props }: SelectFieldProps) {
  const id = useId()
  return (
    <FieldShell id={id} label={label}>
      <div className="relative">
        <select {...props} id={id} className={`${inputClass} appearance-none pr-10`}>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 12 8"
          className="pointer-events-none absolute right-4 top-1/2 w-3 -translate-y-1/2 text-soft"
        >
          <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="1.6" fill="none" />
        </svg>
      </div>
    </FieldShell>
  )
}

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  children: ReactNode
  invalid?: boolean
}

export function Checkbox({ children, invalid = false, ...props }: CheckboxProps) {
  return (
    <label className={`flex cursor-pointer items-start gap-2.5 text-[15px] leading-normal ${invalid ? 'text-danger' : 'text-soft'}`}>
      <input {...props} type="checkbox" aria-invalid={invalid || undefined} className="mt-[3px] size-[18px] shrink-0 accent-forest" />
      <span>{children}</span>
    </label>
  )
}
