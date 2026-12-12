import type { Project } from '../data/projects'
import { episodeCode } from '../lib/format'
import { ProjectArt } from './art/ProjectArt'

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <li className="flex shrink-0">
      <a
        href={`#/work/${project.slug}`}
        data-nav-item
        className="tv-card group flex w-[80vw] flex-col overflow-hidden rounded-lg bg-surface sm:w-[clamp(17rem,27vw,32rem)]"
      >
        <div className="relative aspect-video overflow-hidden">
          <ProjectArt art={project.art} className="size-full" />
          <span className="absolute top-3 left-3 rounded-sm bg-bg/75 px-1.5 py-0.5 font-mono text-[11px] text-fg">
            {episodeCode(index)}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <h3 className="font-display text-xl leading-tight font-bold uppercase sm:text-2xl">
            {project.title}
          </h3>
          {project.org && <p className="mt-0.5 font-mono text-xs text-accent">{project.org}</p>}
          <p className="mt-2 text-sm leading-relaxed text-fg-muted">{project.tagline}</p>
          <p className="mt-auto pt-4 font-mono text-xs text-fg-muted transition-colors group-hover:text-accent group-focus:text-accent">
            View episode <span aria-hidden="true">→</span>
          </p>
        </div>
      </a>
    </li>
  )
}
