import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Resets the scroll position on navigation (unless targeting an anchor). */
export function ScrollToTop(): null {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
