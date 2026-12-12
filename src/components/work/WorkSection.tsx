import { projects } from '../../data/projects'
import { ProjectCard } from '../ProjectCard'
import { Rail } from '../Rail'
import { FeaturedBanner } from './FeaturedBanner'

/** How many projects after the featured one get large cards; the rest become compact tiles. */
const LARGE_COUNT = 2

/**
 * Featured work: the first project as a full-width banner, then a rail where the main
 * work gets large cards and smaller projects share a column of compact tiles.
 */
export function WorkSection() {
  const [featured, ...rest] = projects
  const large = rest.slice(0, LARGE_COUNT)
  const compact = rest.slice(LARGE_COUNT)

  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-topbar pt-8 pb-4">
      <h2
        id="work-title"
        className="px-gutter pb-5 font-display text-2xl font-bold tracking-wide uppercase sm:text-3xl"
      >
        Featured work
      </h2>

      <FeaturedBanner project={featured} index={0} />

      <Rail id="more-work" title="More episodes" titleAs="h3" kind="grid">
        {large.map((project, i) => (
          <li key={project.slug} className="flex shrink-0">
            <ProjectCard project={project} index={i + 1} />
          </li>
        ))}
        {compact.length > 0 && (
          <li className="flex w-[80vw] shrink-0 flex-col gap-4 sm:w-[clamp(18rem,26vw,28rem)]">
            {compact.map((project, i) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={i + 1 + LARGE_COUNT}
                size="compact"
              />
            ))}
          </li>
        )}
      </Rail>
    </section>
  )
}
