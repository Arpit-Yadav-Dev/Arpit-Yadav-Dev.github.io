import type { Project } from '../data/projects'
import { episodeCode } from '../lib/format'
import { artTint } from '../lib/tints'
import { ProjectArt } from './art/ProjectArt'

interface ProjectCardProps {
  project: Project
  index: number
  /** large: poster card with big key art. compact: short horizontal tile. */
  size?: 'large' | 'compact'
}

/** A project card linking to its episode page. Render inside a rail <li>. */
export function ProjectCard({ project, index, size = 'large' }: ProjectCardProps) {
  const href = `#/work/${project.slug}`

  if (size === 'compact') {
    return (
      <a
        href={href}
        data-nav-item
        data-tint={artTint[project.art]}
        className="tv-card group flex flex-1 items-center gap-4 overflow-hidden rounded-lg bg-surface p-3 pr-5"
      >
        <span className="relative aspect-video w-32 shrink-0 overflow-hidden rounded-md sm:w-36">
          <ProjectArt art={project.art} className="size-full" />
        </span>
        <span className="min-w-0">
          <span className="block font-mono text-[11px] text-accent">{episodeCode(index)}</span>
          <span className="mt-0.5 block font-display text-lg leading-tight font-bold uppercase">
            {project.title}
          </span>
          {project.org && <span className="block text-xs text-fg-muted">{project.org}</span>}
        </span>
      </a>
    )
  }

  return (
    <a
      href={href}
      data-nav-item
      data-tint={artTint[project.art]}
      className="tv-card group flex h-full w-[80vw] flex-col overflow-hidden rounded-lg bg-surface sm:w-[clamp(18rem,30vw,34rem)]"
    >
      <span className="relative aspect-video overflow-hidden">
        <ProjectArt art={project.art} className="size-full" />
        <span className="absolute top-3 left-3 rounded-sm bg-bg/75 px-1.5 py-0.5 font-mono text-[11px] text-fg">
          {episodeCode(index)}
        </span>
      </span>
      <span className="flex flex-1 flex-col p-5">
        <span className="font-display text-2xl leading-tight font-bold uppercase">
          {project.title}
        </span>
        <span className="mt-2 text-sm leading-relaxed text-fg-muted">{project.tagline}</span>
        <span className="mt-auto pt-4 text-sm text-fg-muted transition-colors group-hover:text-accent group-focus:text-accent">
          View episode <span aria-hidden="true">→</span>
        </span>
      </span>
    </a>
  )
}
