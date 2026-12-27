import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Resets the scroll position on navigation, or scrolls to the targeted anchor. */
export function ScrollToTop(): null {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])

  // `key` changes on every navigation, so clicking the same anchor again scrolls again.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash, key])

  return null
}
