import { useEffect, useRef, type ReactNode } from 'react'

type SuccessMessageProps = {
  eyebrow: string
  title: string
  children: ReactNode
  /** Main action (button) and optional extra line under it. */
  action: ReactNode
}

/** Same confirmation block after every successful form. */
export function SuccessMessage({ eyebrow, title, children, action }: SuccessMessageProps) {
  const titleRef = useRef<HTMLHeadingElement>(null)

  // Move keyboard / screen-reader focus to the confirmation.
  useEffect(() => {
    titleRef.current?.focus()
  }, [])

  return (
    <div className="stagger" aria-live="polite">
      <div className="grid size-16 place-items-center rounded-[999px_999px_10px_10px] bg-tint">
        <svg viewBox="0 0 24 24" className="size-[30px]" aria-hidden="true">
          <path
            d="M5 12.5l4.5 4.5L19 7.5"
            fill="none"
            className="animate-draw stroke-forest [stroke-dasharray:30] [stroke-dashoffset:30]"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="mt-7">
        <p className="flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[.14em] text-gold-deep">
          <span aria-hidden="true" className="h-[3px] w-6 rounded-full bg-gold" />
          {eyebrow}
        </p>
        <h1 ref={titleRef} tabIndex={-1} className="mt-3 font-display text-[32px] font-medium leading-[1.12] outline-none lg:text-[40px]">
          {title}
        </h1>
      </div>
      <div className="mt-3.5 text-[17px] leading-relaxed text-soft">{children}</div>
      <div className="mt-8">{action}</div>
    </div>
  )
}
