import type { ReactNode } from 'react'
import { FocusZone } from '../nav/FocusZone'

interface RailProps {
  id: string
  title: string
  children: ReactNode
}

/** A horizontal row of cards, like a streaming app rail. Children should be <li>s. */
export function Rail({ id, title, children }: RailProps) {
  const headingId = `${id}-title`
  return (
    <section id={id} aria-labelledby={headingId} className="scroll-mt-topbar py-4">
      <h2
        id={headingId}
        className="px-gutter font-display text-2xl font-bold tracking-wide uppercase sm:text-3xl"
      >
        {title}
      </h2>
      <FocusZone
        as="ul"
        label={title}
        className="rail relative flex gap-4 overflow-x-auto scroll-px-gutter px-gutter py-6"
      >
        {children}
      </FocusZone>
    </section>
  )
}
