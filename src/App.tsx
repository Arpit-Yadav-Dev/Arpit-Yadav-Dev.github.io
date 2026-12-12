import { lazy, Suspense, useEffect, useState } from 'react'
import { BootScreen } from './components/BootScreen'
import { Credits } from './components/Credits'
import { Hero } from './components/Hero'
import { PlatformCard } from './components/PlatformCard'
import { ProjectCard } from './components/ProjectCard'
import { Rail } from './components/Rail'
import { Seasons } from './components/Seasons'
import { SeekBar } from './components/SeekBar'
import { StackCard } from './components/StackCard'
import { TopBar } from './components/TopBar'
import { platforms } from './data/platforms'
import { projects } from './data/projects'
import { stack } from './data/stack'
import { useEpisodeRoute } from './hooks/useEpisodeRoute'
import { isLayerOpen, useHotkeys } from './hooks/useHotkeys'
import { RemoteHint } from './nav/RemoteHint'
import { SpatialNavigation } from './nav/SpatialNavigation'

const loadEpisodeLayer = () => import('./components/EpisodeLayer')
const EpisodeLayer = lazy(loadEpisodeLayer)
const RemoteLayer = lazy(() => import('./components/RemoteLayer'))

export default function App() {
  const episode = useEpisodeRoute()
  // The remote overlay's code loads the first time it is opened, then stays for its exit animation.
  const [remote, setRemote] = useState({ open: false, loaded: false })
  const openRemote = () => setRemote({ open: true, loaded: true })
  const closeRemote = () => setRemote((r) => ({ ...r, open: false }))

  // Fetch the episode page as soon as a project card is focused or hovered, so opening is instant.
  useEffect(() => {
    const prefetch = (e: Event) => {
      if (!(e.target instanceof Element) || !e.target.closest('a[href^="#/work/"]')) return
      void loadEpisodeLayer()
      document.removeEventListener('focusin', prefetch)
      document.removeEventListener('pointerover', prefetch)
    }
    document.addEventListener('focusin', prefetch)
    document.addEventListener('pointerover', prefetch)
    return () => {
      document.removeEventListener('focusin', prefetch)
      document.removeEventListener('pointerover', prefetch)
    }
  }, [])

  useHotkeys((key, e) => {
    if (key !== '?') return
    if (remote.open) closeRemote()
    else if (!isLayerOpen()) openRemote()
    else return
    e.preventDefault()
  })

  return (
    <>
      <a
        href="#work"
        className="sr-only z-50 rounded bg-accent px-4 py-2 text-accent-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to featured work
      </a>
      <TopBar onOpenRemote={openRemote} />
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
      {remote.loaded && (
        <Suspense fallback={null}>
          <RemoteLayer open={remote.open} onClose={closeRemote} />
        </Suspense>
      )}
      <SeekBar />
      <SpatialNavigation />
      <RemoteHint />
      <BootScreen />
    </>
  )
}
