import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { syncRovingTabIndex, type ZoneKind } from './engine'

interface FocusZoneProps {
  /** row: ← → inside, column: ↑ ↓ inside, grid: all four by position. */
  kind?: ZoneKind
  as?: 'div' | 'ul' | 'ol' | 'nav'
  className?: string
  /** Accessible name, e.g. for a <nav> or a rail list. */
  label?: string
  /** ARIA role for the zone element, e.g. "tablist". */
  role?: string
  children: ReactNode
}

/** A group of [data-nav-item] elements that the D-pad moves through. */
export function FocusZone({
  kind = 'row',
  as: Tag = 'div',
  className,
  label,
  role,
  children,
}: FocusZoneProps) {
  const ref = useRef<HTMLElement | null>(null)

  // Items can change between renders (e.g. switching seasons), so re-sync every time.
  useLayoutEffect(() => {
    if (ref.current) syncRovingTabIndex(ref.current)
  })

  return (
    <Tag
      ref={(el: HTMLElement | null) => {
        ref.current = el
      }}
      data-nav-zone={kind}
      aria-label={label}
      role={role}
      className={className}
    >
      {children}
    </Tag>
  )
}
