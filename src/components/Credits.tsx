import { creditRoles, footerNote } from '../data/credits'
import { profile } from '../data/profile'
import { defaultTint } from '../lib/tints'
import { FocusZone } from '../nav/FocusZone'

interface EndCard {
  label: string
  detail: string
  glyph: string
  href: string
  download?: boolean
  external?: boolean
}

const endCards: EndCard[] = [
  { label: 'Email', detail: profile.email, glyph: '@', href: `mailto:${profile.email}` },
  {
    label: 'GitHub',
    detail: profile.github.replace(/^https:\/\//, ''),
    glyph: '{ }',
    href: profile.github,
    external: true,
  },
  {
    label: 'LinkedIn',
    detail: profile.linkedin.replace(/^https:\/\/www\./, ''),
    glyph: 'in',
    href: profile.linkedin,
    external: true,
  },
  { label: 'Resume', detail: 'Download PDF', glyph: '↓', href: profile.resumeUrl, download: true },
]

/** End screen: a credit roll, then the ways to get in touch. */
export function Credits() {
  return (
    <footer
      id="credits"
      aria-labelledby="credits-title"
      data-tint={defaultTint}
      className="scroll-mt-topbar border-t border-line/60 px-gutter pt-20 pb-28 text-center"
    >
      <h2
        id="credits-title"
        className="font-display text-xl font-bold tracking-[0.3em] text-fg-muted uppercase"
      >
        Credits
      </h2>

      <dl className="mx-auto mt-10 grid max-w-3xl gap-y-3 text-sm sm:text-base">
        {creditRoles.map((role) => (
          <div key={role} className="grid grid-cols-2 items-baseline gap-4">
            <dt className="text-right text-fg-muted">{role}</dt>
            <dd className="text-left font-medium before:mr-4 before:text-fg-muted before:content-['·']">
              {profile.name}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-16 text-xs tracking-[0.3em] text-fg-muted uppercase">
        Written, engineered &amp; debugged by
      </p>
      <p className="mt-3 font-display text-[clamp(3rem,10vw,8rem)] leading-[0.85] font-extrabold uppercase">
        {profile.name}
      </p>
      <p className="mt-4 text-fg-muted">
        {profile.title} · {profile.location}
      </p>

      <FocusZone
        kind="grid"
        label="Contact"
        className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-3 text-left sm:grid-cols-2"
      >
        {endCards.map((card) => (
          <a
            key={card.label}
            href={card.href}
            data-nav-item
            {...(card.download && { download: true })}
            {...(card.external && { target: '_blank', rel: 'noopener noreferrer' })}
            className="tv-card group flex items-center gap-4 rounded-lg border border-line bg-surface p-4"
          >
            <span
              aria-hidden="true"
              className="grid size-11 shrink-0 place-items-center rounded-md bg-surface-2 text-sm font-semibold text-accent transition-colors group-hover:bg-accent group-hover:text-accent-ink group-focus:bg-accent group-focus:text-accent-ink"
            >
              {card.glyph}
            </span>
            <span className="min-w-0">
              <span className="block font-semibold">
                {card.label}
                {card.external && <span className="sr-only"> (opens in a new tab)</span>}
              </span>
              <span className="block truncate text-sm text-fg-muted">{card.detail}</span>
            </span>
          </a>
        ))}
      </FocusZone>

      <p className="mt-20 text-xs tracking-[0.4em] text-fg-muted">— END OF BROADCAST —</p>
      <p className="mt-4 text-xs text-fg-muted">
        {footerNote} · © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  )
}
