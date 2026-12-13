import { lazy, Suspense, useEffect, useState } from 'react'
import { AmbientBackdrop } from './components/AmbientBackdrop'
import { BootScreen } from './components/BootScreen'
import { ChunkBoundary } from './components/ChunkBoundary'
import { Credits } from './components/Credits'
import { Hero } from './components/Hero'
import { Labs } from './components/labs/Labs'
import { Seasons } from './components/Seasons'
import { SeekBar } from './components/SeekBar'
import { StackChain } from './components/StackChain'
import { TopBar } from './components/TopBar'
import { WorkSection } from './components/work/WorkSection'
import { useEpisodeRoute } from './hooks/useEpisodeRoute'
import { isLayerOpen, useHotkeys } from './hooks/useHotkeys'
import { loadChunk } from './lib/loadChunk'
import { RemoteHint } from './nav/RemoteHint'
import { SpatialNavigation } from './nav/SpatialNavigation'

const importEpisodeLayer = () => import('./components/EpisodeLayer')
const EpisodeLayer = lazy(loadChunk(importEpisodeLayer))
const RemoteLayer = lazy(loadChunk(() => import('./components/RemoteLayer')))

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
      // Just a warm-up: a failure here is handled when the page really opens.
      importEpisodeLayer().catch(() => {})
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
      <AmbientBackdrop />
      <TopBar onOpenRemote={openRemote} />
      <main>
        <Hero />
        <WorkSection />
        <StackChain />
        <Labs />
        <Seasons />
      </main>
      <Credits />
      {episode.everOpened && (
        <ChunkBoundary>
          <Suspense fallback={null}>
            <EpisodeLayer slug={episode.slug} onClose={episode.close} onNavigate={episode.goTo} />
          </Suspense>
        </ChunkBoundary>
      )}
      {remote.loaded && (
        <ChunkBoundary>
          <Suspense fallback={null}>
            <RemoteLayer open={remote.open} onClose={closeRemote} />
          </Suspense>
        </ChunkBoundary>
      )}
      <SeekBar />
      <SpatialNavigation />
      <RemoteHint />
      <BootScreen />
    </>
  )
}
