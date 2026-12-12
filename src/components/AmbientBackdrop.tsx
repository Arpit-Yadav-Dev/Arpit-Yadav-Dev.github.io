import { useEffect, useRef } from 'react'

/**
 * A fixed, softly tinted backdrop that follows the focused or hovered [data-tint] element,
 * plus a light film-grain overlay. Colour changes ease via the registered --ambient property.
 */
export function AmbientBackdrop() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const follow = (e: Event) => {
      if (!(e.target instanceof Element)) return
      const tint = e.target.closest<HTMLElement>('[data-tint]')?.dataset.tint
      if (tint) ref.current?.style.setProperty('--ambient', tint)
    }
    document.addEventListener('focusin', follow)
    document.addEventListener('pointerover', follow)
    return () => {
      document.removeEventListener('focusin', follow)
      document.removeEventListener('pointerover', follow)
    }
  }, [])

  return (
    <>
      <div ref={ref} aria-hidden="true" className="ambient" />
      <div aria-hidden="true" className="grain" />
    </>
  )
}
