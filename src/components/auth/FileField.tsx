import { useId, useRef } from 'react'

type FileFieldProps = {
  label: string
  hint?: string
  file: File | null
  onChange: (file: File | null) => void
  error?: string
}

/** File picker with the same label / help / error layout as `TextField`. */
export function FileField({ label, hint, file, onChange, error }: FileFieldProps) {
  const id = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const message = error || hint
  const describedBy = [file && `${id}-file`, message && `${id}-message`].filter(Boolean).join(' ')

  function remove() {
    onChange(null)
    inputRef.current?.focus()
  }

  return (
    <div className="grid min-w-0 gap-[7px]">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2">
        <label
          htmlFor={id}
          className={`relative flex h-11 cursor-pointer items-center rounded-xl border-[1.5px] bg-white px-4 text-sm font-semibold text-forest transition-colors hover:bg-tint has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-forest ${
            error ? 'border-danger' : 'border-line hover:border-line-strong'
          }`}
        >
          <input
            ref={inputRef}
            id={id}
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            className="sr-only"
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy || undefined}
            onChange={(e) => {
              const picked = e.target.files?.[0]
              // Emptied so that the same file can be picked again later.
              e.target.value = ''
              if (picked) onChange(picked)
            }}
          />
          Choisir un fichier
        </label>
        {file && (
          <>
            <span id={`${id}-file`} className="min-w-0 flex-1 truncate text-[14.5px] text-soft">
              {file.name}
            </span>
            <button
              type="button"
              onClick={remove}
              aria-label={`Retirer le fichier ${file.name}`}
              className="h-10 rounded-lg px-3 text-sm font-semibold text-forest hover:bg-tint"
            >
              Retirer
            </button>
          </>
        )}
      </div>
      {message && (
        <p id={`${id}-message`} role={error ? 'alert' : undefined} className={`text-[13.5px] ${error ? 'text-danger' : 'text-soft'}`}>
          {message}
        </p>
      )}
    </div>
  )
}
