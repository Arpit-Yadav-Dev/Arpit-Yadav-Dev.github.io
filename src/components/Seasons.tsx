import { useState } from 'react'
import { profile } from '../data/profile'
import { seasons } from '../data/seasons'
import { episodeCode, pad2, seasonCode } from '../lib/format'
import { seasonTints } from '../lib/tints'
import { FocusZone } from '../nav/FocusZone'

const isCurrent = (period: string) => period.endsWith('Present')

/**
 * Career as a show page: season picker on the left (a row on phones), that season's
 * episodes on the right. Selection follows focus, like a TV season picker.
 */
export function Seasons() {
  const [activeNumber, setActiveNumber] = useState(seasons[0].number)
  const active = seasons.find((s) => s.number === activeNumber) ?? seasons[0]

  return (
    <section
      id="seasons"
      aria-labelledby="seasons-title"
      className="scroll-mt-topbar px-gutter py-12"
    >
      <div className="flex items-baseline gap-3">
        <h2
          id="seasons-title"
          className="font-display text-2xl font-bold tracking-wide uppercase sm:text-3xl"
        >
          Seasons
        </h2>
        <span className="text-sm text-fg-muted">Experience, newest first</span>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-[minmax(15rem,22rem)_1fr] md:gap-6">
        <FocusZone
          kind="grid"
          role="tablist"
          label="Seasons"
          className="rail -mx-gutter flex scroll-px-gutter gap-2 overflow-x-auto px-gutter py-2 md:mx-0 md:flex-col md:overflow-visible md:px-0"
        >
          {seasons.map((season, i) => {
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
                data-tint={seasonTints[i % seasonTints.length]}
                onFocus={() => setActiveNumber(season.number)}
                onClick={() => setActiveNumber(season.number)}
                className={`tv-card shrink-0 rounded-md border-l-4 px-4 py-3 text-left md:py-4 ${
                  selected
                    ? 'border-accent bg-surface-2 text-fg'
                    : 'border-transparent text-fg-muted hover:bg-surface'
                }`}
              >
                <span className="block font-display text-xl leading-none font-bold uppercase md:text-2xl">
                  Season {season.number}
                </span>
                <span className="mt-1 block text-sm font-medium">{season.company}</span>
                <span className="mt-1 hidden text-xs text-fg-muted md:block">{season.period}</span>
              </button>
            )
          })}
        </FocusZone>

        <div
          id="season-panel"
          role="tabpanel"
          aria-labelledby={`season-tab-${active.number}`}
          className="relative isolate overflow-hidden rounded-lg border border-line bg-surface p-5 sm:p-8"
        >
          {/* Decorative season number, drawn as CSS content so it is not read or contrast-checked as text. */}
          <span
            aria-hidden="true"
            data-numeral={pad2(active.number)}
            className="absolute -top-6 right-2 -z-10 font-display text-[10rem] leading-none font-extrabold text-fg/[0.04] before:content-[attr(data-numeral)] sm:text-[14rem]"
          />

          <div key={active.number} className="season-in">
            <p className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.2em] text-accent uppercase">
              {seasonCode(active.number)}
              {isCurrent(active.period) && (
                <span className="flex items-center gap-1.5 rounded-sm bg-live/15 px-1.5 py-0.5 tracking-wider text-live">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-live" />
                  Now streaming
                </span>
              )}
            </p>
            <h3 className="mt-2 font-display text-3xl leading-tight font-extrabold uppercase sm:text-5xl">
              {active.role}
            </h3>
            <p className="mt-2 text-fg">
              {active.company}
              {active.location && <span className="text-fg-muted"> · {active.location}</span>}
            </p>
            <p className="mt-1 text-sm text-fg-muted">
              {active.period}
              {active.note && <span> · {active.note}</span>}
            </p>

            <FocusZone kind="column" as="ol" label="Episodes" className="mt-6 flex flex-col gap-2">
              {active.episodes.map((episode, i) => (
                <li
                  key={episode}
                  data-nav-item
                  className="tv-card flex gap-4 rounded-md bg-surface-2 px-4 py-3.5 leading-relaxed"
                >
                  <span className="pt-0.5 font-mono text-xs text-accent">{episodeCode(i)}</span>
                  <span>{episode}</span>
                </li>
              ))}
            </FocusZone>
          </div>
        </div>
      </div>

      <p className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-lg border border-dashed border-line px-5 py-4 text-sm">
        <span className="font-display text-base font-bold tracking-wide text-accent uppercase">
          Special
        </span>
        <span className="text-fg">{profile.education.degree}</span>
        <span className="text-fg-muted">
          {profile.education.school} · {profile.education.years}
        </span>
      </p>
    </section>
  )
}
