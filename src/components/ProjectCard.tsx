import type { Project } from '../data/projects'

interface ProjectCardProps {
  project: Project
  index: number
}

/** Placeholder key art until Phase 3's original SVG illustrations. */
export function ProjectCard({ project, index }: ProjectCardProps) {
  const episode = `E${String(index + 1).padStart(2, '0')}`
  return (
    <li className="shrink-0">
      <a
        href={`#/work/${project.slug}`}
        data-nav-item
        className="tv-card block w-[78vw] overflow-hidden rounded-lg bg-surface sm:w-[clamp(16rem,26vw,30rem)]"
      >
        <div
          className="relative aspect-video bg-[radial-gradient(circle_at_30%_20%,rgb(255_165_31/0.35),transparent_60%),linear-gradient(135deg,var(--color-surface-2),var(--color-bg))]"
          aria-hidden="true"
        >
          <span className="absolute top-3 left-3 font-mono text-xs text-fg-muted">
            {episode} · {project.art}
          </span>
        </div>
        <div className="p-4">
          <h3 className="font-display text-xl leading-tight font-bold uppercase">
            {project.title}
          </h3>
          {project.org && <p className="font-mono text-xs text-accent">{project.org}</p>}
          <p className="mt-1 text-sm text-fg-muted">{project.tagline}</p>
        </div>
      </a>
    </li>
  )
}
