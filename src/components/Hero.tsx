import { profile } from '../data/profile'
import { FocusZone } from '../nav/FocusZone'

/** Featured-title banner. Phase 3 adds the key art, boot reveal and final typography. */
export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-[88svh] flex-col justify-end px-gutter pt-topbar pb-12"
    >
      <p className="mb-3 font-mono text-xs tracking-[0.25em] text-accent uppercase">
        Featured original
      </p>
      <h1
        id="hero-title"
        className="font-display text-[clamp(3.5rem,13vw,12rem)] leading-[0.85] font-extrabold uppercase"
      >
        {profile.name}
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-fg sm:text-xl">{profile.subtitle}</p>
      <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-sm text-fg-muted">
        {profile.meta.map((item, i) => (
          <li key={item} className="flex items-center gap-3">
            {i > 0 && <span aria-hidden="true">·</span>}
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-2xl text-fg-muted">{profile.about}</p>

      <FocusZone className="mt-8 flex flex-wrap gap-3">
        <a
          href="#work"
          data-nav-item
          className="tv-card rounded-md bg-accent px-6 py-3 font-semibold text-accent-ink"
        >
          ▶ View my work
        </a>
        <a
          href={profile.resumeUrl}
          download
          data-nav-item
          className="tv-card rounded-md bg-surface-2 px-6 py-3 font-semibold text-fg"
        >
          Download resume
        </a>
      </FocusZone>
    </section>
  )
}
