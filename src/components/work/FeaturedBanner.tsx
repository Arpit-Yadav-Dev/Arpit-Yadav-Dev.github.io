import type { Project } from '../../data/projects'
import { episodeCode } from '../../lib/format'
import { FocusZone } from '../../nav/FocusZone'
import { artTint } from '../../lib/tints'
import { ProjectArt } from '../art/ProjectArt'

/** Full-width "featured episode" banner for the lead project. */
export function FeaturedBanner({ project, index }: { project: Project; index: number }) {
  const titleId = `featured-${project.slug}`

  return (
    <article
      aria-labelledby={titleId}
      data-tint={artTint[project.art]}
      className="relative isolate mx-gutter overflow-hidden rounded-xl border border-line bg-surface lg:min-h-[30rem]"
    >
      <div className="relative aspect-video lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[62%]">
        <ProjectArt art={project.art} className="size-full" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-surface via-surface/20 to-transparent lg:bg-linear-to-r lg:from-surface lg:via-surface/40 lg:via-30%"
        />
      </div>

      <div className="relative flex flex-col justify-end p-6 sm:p-10 lg:min-h-[30rem] lg:max-w-[40%] lg:p-14">
        <p className="font-mono text-xs text-accent">{episodeCode(index)}</p>
        <h3
          id={titleId}
          className="mt-2 font-display text-4xl leading-[0.92] font-extrabold uppercase sm:text-6xl"
        >
          {project.title}
        </h3>
        <p className="mt-4 text-lg text-fg">{project.tagline}</p>
        <p className="mt-2 text-sm text-fg-muted">
          {project.episodes.length} episodes · {project.cast.slice(0, 4).join(' · ')}
        </p>

        <FocusZone className="mt-8 flex">
          <a
            href={`#/work/${project.slug}`}
            data-nav-item
            className="tv-card inline-flex items-center gap-2.5 rounded-md bg-accent px-7 py-3.5 font-semibold text-accent-ink"
          >
            <svg viewBox="0 0 12 14" className="size-3.5 fill-current" aria-hidden="true">
              <path d="M0 0l12 7-12 7z" />
            </svg>
            Play episode
            <span className="sr-only">: {project.title}</span>
          </a>
        </FocusZone>
      </div>
    </article>
  )
}
