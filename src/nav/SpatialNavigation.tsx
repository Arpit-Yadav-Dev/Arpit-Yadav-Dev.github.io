import { useEffect } from 'react'
import { ITEM, move, rememberFocus } from './engine'
import { KEY_TO_DIRECTION } from './geometry'
import { FocusRing } from './FocusRing'
import { markArrowsUsed, setInputMode } from './store'

const isEditable = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))

/** Mount once at the app root: arrow-key handling, input-mode tracking and the focus ring. */
export function SpatialNavigation() {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        setInputMode('keyboard')
        return
      }
      const dir = KEY_TO_DIRECTION[e.key]
      if (!dir || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      if (isEditable(e.target)) return

      setInputMode('keyboard')
      markArrowsUsed()
      if (move(dir)) e.preventDefault()
    }

    const onPointerDown = () => setInputMode('pointer')
    const onPointerMove = (e: PointerEvent) => {
      // Ignore synthetic moves fired when content scrolls under a still cursor.
      if (e.movementX || e.movementY) setInputMode('pointer')
    }

    const onFocusIn = (e: FocusEvent) => {
      const item = e.target instanceof Element ? e.target.closest<HTMLElement>(ITEM) : null
      if (item) rememberFocus(item)
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('focusin', onFocusIn)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('focusin', onFocusIn)
    }
  }, [])

  return <FocusRing />
}
