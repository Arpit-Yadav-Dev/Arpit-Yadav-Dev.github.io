import { useEffect, useRef } from 'react'
import { BUMP_EVENT, ITEM } from './engine'
import type { Direction } from './geometry'
import { useNavState } from './store'

/** Gap between the ring and the focused element, in px. */
const OFFSET = 5
/** Glide time constant in ms: lower is snappier. */
const GLIDE_MS = 65
/** How far the ring nudges when you hit the edge of a row, in px. */
const BUMP_PX = 10

const BUMP_VECTOR: Record<Direction, [number, number]> = {
  up: [0, -1],
  down: [0, 1],
  left: [-1, 0],
  right: [1, 0],
}

type Box = { x: number; y: number; w: number; h: number }

/**
 * One shared ring that glides to whatever has focus, the "TV focus" look.
 *
 * It is drawn at the target's box plus an offset that decays to zero. A focus change
 * sets the offset to "where the ring was", so it glides; scrolling moves the target
 * and the ring with it, so it never trails; an edge bump just pushes the offset.
 */
export function FocusRing() {
  const ringRef = useRef<HTMLDivElement>(null)
  const { mode } = useNavState()

  useEffect(() => {
    const ring = ringRef.current
    if (!ring || mode !== 'keyboard') return

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    const offset: Box = { x: 0, y: 0, w: 0, h: 0 }
    let drawn: Box | null = null
    let shownFor: HTMLElement | null = null
    let raf = 0
    let lastTime = 0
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
        drawn = null
        raf = 0
        return
      }

      const r = el.getBoundingClientRect()
      const target: Box = {
        x: r.left - OFFSET,
        y: r.top - OFFSET,
        w: r.width + OFFSET * 2,
        h: r.height + OFFSET * 2,
      }

      if (el !== shownFor) {
        const radius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0
        ring.style.borderRadius = `${radius + OFFSET}px`
        if (drawn && !reducedMotion.matches) {
          // Start the glide from wherever the ring is now.
          offset.x = drawn.x - target.x
          offset.y = drawn.y - target.y
          offset.w = drawn.w - target.w
          offset.h = drawn.h - target.h
        } else {
          offset.x = offset.y = offset.w = offset.h = 0
        }
        shownFor = el
        ring.style.opacity = '1'
      }

      const dt = lastTime ? Math.min(now - lastTime, 64) : 16
      const decay = Math.exp(-dt / GLIDE_MS)
      offset.x *= decay
      offset.y *= decay
      offset.w *= decay
      offset.h *= decay
      lastTime = now

      drawn = {
        x: target.x + offset.x,
        y: target.y + offset.y,
        w: target.w + offset.w,
        h: target.h + offset.h,
      }
      ring.style.transform = `translate3d(${drawn.x}px, ${drawn.y}px, 0)`
      ring.style.width = `${drawn.w}px`
      ring.style.height = `${drawn.h}px`

      const key = `${target.x}|${target.y}|${target.w}|${target.h}`
      stillFrames = key === lastKey ? stillFrames + 1 : 0
      lastKey = key
      const settled =
        Math.abs(offset.x) < 0.3 &&
        Math.abs(offset.y) < 0.3 &&
        Math.abs(offset.w) < 0.3 &&
        Math.abs(offset.h) < 0.3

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

    const bump = (e: Event) => {
      if (reducedMotion.matches || !shownFor) return
      const [dx, dy] = BUMP_VECTOR[(e as CustomEvent<Direction>).detail]
      offset.x += dx * BUMP_PX
      offset.y += dy * BUMP_PX
      kick()
    }

    document.addEventListener('focusin', kick)
    document.addEventListener('focusout', kick)
    document.addEventListener(BUMP_EVENT, bump)
    // Capture phase so horizontal rail scrolls are caught too.
    window.addEventListener('scroll', kick, { capture: true, passive: true })
    window.addEventListener('resize', kick)
    kick()

    return () => {
      cancelAnimationFrame(raf)
      ring.style.opacity = '0'
      document.removeEventListener('focusin', kick)
      document.removeEventListener('focusout', kick)
      document.removeEventListener(BUMP_EVENT, bump)
      window.removeEventListener('scroll', kick, { capture: true })
      window.removeEventListener('resize', kick)
    }
  }, [mode])

  return <div ref={ringRef} className="focus-ring" aria-hidden="true" />
}
