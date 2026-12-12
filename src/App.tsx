import { lazy, Suspense } from 'react'
import { BootScreen } from './components/BootScreen'
import { Credits } from './components/Credits'
import { Hero } from './components/Hero'
import { PlatformCard } from './components/PlatformCard'
import { ProjectCard } from './components/ProjectCard'
import { Rail } from './components/Rail'
import { Seasons } from './components/Seasons'
import { StackCard } from './components/StackCard'
import { TopBar } from './components/TopBar'
import { platforms } from './data/platforms'
import { projects } from './data/projects'
import { stack } from './data/stack'
import { useEpisodeRoute } from './hooks/useEpisodeRoute'
import { RemoteHint } from './nav/RemoteHint'
import { SpatialNavigation } from './nav/SpatialNavigation'

const EpisodeLayer = lazy(() => import('./components/EpisodeLayer'))

export default function App() {
  const episode = useEpisodeRoute()

  return (
    <>
      <a
        href="#work"
        className="sr-only z-50 rounded bg-accent px-4 py-2 text-accent-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to featured work
      </a>
      <TopBar />
      <main>
        <Hero />
        <Rail id="work" title="Featured work">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </Rail>
        <Rail id="platforms" title="Platforms I've shipped on">
          {platforms.map((platform) => (
            <PlatformCard key={platform.id} platform={platform} />
          ))}
        </Rail>
        <Rail id="stack" title="Tech stack">
          {stack.map((group) => (
            <StackCard key={group.id} group={group} />
          ))}
        </Rail>
        <Seasons />
      </main>
      <Credits />
      {episode.everOpened && (
        <Suspense fallback={null}>
          <EpisodeLayer slug={episode.slug} onClose={episode.close} onNavigate={episode.goTo} />
        </Suspense>
      )}
      <SpatialNavigation />
      <RemoteHint />
      <BootScreen />
    </>
  )
}
