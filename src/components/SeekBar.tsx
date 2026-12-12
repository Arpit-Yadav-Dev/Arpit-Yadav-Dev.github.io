import { useEffect, useState } from 'react'
import { site } from '../data/site'
import { isLayerOpen, useHotkeys } from '../hooks/useHotkeys'
import { pad2 } from '../lib/format'
import { focusFirstIn } from '../nav/engine'
import { setInputMode } from '../nav/store'

const chapters = [{ id: 'top', label: 'Featured' }, ...site.sections]

interface Timeline {
  progress: number
  /** Where each chapter starts, 0–1 along the bar. */
  ticks: number[]
  current: number
}

function measure(): Timeline {
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
  const y = window.scrollY
  const tops = chapters.map((c) => {
    const el = document.getElementById(c.id)
    return el ? el.getBoundingClientRect().top + y : 0
  })
  const ticks = tops.map((top) => Math.min(1, Math.max(0, (top - 64) / max)))
  // The chapter whose start has passed 40% of the screen (or the last one at the very end).
  const probe = y + window.innerHeight * 0.4
  let current = tops.reduce((acc, top, i) => (top <= probe ? i : acc), 0)
  if (y >= max - 2) current = chapters.length - 1
  return { progress: Math.min(1, y / max), ticks, current }
}

function jumpTo(index: number, focus: boolean) {
  const el = document.getElementById(chapters[index].id)
  if (!el) return
  if (focus && focusFirstIn(el)) return
  const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({
    top: index === 0 ? 0 : el.getBoundingClientRect().top + window.scrollY - 64,
    behavior: smooth ? 'smooth' : 'auto',
  })
}

/**
 * The page as a video seek bar: progress along the bottom, a tick per chapter (section),
 * and number keys 1–6 to jump between chapters like a player's chapter list.
 */
export function SeekBar() {
  const [timeline, setTimeline] = useState<Timeline>({ progress: 0, ticks: [], current: 0 })

  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setTimeline(measure()))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    // Fonts and lazy content can change section positions after first paint.
    const observer = new ResizeObserver(update)
    observer.observe(document.body)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      observer.disconnect()
    }
  }, [])

  useHotkeys((key, e) => {
    const n = Number(key)
    if (!Number.isInteger(n) || n < 1 || n > chapters.length || e.shiftKey || isLayerOpen()) return
    e.preventDefault()
    setInputMode('keyboard')
    jumpTo(n - 1, true)
  })

  const chapter = chapters[timeline.current]

  // Decorative and mouse-only: the top bar and number keys already cover keyboards and screen readers.
  return (
    <div aria-hidden="true" className="seekbar group fixed inset-x-0 bottom-0 z-30">
      <p className="pointer-events-none absolute bottom-3 left-gutter hidden rounded-sm bg-bg/80 px-2 py-1 font-mono text-[11px] tracking-wider text-fg-muted backdrop-blur sm:block">
        <span className="text-accent">CH {pad2(timeline.current + 1)}</span>/{pad2(chapters.length)}{' '}
        · {chapter.label}
      </p>
      <div className="relative h-[3px] bg-fg/10 transition-[height] duration-200 group-hover:h-1.5">
        <div
          className="absolute inset-y-0 left-0 bg-accent"
          style={{ width: `${timeline.progress * 100}%` }}
        />
        {timeline.ticks.map((tick, i) =>
          i === 0 ? null : (
            <span
              key={chapters[i].id}
              className="absolute inset-y-0 w-[3px] -translate-x-1/2 bg-bg"
              style={{ left: `${tick * 100}%` }}
            />
          ),
        )}
      </div>
      {/* Wider invisible hit areas for clicking a chapter. */}
      <div className="absolute inset-x-0 bottom-0 hidden h-4 [@media(hover:hover)_and_(pointer:fine)]:block">
        {timeline.ticks.map((tick, i) => {
          const end = timeline.ticks[i + 1] ?? 1
          return (
            <button
              key={chapters[i].id}
              type="button"
              tabIndex={-1}
              onClick={() => jumpTo(i, false)}
              className="group/chapter absolute inset-y-0 cursor-pointer"
              style={{ left: `${tick * 100}%`, width: `${(end - tick) * 100}%` }}
            >
              <span className="pointer-events-none absolute bottom-5 left-0 hidden rounded-sm bg-surface-2 px-2 py-1 font-mono text-[11px] whitespace-nowrap text-fg group-hover/chapter:block">
                {pad2(i + 1)} · {chapters[i].label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
