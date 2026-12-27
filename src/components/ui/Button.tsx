import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'

type Variant = 'primary' | 'secondary'

const base =
  'group relative inline-flex h-[54px] items-center justify-center gap-2 rounded-full px-6 text-base font-semibold transition duration-200 active:scale-[.99] disabled:cursor-not-allowed'

const variants: Record<Variant, string> = {
  primary: 'w-full bg-forest text-white hover:bg-forest-dark',
  secondary: 'shrink-0 border-[1.5px] border-line bg-white text-forest hover:border-forest',
}

/** Arrow that slides a little on hover. */
export function Arrow() {
  return (
    <span aria-hidden="true" className="transition duration-200 ease-soft group-hover:translate-x-1 group-hover:text-gold">
      →
    </span>
  )
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  loading?: boolean
  children: ReactNode
}

export function Button({ variant = 'primary', loading = false, className = '', children, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      disabled={props.disabled || loading}
      aria-busy={loading || undefined}
      className={`${base} ${variants[variant]} ${className}`}
    >
      <span className={`inline-flex items-center gap-2 ${loading ? 'invisible' : ''}`}>{children}</span>
      {loading && (
        <span
          aria-hidden="true"
          className="absolute size-5 animate-spin-fast rounded-full border-[2.5px] border-white/35 border-t-white"
        />
      )}
    </button>
  )
}

type ButtonLinkProps = LinkProps & { children: ReactNode }

export function ButtonLink({ className = '', children, ...props }: ButtonLinkProps) {
  return (
    <Link {...props} className={`${base} ${variants.primary} ${className}`}>
      {children}
    </Link>
  )
}
