import { useEffect, useEffectEvent } from 'react'

const isEditable = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))

/** Is a modal layer (episode page, remote overlay) open? */
export const isLayerOpen = () => document.querySelector('[data-nav-layer]') !== null

/**
 * Global single-key shortcuts ("?", "1"–"6"). Ignored while typing or when Ctrl/Alt/Cmd
 * is held; Shift is allowed because "?" needs it on most layouts.
 */
export function useHotkeys(onKey: (key: string, event: KeyboardEvent) => void) {
  const handle = useEffectEvent(onKey)

  useEffect(() => {
    const listener = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey || isEditable(e.target)) return
      handle(e.key, e)
    }
    window.addEventListener('keydown', listener)
    return () => window.removeEventListener('keydown', listener)
  }, [])
}
