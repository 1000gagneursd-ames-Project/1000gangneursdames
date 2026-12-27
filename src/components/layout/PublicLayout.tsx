import type { ReactNode } from 'react'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

type PublicLayoutProps = {
  children: ReactNode
  /** Rendu sous la barre de menu, dans le même bloc collant. */
  headerExtra?: ReactNode
}

export function PublicLayout({ children, headerExtra }: PublicLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:font-semibold focus:text-white"
      >
        Aller au contenu
      </a>
      <div className="sticky top-0 z-40">
        <SiteHeader />
        {headerExtra}
      </div>
      <main id="contenu" tabIndex={-1} className="flex-1 scroll-mt-32 outline-none">
        {children}
      </main>
      <SiteFooter />
    </div>
  )
}
