import { useEffect, useRef } from 'react'
import { ITEM } from './engine'
import { useNavState } from './store'

/** Gap between the ring and the focused element, in px. */
const OFFSET = 5
/** Smoothing time constant in ms: lower is snappier. */
const GLIDE_MS = 65

/**
 * One shared ring that glides to whatever has focus, the "TV focus" look.
 * It follows its target every frame while anything moves (rail scroll, page
 * scroll, card scale), then stops its loop until the next change.
 */
export function FocusRing() {
  const ringRef = useRef<HTMLDivElement>(null)
  const { mode } = useNavState()

  useEffect(() => {
    const ring = ringRef.current
    if (!ring || mode !== 'keyboard') return

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    const pos = { x: 0, y: 0, w: 0, h: 0 }
    let raf = 0
    let lastTime = 0
    let shownFor: HTMLElement | null = null
    let stillFrames = 0
    let lastKey = ''

    const currentTarget = () => {
      const el = document.activeElement
      return el instanceof HTMLElement && el.matches(ITEM) ? el : null
    }

    const tick = (now: number) => {
      const el = currentTarget()
      if (!el) {
        ring.style.opacity = '0'
        shownFor = null
        raf = 0
        return
      }

      const r = el.getBoundingClientRect()
      const target = {
        x: r.left - OFFSET,
        y: r.top - OFFSET,
        w: r.width + OFFSET * 2,
        h: r.height + OFFSET * 2,
      }

      if (el !== shownFor) {
        const radius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0
        ring.style.borderRadius = `${radius + OFFSET}px`
      }

      if (!shownFor || reducedMotion.matches) {
        // Appearing (or reduced motion): jump straight there, no glide.
        Object.assign(pos, target)
        ring.style.opacity = '1'
      } else {
        const dt = lastTime ? Math.min(now - lastTime, 64) : 16
        const k = 1 - Math.exp(-dt / GLIDE_MS)
        pos.x += (target.x - pos.x) * k
        pos.y += (target.y - pos.y) * k
        pos.w += (target.w - pos.w) * k
        pos.h += (target.h - pos.h) * k
      }
      shownFor = el
      lastTime = now

      ring.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
      ring.style.width = `${pos.w}px`
      ring.style.height = `${pos.h}px`

      const key = `${target.x}|${target.y}|${target.w}|${target.h}`
      stillFrames = key === lastKey ? stillFrames + 1 : 0
      lastKey = key
      const settled =
        Math.abs(target.x - pos.x) < 0.5 &&
        Math.abs(target.y - pos.y) < 0.5 &&
        Math.abs(target.w - pos.w) < 0.5 &&
        Math.abs(target.h - pos.h) < 0.5

      if (settled && stillFrames > 8) {
        raf = 0
        lastTime = 0
        return
      }
      raf = requestAnimationFrame(tick)
    }

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }

    document.addEventListener('focusin', kick)
    document.addEventListener('focusout', kick)
    // Capture phase so horizontal rail scrolls are caught too.
    window.addEventListener('scroll', kick, { capture: true, passive: true })
    window.addEventListener('resize', kick)
    kick()

    return () => {
      cancelAnimationFrame(raf)
      ring.style.opacity = '0'
      document.removeEventListener('focusin', kick)
      document.removeEventListener('focusout', kick)
      window.removeEventListener('scroll', kick, { capture: true })
      window.removeEventListener('resize', kick)
    }
  }, [mode])

  return <div ref={ringRef} className="focus-ring" aria-hidden="true" />
}
