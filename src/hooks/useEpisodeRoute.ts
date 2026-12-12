import { useCallback, useEffect, useRef, useState } from 'react'

const readSlug = () => /^#\/work\/([\w-]+)$/.exec(window.location.hash)?.[1] ?? null

/**
 * The open episode page lives in the URL hash (#/work/<slug>), so it can be linked
 * to, browser Back closes it, and GitHub Pages needs no 404 fallback.
 */
export function useEpisodeRoute() {
  const [slug, setSlug] = useState<string | null>(readSlug)
  const [everOpened, setEverOpened] = useState(() => readSlug() !== null)
  // current: what is shown now. inApp: opened by clicking inside the site (so Back can close it).
  const route = useRef({ current: readSlug(), inApp: false })

  useEffect(() => {
    const onHashChange = () => {
      const next = readSlug()
      const r = route.current
      if (next && !r.current) r.inApp = true
      if (!next) r.inApp = false
      r.current = next
      setSlug(next)
      if (next) setEverOpened(true)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  /** Switch episodes without adding history entries ("Up next"). */
  const goTo = useCallback((next: string) => {
    window.history.replaceState(null, '', `#/work/${next}`)
    route.current.current = next
    setSlug(next)
  }, [])

  const close = useCallback(() => {
    const r = route.current
    if (!r.current) return
    r.current = null
    if (r.inApp) {
      r.inApp = false
      window.history.back()
    } else {
      // Arrived from a shared link: drop the hash instead of leaving the site.
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    }
    setSlug(null)
  }, [])

  return { slug, everOpened, goTo, close }
}
