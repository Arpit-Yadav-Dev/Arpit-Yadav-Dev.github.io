import { useState } from 'react'
import { profile } from '../data/profile'
import { seasons } from '../data/seasons'
import { FocusZone } from '../nav/FocusZone'

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Show-page layout: season selector (column) on the left, episodes (column) on the right.
 * Selection follows focus, like a TV season picker.
 */
export function Seasons() {
  const [activeNumber, setActiveNumber] = useState(seasons[0].number)
  const active = seasons.find((s) => s.number === activeNumber) ?? seasons[0]

  return (
    <section
      id="seasons"
      aria-labelledby="seasons-title"
      className="scroll-mt-topbar px-gutter py-10"
    >
      <h2
        id="seasons-title"
        className="font-display text-2xl font-bold tracking-wide uppercase sm:text-3xl"
      >
        Seasons
      </h2>

      <div className="mt-6 grid gap-6 md:grid-cols-[minmax(14rem,20rem)_1fr]">
        <FocusZone kind="column" className="flex flex-col gap-2">
          <div role="tablist" aria-label="Seasons" aria-orientation="vertical" className="contents">
            {seasons.map((season) => {
              const selected = season.number === active.number
              return (
                <button
                  key={season.number}
                  type="button"
                  role="tab"
                  id={`season-tab-${season.number}`}
                  aria-selected={selected}
                  aria-controls="season-panel"
                  data-nav-item
                  onFocus={() => setActiveNumber(season.number)}
                  onClick={() => setActiveNumber(season.number)}
                  className={`tv-card rounded-md px-4 py-3 text-left ${selected ? 'bg-surface-2 text-fg' : 'text-fg-muted'}`}
                >
                  <span className="block font-mono text-xs text-accent">S{pad(season.number)}</span>
                  <span className="block font-semibold">{season.company}</span>
                </button>
              )
            })}
          </div>
          <p className="mt-4 px-4 text-sm text-fg-muted">
            <span className="block font-mono text-xs text-accent">Special</span>
            {profile.education.degree}, {profile.education.school}, {profile.education.years}
          </p>
        </FocusZone>

        <div
          id="season-panel"
          role="tabpanel"
          aria-labelledby={`season-tab-${active.number}`}
          className="rounded-lg border border-line bg-surface p-6"
        >
          <h3 className="font-display text-3xl font-bold uppercase">{active.role}</h3>
          <p className="mt-1 font-mono text-sm text-fg-muted">
            {active.company} · {active.period}
            {active.location && ` · ${active.location}`}
          </p>
          {active.note && <p className="font-mono text-xs text-fg-muted">{active.note}</p>}
          <FocusZone kind="column" as="ol" className="mt-6 flex flex-col gap-2" key={active.number}>
            {active.episodes.map((episode, i) => (
              <li
                key={episode}
                data-nav-item
                className="tv-card flex gap-4 rounded-md bg-surface-2 px-4 py-3"
              >
                <span className="font-mono text-xs text-accent">
                  S{pad(active.number)}·E{pad(i + 1)}
                </span>
                <span>{episode}</span>
              </li>
            ))}
          </FocusZone>
        </div>
      </div>
    </section>
  )
}
