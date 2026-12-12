import type { Project } from '../data/projects'
import { site } from '../data/site'
import { episodeCode } from '../lib/format'
import { FocusZone } from '../nav/FocusZone'
import { ProjectArt } from './art/ProjectArt'

interface EpisodePageProps {
  project: Project
  index: number
  next: { project: Project; index: number }
  onClose: () => void
  onNext: () => void
}

const SectionLabel = ({ children }: { children: string }) => (
  <h3 className="font-display text-xl font-bold tracking-wide text-accent uppercase">{children}</h3>
)

/** Project detail as a streaming "episode page": synopsis, cast, episodes, behind the scenes. */
export function EpisodePage({ project, index, next, onClose, onNext }: EpisodePageProps) {
  const titleId = 'episode-title'

  return (
    <article>
      <header className="relative">
        <ProjectArt art={project.art} className="aspect-[16/9] w-full sm:aspect-[21/9]" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-surface from-15% via-surface/75 via-45% to-surface/0"
        />
        <FocusZone className="absolute top-3 right-3 sm:top-5 sm:right-5">
          <button
            type="button"
            data-nav-item
            onClick={onClose}
            className="tv-card flex items-center gap-2 rounded-full bg-bg/80 px-4 py-2 text-sm font-semibold backdrop-blur"
          >
            <span aria-hidden="true">←</span> Back
            <kbd className="hidden rounded border border-line px-1.5 font-mono text-[10px] text-fg-muted sm:inline">
              Esc
            </kbd>
          </button>
        </FocusZone>
      </header>

      <div className="relative -mt-10 px-5 pb-10 sm:-mt-20 sm:px-10 sm:pb-12">
        <p className="text-sm text-fg-muted">
          <span className="font-mono text-xs tracking-[0.2em] text-accent">
            {episodeCode(index)}
          </span>
          {' · '}
          {site.brand}+ Original
        </p>
        <h2
          id={titleId}
          className="mt-2 font-display text-4xl leading-[0.95] font-extrabold uppercase sm:text-6xl"
        >
          {project.title}
        </h2>
        {project.org && <p className="mt-1 text-accent">{project.org}</p>}

        <div className="mt-8 grid gap-10 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          <div>
            <SectionLabel>Synopsis</SectionLabel>
            <p className="mt-3 text-lg leading-relaxed text-fg">{project.synopsis}</p>

            <div className="mt-10">
              <SectionLabel>Episodes</SectionLabel>
              <FocusZone kind="column" as="ol" className="mt-4 flex flex-col gap-2">
                {project.episodes.map((episode, i) => (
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

          {project.cast.length > 0 && (
            <aside>
              <SectionLabel>Cast</SectionLabel>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech used">
                {project.cast.map((tech) => (
                  <li
                    key={tech}
                    className="rounded border border-line bg-bg px-2.5 py-1 text-sm text-fg"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>

        {project.behindTheScenes && (
          <FocusZone className="mt-10">
            <section
              data-nav-item
              aria-labelledby="bts-title"
              className="tv-card rounded-md border-l-4 border-accent bg-bg p-6 sm:p-8"
            >
              <h3
                id="bts-title"
                className="font-display text-xl font-bold tracking-wide text-accent uppercase"
              >
                Behind the scenes <span className="text-fg-muted">· the hard problem</span>
              </h3>
              <p className="mt-3 font-display text-2xl leading-snug font-semibold sm:text-3xl">
                {project.behindTheScenes}
              </p>
            </section>
          </FocusZone>
        )}

        <FocusZone className="mt-12 flex border-t border-line pt-6">
          <button
            type="button"
            data-nav-item
            onClick={onNext}
            className="tv-card group flex w-full items-center gap-4 rounded-md bg-surface-2 p-3 text-left sm:w-auto sm:pr-6"
          >
            <ProjectArt art={next.project.art} className="aspect-video w-28 shrink-0 rounded" />
            <span>
              <span className="block text-sm text-fg-muted">
                Up next · <span className="font-mono text-xs">{episodeCode(next.index)}</span>
              </span>
              <span className="block font-display text-xl font-bold uppercase">
                {next.project.title}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="ml-auto text-xl text-fg-muted group-hover:text-accent group-focus:text-accent"
            >
              →
            </span>
          </button>
        </FocusZone>
      </div>
    </article>
  )
}
