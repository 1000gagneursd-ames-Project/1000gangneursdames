type StepIndicatorProps = {
  steps: readonly string[]
  /** 1-based index of the current step. */
  current: number
}

export function StepIndicator({ steps, current }: StepIndicatorProps) {
  return (
    <ol className="mt-7 grid gap-2" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
      {steps.map((label, index) => {
        const step = index + 1
        const reached = step <= current
        return (
          <li
            key={label}
            aria-current={step === current ? 'step' : undefined}
            className={`text-[13px] font-semibold ${step === current ? 'text-ink' : 'text-soft'}`}
          >
            <span className="relative mb-2 block h-1 overflow-hidden rounded bg-sand">
              <span
                className={`absolute inset-0 origin-left bg-gold transition-transform duration-500 ease-soft ${reached ? 'scale-x-100' : 'scale-x-0'}`}
              />
            </span>
            {step}. {label}
          </li>
        )
      })}
    </ol>
  )
}
