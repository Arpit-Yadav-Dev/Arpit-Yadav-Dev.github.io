import { profile } from '../data/profile'
import { FocusZone } from '../nav/FocusZone'

/** End screen. Phase 3 adds the credits-roll typography. */
export function Credits() {
  const links = [
    { label: 'Email', href: `mailto:${profile.email}`, detail: profile.email },
    { label: 'GitHub', href: profile.github, detail: 'Arpit-Yadav-Dev' },
    { label: 'LinkedIn', href: profile.linkedin, detail: 'in/arpityadav-74574826a' },
    { label: 'Resume', href: profile.resumeUrl, detail: 'PDF', download: true },
  ]

  return (
    <footer
      id="credits"
      aria-labelledby="credits-title"
      className="scroll-mt-topbar px-gutter py-20 text-center"
    >
      <h2 id="credits-title" className="font-mono text-xs tracking-[0.3em] text-fg-muted uppercase">
        Credits
      </h2>
      <p className="mt-4 font-display text-4xl font-bold uppercase">
        Written, engineered and debugged by {profile.name}
      </p>
      <FocusZone className="mt-10 flex flex-wrap justify-center gap-3">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            data-nav-item
            {...(link.download
              ? { download: true }
              : link.href.startsWith('http')
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
            className="tv-card rounded-md border border-line bg-surface px-5 py-3 text-left"
          >
            <span className="block font-semibold">{link.label}</span>
            <span className="block font-mono text-xs text-fg-muted">{link.detail}</span>
          </a>
        ))}
      </FocusZone>
      <p className="mt-16 font-mono text-xs tracking-[0.3em] text-fg-muted">— END OF BROADCAST —</p>
    </footer>
  )
}
