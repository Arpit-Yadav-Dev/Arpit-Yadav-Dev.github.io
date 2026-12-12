import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { ZoneKind } from '../nav/engine'
import { FocusZone } from '../nav/FocusZone'

interface RailProps {
  id: string
  title: string
  /** Small mono line next to the title, e.g. a count. */
  meta?: string
  /** Heading level, for rails nested inside another titled section. */
  titleAs?: 'h2' | 'h3'
  /** D-pad layout inside the rail; use grid when a slot stacks several items. */
  kind?: ZoneKind
  children: ReactNode
}

/**
 * A horizontal row of cards, like a streaming app rail. Children should be <li>s.
 * Keyboard and D-pad users move with arrows; touch users swipe; mouse users get
 * edge arrows on hover.
 */
export function Rail({ id, title, meta, titleAs: Heading = 'h2', kind, children }: RailProps) {
  const headingId = `${id}-title`
  const wrapRef = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ start: true, end: true })

  useEffect(() => {
    const scroller = wrapRef.current?.querySelector<HTMLElement>('[data-nav-zone]')
    if (!scroller) return
    const update = () =>
      setEdges({
        start: scroller.scrollLeft <= 2,
        end: scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth - 2,
      })
    update()
    scroller.addEventListener('scroll', update, { passive: true })
    const observer = new ResizeObserver(update)
    observer.observe(scroller)
    return () => {
      scroller.removeEventListener('scroll', update)
      observer.disconnect()
    }
  }, [])

  const page = (direction: 1 | -1) => {
    const scroller = wrapRef.current?.querySelector<HTMLElement>('[data-nav-zone]')
    scroller?.scrollBy({ left: direction * scroller.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <section id={id} aria-labelledby={headingId} className="scroll-mt-topbar py-5">
      <div className="flex items-baseline gap-3 px-gutter">
        <Heading
          id={headingId}
          className={`font-display font-bold tracking-wide uppercase ${
            Heading === 'h2' ? 'text-2xl sm:text-3xl' : 'text-xl text-fg-muted'
          }`}
        >
          {title}
        </Heading>
        {meta && <span className="font-mono text-xs text-fg-muted">{meta}</span>}
      </div>
      <div ref={wrapRef} className="rail-wrap relative">
        <FocusZone
          as="ul"
          kind={kind}
          label={title}
          className="rail relative flex gap-4 overflow-x-auto scroll-px-gutter px-gutter py-6"
        >
          {children}
        </FocusZone>
        <RailArrow direction={-1} disabled={edges.start} onClick={() => page(-1)} label={title} />
        <RailArrow direction={1} disabled={edges.end} onClick={() => page(1)} label={title} />
      </div>
    </section>
  )
}

interface RailArrowProps {
  direction: 1 | -1
  disabled: boolean
  label: string
  onClick: () => void
}

/** Mouse-only paging control: out of the Tab order, since arrows and Tab already cover keyboards. */
function RailArrow({ direction, disabled, label, onClick }: RailArrowProps) {
  return (
    <button
      type="button"
      tabIndex={-1}
      disabled={disabled}
      onClick={onClick}
      aria-label={`Scroll ${label} ${direction === 1 ? 'right' : 'left'}`}
      className={`rail-arrow absolute inset-y-6 z-10 w-gutter items-center justify-center text-fg ${
        direction === 1
          ? 'right-0 bg-linear-to-l from-bg via-bg/80 to-transparent'
          : 'left-0 bg-linear-to-r from-bg via-bg/80 to-transparent'
      }`}
    >
      <svg
        viewBox="0 0 12 20"
        className="size-6 fill-none stroke-current stroke-2"
        aria-hidden="true"
      >
        <path d={direction === 1 ? 'M2 2l8 8-8 8' : 'M10 2 2 10l8 8'} />
      </svg>
    </button>
  )
}
