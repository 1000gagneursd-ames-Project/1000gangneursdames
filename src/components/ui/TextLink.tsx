import type { ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'

export const textLinkClass =
  'rounded font-semibold text-forest underline decoration-gold decoration-2 underline-offset-[4px] transition-colors hover:text-forest-dark hover:decoration-forest'

export function TextLink({ className = '', children, ...props }: LinkProps & { children: ReactNode }) {
  return (
    <Link {...props} className={`${textLinkClass} ${className}`}>
      {children}
    </Link>
  )
}
