import { AnimatePresence, LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import { projects } from '../data/projects'
import { Dialog } from './Dialog'
import { EpisodePage } from './EpisodePage'

interface EpisodeLayerProps {
  slug: string | null
  onClose: () => void
  onNavigate: (slug: string) => void
}

/** Lazy-loaded with Motion, so the home screen ships without animation code. */
export default function EpisodeLayer({ slug, onClose, onNavigate }: EpisodeLayerProps) {
  const index = projects.findIndex((p) => p.slug === slug)
  const project = index >= 0 ? projects[index] : null
  const nextIndex = (index + 1) % projects.length

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <AnimatePresence>
          {project && (
            <Dialog
              key="episode"
              labelledBy="episode-title"
              onClose={onClose}
              resetKey={project.slug}
              // Land back on this episode's card, even after "Up next" changed it.
              returnFocus={() =>
                document.querySelector<HTMLElement>(`a[href="#/work/${project.slug}"]`)
              }
              panelClassName="mx-auto min-h-full w-full max-w-5xl overflow-hidden bg-surface sm:my-[5vh] sm:min-h-0 sm:rounded-xl sm:border sm:border-line"
            >
              <EpisodePage
                project={project}
                index={index}
                next={{ project: projects[nextIndex], index: nextIndex }}
                onClose={onClose}
                onNext={() => onNavigate(projects[nextIndex].slug)}
              />
            </Dialog>
          )}
        </AnimatePresence>
      </MotionConfig>
    </LazyMotion>
  )
}
